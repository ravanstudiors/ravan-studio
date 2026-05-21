const express = require("express");
const path = require("path");
const multer = require("multer");
const prisma = require("../lib/prisma");
const { navigationItems } = require("../data/projects");

const defaultCover =
  "https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80";

function getNavigationItems(currentPath, userRole) {
  const allItems = navigationItems.map((item) => ({
    ...item,
    active: item.href === currentPath,
  }));
  if (userRole === "EDITOR") {
    return allItems.filter((item) =>
      ["/dashboard", "/blogs", "/resources"].includes(item.href),
    );
  }
  return allItems;
}

const router = express.Router();

const resourceImageStorage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "public/uploads/");
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname) || ".webp";
    cb(null, `resource-cover-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const resourceCoverUpload = multer({
  storage: resourceImageStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image uploads are allowed for the cover."));
  },
});

const resourcePdfStorage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "public/uploads/");
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname) || ".pdf";
    cb(null, `resource-pdf-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

// Combined storage router for both image and PDF files
const combinedUpload = multer({
  storage: multer.diskStorage({
    destination(req, file, cb) {
      cb(null, "public/uploads/");
    },
    filename(req, file, cb) {
      if (file.fieldname === "coverImage") {
        const ext = path.extname(file.originalname) || ".webp";
        cb(null, `resource-cover-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
      } else if (file.fieldname === "pdfFile") {
        const ext = path.extname(file.originalname) || ".pdf";
        cb(null, `resource-pdf-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
      } else {
        cb(new Error("Unknown file field"));
      }
    },
  }),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (file.fieldname === "coverImage" && file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else if (file.fieldname === "pdfFile" && file.mimetype === "application/pdf") {
      cb(null, true);
    } else if (file.fieldname === "coverImage") {
      cb(new Error("Only image uploads are allowed for the cover."));
    } else if (file.fieldname === "pdfFile") {
      cb(new Error("Only PDF uploads are allowed."));
    } else {
      cb(new Error("Unexpected field: " + file.fieldname));
    }
  },
}).fields([
  { name: "coverImage", maxCount: 1 },
  { name: "pdfFile", maxCount: 1 },
]);

const seedResources = [
  {
    title: "Technical SEO Audit Checklist",
    slug: "technical-seo-audit-checklist",
    excerpt: "A systematic checklist to crawl, index, render, and prioritize fixes that move rankings.",
    content:
      "<p>This guide walks through server responses, canonical policy, internal linking, structured data, and performance signals that search engines use to trust your site.</p><p>Use it as a working document for quarterly reviews or pre-launch QA.</p>",
    category: "SEO",
    assetType: "CHECKLIST",
    tags: JSON.stringify(["SEO", "Technical", "Audit", "Free"]),
    authorName: "Ravan Studio",
    authorRole: "SEO Lead",
    coverImageUrl:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8f5d953?auto=format&fit=crop&w=1200&q=80",
    readTimeMinutes: 18,
    status: "PUBLISHED",
    publishedAt: new Date(),
    seoTitle: "Technical SEO Audit Checklist | Ravan Studio",
    seoDescription: "Free downloadable-style SEO audit framework for builders and marketers.",
    difficulty: "Intermediate",
    audience: "Engineers, growth leads, and SEO specialists",
    keyTakeaways:
      "Crawl budget and indexation hygiene\nCore Web Vitals and INP\nStructured data validation\nInternal link depth",
    versionLabel: "v1.2",
    prerequisites: "Google Search Console access; basic HTML knowledge",
    featured: true,
    externalUrl: null,
    downloadUrl: null,
  },
  {
    title: "Content Brief Template for AI-Assisted Editorial",
    slug: "content-brief-template-ai-editorial",
    excerpt: "Ship consistent long-form articles with intent, outline, references, and QA baked in.",
    content:
      "<p>Align writers, strategists, and reviewers with a shared brief that captures search intent, topical depth, and differentiation.</p><p>Includes sections for audience, angle, outline, sources, and editorial rubric.</p>",
    category: "Content",
    assetType: "TEMPLATE",
    tags: JSON.stringify(["Content", "Template", "AI", "Editorial"]),
    authorName: "Ravan Studio",
    authorRole: "Editorial",
    coverImageUrl:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    readTimeMinutes: 12,
    status: "PUBLISHED",
    publishedAt: new Date(),
    seoTitle: "AI Editorial Content Brief Template",
    seoDescription: "Template for structured content briefs with AI collaboration guardrails.",
    difficulty: "Beginner",
    audience: "Content leads and copywriters",
    keyTakeaways:
      "Intent mapping\nOutline rubric\nCitation policy\nReview checklist",
    versionLabel: "v1.0",
    prerequisites: null,
    featured: true,
    externalUrl: null,
    downloadUrl: null,
  },
  {
    title: "Performance Budget Playbook",
    slug: "performance-budget-playbook",
    excerpt: "Set enforceable budgets for JS, images, and third parties before they erode UX.",
    content:
      "<p>Translate business goals into measurable performance contracts for design and engineering teams.</p><p>Covers RUM vs lab data, regression gates, and rollout strategies.</p>",
    category: "Performance",
    assetType: "GUIDE",
    tags: JSON.stringify(["Performance", "Web Vitals", "Engineering"]),
    authorName: "Ravan Studio",
    authorRole: "Engineering",
    coverImageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    readTimeMinutes: 14,
    status: "DRAFT",
    publishedAt: null,
    seoTitle: null,
    seoDescription: null,
    difficulty: "Advanced",
    audience: "Frontend engineers and tech leads",
    keyTakeaways: "Budget thresholds\nCI integration\nThird-party governance",
    versionLabel: "Draft",
    prerequisites: "Lighthouse / WebPageTest familiarity",
    featured: false,
    externalUrl: null,
    downloadUrl: null,
  },
];

function parseTagsJson(raw) {
  try {
    const p = JSON.parse(raw || "[]");
    return Array.isArray(p) ? p.filter(Boolean) : [];
  } catch {
    return [];
  }
}

function tagsToJson(commaOrJson) {
  const s = String(commaOrJson || "").trim();
  if (!s) return "[]";
  if (s.startsWith("[")) {
    return JSON.stringify(parseTagsJson(s));
  }
  const parts = s
    .split(/[,;\n]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  return JSON.stringify(parts);
}

/** Store CMS body as simple HTML derived from excerpt (admin no longer edits full body). */
function excerptToContentHtml(excerpt) {
  const t = String(excerpt || "").trim();
  if (!t) return "<p></p>";
  const esc = t
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  return `<p>${esc.replace(/\r\n|\n|\r/g, "<br />")}</p>`;
}

function toSlug(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function uniqueResourceSlug(desiredSlug, excludeId = null) {
  let slug = desiredSlug || "resource";
  let n = 1;
  while (true) {
    const found = await prisma.resource.findUnique({ where: { slug } });
    if (!found || (excludeId && found.id === excludeId)) return slug;
    n += 1;
    slug = `${desiredSlug || "resource"}-${n}`;
  }
}



function mapResourceDetail(r, options = {}) {
  const plain = { ...r };
  plain.tagsList = parseTagsJson(r.tags);
  plain.cover = r.coverImageUrl || defaultCover;
  if (options.previewContent) {
    plain.contentPreview =
      plain.content.slice(0, 400).replace(/<[^>]*>/g, " ") +
      (plain.content.length > 400 ? "…" : "");
  }
  return plain;
}

router.get("/", async (req, res) => {
  try {
    const pageSize = 6;
    const rawPage = Number.parseInt(req.query.page, 10);
    const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    const [allRows, publishedCount, draftCount, featuredCount] = await Promise.all([
      prisma.resource.findMany({ orderBy: { updatedAt: "desc" } }),
      prisma.resource.count({ where: { status: "PUBLISHED" } }),
      prisma.resource.count({ where: { status: "DRAFT" } }),
      prisma.resource.count({ where: { featured: true } }),
    ]);

    const totalResources = allRows.length;
    const totalPages = Math.max(1, Math.ceil(totalResources / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const skip = (safePage - 1) * pageSize;

    const rows = allRows.slice(skip, skip + pageSize);
    const resources = rows.map((r) => mapResourceDetail(r));
    const total = totalResources;
    const avgRead =
      total === 0
        ? 0
        : Math.round(
            allRows.reduce((s, x) => s + x.readTimeMinutes, 0) / total,
          );

    return res.render("resources", {
      pageTitle: "Resources Library",
      navigationItems: getNavigationItems("/resources", req.session.role),
      resources,
      stats: {
        total,
        published: publishedCount,
        drafts: draftCount,
        featured: featuredCount,
        avgReadTime: avgRead,
      },
      pagination: {
        currentPage: safePage,
        totalPages
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Failed to load resources.");
  }
});

router.get("/new", (req, res) => {
  return res.render("resource-form", {
    pageTitle: "New resource",
    navigationItems: getNavigationItems("/resources/new", req.session.role),
    resource: null,
    formAction: "/resources/new",
    submitLabel: "Publish resource",
  });
});

// GET view resource detail page
router.get("/:slug", async (req, res) => {
  try {
    const decodedSlug = decodeURIComponent(req.params.slug);
    const resource = await prisma.resource.findUnique({ where: { slug: decodedSlug } });
    if (!resource) {
      return res.status(404).render("error", { message: "Resource not found" });
    }
    return res.render("resource-detail", {
      pageTitle: resource.title,
      navigationItems: getNavigationItems("/resources", req.session.role),
      resource: mapResourceDetail(resource),
    });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Failed to load resource.");
  }
});

// GET edit resource form
router.get("/:slug/edit", async (req, res) => {
  try {
    const decodedSlug = decodeURIComponent(req.params.slug);
    const resource = await prisma.resource.findUnique({ where: { slug: decodedSlug } });
    if (!resource) {
      return res.status(404).render("error", { message: "Resource not found" });
    }
    return res.render("resource-form", {
      pageTitle: `Edit "${resource.title}"`,
      navigationItems: getNavigationItems("/resources", req.session.role),
      resource: mapResourceDetail(resource),
      formAction: `/resources/${resource.slug}/edit`,
      submitLabel: "Update resource",
    });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Failed to load resource.");
  }
});





function readBody(req, existing = null) {
  const b = req.body;
  const status = ["DRAFT", "SCHEDULED", "PUBLISHED"].includes(b.status) ? b.status : "DRAFT";

  let coverImageUrl = existing?.coverImageUrl || null;
  if (req.files && req.files.coverImage && req.files.coverImage.length > 0) {
    coverImageUrl = `/uploads/${req.files.coverImage[0].filename}`;
  }

  let pdfFileName = existing?.pdfFileName || null;
  if (req.files && req.files.pdfFile && req.files.pdfFile.length > 0) {
    pdfFileName = `${req.files.pdfFile[0].filename}`;
  }

  const excerpt = String(b.excerpt || "").trim();

  return {
    title: String(b.title || "").trim(),
    excerpt,
    category: String(b.category || "").trim(),
    assetType: String(b.assetType || "ARTICLE").trim() || "ARTICLE",
    tagsJson: tagsToJson(b.tags),
    coverImageUrl,
    pdfFileName,
    status,
  };
}

router.post("/new", (req, res, next) => {
  combinedUpload(req, res, (err) => {
    if (err) {
      console.error(err);
      return res.status(400).send(err.message || "File upload error.");
    }
    next();
  });
}, async (req, res) => {
  const d = readBody(req, null);
  if (!d.title || !d.excerpt || !d.category) {
    return res.status(400).send("Title, excerpt, and category are required.");
  }
  const contentHtml = excerptToContentHtml(d.excerpt);
  try {
    const slug = await uniqueResourceSlug(toSlug(d.title));
    const publishedAt = d.status === "DRAFT" ? null : new Date();

    await prisma.resource.create({
      data: {
        title: d.title,
        slug,
        excerpt: d.excerpt,
        content: contentHtml,
        category: d.category,
        assetType: d.assetType,
        tags: d.tagsJson,
        authorName: "Ravan Studio",
        authorRole: null,
        authorAvatarUrl: null,
        coverImageUrl: d.coverImageUrl,
        pdfFileName: d.pdfFileName,
        readTimeMinutes: 8,
        status: d.status,
        publishedAt,
        seoTitle: null,
        seoDescription: null,
        featured: false,
        difficulty: null,
        audience: null,
        keyTakeaways: null,
        versionLabel: null,
        prerequisites: null,
      },
    });
    return res.redirect("/resources");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Failed to create resource.");
  }
});

router.post("/:slug/edit", (req, res, next) => {
  combinedUpload(req, res, (err) => {
    if (err) {
      console.error(err);
      return res.status(400).send(err.message || "File upload error.");
    }
    next();
  });
}, async (req, res) => {
  const oldSlug = String(req.params.slug || "");
  try {
    const existing = await prisma.resource.findUnique({ where: { slug: oldSlug } });
    if (!existing) return res.status(404).send("Resource not found.");

    const merged = readBody(req, existing);
    if (!merged.title || !merged.excerpt || !merged.category) {
      return res.status(400).send("Title, excerpt, and category are required.");
    }

    const contentHtml = excerptToContentHtml(merged.excerpt);

    const publishedAt =
      merged.status === "DRAFT" ? null : existing.publishedAt || new Date();

    await prisma.resource.update({
      where: { id: existing.id },
      data: {
        title: merged.title,
        slug: existing.slug,
        excerpt: merged.excerpt,
        content: contentHtml,
        category: merged.category,
        assetType: merged.assetType,
        tags: merged.tagsJson,
        authorName: "Ravan Studio",
        authorRole: null,
        authorAvatarUrl: null,
        coverImageUrl: merged.coverImageUrl,
        pdfFileName: merged.pdfFileName,
        readTimeMinutes: existing.readTimeMinutes,
        status: merged.status,
        publishedAt,
        seoTitle: existing.seoTitle,
        seoDescription: existing.seoDescription,
        featured: existing.featured,
        difficulty: null,
        audience: null,
        keyTakeaways: null,
        versionLabel: null,
        prerequisites: null,
      },
    });
    return res.redirect("/resources");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Failed to update resource.");
  }
});

router.post("/:slug/delete", async (req, res) => {
  try {
    const decodedSlug = decodeURIComponent(req.params.slug);
    const existing = await prisma.resource.findUnique({ where: { slug: decodedSlug } });
    if (!existing) return res.status(404).send("Resource not found.");
    await prisma.resource.delete({ where: { id: existing.id } });
    return res.redirect("/resources");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Failed to delete resource.");
  }
});

module.exports = router;
