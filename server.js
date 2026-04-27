const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'portfolio')));

// Nodemailer transporter (Gmail SMTP)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password (not your real password)
  },
});

// Verify transporter on start
transporter.verify((error) => {
  if (error) {
    console.error('❌ Email transporter error:', error.message);
  } else {
    console.log('✅ Email transporter ready');
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address.' });
  }

  // Email to YOU (Sonal) — notification
  const toOwnerMailOptions = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `📬 New Contact: ${subject || 'Portfolio Inquiry'} — from ${name}`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: auto; background: #0f0f12; color: #e0e0e0; border-radius: 12px; overflow: hidden;">
        <div style="background: #e8356d; padding: 28px 32px;">
          <h2 style="margin: 0; color: #fff; font-size: 1.4rem;">New Portfolio Contact Request</h2>
        </div>
        <div style="padding: 32px;">
          <table style="width:100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #9b9bae; font-size: 0.85rem; width: 110px;">Name</td>
              <td style="padding: 10px 0; font-weight: 600; color: #fff;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #9b9bae; font-size: 0.85rem;">Email</td>
              <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #e8356d;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #9b9bae; font-size: 0.85rem;">Subject</td>
              <td style="padding: 10px 0; color: #fff;">${subject || '—'}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; background: #1a1a22; border-left: 3px solid #e8356d; border-radius: 6px; padding: 18px 20px;">
            <p style="margin: 0 0 6px; color: #9b9bae; font-size: 0.8rem;">Message</p>
            <p style="margin: 0; color: #e0e0e0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="margin-top: 24px; font-size: 0.8rem; color: #555; text-align: center;">
            Hit Reply to respond directly to ${name}
          </p>
        </div>
      </div>
    `,
  };

  // Auto-reply to sender
  const toSenderMailOptions = {
    from: `"Sonal Singh" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Thanks for reaching out, ${name}! 👋`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 560px; margin: auto; background: #0f0f12; color: #e0e0e0; border-radius: 12px; overflow: hidden;">
        <div style="background: #e8356d; padding: 28px 32px;">
          <h2 style="margin: 0; color: #fff; font-size: 1.3rem;">Hey ${name}, got your message! 🚀</h2>
        </div>
        <div style="padding: 32px;">
          <p style="line-height: 1.7; color: #c5c5d2;">
            Thank you for getting in touch! I've received your message and will get back to you as soon as possible — usually within 24–48 hours.
          </p>
          <div style="background: #1a1a22; border-radius: 8px; padding: 16px 20px; margin: 24px 0;">
            <p style="margin: 0 0 4px; font-size: 0.78rem; color: #9b9bae;">Your message</p>
            <p style="margin: 0; color: #e0e0e0; font-style: italic; line-height: 1.6; white-space: pre-wrap;">"${message}"</p>
          </div>
          <p style="line-height: 1.7; color: #c5c5d2;">
            In the meantime, feel free to check out my work on
            <a href="https://github.com/SONAL0910" style="color: #e8356d; text-decoration: none;">GitHub</a> or connect on
            <a href="https://linkedin.com/in/sonal-singh-104107285" style="color: #e8356d; text-decoration: none;">LinkedIn</a>.
          </p>
          <p style="color: #c5c5d2;">Cheers,<br><strong>Sonal Singh</strong></p>
        </div>
        <div style="background: #0a0a0d; padding: 14px; text-align: center;">
          <p style="margin: 0; font-size: 0.75rem; color: #555;">This is an automated reply from Sonal's portfolio contact form.</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(toOwnerMailOptions);
    await transporter.sendMail(toSenderMailOptions);

    console.log(`📧 Contact from ${name} <${email}> — "${subject || 'No subject'}"`);
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    console.error('❌ Failed to send email:', err.message);
    res.status(500).json({ success: false, error: 'Failed to send message. Please try again later.' });
  }
});

// Serve portfolio HTML for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'portfolio', 'portfolio.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
