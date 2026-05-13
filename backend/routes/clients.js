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

const seedSubmissions = [
  {
    name: "David Miller",
    email: "david.m@nexus-corp.net",
    subject: "E-commerce Integration Inquiry",
    phone: "+1 (555) 902-1134",
    status: "NEW",
    message:
      "We need help connecting our storefront, inventory sync, and CRM into one consistent workflow before Q1.",
    submittedAtLabel: "Today, 11:14 AM",
  },
  {
    name: "Sophia Grant",
    email: "s.grant@creative-studio.io",
    subject: "Partnership Opportunity",
    phone: "+1 (555) 441-2290",
    status: "READ",
    message:
      "We would like to explore a design and development partnership for a set of client launches in the next quarter.",
    submittedAtLabel: "Yesterday, 3:42 PM",
  },
  {
    name: "Julian Voss",
    email: "voss@green-tech.de",
    subject: "Sustainable Web Solutions",
    phone: "+49 30 123456",
    status: "READ",
    message:
      "Our company is searching for a team that can redesign our digital presence around sustainability goals and performance.",
    submittedAtLabel: "Oct 23, 9:08 AM",
  },
];

async function ensureSeedSubmissions() {
  const submissionsCount = await prisma.clientSubmission.count();
  if (submissionsCount === 0) {
    await prisma.clientSubmission.createMany({ data: seedSubmissions });
  }
}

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
    await ensureSeedSubmissions();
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
    await ensureSeedSubmissions();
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
  await prisma.clientSubmission.update({ where: { id }, data: { status: "READ" } });
  return res.redirect(`/clients/submissions/${encodeURIComponent(id)}`);
});

module.exports = router;
