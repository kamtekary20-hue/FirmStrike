const { sendCriticalAlertEmail } = require("../utils/emailService");

const scanFirmware = async (req, res) => {

    const scanResult = {
        firmwareName: "Router_v2.1",
        vulnerabilities: [
            {
                id: "CVE-2024-1234",
                severity: "CRITICAL",
                description: "Remote code execution bug"
            }
        ],
        reportLink: "http://localhost:5000/report/123"
    };

    // filter critical CVEs
    const critical = scanResult.vulnerabilities.filter(
        v => v.severity === "CRITICAL"
    );

    if (critical.length > 0) {

        await sendCriticalAlertEmail({
            toEmail: req.user.email,
            firmwareName: scanResult.firmwareName,
            cves: critical,
            fixes: "Update firmware immediately to latest version.",
            reportLink: scanResult.reportLink
        });
    }

    res.json({
        message: "Scan completed",
        scanResult
    });
};

module.exports = { scanFirmware };