const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Verify SMTP
transporter.verify((error) => {
  if (error) {
    console.error("SMTP ERROR:", error);
  } else {
    console.log("SMTP Ready");
  }
});

async function sendOtpEmail(to, otp) {
  const html = `
    <div style="font-family:Arial">
      <h2>Your OTP</h2>
      <p style="font-size:18px"><b>${otp}</b></p>
      <p>Expires in ${process.env.OTP_EXPIRY_MIN || 10} minutes</p>
    </div>
  `;

  return transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: "TrashCash OTP Verification",
    html
  });
}

module.exports = { sendOtpEmail };
