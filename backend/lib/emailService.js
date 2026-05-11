const nodemailer = require('nodemailer');

// Email configuration using environment variables
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify email configuration
const verifyEmailConfig = async () => {
  try {
    await transporter.verify();
    console.log('Email server is ready to send messages');
    return true;
  } catch (error) {
    console.error('Email configuration error:', error);
    return false;
  }
};

// Send email function
const sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
      replyTo: options.replyTo || process.env.EMAIL_FROM,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Send client contact notification
const sendContactNotification = async (contactData) => {
  const adminSubject = `Contact form: ${contactData.subject || "(no subject)"} — ${contactData.name}`;
  const safe = {
    name: escapeHtml(contactData.name),
    email: escapeHtml(contactData.email),
    phone: escapeHtml(contactData.phone || "Not provided"),
    subject: escapeHtml(contactData.subject || ""),
    message: escapeHtml(contactData.message).replace(/\n/g, "<br/>"),
  };
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #f8f9fa; padding: 30px; border-radius: 8px;">
        <h2 style="color: #0b5f8c; margin-bottom: 20px;">New contact form submission</h2>
        
        <div style="background: white; padding: 20px; border-radius: 6px; margin-bottom: 20px;">
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Subject:</strong> ${safe.subject}
          </div>
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Name:</strong> ${safe.name}
          </div>
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Email:</strong> ${safe.email}
          </div>
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Phone:</strong> ${safe.phone}
          </div>
          <div>
            <strong style="color: #333;">Message:</strong>
            <p style="color: #666; line-height: 1.5; margin-top: 10px;">${safe.message}</p>
          </div>
        </div>
        
        <div style="text-align: center; color: #666; font-size: 12px;">
          <p>This email was sent from your Ravan Studio website contact form.</p>
          <p>Received: ${new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  `;

  return await sendEmail({
    to: process.env.EMAIL_FROM,
    subject: adminSubject,
    html,
    text: `[${contactData.subject}] ${contactData.name} <${contactData.email}> — ${contactData.message}`,
    replyTo: contactData.email,
  });
};

// Send welcome email to client
const sendWelcomeEmail = async (clientEmail, clientName) => {
  const subject = 'Welcome to Ravan Studio';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #f8f9fa; padding: 30px; border-radius: 8px;">
        <h1 style="color: #0b5f8c; text-align: center; margin-bottom: 30px;">Welcome to Ravan Studio</h1>
        
        <div style="background: white; padding: 30px; border-radius: 6px; text-align: center;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${clientName},</h2>
          <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
            Thank you for reaching out to Ravan Studio! We've received your message and our team will get back to you as soon as possible.
          </p>
          <p style="color: #666; line-height: 1.6; margin-bottom: 30px;">
            We're excited to learn about your project and discuss how we can help bring your vision to life.
          </p>
          
          <div style="text-align: center;">
            <a href="https://ravan.studio" style="background: #0b5f8c; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
              Visit Our Website
            </a>
          </div>
        </div>
        
        <div style="text-align: center; color: #666; font-size: 12px; margin-top: 30px;">
          <p>Ravan Studio - Professional Web Development Agency</p>
          <p>This is an automated message, please do not reply to this email.</p>
        </div>
      </div>
    </div>
  `;

  return await sendEmail({
    to: clientEmail,
    subject,
    html,
    text: `Welcome to Ravan Studio! We've received your message and will respond soon.`
  });
};

// Send project update notification
const sendProjectUpdate = async (clientEmail, projectName, updateMessage) => {
  const subject = `Project Update: ${projectName}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #f8f9fa; padding: 30px; border-radius: 8px;">
        <h2 style="color: #0b5f8c; margin-bottom: 20px;">Project Update</h2>
        
        <div style="background: white; padding: 20px; border-radius: 6px;">
          <h3 style="color: #333; margin-bottom: 15px;">${projectName}</h3>
          <p style="color: #666; line-height: 1.6;">${updateMessage}</p>
        </div>
        
        <div style="text-align: center; margin-top: 30px;">
          <a href="https://ravan.studio/contact" style="background: #0b5f8c; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px;">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  `;

  return await sendEmail({
    to: clientEmail,
    subject,
    html,
    text: `Project update for ${projectName}: ${updateMessage}`
  });
};

/** Send resource link (PDF, external page, or marketing detail URL) to a visitor. */
const sendResourceAccessEmail = async (recipientEmail, { title, url, ctaLabel = 'Open resource' }) => {
  let hrefAttr;
  try {
    hrefAttr = new URL(String(url).trim()).href;
  } catch {
    return { success: false, error: 'Invalid resource URL' };
  }
  const safeTitle = escapeHtml(title);
  const safeDisplayUrl = escapeHtml(String(url).trim());
  const safeCta = escapeHtml(ctaLabel);
  const subject = `Your resource: ${String(title || 'Resource').slice(0, 120)}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #f8f9fa; padding: 30px; border-radius: 8px;">
        <h2 style="color: #0b5f8c; margin-bottom: 20px;">Your resource is ready</h2>
        <div style="background: white; padding: 24px; border-radius: 6px; margin-bottom: 20px;">
          <p style="color: #333; line-height: 1.6; margin-bottom: 16px;">
            Thanks for your interest. Here is the resource you requested:
          </p>
          <p style="color: #333; font-weight: 700; margin-bottom: 24px;">${safeTitle}</p>
          <div style="text-align: center;">
            <a href="${hrefAttr}" style="background: #0b5f8c; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: 600;">
              ${safeCta}
            </a>
          </div>
          <p style="color: #666; font-size: 13px; line-height: 1.5; margin-top: 24px;">
            If the button does not work, copy and paste this link into your browser:<br/>
            <span style="word-break: break-all; color: #0b5f8c;">${safeDisplayUrl}</span>
          </p>
        </div>
        <p style="color: #999; font-size: 11px;">Sent by Ravan Studio. If you did not request this, you can ignore this email.</p>
      </div>
    </div>
  `;

  return await sendEmail({
    to: recipientEmail,
    subject,
    html,
    text: `${title}\n\n${ctaLabel}:\n${url}`,
  });
};

/** @deprecated Prefer sendResourceAccessEmail; kept for older call sites. */
const sendResourceDownloadEmail = async (recipientEmail, { title, downloadUrl }) =>
  sendResourceAccessEmail(recipientEmail, {
    title,
    url: downloadUrl,
    ctaLabel: 'Download resource',
  });

module.exports = {
  verifyEmailConfig,
  sendEmail,
  sendContactNotification,
  sendWelcomeEmail,
  sendProjectUpdate,
  sendResourceAccessEmail,
  sendResourceDownloadEmail,
};
