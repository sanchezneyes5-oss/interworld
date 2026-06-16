import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendVerificationEmail(email: string, token: string) {
  if (!resend) {
    console.log('RESEND_API_KEY no configurada. Email omitido.');
    return true;
  }

  try {
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/auth/verify-email?token=${token}`;

    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Verifica tu email - Interworld Solutions',
      html: `<a href="${verificationUrl}">Verificar Email</a>`,
    });

    return true;
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw error;
  }
}