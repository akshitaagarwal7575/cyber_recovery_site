// ====== SERVER.JS ======

const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(__dirname));

// ====== Multer Setup for File Uploads ======
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// ====== Main Route ======
app.get("/", (req, res) => {
  res.sendFile(path.resolve("index.html"));
});

// ====== Form Submit Route ======
app.post("/submit", upload.array("attachments"), async (req, res) => {
  try {
    const { victimName, mobile, scamDate, amount, state, email, howPaid } = req.body;
    const caseId = "CR-" + Math.floor(100000 + Math.random() * 900000);

    console.log("Form received:", { victimName, mobile, scamDate, amount, state, email, howPaid, caseId });
    console.log("Files:", req.files && req.files.length ? req.files.map(f => f.filename) : "No files");

    // ====== Email Config ======
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER || "officialrecoveryservice1529@gmail.com",
        pass: process.env.SMTP_PASS || "YOUR_APP_PASSWORD_HERE" // <-- Replace with real app password
      }
    });

    // ====== Officer Report Mail ======
    const report = `
🛡️ Cyber Recovery Report 🛡️

Case ID: ${caseId}
Victim Name: ${victimName}
Mobile: ${mobile}
Scam Date: ${scamDate}
Amount Lost: ${amount}
Payment Mode: ${howPaid}
Email: ${email}
State: ${state}
`;

    const attachments = req.files?.map(file => ({
      filename: file.originalname,
      path: file.path
    })) || [];

    await transporter.sendMail({
      from: `"Cyber Recovery Portal" <${process.env.SMTP_USER}>`,
      to: "officialrecoveryservice1529@gmail.com", // Officer inbox
      subject: `New Recovery Report - ${caseId}`,
      text: report,
      attachments
    });

    // ====== Welcome Mail to Victim ======
    const welcomeText = `
नमस्कार ${victimName},

आपकी रिपोर्ट सफलतापूर्वक Cyber Crime Recovery Cell को भेज दी गई है।

🆔 Case ID: ${caseId}
📅 Scam Date: ${scamDate}
💰 Amount: ${amount}

हमारी टीम आपकी रिपोर्ट की जांच कर रही है। 
कृपया किसी को भी OTP या बैंक विवरण साझा न करें।

धन्यवाद,
Cyber Crime Recovery Cell
`;

    await transporter.sendMail({
      from: `"Cyber Recovery Cell" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Welcome - Cyber Recovery Report Registered (${caseId})`,
      text: welcomeText
    });

    console.log("✅ Email Sent Successfully");
    res.send(`<h2>Report submitted successfully. Case ID: ${caseId}</h2>`);

  } catch (error) {
    console.error("❌ Error sending mail:", error);
    res.status(500).send("Error submitting form. Please try again later.");
  }
});

// ====== Start Server ======
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));