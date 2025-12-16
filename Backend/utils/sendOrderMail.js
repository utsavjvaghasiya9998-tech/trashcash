const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendOrderMail = async ({ email, name, orderId }) => {
  const html = `
    <div style="font-family:Arial">
      <h2 style="color:#0b3d2e">Pickup Scheduled Successfully ♻️</h2>
      <p>Hello <b>${name}</b>,</p>
      <p>Your scrap pickup request has been scheduled.</p>
      <p><b>Order ID:</b> ${orderId}</p>
      <p>Our pickup partner will contact you soon.</p>
      <br/>
      <small>— TrashCash Team</small>
    </div>
  `;

  await transporter.sendMail({
    from: `"TrashCash" <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: "Pickup Scheduled | TrashCash",
    html,
  });
};

module.exports = sendOrderMail;
