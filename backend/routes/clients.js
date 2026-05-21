const express = require("express");

const prisma = require("../lib/prisma");
const { navigationItems } = require("../data/projects");

function getNavigationItems(currentPath, userRole) {
  const allItems = navigationItems.map((item) => ({
    ...item,
    active: item.href === currentPath,
  }));

  if (userRole === "EDITOR") {
    return allItems.filter((item) => item.href === "/dashboard" || item.href === "/blogs");
  }

  return allItems;
}

const router = express.Router();

function mapSubmissionRow(s) {
  return {
    id: s.id,
    name: s.name,
    email: s.email,
    subject: s.subject,
    phone: s.phone,
    status: s.status,
    message: s.message,
    submittedAtLabel: s.submittedAtLabel,
    createdAtLabel: s.createdAt
      ? s.createdAt.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
      : "",
  };
}

router.get("/", async (req, res) => {
  try {
    const [submissions, savedEmails] = await Promise.all([
      prisma.clientSubmission.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.savedEmailDownload.findMany({ orderBy: { downloadedAt: "desc" } }),
    ]);
    
    const formSubmissions = submissions.map(mapSubmissionRow);
    
    const savedEmailsData = savedEmails.map((record) => ({
      id: record.id,
      email: record.email,
      resourceName: record.resourceName,
      downloadedAt: record.downloadedAt
        ? record.downloadedAt.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
        : "",
    }));

    return res.render("clients", {
      pageTitle: "Clients",
      navigationItems: getNavigationItems("/clients", req.session.role),
      formSubmissions,
      savedEmails: savedEmailsData,
    });
  } catch (error) {
    console.error("Failed to load clients:", error);
    return res.status(500).send("Failed to load clients.");
  }
});

router.post("/submissions/delete", async (req, res) => {
  const id = String(req.body.submissionId || "").trim();
  if (!id) {
    return res.redirect("/clients");
  }
  try {
    await prisma.clientSubmission.delete({ where: { id } });
  } catch (e) {
    console.error("Failed to delete submission:", e);
  }
  return res.redirect("/clients");
});

router.get("/submissions/:id", async (req, res) => {
  try {
    const submission = await prisma.clientSubmission.findUnique({
      where: { id: String(req.params.id || "") },
    });
    if (!submission) {
      return res.status(404).render("error", {
        pageTitle: "Not found",
        message: "This contact submission could not be found.",
        appName: req.app.locals.appName || "Ravan Studio",
        userRole: req.session ? req.session.role : null,
      });
    }

    const mailtoReply = `mailto:${submission.email}?subject=${encodeURIComponent(`Re: ${submission.subject}`)}`;

    return res.render("client-submission-detail", {
      pageTitle: "Contact submission",
      navigationItems: getNavigationItems("/clients", req.session.role),
      submission: mapSubmissionRow(submission),
      mailtoReply,
    });
  } catch (error) {
    console.error("Failed to load submission:", error);
    return res.status(500).send("Failed to load submission.");
  }
});

router.post("/submissions/:id/read", async (req, res) => {
  const id = String(req.params.id || "");
  try {
    await prisma.clientSubmission.update({ where: { id }, data: { status: "READ" } });
  } catch (error) {
    console.error("Failed to mark submission as read:", error);
  }
  return res.redirect(`/clients/submissions/${encodeURIComponent(id)}`);
});

module.exports = router;