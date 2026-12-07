// src/lib/email.ts
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function sendVerificationEmail(email: string, token: string) {
  const verifyLink = `${process.env.NEXTAUTH_URL}/api/auth/verify-email?token=${token}`;

  console.log(`📧 Attempting to send verification email to ${email}...`);

  try {
    const info = await transporter.sendMail({
      from: `"LocalTalent" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: 'Verify your email for LocalTalent',
      html: `<p>Click the link below to verify your email and log in for the first time:</p>
             <a href="${verifyLink}">Verify Email & Log In</a>`,
    });
    console.log("🟢 Email sent successfully! Message ID:", info.messageId);
  } catch (error) {
    console.error("🔴 NODEMAILER ERROR:", error);
    throw new Error('Failed to send verification email.');
  }
}

export async function sendPasswordResetEmail(email: string, token: string) {
  const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

  console.log(`📧 Attempting to send password reset email to ${email}...`);

  try {
    const info = await transporter.sendMail({
      from: `"LocalTalent" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: 'Reset your LocalTalent password',
      html: `<p>Click the link below to reset your password:</p>
             <a href="${resetLink}">Reset Password</a>`,
    });
    console.log("🟢 Email sent successfully! Message ID:", info.messageId);
  } catch (error) {
    console.error("🔴 NODEMAILER ERROR:", error);
    throw new Error('Failed to send password reset email.');
  }
}