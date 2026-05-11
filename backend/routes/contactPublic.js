const prisma = require("../lib/prisma");
const { sendContactNotification, sendWelcomeEmail } = require("../lib/emailService");

/** Public handler: POST JSON body saves ClientSubmission + sends notification emails when configured. */
async function postPublicContact(req, res) {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message || String(subject ?? "").trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Name, email, subject, and message are required.",
      });
    }

    const submission = await prisma.clientSubmission.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim(),
        phone: phone ? String(phone).trim() : "",
        subject: String(subject).trim(),
        message: String(message).trim(),
        status: "NEW",
        submittedAtLabel: new Date().toLocaleString(),
      },
    });

    const payload = {
      name: submission.name,
      email: submission.email,
      phone: submission.phone || undefined,
      subject: submission.subject,
      message: submission.message,
    };

    let notifyResult = { success: false };
    try {
      notifyResult = await sendContactNotification(payload);
    } catch (e) {
      console.error("[contact] sendContactNotification:", e.message);
    }

    try {
      await sendWelcomeEmail(submission.email, submission.name);
    } catch (e) {
      console.error("[contact] sendWelcomeEmail:", e.message);
    }

    return res.status(200).json({
      success: true,
      message: "Thank you — we received your message and will respond soon.",
      submissionId: submission.id,
      emailDelivered: !!notifyResult.success,
    });
  } catch (error) {
    console.error("Public contact submission error:", error);
    return res.status(500).json({
      success: false,
      message: "Could not submit the form right now. Please try again shortly.",
    });
  }
}

module.exports = { postPublicContact };
