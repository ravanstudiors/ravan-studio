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

// Send client contact notification
const sendContactNotification = async (contactData) => {
  const subject = `New Contact Form Submission from ${contactData.name}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #f8f9fa; padding: 30px; border-radius: 8px;">
        <h2 style="color: #0b5f8c; margin-bottom: 20px;">New Contact Form Submission</h2>
        
        <div style="background: white; padding: 20px; border-radius: 6px; margin-bottom: 20px;">
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Name:</strong> ${contactData.name}
          </div>
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Email:</strong> ${contactData.email}
          </div>
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Phone:</strong> ${contactData.phone || 'Not provided'}
          </div>
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Company:</strong> ${contactData.company || 'Not provided'}
          </div>
          <div style="margin-bottom: 15px;">
            <strong style="color: #333;">Service:</strong> ${contactData.service || 'Not provided'}
          </div>
          <div>
            <strong style="color: #333;">Message:</strong>
            <p style="color: #666; line-height: 1.5; margin-top: 10px;">${contactData.message}</p>
          </div>
        </div>
        
        <div style="text-align: center; color: #666; font-size: 12px;">
          <p>This email was sent from your agency website contact form.</p>
          <p>Received: ${new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  `;

  return await sendEmail({
    to: process.env.EMAIL_FROM, // Send to yourself for notifications
    subject,
    html,
    text: `New contact from ${contactData.name}: ${contactData.message}`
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

module.exports = {
  verifyEmailConfig,
  sendEmail,
  sendContactNotification,
  sendWelcomeEmail,
  sendProjectUpdate,
};
