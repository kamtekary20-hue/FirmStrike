const nodemailer = require("nodemailer");
const ejs = require("ejs");
const path = require("path");
const htmlToText = require("html-to-text");

// TRANSPORTER SETUP
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// SEND EMAIL FUNCTION
const sendCriticalAlertEmail = async (data) => {
    try {
        const templatePath = path.join(
            __dirname,
            "../views/emailTemplates/criticalAlert.ejs"
        );

        // Render HTML from template
        const html = await ejs.renderFile(templatePath, {
            firmwareName: data.firmwareName,
            cves: data.cves,
            severity: data.severity,
            fixes: data.fixes,
            reportLink: data.reportLink,
            date: new Date().toLocaleString()
        });

        const mailOptions = {
            from: `"FirmStrike Security" <${process.env.EMAIL_USER}>`,
            to: data.toEmail,
            subject: `🚨 CRITICAL VULNERABILITY ALERT - ${data.firmwareName}`,
            html: html,
            text: htmlToText.convert(html)
        };

        const info = await transporter.sendMail(mailOptions);

        console.log("Email sent: ", info.messageId);

        return info;

    } catch (error) {
        console.error("Email Error:", error);
        throw error;
    }
};

module.exports = {
    sendCriticalAlertEmail
};