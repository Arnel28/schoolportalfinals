const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendAlert = async (parentEmail, studentName, issue) => {
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: parentEmail,
    subject: `Alert: ${issue.title}`,
    html: `
      <h2>School Management Alert</h2>
      <p>Student: <strong>${studentName}</strong></p>
      <p>Issue: ${issue.message}</p>
      <p>Date: ${new Date().toLocaleDateString()}</p>
    `
  });
};

module.exports = { sendAlert };

