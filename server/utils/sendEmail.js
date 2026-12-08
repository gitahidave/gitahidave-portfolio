import nodemailer from 'nodemailer';

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendContactNotification = async ({ name, email, message }) => {
  if (!process.env.SMTP_USER || !process.env.NOTIFY_EMAIL) return;

  const cleanSubjectName = String(name).replace(/[\r\n]/g, ' ').trim();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeReplyEmail = encodeURIComponent(String(email).trim());
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');
  const timestamp = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const html = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0; padding:0; background-color:#080808; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#f0ede6;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#080808; padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px; background-color:#0c0c0c; border:1px solid #222222; border-radius:16px; overflow:hidden;">

            <!-- Top Accent Bar -->
            <tr>
              <td style="height:3px; background:linear-gradient(90deg, #c9a96e, #e8d5b0, #c9a96e);"></td>
            </tr>

            <!-- Header -->
            <tr>
              <td style="padding:28px 36px 22px 36px; border-bottom:1px solid #1b1b1b;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="font-size:20px; font-weight:800; letter-spacing:3px; color:#e8d5b0;">
                      DAVID.G
                    </td>
                    <td align="right" style="font-size:10px; letter-spacing:2px; text-transform:uppercase; color:#c9a96e;">
                      ● New Inquiry
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Title -->
            <tr>
              <td style="padding:30px 36px 10px 36px;">
                <p style="margin:0 0 8px 0; font-size:10px; letter-spacing:3px; text-transform:uppercase; color:#c9a96e;">
                  Portfolio Contact Form
                </p>
                <h1 style="margin:0; font-size:25px; font-weight:600; line-height:1.25; color:#f0ede6;">
                  You received a new message
                </h1>
              </td>
            </tr>

            <!-- Metadata Card -->
            <tr>
              <td style="padding:16px 36px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#141414; border:1px solid #222222; border-radius:12px;">
                  <tr>
                    <td style="padding:14px 20px; border-bottom:1px solid #1f1f1f;">
                      <span style="display:block; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:#777777; margin-bottom:4px;">
                        From
                      </span>
                      <span style="font-size:15px; font-weight:500; color:#f0ede6;">
                        ${safeName}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 20px; border-bottom:1px solid #1f1f1f;">
                      <span style="display:block; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:#777777; margin-bottom:4px;">
                        Reply Email
                      </span>
                      <a href="mailto:${safeReplyEmail}" style="font-size:15px; color:#e8d5b0; text-decoration:none;">
                        ${safeEmail}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 20px;">
                      <span style="display:block; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:#777777; margin-bottom:4px;">
                        Received
                      </span>
                      <span style="font-size:13px; color:#a0a0a0;">
                        ${timestamp}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Body -->
            <tr>
              <td style="padding:8px 36px 28px 36px;">
                <p style="margin:0 0 10px 0; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:#777777;">
                  Message
                </p>
                <div style="background-color:#141414; border-left:3px solid #c9a96e; border-radius:0 12px 12px 0; padding:20px; font-size:15px; line-height:1.7; color:#e2dfd8;">
                  ${safeMessage}
                </div>
              </td>
            </tr>

            <!-- Reply CTA -->
            <tr>
              <td style="padding:0 36px 34px 36px;">
                <a href="mailto:${safeReplyEmail}?subject=Re:%20Portfolio%20Inquiry"
                   style="display:inline-block; background-color:#e8d5b0; color:#0c0c0c; font-size:12px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; text-decoration:none; padding:14px 26px; border-radius:999px;">
                  Reply to ${safeName} →
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:18px 36px; background-color:#090909; border-top:1px solid #1b1b1b; text-align:center;">
                <p style="margin:0; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:#555555;">
                  David Gitahi &bull; Software Engineer Portfolio
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;

  await transporter.sendMail({
    from: '"Portfolio Contact" <portfolio@sandbox.mailtrap.io>',
    to: process.env.NOTIFY_EMAIL,
    replyTo: email,
    subject: `New Portfolio Inquiry from ${cleanSubjectName}`,
    text: `Name: ${name}\nEmail: ${email}\nReceived: ${timestamp}\n\nMessage:\n${message}`,
    html,
  });
};