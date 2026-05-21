const express = require('express');
const multer = require('multer');
const path = require('path');

const prisma = require('../lib/prisma');
const { navigationItems } = require('../data/projects');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    // Only validate image fields
    const imageFields = ['coverImage', 'image2', 'image3', 'image4'];
    if (imageFields.includes(file.fieldname)) {
      // This is an image field, validate it's an image
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed'));
      }
    } else {
      // Non-image field, accept it (text fields, etc.)
      cb(null, true);
    }
  }
});

const multiImageUpload = upload.any();

const defaultCover =
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80';
const defaultAvatar =
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80';

function withBlogsNav(userRole) {
  const allItems = navigationItems.map((item) => ({
    ...item,
    active: item.href === '/blogs'
  }));
  
  // Filter navigation items based on user role
  if (userRole === 'EDITOR') {
    return allItems.filter(item => 
      item.href === '/dashboard' || 
      item.href === '/blogs' ||
      item.href === '/resources'
    );
  }
  
  // SUPER_ADMIN and ADMIN can access all pages
  return allItems;
}

function statusTone(status) {
  if (status === 'PUBLISHED') return 'published';
  if (status === 'SCHEDULED') return 'scheduled';
  return 'draft';
}

function formatDate(value) {
  if (!value) return 'Unscheduled';
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(value);
}

function parseTags(rawTags) {
  try {
    const parsed = JSON.parse(rawTags || '[]');
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch (_error) {
    return [];
  }
}

function getInitials(name) {
  if (!name || typeof name !== 'string') return 'NA';
  const parts = name.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return parts.map(part => part.substring(0, 1).toUpperCase()).join('').substring(0, 2);
}

function getAuthorAvatar(authorName, authorAvatarUrl) {
  // If author has a custom avatar URL, use it
  if (authorAvatarUrl && authorAvatarUrl !== defaultAvatar) {
    return authorAvatarUrl;
  }
  // Otherwise, return initials for fallback
  return null; // Will be handled in the view
}

router.get('/', async (req, res) => {
  try {
    const pageSize = 6;
    const rawPage = Number.parseInt(req.query.page, 10);
    const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    const totalBlogs = await prisma.blog.count();
    const totalPages = Math.max(1, Math.ceil(totalBlogs / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const skip = (safePage - 1) * pageSize;

    const blogs = await prisma.blog.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take: pageSize
    });

    const mapped = blogs.map((blog) => ({
      ...blog,
      tone: statusTone(blog.status),
      cover: blog.coverImageUrl || defaultCover,
      avatar: getAuthorAvatar(blog.authorName, blog.authorAvatarUrl),
      initials: getInitials(blog.authorName),
      publishedLabel: formatDate(blog.publishedAt),
      tagsList: parseTags(blog.tags)
    }));

    const stats = {
      total: totalBlogs,
      drafts: await prisma.blog.count({ where: { status: 'DRAFT' } }),
      published: await prisma.blog.count({ where: { status: 'PUBLISHED' } }),
      avgReadTime:
        totalBlogs > 0
          ? (
              (await prisma.blog.aggregate({
                _avg: { readTimeMinutes: true }
              }))._avg.readTimeMinutes || 0
            ).toFixed(1)
          : '0.0'
    };

    return res.render('blogs', {
      pageTitle: 'Blog Management',
      navigationItems: withBlogsNav(req.session.role),
      blogs: mapped,
      stats,
      pagination: {
        currentPage: safePage,
        totalPages
      }
    });
  } catch (error) {
    console.error('Failed to load blogs:', error);
    return res.status(500).send('Failed to load blogs.');
  }
});

router.get('/new', async (req, res) => {
  try {
    // Get all users for author dropdown
    const users = await prisma.admin.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return res.render('blog-new', {
      pageTitle: 'Create Blog Post',
      navigationItems: withBlogsNav(req.session.role),
      formAction: '/blogs/new',
      blog: {
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        tags: '[]',
        category: 'Technology',
        authorName: 'Ravan Studio'
      },
      users: users
    });
  } catch (error) {
    console.error('Failed to load users:', error);
    // Still render the page even if user fetch fails
    return res.render('blog-new', {
      pageTitle: 'Create Blog Post',
      navigationItems: withBlogsNav(req.session.role),
      formAction: '/blogs/new',
      blog: {
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        tags: '[]',
        category: 'Technology',
        authorName: 'Ravan Studio'
      },
      users: []
    });
  }
});

router.post('/new', multiImageUpload, async (req, res) => {
  try {
    const { title, slug, excerpt, authorName, status, tags, category } = req.body;
    
    if (!title || !excerpt || !authorName || !category) {
      return res.status(400).render('error', {
        pageTitle: 'Validation Error',
        message: 'Title, excerpt, category, and author name are required fields.',
        appName: req.app.locals.appName || 'Agency Backend',
        userRole: req.session ? req.session.role : null
      });
    }

    // Generate slug from title if not provided
    let finalSlug = slug;
    if (!finalSlug || finalSlug.trim() === '') {
      finalSlug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
    } else {
      // Clean and validate the provided slug
      finalSlug = slug.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      
      // Reject if slug contains URL patterns
      if (finalSlug.includes('http') || finalSlug.includes('//')) {
        return res.status(400).render('error', {
          pageTitle: 'Invalid Slug',
          message: 'Slug cannot contain URL patterns.',
          appName: req.app.locals.appName || 'Agency Backend',
          userRole: req.session ? req.session.role : null
        });
      }
    }

    // Ensure slug is not empty
    if (!finalSlug || finalSlug.trim() === '') {
      finalSlug = 'blog-' + Date.now();
    }
    
    // Check for slug uniqueness
    const existingBlog = await prisma.blog.findUnique({
      where: { slug: finalSlug }
    });
    
    if (existingBlog) {
      // If slug exists, append timestamp to make it unique
      finalSlug = finalSlug + '-' + Date.now();
    }

    // Handle image URLs
    let coverImageUrl = defaultCover;
    let image2Url = null;
    let image3Url = null;
    let image4Url = null;
    
    if (req.files && Array.isArray(req.files)) {
      req.files.forEach(file => {
        if (file.fieldname === 'coverImage') {
          coverImageUrl = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'image2') {
          image2Url = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'image3') {
          image3Url = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'image4') {
          image4Url = `/uploads/${file.filename}`;
        }
      });
    }

    // Combine the three content sections
    const section1 = req.body.contentSection1 || '';
    const section2 = req.body.contentSection2 || '';
    const section3 = req.body.contentSection3 || '';
    const combinedContent = `${section1}|||SECTION_BREAK|||${section2}|||SECTION_BREAK|||${section3}`;

    // Determine published date based on status
    const publishedAt = status === 'PUBLISHED' ? new Date() : null;

    const blog = await prisma.blog.create({
      data: {
        title,
        slug: finalSlug,
        excerpt,
        content: combinedContent || '',
        tags: tags || '[]',
        category: category || 'Technology',
        authorName,
        status: status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT',
        readTimeMinutes: 5,
        publishedAt: publishedAt,
        featured: req.body.featured === 'on' || req.body.featured === true,
        coverImageUrl: coverImageUrl,
        image2Url: image2Url,
        image3Url: image3Url,
        image4Url: image4Url
      }
    });

    res.redirect('/blogs');
  } catch (error) {
    console.error('Failed to create blog:', error);
    return res.status(500).render('error', {
      pageTitle: 'Create Error',
      message: 'Failed to create blog post. Please try again.',
      appName: req.app.locals.appName || 'Agency Backend',
      userRole: req.session ? req.session.role : null
    });
  }
});

router.get('/:slug/edit', async (req, res) => {
  try {
    const blog = await prisma.blog.findUnique({ where: { slug: req.params.slug } });
    if (!blog) return res.status(404).send('Blog not found.');

    return res.render('blog-new', {
      pageTitle: 'Edit Blog Post',
      navigationItems: withBlogsNav(req.session.role),
      formMode: 'edit',
      formAction: `/blogs/${blog.slug}/edit`,
      blog: {
        title: blog.title,
        slug: blog.slug,
        excerpt: blog.excerpt,
        content: blog.content,
        tags: blog.tags,
        authorName: blog.authorName
      },
      users: await prisma.admin.findMany({ orderBy: { createdAt: 'desc' } })
    });
  } catch (error) {
    console.error('Failed to load blog for edit:', error);
    return res.status(500).send('Failed to load blog for edit.');
  }
});

router.post('/:slug/edit', multiImageUpload, async (req, res) => {
  try {
    const { title, slug, excerpt, authorName, status, tags, category } = req.body;
    
    if (!title || !excerpt || !authorName || !category) {
      return res.status(400).render('error', {
        pageTitle: 'Validation Error',
        message: 'Title, excerpt, category, and author name are required fields.',
        appName: req.app.locals.appName || 'Agency Backend',
        userRole: req.session ? req.session.role : null
      });
    }

    // Validate and clean the slug
    let finalSlug = slug;
    if (!finalSlug || finalSlug.trim() === '') {
      finalSlug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
    } else {
      // Clean and validate the provided slug
      finalSlug = slug.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      
      // Reject if slug contains URL patterns
      if (finalSlug.includes('http') || finalSlug.includes('//')) {
        return res.status(400).render('error', {
          pageTitle: 'Invalid Slug',
          message: 'Slug cannot contain URL patterns.',
          appName: req.app.locals.appName || 'Agency Backend',
          userRole: req.session ? req.session.role : null
        });
      }
    }

    const decodedOriginalSlug = decodeURIComponent(req.params.slug);
    const existing = await prisma.blog.findUnique({ where: { slug: decodedOriginalSlug } });
    if (!existing) return res.status(404).send('Blog not found.');

    // Handle image URLs
    let coverImageUrl = existing.coverImageUrl;
    let image2Url = existing.image2Url;
    let image3Url = existing.image3Url;
    let image4Url = existing.image4Url;

    if (req.files && Array.isArray(req.files)) {
      req.files.forEach(file => {
        if (file.fieldname === 'coverImage') {
          coverImageUrl = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'image2') {
          image2Url = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'image3') {
          image3Url = `/uploads/${file.filename}`;
        } else if (file.fieldname === 'image4') {
          image4Url = `/uploads/${file.filename}`;
        }
      });
    }

    // Combine the three content sections
    const section1 = req.body.contentSection1 || '';
    const section2 = req.body.contentSection2 || '';
    const section3 = req.body.contentSection3 || '';
    const combinedContent = section1 || section2 || section3 
      ? `${section1}|||SECTION_BREAK|||${section2}|||SECTION_BREAK|||${section3}`
      : existing.content;

    // Determine published date based on status
    let publishedAt = existing.publishedAt;
    if (status === 'PUBLISHED' && !existing.publishedAt) {
      publishedAt = new Date();
    }

    const blog = await prisma.blog.update({
      where: { slug: decodedOriginalSlug },
      data: {
        title,
        slug: finalSlug,
        excerpt,
        content: combinedContent,
        tags: tags || existing.tags,
        category: category || existing.category,
        authorName,
        status: status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT',
        publishedAt: publishedAt,
        featured: req.body.featured === 'on' || req.body.featured === true,
        coverImageUrl: coverImageUrl,
        image2Url: image2Url,
        image3Url: image3Url,
        image4Url: image4Url
      }
    });

    res.redirect('/blogs');
  } catch (error) {
    console.error('Failed to update blog:', error);
    return res.status(500).render('error', {
      pageTitle: 'Update Error',
      message: 'Failed to update blog post. Please try again.',
      appName: req.app.locals.appName || 'Agency Backend',
      userRole: req.session ? req.session.role : null
    });
  }
});

router.post('/:slug/delete', async (req, res) => {
  try {
    // Decode the slug in case it contains special characters
    const decodedSlug = decodeURIComponent(req.params.slug);
    
    // If slug looks like a URL or invalid, return error
    if (decodedSlug.includes('http') || decodedSlug.includes('/')) {
      return res.status(400).render('error', {
        pageTitle: 'Invalid Blog Slug',
        message: 'The blog slug is invalid. Please contact administrator.',
        appName: req.app.locals.appName || 'Agency Backend',
        userRole: req.session ? req.session.role : null
      });
    }

    const existing = await prisma.blog.findUnique({ where: { slug: decodedSlug } });
    if (!existing) return res.status(404).render('error', {
      pageTitle: 'Blog Not Found',
      message: 'The blog post you are trying to delete does not exist.',
      appName: req.app.locals.appName || 'Agency Backend',
      userRole: req.session ? req.session.role : null
    });

    await prisma.blog.delete({ where: { slug: decodedSlug } });
    res.redirect('/blogs');
  } catch (error) {
    console.error('Failed to delete blog:', error);
    return res.status(500).render('error', {
      pageTitle: 'Delete Error',
      message: 'Failed to delete blog post. Please try again.',
      appName: req.app.locals.appName || 'Agency Backend',
      userRole: req.session ? req.session.role : null
    });
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const blog = await prisma.blog.findUnique({ where: { slug: req.params.slug } });
    if (!blog) return res.status(404).send('Blog not found.');

    return res.render('blog-detail', {
      pageTitle: 'Blog Editorial',
      navigationItems: withBlogsNav(req.session.role),
      blog: {
        ...blog,
        tone: statusTone(blog.status),
        cover: blog.coverImageUrl || defaultCover,
        avatar: getAuthorAvatar(blog.authorName, blog.authorAvatarUrl),
        initials: getInitials(blog.authorName),
        publishedLabel: formatDate(blog.publishedAt),
        tagsList: parseTags(blog.tags)
      }
    });
  } catch (error) {
    console.error('Failed to load blog detail:', error);
    return res.status(500).send('Failed to load blog detail.');
  }
});

module.exports = router;
