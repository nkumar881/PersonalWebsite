import nodemailer from 'nodemailer';

function parseBoolean(value) {
  return String(value).toLowerCase() === 'true';
}

export function createTransporter() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
  } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: parseBoolean(SMTP_SECURE),
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function sendContactEmail({ name, email, subject, message }) {
  const transporter = createTransporter();

  if (!transporter) {
    return { delivered: false };
  }

  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || process.env.SMTP_USER;
  const sender = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER;

  await transporter.sendMail({
    from: sender,
    to: recipient,
    replyTo: email,
    subject: subject?.trim() ? `[Portfolio] ${subject.trim()}` : '[Portfolio] New contact message',
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`,
  });

  return { delivered: true };
}
