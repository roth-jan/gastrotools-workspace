import nodemailer from 'nodemailer';

// AWS SES configuration
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST || 'email-smtp.eu-central-1.amazonaws.com',
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
});

export async function sendMagicLinkEmail(email: string, magicLink: string): Promise<{success: boolean; messageId?: string; error?: string}> {
  const isDemo = !process.env.EMAIL_SERVER_USER;

  if (isDemo) {
    console.log(`
🔗 ========== MAGIC LINK (OneDrive-frei!) ==========
An: ${email}
Link: ${magicLink}
Zeit: ${new Date().toLocaleString('de-DE')}
=================================================
    `);
    return { success: true, messageId: `demo-${Date.now()}` };
  }

  const mailOptions = {
    from: '"GastroTools" <noreply@gastrotools.de>',
    to: email,
    subject: '🔗 Ihr Magic Link für GastroTools',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background: #2563eb; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1>🍽️ GastroTools</h1>
          <p>Sichere Anmeldung ohne Passwort</p>
        </div>
        <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
          <h2>Hallo!</h2>
          <p>Klicken Sie auf den folgenden Button, um sich anzumelden:</p>
          <div style="text-align: center; margin: 20px 0;">
            <a href="${magicLink}" style="background: #16a34a; color: white; padding: 15px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              🔗 Jetzt anmelden
            </a>
          </div>
          <div style="background: #fef3c7; padding: 15px; border-radius: 6px;">
            <strong>🔒 Sicherheit:</strong>
            <ul>
              <li>Link ist nur 15 Minuten gültig</li>
              <li>Einmalige Verwendung</li>
            </ul>
          </div>
        </div>
      </div>
    `
  };

  try {
    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}