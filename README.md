📧 Email Alert System Module (FirmStrike Backend)
📁 Folder Structure
backend/
 ├── utils/
 │     └── emailService.js
 ├── views/
 │     └── emailTemplates/
 │           └── criticalAlert.ejs
🚀 Overview

This module handles automatic email alerts when a critical firmware vulnerability is detected during scanning in the FirmStrike platform.

It uses:

Nodemailer (Email sending)
EJS (Dynamic HTML templates)
HTML-to-text (Fallback email format)
⚙️ Features
📧 Email Service (emailService.js)
Sends automated security alert emails
Dynamic data injection using EJS templates
Converts HTML email → text fallback
Gmail SMTP support
🚨 Trigger Condition

Email is sent when:

Vulnerability severity = CRITICAL
📄 Email Template (criticalAlert.ejs)
✨ Features:
Professional security alert design
Responsive layout (mobile + desktop)
CVE listing section
Severity badge (Critical)
Fix recommendations section
Direct report link button
📦 Flow Diagram
Firmware Scan Completed
        ↓
Vulnerability Analysis
        ↓
Check Severity = CRITICAL
        ↓
emailService.js triggered
        ↓
criticalAlert.ejs rendered
        ↓
Nodemailer sends email
        ↓
User receives security alert
🔐 Environment Variables

Add in .env file:

EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_app_password
📥 Installation
npm install nodemailer ejs html-to-text dotenv
🧠 Usage Example
const { sendCriticalAlertEmail } = require("../utils/emailService");

await sendCriticalAlertEmail({
    toEmail: "user@gmail.com",
    firmwareName: "Router_v2.0",
    cves: [
        {
            id: "CVE-2024-1234",
            severity: "CRITICAL",
            description: "Remote Code Execution vulnerability"
        }
    ],
    fixes: "Update firmware to latest vendor patch immediately.",
    reportLink: "http://localhost:5000/report/123"
});
🔥 Output
User receives instant critical vulnerability email
Email includes:
Firmware name
CVE details
Severity level
Suggested fixes
Report link
🛡️ Security Note
Use Gmail App Password (not normal password)
Never expose .env credentials in frontend
Restrict email sending to backend only