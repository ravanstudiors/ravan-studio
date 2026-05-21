const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

// Prisma requires DATABASE_URL before any route module instantiates the client
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:./dev.db';
}

const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const cors = require('cors');

// Route Imports
const projectRoutes = require('./routes/projects');
const teamRoutes = require('./routes/team');
const blogRoutes = require('./routes/blogs');
const serviceRoutes = require('./routes/services');
const authRoutes = require('./routes/auth'); 
const clientRoutes = require('./routes/clients');
const resourceRoutes = require('./routes/resources');
const profileRoutes = require('./routes/profile');
const { postPublicContact } = require('./routes/contactPublic');

// Data and DB Imports
const { navigationItems } = require('./data/projects');
const prisma = require('./lib/prisma');


const app = express();
const port = process.env.PORT || 3002;

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

/** Dev browsers on Windows often use [::1]; those origins were missing from the static list and CORS blocked fetch(). */
function isLikelyLocalDevBrowserOrigin(origin) {
  if (!origin) return true;
  try {
    const { protocol, hostname } = new URL(origin);
    if (protocol !== 'http:' && protocol !== 'https:') return false;
    const h = hostname.toLowerCase();
    return (
      h === 'localhost' ||
      h === '127.0.0.1' ||
      h === '[::1]' ||
      h === '::1'
    );
  } catch {
    return false;
  }
}

// CORS Configuration for frontend API calls
const relaxLocalOrigins =
  process.env.CORS_RELAX_LOCAL === '1' ||
  process.env.NODE_ENV !== 'production';

app.use(cors({
  origin: function(origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:3002',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:3001',
      'http://127.0.0.1:3002',
      process.env.FRONTEND_URL
    ].filter(Boolean);

    if (relaxLocalOrigins && isLikelyLocalDevBrowserOrigin(origin)) {
      return callback(null, true);
    }

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 1. Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, 
    maxAge: 24 * 60 * 60 * 1000 
  }
}));

// 2. Global User Middleware
// This automatically injects user data into ALL EJS views
app.use(async (req, res, next) => {
  res.locals.appName = 'Ravan Studio';
  res.locals.appTagline = '';
  
  if (req.session && req.session.adminId) {
    try {
      const admin = await prisma.admin.findUnique({
        where: { id: req.session.adminId }
      });
      res.locals.admin = admin;
      res.locals.userRole = req.session.role;
    } catch (error) {
      console.error("Global Middleware Error:", error);
      res.locals.admin = null;
      res.locals.userRole = null;
    }
  } else {
    res.locals.admin = null;
    res.locals.userRole = null;
  }
  next();
});

// Helper for navigation with role-based filtering
const withDashboardNav = (role) => {
  const allItems = navigationItems.map(item => ({
    ...item,
    active: item.href === '/dashboard'
  }));
  
  // Filter navigation items based on user role
  if (role === 'EDITOR') {
    // Editors: blog + resources library (no dashboard)
    return allItems.filter(item => 
      item.href === '/blogs' || item.href === '/resources'
    );
  }
  
  // SUPER_ADMIN and ADMIN can access all pages
  return allItems;
};

// Helper for role-based navigation filtering
const getNavigationItems = (currentPath, userRole) => {
  const allItems = navigationItems.map(item => ({
    ...item,
    active: item.href === currentPath
  }));
  
  // Filter navigation items based on user role
  if (userRole === 'EDITOR') {
    // Editors can access blog-related pages and Resources
    return allItems.filter(item => 
      item.href === '/dashboard' || 
      item.href === '/blogs' ||
      item.href === '/resources'
    );
  }
  
  // SUPER_ADMIN and ADMIN can access all pages
  return allItems;
};

// Auth Guard Middleware
function requireAuth(req, res, next) {
  if (req.session && req.session.adminId) {
    next();
  } else {
    res.redirect('/auth/login'); // Pointing to the common auth path
  }
}

// Role Authorization Middleware
function authorize(roles = []) {
  return (req, res, next) => {
    if (!req.session.role || !roles.includes(req.session.role)) {
      return res.status(403).render('error', {
        pageTitle: 'Forbidden',
        message: 'You do not have permission to access this resource.',
        appName: req.app.locals.appName || 'Agency Backend',
        userRole: req.session ? req.session.role : null
      });
    }
    next();
  };
}

// Routes
// Using the imported authRoutes constant
app.use('/auth', authRoutes); 
app.use('/blogs', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN', 'EDITOR']), blogRoutes);
app.use('/profile', requireAuth, profileRoutes);

// Admin and Super Admin only areas
app.use('/projects', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN']), projectRoutes);
app.use('/team', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN']), teamRoutes);
app.use('/services', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN']), serviceRoutes);
app.use('/resources', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN', 'EDITOR']), resourceRoutes);
app.use('/clients', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN']), clientRoutes);

// Serve uploaded images specifically
app.get('/uploads/:filename', (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, 'public', 'uploads', filename);
  
  // Check if file exists
  if (require('fs').existsSync(filePath)) {
    // Set proper content type based on file extension
    const ext = path.extname(filename).toLowerCase();
    const contentType = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp',
      '.jfif': 'image/jpeg'
    }[ext] || 'application/octet-stream';
    
    res.setHeader('Content-Type', contentType);
    res.sendFile(filePath);
  } else {
    res.status(404).send('Image not found');
  }
});

// Public API endpoint for published blogs (no auth required)
app.get('/api/blogs', async (req, res) => {
  try {
    const pageSize = parseInt(req.query.pageSize) || 8;
    const rawPage = Number.parseInt(req.query.page, 10);
    const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
    const category = req.query.category || '';

    // Build where clause for published blogs only
    const whereClause = { status: 'PUBLISHED' };
    if (category && category !== 'all' && category !== '') {
      whereClause.category = category;
    }

    const totalBlogs = await prisma.blog.count({ where: whereClause });
    const totalPages = Math.max(1, Math.ceil(totalBlogs / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const skip = (safePage - 1) * pageSize;

    const blogs = await prisma.blog.findMany({
      where: whereClause,
      orderBy: [
        { featured: 'desc' },    // Featured blogs first
        { publishedAt: 'desc' }  // Then by published date
      ],
      skip,
      take: pageSize
    });

    // Map to frontend format
    const defaultCover = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80';
    const defaultAvatar = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80';

    function formatDate(value) {
      if (!value) return 'Unscheduled';
      return new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(value);
    }

    const mapped = blogs.map((blog) => ({
      id: blog.id,
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      category: blog.category,
      author: blog.authorName,
      date: formatDate(blog.publishedAt),
      img: blog.coverImageUrl && blog.coverImageUrl.startsWith('/uploads') 
        ? `${req.protocol}://${req.get('host')}${blog.coverImageUrl}` 
        : blog.coverImageUrl || defaultCover,
      avatar: blog.authorAvatarUrl || defaultAvatar,
      linkPost: `/blog-details?slug=${blog.slug}`,
      linkAuthor: '/team-details',
      image2: blog.image2Url && blog.image2Url.startsWith('/uploads')
        ? `${req.protocol}://${req.get('host')}${blog.image2Url}`
        : blog.image2Url,
      image3: blog.image3Url && blog.image3Url.startsWith('/uploads')
        ? `${req.protocol}://${req.get('host')}${blog.image3Url}`
        : blog.image3Url,
      image4: blog.image4Url && blog.image4Url.startsWith('/uploads')
        ? `${req.protocol}://${req.get('host')}${blog.image4Url}`
        : blog.image4Url
    }));

    return res.json({
      success: true,
      blogs: mapped,
      pagination: {
        currentPage: safePage,
        totalPages,
        pageSize
      }
    });
  } catch (error) {
    console.error('Failed to fetch blogs:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch blogs' });
  }
});

// Get single blog by slug (public endpoint)
app.get('/api/blogs/:slug', async (req, res) => {
  try {
    const blog = await prisma.blog.findUnique({
      where: { slug: req.params.slug }
    });

    if (!blog || blog.status !== 'PUBLISHED') {
      return res.status(404).json({ success: false, error: 'Blog not found' });
    }

    const defaultCover = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80';

    function formatDate(value) {
      if (!value) return 'Unscheduled';
      return new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(value);
    }

    const mapped = {
      id: blog.id,
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      author: blog.authorName,
      date: formatDate(blog.publishedAt),
      img: blog.coverImageUrl && blog.coverImageUrl.startsWith('/uploads') 
        ? `${req.protocol}://${req.get('host')}${blog.coverImageUrl}` 
        : blog.coverImageUrl || defaultCover,
      authorAvatarUrl: blog.authorAvatarUrl && blog.authorAvatarUrl.startsWith('/uploads')
        ? `${req.protocol}://${req.get('host')}${blog.authorAvatarUrl}`
        : blog.authorAvatarUrl || null,
      image2: blog.image2Url && blog.image2Url.startsWith('/uploads')
        ? `${req.protocol}://${req.get('host')}${blog.image2Url}`
        : blog.image2Url,
      image3: blog.image3Url && blog.image3Url.startsWith('/uploads')
        ? `${req.protocol}://${req.get('host')}${blog.image3Url}`
        : blog.image3Url,
      image4: blog.image4Url && blog.image4Url.startsWith('/uploads')
        ? `${req.protocol}://${req.get('host')}${blog.image4Url}`
        : blog.image4Url
    };

    return res.json({ success: true, blog: mapped });
  } catch (error) {
    console.error('Failed to fetch blog:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch blog' });
  }
});

function absPublicAssetUrl(req, pathOrUrl) {
  if (!pathOrUrl) return null;
  if (pathOrUrl.startsWith('http')) return pathOrUrl;
  if (pathOrUrl.startsWith('/uploads')) {
    return `${req.protocol}://${req.get('host')}${pathOrUrl}`;
  }
  return pathOrUrl;
}

function parseProjectTagsJson(rawTags) {
  try {
    const parsed = JSON.parse(rawTags || '[]');
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch (_error) {
    return [];
  }
}

function plainTextFromHtml(html) {
  if (!html) return '';
  return String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Public portfolio list (LIVE projects only)
app.get('/api/projects', async (req, res) => {
  try {
    const defaultCover =
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';

    const projects = await prisma.project.findMany({
      where: { status: 'LIVE' },
      orderBy: { createdAt: 'desc' }
    });

    const mapped = projects.map((p) => {
      const img = p.imageUrl
        ? absPublicAssetUrl(req, p.imageUrl)
        : defaultCover;

      const introPlain = plainTextFromHtml(p.introduction);
      const description = introPlain.slice(0, 220) || '';

      return {
        slug: p.slug,
        title: p.title,
        category: p.category,
        description: introPlain || '',
        featured: !!p.featured,
        tags: parseProjectTagsJson(p.tags),
        img
      };
    });

    return res.json({ success: true, projects: mapped });
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch projects' });
  }
});

// Single project for public portfolio detail
app.get('/api/projects/:slug', async (req, res) => {
  try {
    const slug = decodeURIComponent(req.params.slug);
    const defaultCover =
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';

    const p = await prisma.project.findUnique({ where: { slug } });

    if (!p || p.status !== 'LIVE') {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }

    const mapped = {
      slug: p.slug,
      title: p.title,
      category: p.category,
      description: plainTextFromHtml(p.introduction).slice(0, 220),
      projectUrl: p.projectUrl || '',
      introduction: p.introduction || '',
      challengeApproach: p.challengeApproach || '',
      solution: p.solution || '',
      outcome: p.outcome || '',
      featured: !!p.featured,
      tags: parseProjectTagsJson(p.tags),
      imageUrl: absPublicAssetUrl(req, p.imageUrl) || defaultCover,
      image2: absPublicAssetUrl(req, p.image2Url),
      image3: absPublicAssetUrl(req, p.image3Url),
      image4: absPublicAssetUrl(req, p.image4Url),
      image5: absPublicAssetUrl(req, p.image5Url),
      image6: absPublicAssetUrl(req, p.image6Url)
    };

    return res.json({ success: true, project: mapped });
  } catch (error) {
    console.error('Failed to fetch project:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch project' });
  }
});

// Get predefined blog categories for filtering (public endpoint)
app.get('/api/blog-categories', async (req, res) => {
  try {
    // Return the predefined categories from the blog form
    const predefinedCategories = ['Technology', 'Design', 'Marketing', 'Business', 'Development'];
    
    return res.json({ success: true, categories: predefinedCategories });
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch categories' });
  }
});

// Published resources library (marketing site)
app.get('/api/resources', async (req, res) => {
  try {
    const defaultCover =
      'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80';
    const rows = await prisma.resource.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }, { updatedAt: 'desc' }]
    });
    const resources = rows.map((r) => ({
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      category: r.category,
      assetType: r.assetType,
      readTimeMinutes: r.readTimeMinutes,
      featured: !!r.featured,
      tags: parseProjectTagsJson(r.tags),
      coverImageUrl: absPublicAssetUrl(req, r.coverImageUrl) || defaultCover,
      hasPdf: !!r.pdfFileName,
      publishedAt: r.publishedAt ? r.publishedAt.toISOString() : null,
      seoTitle: r.seoTitle,
      seoDescription: r.seoDescription
    }));
    return res.json({ success: true, resources });
  } catch (error) {
    console.error('Failed to fetch resources:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch resources', resources: [] });
  }
});

app.get('/api/resources/:slug', async (req, res) => {
  try {
    const defaultCover =
      'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80';
    const slug = decodeURIComponent(req.params.slug);
    const r = await prisma.resource.findUnique({ where: { slug } });
    if (!r || r.status !== 'PUBLISHED') {
      return res.status(404).json({ success: false, error: 'Resource not found' });
    }
    const resource = {
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      content: r.content,
      category: r.category,
      assetType: r.assetType,
      readTimeMinutes: r.readTimeMinutes,
      featured: !!r.featured,
      tags: parseProjectTagsJson(r.tags),
      authorName: r.authorName,
      authorRole: r.authorRole || null,
      authorAvatarUrl: absPublicAssetUrl(req, r.authorAvatarUrl),
      coverImageUrl: absPublicAssetUrl(req, r.coverImageUrl) || defaultCover,
      hasPdf: !!r.pdfFileName,
      publishedAt: r.publishedAt ? r.publishedAt.toISOString() : null,
      seoTitle: r.seoTitle,
      seoDescription: r.seoDescription,
      difficulty: r.difficulty,
      audience: r.audience,
      keyTakeaways: r.keyTakeaways,
      prerequisites: r.prerequisites,
      versionLabel: r.versionLabel
    };
    return res.json({ success: true, resource });
  } catch (error) {
    console.error('Failed to fetch resource:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch resource' });
  }
});

// Direct PDF download endpoint
app.get('/api/resources/:slug/download-pdf', async (req, res) => {
  try {
    const fs = require('fs');
    const path = require('path');

    const slug = decodeURIComponent(String(req.params.slug || '').trim());
    if (!slug) {
      return res.status(400).json({ success: false, message: 'Invalid resource slug.' });
    }

    const resource = await prisma.resource.findUnique({ where: { slug } });
    
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    if (resource.status !== 'PUBLISHED') {
      return res.status(404).json({ success: false, message: 'Resource is not published.' });
    }

    if (!resource.pdfFileName) {
      return res.status(404).json({ success: false, message: 'PDF file not available for this resource.' });
    }

    const filePath = path.join(__dirname, 'public', 'uploads', resource.pdfFileName);
    
    if (!fs.existsSync(filePath)) {
      console.error(`PDF file not found at path: ${filePath}`);
      return res.status(404).json({ success: false, message: 'PDF file not found on server.' });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(resource.title)}.pdf"`);
    return res.sendFile(filePath, (err) => {
      if (err && !res.headersSent) {
        console.error('Error sending file:', err);
        res.status(500).json({ success: false, message: 'Failed to download PDF file.' });
      }
    });
  } catch (error) {
    console.error('Download PDF error:', error);
    if (!res.headersSent) {
      return res.status(500).json({ success: false, message: 'Internal server error.' });
    }
  }
});

// Save email download to database
app.post('/api/resources/:slug/save-download-email', async (req, res) => {
  try {
    const slug = decodeURIComponent(String(req.params.slug || '').trim());
    const rawEmail = req.body?.email;
    const email =
      typeof rawEmail === 'string'
        ? rawEmail.trim().toLowerCase()
        : String(rawEmail || '')
            .trim()
            .toLowerCase();

    if (!slug || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'A valid email address and resource slug are required.',
      });
    }

    const resource = await prisma.resource.findUnique({ where: { slug } });
    if (!resource || resource.status !== 'PUBLISHED') {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    // Save email download to database
    await prisma.savedEmailDownload.create({
      data: {
        email,
        resourceName: resource.title,
        resourceSlug: resource.slug,
      },
    });

    return res.status(200).json({
      success: true,
      message: `Email saved. Download will be processed.`,
    });
  } catch (error) {
    console.error('Failed to save email download:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again shortly.',
    });
  }
});

// Public contact form → ClientSubmission (+ optional SMTP notifications)
app.post('/api/contact', postPublicContact);

app.get('/dashboard', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN']), async (req, res) => {
  try {
    const [
      projectCount,
      blogCount,
      teamCount,
      serviceCount,
      resourceCount,
      formsSubmittedCount,
      recentSubmissions,
      velocityProjectsRaw,
      draftBlogsCount
    ] = await Promise.all([
      prisma.project.count(),
      prisma.blog.count(),
      prisma.teamMember.count(),
      prisma.service.count(),
      prisma.resource.count(),
      prisma.clientSubmission.count(),
      prisma.clientSubmission.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: { id: true, name: true, subject: true, createdAt: true }
      }),
      prisma.project.findMany({
        orderBy: { updatedAt: 'desc' },
        take: 10,
        select: {
          title: true,
          slug: true,
          category: true,
          tags: true,
          status: true,
          featured: true,
          updatedAt: true
        }
      }),
      prisma.blog.count({ where: { status: 'DRAFT' } })
    ]);

    const nowMs = Date.now();
    function formatRelative(date) {
      const d = date instanceof Date ? date : new Date(date);
      const sec = Math.floor((nowMs - d.getTime()) / 1000);
      if (sec < 60) return 'Just now';
      if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
      if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
      const days = Math.floor(sec / 86400);
      if (days === 1) return 'Yesterday';
      if (days < 7) return `${days}d ago`;
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    }

    function initialsFromName(name) {
      const parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      }
      return (parts[0] || '?').slice(0, 2).toUpperCase();
    }

    function parseTagsSnippet(tagsJson, max = 3) {
      try {
        const t = JSON.parse(tagsJson);
        if (Array.isArray(t) && t.length) {
          return t.filter(Boolean).slice(0, max).join(' · ');
        }
      } catch (_e) {
        /* ignore */
      }
      return '';
    }

    const projectStatusUi = {
      LIVE: { label: 'Live', chip: 'bg-emerald-600/10 text-emerald-800' },
      IN_PROGRESS: { label: 'In Progress', chip: 'bg-primary/10 text-primary' },
      STALLED: { label: 'Stalled', chip: 'bg-amber-500/15 text-amber-900' },
      ARCHIVED: { label: 'Archived', chip: 'bg-surface-container-highest text-on-surface-variant' }
    };

    function completionFromStatus(status) {
      switch (status) {
        case 'LIVE':
          return 100;
        case 'IN_PROGRESS':
          return 55;
        case 'STALLED':
          return 30;
        case 'ARCHIVED':
          return 100;
        default:
          return 50;
      }
    }

    const leadAvatarTones = [
      'bg-primary/10 text-primary',
      'bg-secondary/10 text-secondary',
      'bg-tertiary-container/10 text-tertiary'
    ];

    const recentLeads = recentSubmissions.map((s, i) => ({
      href: `/clients/submissions/${s.id}`,
      initials: initialsFromName(s.name),
      avatarTone: leadAvatarTones[i % leadAvatarTones.length],
      name: s.name,
      line: s.subject,
      when: formatRelative(s.createdAt)
    }));

    const velocityProjects = velocityProjectsRaw.map((p) => {
      const ui = projectStatusUi[p.status] || projectStatusUi.IN_PROGRESS;
      const tagLine = parseTagsSnippet(p.tags);
      const subtitle = tagLine ? `${p.category} · ${tagLine}` : p.category;
      return {
        title: p.title,
        editHref: `/projects/${encodeURIComponent(p.slug)}/edit`,
        subtitle,
        tagsDisplay: tagLine || '—',
        statusLabel: ui.label,
        statusChip: ui.chip,
        updated: p.updatedAt.toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        featured: p.featured,
        completion: completionFromStatus(p.status)
      };
    });

    const formsBarPct =
      formsSubmittedCount === 0
        ? 0
        : Math.max(8, Math.min(100, Math.round((formsSubmittedCount / 50) * 100)));

    res.locals.pageTitle = 'Dashboard';
    res.locals.navigationItems = withDashboardNav(req.session.role);
    res.locals.counts = {
      projects: projectCount,
      blogs: blogCount,
      team: teamCount,
      services: serviceCount,
      resources: resourceCount
    };
    res.locals.formsSubmittedCount = formsSubmittedCount;
    res.locals.formsBarPct = formsBarPct;
    res.locals.recentLeads = recentLeads;
    res.locals.velocityProjects = velocityProjects;
    res.locals.draftBlogsCount = draftBlogsCount;

    return res.render('dashboard');
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).send('Failed to load dashboard.');
  }
});

app.get('/settings', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN']), async (req, res) => {
  try {
    // For now, we'll use a simple object to store settings
    // In a real application, you might want to store these in a database
    const settings = {
      adminEmail: process.env.ADMIN_EMAIL || '',
      timezone: process.env.TIMEZONE || 'UTC',
      socialLinks: {
        website: process.env.WEBSITE_URL || '',
        facebook: process.env.FACEBOOK_URL || '',
        linkedin: process.env.LINKEDIN_URL || '',
        instagram: process.env.INSTAGRAM_URL || ''
      },
      notificationsEnabled: process.env.NOTIFICATIONS_ENABLED === 'true'
    };

    res.render('settings', {
      pageTitle: 'Settings',
      navigationItems: getNavigationItems('/settings', req.session.role),
      settings: settings
    });
  } catch (error) {
    console.error('Settings error:', error);
    res.status(500).send('Failed to load settings.');
  }
});

app.post('/settings', requireAuth, authorize(['SUPER_ADMIN', 'ADMIN']), async (req, res) => {
  try {
    const { adminEmail, timezone, website, facebook, linkedin, instagram, notificationsEnabled } = req.body;
    
    // In a real application, you would save these to a database
    // For now, we'll just redirect back with a success message
    // You could also store these in environment variables or a settings file
    
    console.log('Settings updated:', {
      adminEmail,
      timezone,
      socialLinks: { website, facebook, linkedin, instagram },
      notificationsEnabled: notificationsEnabled === 'on'
    });
    
    // Redirect back to settings with a success indicator
    res.redirect('/settings?success=true');
  } catch (error) {
    console.error('Settings update error:', error);
    res.status(500).send('Failed to update settings.');
  }
});

// Root redirect - handle role-based routing
app.get('/', (req, res) => {
  if (req.session && req.session.role === 'EDITOR') {
    res.redirect('/blogs');
  } else {
    res.redirect('/dashboard');
  }
});

// --- ERROR HANDLING ---
app.use((req, res) => {
  res.status(404).render('error', {
    pageTitle: '404 - Not Found',
    message: 'The page you are looking for does not exist.',
    appName: req.app.locals.appName || 'Agency Backend',
    userRole: req.session ? req.session.role : null
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});