const express = require('express');
const path = require('path');
const multer = require('multer');

const prisma = require('../lib/prisma');
const { navigationItems, tabs } = require('../data/projects');
const {
  ALLOWED_PROJECT_CATEGORIES,
  normalizeCategory
} = require('../constants/projectCategories');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename(req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const imageFields = ['coverImage', 'image2', 'image3', 'image4', 'image5', 'image6'];

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (imageFields.includes(file.fieldname)) {
      if (file.mimetype.startsWith('image/')) cb(null, true);
      else cb(new Error('Only image files are allowed'));
    } else cb(null, true);
  }
});

const projectImageUpload = upload.any();

const defaultProjectImage =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';

// Helper for role-based navigation filtering
const getNavigationItems = (currentPath, userRole) => {
  const allItems = navigationItems.map(item => ({
    ...item,
    active: item.href === currentPath
  }));

  if (userRole === 'EDITOR') {
    return allItems.filter(
      item => item.href === '/dashboard' || item.href === '/blogs'
    );
  }

  return allItems;
};

const router = express.Router();

const statusMap = {
  LIVE: { label: 'Live', tone: 'live', accent: 'secondary' },
  IN_PROGRESS: { label: 'In Progress', tone: 'progress', accent: 'muted' },
  STALLED: { label: 'Stalled', tone: 'stalled', accent: 'muted' },
  ARCHIVED: { label: 'Archived', tone: 'progress', accent: 'muted' }
};

function toSlug(value = '') {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function normalizeTags(rawTags) {
  try {
    const parsed = JSON.parse(rawTags);
    if (Array.isArray(parsed)) {
      return parsed.filter(Boolean);
    }
  } catch (_error) {
    return String(rawTags || '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
}

function stripHtml(html) {
  if (!html) return '';
  return String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function mapDbProjectToView(project) {
  const statusConfig = statusMap[project.status] || statusMap.IN_PROGRESS;
  const introPlain = stripHtml(project.introduction || '');

  return {
    category: project.category,
    title: project.title,
    slug: project.slug,
    status: statusConfig.label,
    statusTone: statusConfig.tone,
    accentTone: project.accentTone || statusConfig.accent,
    image: project.imageUrl || defaultProjectImage,
    description: introPlain ? introPlain.slice(0, 500) : undefined,
    introduction: project.introduction,
    challengeApproach: project.challengeApproach,
    solution: project.solution,
    outcome: project.outcome,
    image2Url: project.image2Url,
    image3Url: project.image3Url,
    image4Url: project.image4Url,
    image5Url: project.image5Url,
    image6Url: project.image6Url,
    projectUrl: project.projectUrl || '',
    tags: normalizeTags(project.tags)
  };
}

async function generateUniqueSlug(baseTitle) {
  const baseSlug = toSlug(baseTitle) || 'project';
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const exists = await prisma.project.findUnique({ where: { slug } });
    if (!exists) {
      return slug;
    }

    counter += 1;
    slug = `${baseSlug}-${counter}`;
  }
}

async function generateUniqueSlugForUpdate(baseTitle, projectId) {
  const baseSlug = toSlug(baseTitle) || 'project';
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const exists = await prisma.project.findFirst({
      where: {
        slug,
        NOT: { id: projectId }
      }
    });

    if (!exists) {
      return slug;
    }

    counter += 1;
    slug = `${baseSlug}-${counter}`;
  }
}

function projectToFormData(project) {
  return {
    title: project.title,
    category: normalizeCategory(project.category),
    status: project.status,
    image: project.imageUrl || '',
    image2: project.image2Url || '',
    image3: project.image3Url || '',
    image4: project.image4Url || '',
    image5: project.image5Url || '',
    image6: project.image6Url || '',
    tags: normalizeTags(project.tags).join(', '),
    introduction: project.introduction || '',
    challengeApproach: project.challengeApproach || '',
    solution: project.solution || '',
    outcome: project.outcome || '',
    projectUrl: project.projectUrl || ''
  };
}

function applyUploadedImages(req, defaults) {
  const next = { ...defaults };
  if (!req.files || !Array.isArray(req.files)) {
    return next;
  }

  req.files.forEach((file) => {
    const urlPath = `/uploads/${file.filename}`;
    switch (file.fieldname) {
      case 'coverImage':
        next.imageUrl = urlPath;
        break;
      case 'image2':
        next.image2Url = urlPath;
        break;
      case 'image3':
        next.image3Url = urlPath;
        break;
      case 'image4':
        next.image4Url = urlPath;
        break;
      case 'image5':
        next.image5Url = urlPath;
        break;
      case 'image6':
        next.image6Url = urlPath;
        break;
      default:
        break;
    }
  });

  return next;
}

router.get('/', async (req, res) => {
  try {
    const dbProjects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    });
    const allProjects = dbProjects.map(mapDbProjectToView);
    const featuredProjects = dbProjects
      .filter(p => p.status === 'LIVE')
      .map(mapDbProjectToView);
    const archivedProjects = dbProjects
      .filter(p => p.status === 'ARCHIVED')
      .map(mapDbProjectToView);

    const url = require('url');
    const activeTab = (url.parse(req.url, true).query.tab || 'All Projects');

    res.render('projects', {
      pageTitle: 'Project Command',
      projects: allProjects,
      featuredProjects,
      archivedProjects,
      tabs,
      navigationItems: getNavigationItems('/projects', req.session.role),
      activeTab
    });
  } catch (error) {
    console.error('Failed to load projects:', error);
    res.status(500).send('Failed to load projects.');
  }
});

router.get('/new', (req, res) => {
  res.render('project-form', {
    pageTitle: 'Create New Project',
    formMode: 'create',
    formAction: '/projects/new',
    navigationItems: getNavigationItems('/projects', req.session.role),
    project: {
      title: '',
      category: 'Design',
      status: 'IN_PROGRESS',
      image: '',
      image2: '',
      image3: '',
      image4: '',
      image5: '',
      image6: '',
      tags: '',
      introduction: '',
      challengeApproach: '',
      solution: '',
      outcome: '',
      projectUrl: ''
    },
    statusOptions: [
      { value: 'LIVE', label: 'Live' },
      { value: 'IN_PROGRESS', label: 'In Progress' },
      { value: 'STALLED', label: 'Stalled' },
      { value: 'ARCHIVED', label: 'Archived' }
    ],
    categoryOptions: ALLOWED_PROJECT_CATEGORIES
  });
});

router.post('/new', projectImageUpload, async (req, res) => {
  const { title, category, status, tags, introduction, challengeApproach, solution, outcome, projectUrl } =
    req.body;

  if (!title || !category) {
    return res.status(400).send('Title and category are required.');
  }

  const urlTrimmed = projectUrl?.trim() || '';
  const selectedStatus = statusMap[status] ? status : 'IN_PROGRESS';
  const parsedTags = String(tags || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  const images = applyUploadedImages(req, {
    imageUrl: defaultProjectImage,
    image2Url: null,
    image3Url: null,
    image4Url: null,
    image5Url: null,
    image6Url: null
  });

  try {
    await prisma.project.create({
      data: {
        category: normalizeCategory(category),
        title: title.trim(),
        slug: await generateUniqueSlug(title),
        status: selectedStatus,
        projectUrl: urlTrimmed || null,
        introduction: introduction?.trim() || null,
        challengeApproach: challengeApproach?.trim() || null,
        solution: solution?.trim() || null,
        outcome: outcome?.trim() || null,
        imageUrl: images.imageUrl,
        image2Url: images.image2Url,
        image3Url: images.image3Url,
        image4Url: images.image4Url,
        image5Url: images.image5Url,
        image6Url: images.image6Url,
        accentTone: selectedStatus === 'LIVE' ? 'secondary' : 'muted',
        tags: JSON.stringify(parsedTags)
      }
    });

    return res.redirect('/projects');
  } catch (error) {
    console.error('Failed to create project:', error);
    return res.status(500).send('Failed to create project.');
  }
});

router.get('/:slug/edit', async (req, res) => {
  try {
    const decodedSlug = decodeURIComponent(req.params.slug);
    const project = await prisma.project.findUnique({
      where: { slug: decodedSlug }
    });

    if (!project) {
      return res.status(404).send('Project not found.');
    }

    return res.render('project-form', {
      pageTitle: 'Edit Project',
      formMode: 'edit',
      formAction: `/projects/${encodeURIComponent(project.slug)}/edit`,
      navigationItems: getNavigationItems('/projects', req.session.role),
      project: projectToFormData(project),
      statusOptions: [
        { value: 'LIVE', label: 'Live' },
        { value: 'IN_PROGRESS', label: 'In Progress' },
        { value: 'STALLED', label: 'Stalled' },
        { value: 'ARCHIVED', label: 'Archived' }
      ],
      categoryOptions: ALLOWED_PROJECT_CATEGORIES
    });
  } catch (error) {
    console.error('Failed to load project for edit:', error);
    return res.status(500).send('Failed to load project.');
  }
});

router.post('/:slug/edit', projectImageUpload, async (req, res) => {
  const { title, category, status, tags, introduction, challengeApproach, solution, outcome, projectUrl } =
    req.body;

  if (!title || !category) {
    return res.status(400).send('Title and category are required.');
  }

  const urlTrimmed = projectUrl?.trim() || '';

  try {
    const decodedSlug = decodeURIComponent(req.params.slug);
    const existingProject = await prisma.project.findUnique({
      where: { slug: decodedSlug }
    });

    if (!existingProject) {
      return res.status(404).send('Project not found.');
    }

    const selectedStatus = statusMap[status] ? status : 'IN_PROGRESS';
    const parsedTags = String(tags || '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    const slug = await generateUniqueSlugForUpdate(title, existingProject.id);

    const images = applyUploadedImages(req, {
      imageUrl: existingProject.imageUrl || defaultProjectImage,
      image2Url: existingProject.image2Url,
      image3Url: existingProject.image3Url,
      image4Url: existingProject.image4Url,
      image5Url: existingProject.image5Url,
      image6Url: existingProject.image6Url
    });

    await prisma.project.update({
      where: { id: existingProject.id },
      data: {
        category: normalizeCategory(category),
        title: title.trim(),
        slug,
        status: selectedStatus,
        projectUrl: urlTrimmed || null,
        introduction: introduction?.trim() || null,
        challengeApproach: challengeApproach?.trim() || null,
        solution: solution?.trim() || null,
        outcome: outcome?.trim() || null,
        imageUrl: images.imageUrl,
        image2Url: images.image2Url,
        image3Url: images.image3Url,
        image4Url: images.image4Url,
        image5Url: images.image5Url,
        image6Url: images.image6Url,
        accentTone: selectedStatus === 'LIVE' ? 'secondary' : 'muted',
        tags: JSON.stringify(parsedTags)
      }
    });

    return res.redirect('/projects');
  } catch (error) {
    console.error('Failed to update project:', error);
    return res.status(500).send('Failed to update project.');
  }
});

router.post('/:slug/delete', async (req, res) => {
  try {
    const decodedSlug = decodeURIComponent(req.params.slug);
    const existingProject = await prisma.project.findUnique({
      where: { slug: decodedSlug }
    });

    if (!existingProject) {
      return res.status(404).send('Project not found.');
    }

    await prisma.project.delete({
      where: { id: existingProject.id }
    });
    return res.redirect('/projects');
  } catch (error) {
    console.error('Failed to delete project:', error);
    return res.status(500).send('Failed to delete project.');
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const decodedSlug = decodeURIComponent(req.params.slug);
    const project = await prisma.project.findUnique({
      where: { slug: decodedSlug }
    });

    if (!project) {
      return res.status(404).send('Project not found.');
    }

    const viewProject = mapDbProjectToView(project);

    res.render('project-detail', {
      pageTitle: project.title,
      project: viewProject,
      navigationItems: getNavigationItems('/projects', req.session.role)
    });
  } catch (error) {
    console.error('Failed to load project detail:', error);
    return res.status(500).send('Failed to load project.');
  }
});

module.exports = router;
