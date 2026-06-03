const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

exports.sendContactEmail = async ({ name, email, subject, message }) => {
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_gmail@gmail.com') {
    console.log('📧 Email not configured. Skipping send.');
    return;
  }
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#0f172a;color:#e2e8f0;border-radius:12px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#5b6eff,#8b5cf6);padding:24px 32px;">
          <h2 style="margin:0;color:#fff;font-size:1.5rem;">New Message from Portfolio</h2>
        </div>
        <div style="padding:32px;">
          <p><strong style="color:#a78bfa;">From:</strong> ${name} (${email})</p>
          <p><strong style="color:#a78bfa;">Subject:</strong> ${subject}</p>
          <hr style="border-color:rgba(255,255,255,0.1);margin:20px 0;"/>
          <p style="line-height:1.7;white-space:pre-wrap;">${message}</p>
        </div>
        <div style="padding:16px 32px;background:rgba(0,0,0,0.2);font-size:0.8rem;color:#64748b;">
          Sent from your portfolio contact form.
        </div>
      </div>
    `,
  });
};
