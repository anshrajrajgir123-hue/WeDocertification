require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const multer = require("multer");

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://wedocertifications_db_user:fZ071uL8XcJej3cK@wedocertification.vkojimi.mongodb.net/wedo?retryWrites=true&w=majority";

const SMTP_USER = process.env.EMAIL_USER || "info@wedocertification.com";
const SMTP_PASS = process.env.EMAIL_PASS || "9953@Wedo570505";
const ADMIN_PASS = process.env.ADMIN_PASS || "WeDoAdmin@2026";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch((err) => console.log("MongoDB Connection Error:", err));

const app = express();

app.set("trust proxy", 1);

// HTTP -> HTTPS aur Non-WWW -> WWW dono ek saath redirect
app.use((req, res, next) => {
  const host = req.headers.host || "";
  const proto = req.headers["x-forwarded-proto"];
  if (!host.includes("localhost") && !host.includes("127.0.0.1")) {
    if (host === "wedocertification.com" || (proto && proto !== "https")) {
      return res.redirect(301, "https://www.wedocertification.com" + req.originalUrl);
    }
  }
  next();
});

app.use(cors());
app.use(express.json({ limit: "50kb" }));
app.use(express.urlencoded({ extended: true, limit: "50kb" }));
app.use(express.static(__dirname));

// Multer setup for PDF upload in memory (Max 10MB)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed!"), false);
    }
  },
});

// Hostinger SMTP Email Setup (info@wedocertification.com)
const mailTransporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

mailTransporter.verify((err) => {
  if (err) {
    console.error("SMTP Verify Error:", err.message);
  } else {
    console.log("SMTP Server Ready:", SMTP_USER);
  }
});

// ================= SECURITY HELPERS (RATE LIMIT & SANITIZATION) =================
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_IP = 5;
const DUPLICATE_COOLDOWN_MS = 15 * 60 * 1000;
const ipTracker = new Map();

function contactRateLimiter(req, res, next) {
  const ip = req.ip || req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const timestamps = (ipTracker.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS_PER_IP) {
    return res.status(429).json({
      success: false,
      message: "Too many enquiries from your network. Please try again after 15 minutes.",
    });
  }

  timestamps.push(now);
  ipTracker.set(ip, timestamps);

  if (ipTracker.size > 2000) {
    for (const [key, list] of ipTracker.entries()) {
      const valid = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (valid.length === 0) ipTracker.delete(key);
      else ipTracker.set(key, valid);
    }
  }
  next();
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
}

// ================= PAGES ROUTES =================
app.get(["/", "/index.html", "/main.html"], (req, res) => {
  res.sendFile(__dirname + "/main.html");
});

app.get("/admin", (req, res) => {
  res.sendFile(__dirname + "/admin.html");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "WeDo Frontend and Backend API is Ready!",
  });
});

// ================= LATEST UPDATES & PDF SYSTEM =================
const updateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  pdfData: { type: Buffer },
  pdfName: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const RegulatoryUpdate = mongoose.model("RegulatoryUpdate", updateSchema);

// 1. Fetch all updates (without heavy PDF buffer)
app.get("/api/updates", async (req, res) => {
  try {
    const list = await RegulatoryUpdate.find({}, { pdfData: 0 })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    const updates = list.map((item) => ({
      id: item._id,
      title: item.title,
      hasPdf: Boolean(item.pdfName),
      pdfUrl: item.pdfName ? `/api/updates/${item._id}/pdf` : null,
      createdAt: item.createdAt,
    }));

    res.json({ success: true, updates });
  } catch (err) {
    console.error("Fetch updates error:", err);
    res.status(500).json({ success: false, updates: [] });
  }
});

// 2. Open PDF directly in browser when user taps an update
app.get("/api/updates/:id/pdf", async (req, res) => {
  try {
    const item = await RegulatoryUpdate.findById(req.params.id);
    if (!item || !item.pdfData) {
      return res.status(404).send("PDF not found.");
    }
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename="${item.pdfName || "update.pdf"}"`);
    res.send(item.pdfData);
  } catch (err) {
    res.status(400).send("Invalid PDF link.");
  }
});

// 3. Add new update + PDF (Admin password protected)
app.post("/api/updates", upload.single("pdf"), async (req, res) => {
  try {
    const { password, title } = req.body || {};
    if (password !== ADMIN_PASS) {
      return res.status(401).json({ success: false, message: "Wrong Admin Password!" });
    }
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: "Update title is required." });
    }

    const newUpdate = new RegulatoryUpdate({
      title: title.trim().slice(0, 200),
      pdfData: req.file ? req.file.buffer : undefined,
      pdfName: req.file ? req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_") : undefined,
    });

    await newUpdate.save();
    res.status(201).json({ success: true, message: "Update published successfully!" });
  } catch (err) {
    console.error("Add update error:", err);
    res.status(500).json({ success: false, message: err.message || "Failed to publish update." });
  }
});

// 4. Delete an old update (Admin password protected)
app.delete("/api/updates/:id", async (req, res) => {
  try {
    const { password } = req.body || {};
    if (password !== ADMIN_PASS) {
      return res.status(401).json({ success: false, message: "Wrong Admin Password!" });
    }
    await RegulatoryUpdate.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Update deleted!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to delete update." });
  }
});

// ================= CONTACT / CONSULTATION FORM =================
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  normalizedPhone: { type: String, index: true },
  service: String,
  message: String,
  ip: String,
  createdAt: { type: Date, default: Date.now },
});

const Contact = mongoose.model("Contact", contactSchema);

app.post("/api/contact", contactRateLimiter, async (req, res) => {
  try {
    const body = req.body || {};
    const name = String(body.name || body.fullName || body.full_name || "").trim().slice(0, 100);
    const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
    const phone = String(body.phone || body.modal_phone || body.mobile || body.phone_number || "").trim().slice(0, 25);
    const service = String(body.service || body.subject || "").trim().slice(0, 120);
    const message = String(body.message || body.details || "").trim().slice(0, 2000);
    const normalizedPhone = normalizePhone(phone);

    if (!name || normalizedPhone.length < 7) {
      return res.status(400).json({
        success: false,
        message: "Valid Name and Phone number are required.",
      });
    }

    const cooldownSince = new Date(Date.now() - DUPLICATE_COOLDOWN_MS);
    const duplicateFilters = [{ normalizedPhone }];
    if (email) {
      duplicateFilters.push({ email });
    }

    const recentDuplicate = await Contact.findOne({
      createdAt: { $gte: cooldownSince },
      $or: duplicateFilters,
    }).lean();

    if (recentDuplicate) {
      return res.status(429).json({
        success: false,
        message: "Your enquiry has already been received. Please wait 15 minutes before submitting again.",
      });
    }

    const clientIp = req.ip || req.headers["x-forwarded-for"] || "";
    const newContact = new Contact({
      name,
      email,
      phone,
      normalizedPhone,
      service,
      message,
      ip: String(clientIp).slice(0, 64),
    });
    await newContact.save();

    try {
      const info = await mailTransporter.sendMail({
        from: `"WeDo Certification" <${SMTP_USER}>`,
        to: SMTP_USER,
        subject: `New Inquiry: ${service || "Website Consultation"} - ${name}`,
        html: `
          <h3>New Website Inquiry - WeDo Certification</h3>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email || "Not provided")}</p>
          <p><strong>Service:</strong> ${escapeHtml(service || "Not specified")}</p>
          <p><strong>Message:</strong> ${escapeHtml(message || "N/A")}</p>
        `,
      });
      console.log("Email sent successfully:", info.messageId);
    } catch (mailErr) {
      console.error("Email send error:", mailErr);
      return res.status(500).json({
        success: false,
        message: "Enquiry saved in DB, but email notification failed.",
      });
    }

    return res.status(201).json({ success: true, message: "Enquiry saved successfully!" });
  } catch (error) {
    console.error("Contact save error:", error);
    return res.status(500).json({ success: false, message: "Server error while saving contact." });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});