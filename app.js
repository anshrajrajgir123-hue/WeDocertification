require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://wedocertifications_db_user:fZ071uL8XcJej3cK@wedocertification.vkojimi.mongodb.net/wedo?retryWrites=true&w=majority";

const SMTP_USER = process.env.EMAIL_USER || "info@wedocertification.com";
const SMTP_PASS = process.env.EMAIL_PASS || "9953@Wedo570505";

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
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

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

app.get(["/", "/index.html", "/main.html"], (req, res) => {
  res.sendFile(__dirname + "/main.html");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "WeDo Frontend and Backend API is Ready!",
  });
});

app.get("/api/updates", (req, res) => {
  res.json({
    success: true,
    updates: [
      "BIS CRS new guidelines updated for electronics.",
      "WPC ETA approval process simplified.",
      "EPR Plastic & Battery compliance deadline extended.",
    ],
  });
});

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  service: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
});

const Contact = mongoose.model("Contact", contactSchema);

// POST API for Contact / Consultation Form
app.post("/api/contact", async (req, res) => {
  try {
    const body = req.body || {};
    const name = body.name || body.fullName || body.full_name || "";
    const email = body.email || "";
    const phone = body.phone || body.modal_phone || body.mobile || body.phone_number || "";
    const service = body.service || body.subject || "";
    const message = body.message || body.details || "";

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and Phone are required. Received: " + JSON.stringify(body),
      });
    }

    const newContact = new Contact({ name, email, phone, service, message });
    await newContact.save();

    // Send Email Notification to info@wedocertification.com
    try {
      const info = await mailTransporter.sendMail({
        from: `"WeDo Certification" <${SMTP_USER}>`,
        to: SMTP_USER,
        subject: `New Inquiry: ${service || "Website Consultation"} - ${name}`,
        html: `
          <h3>New Website Inquiry - WeDo Certification</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email || "Not provided"}</p>
          <p><strong>Service:</strong> ${service || "Not specified"}</p>
          <p><strong>Message:</strong> ${message || "N/A"}</p>
        `,
      });
      console.log("Email sent successfully:", info.messageId);
    } catch (mailErr) {
      console.error("Email send error:", mailErr);
      return res.status(500).json({
        success: false,
        message: "Enquiry saved in DB, but email failed: " + mailErr.message,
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