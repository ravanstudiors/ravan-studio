const express = require('express');

const prisma = require('../lib/prisma');
const { navigationItems, tabs, seedProjects } = require('../data/projects');

// Helper for role-based navigation filtering
const getNavigationItems = (currentPath, userRole) => {
  const allItems = navigationItems.map(item => ({
    ...item,
    active: item.href === currentPath
  }));
  
  // Filter navigation items based on user role
  if (userRole === 'EDITOR') {
    // Editors can only access blog-related pages
    return allItems.filter(item => 
      item.href === '/dashboard' || 
      item.href === '/blogs'
    );
  }
  
  // SUPER_ADMIN and ADMIN can access all pages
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

function mapDbProjectToView(project) {
  const statusConfig = statusMap[project.status] || statusMap.IN_PROGRESS;

  return {
    category: project.category,
    title: project.title,
    slug: project.slug,
    status: statusConfig.label,
    statusTone: statusConfig.tone,
    accentTone: project.accentTone || statusConfig.accent,
    image: project.imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    description: project.description || undefined,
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
    category: project.category,
    status: project.status,
    image: project.imageUrl || '',
    tags: normalizeTags(project.tags).join(', '),
    description: project.description || '',
    metaTitle: '',
    metaDescription: '',
    ogImage: ''
  };
}

async function ensureSeedProjects() {
  const count = await prisma.project.count();
  if (count > 0) {
    return;
  }

  for (const item of seedProjects) {
    const statusEntry = Object.entries(statusMap).find(([, config]) => config.label === item.status);
    const statusKey = statusEntry ? statusEntry[0] : 'IN_PROGRESS';

    await prisma.project.create({
      data: {
        category: item.category,
        title: item.title,
        slug: await generateUniqueSlug(item.title),
        status: statusKey,
        description: item.description || null,
        imageUrl: item.image || null,
        accentTone: item.accentTone || 'secondary',
        tags: JSON.stringify(item.tags || [])
      }
    });
  }
}

router.get('/', async (req, res) => {
  try {
    await ensureSeedProjects();

    const dbProjects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    });
    const allProjects = dbProjects.map(mapDbProjectToView);
    const featuredProjects = dbProjects.filter(p => p.status === 'LIVE').map(mapDbProjectToView);
    const archivedProjects = dbProjects.filter(p => p.status === 'ARCHIVED').map(mapDbProjectToView);

    // Determine active tab from query param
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
    navigationItems: getNavigationItems('/projects/new', req.session.role),
    project: {
      title: '',
      category: '',
      status: 'LIVE',
      image: '',
      tags: '',
      description: '',
      metaTitle: '',
      metaDescription: '',
      ogImage: ''
    },
    statusOptions: [
      { value: 'LIVE', label: 'Live' },
      { value: 'IN_PROGRESS', label: 'In Progress' },
      { value: 'STALLED', label: 'Stalled' }
    ]
  });
});

router.post('/new', async (req, res) => {
  const {
    title,
    category,
    status,
    image,
    tags,
    description
  } = req.body;

  if (!title || !category) {
    return res.status(400).send('Title and category are required.');
  }

  const selectedStatus = statusMap[status] ? status : 'IN_PROGRESS';
  const parsedTags = String(tags || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  try {
    await prisma.project.create({
      data: {
        category: category.trim(),
        title: title.trim(),
        slug: await generateUniqueSlug(title),
        status: selectedStatus,
        description: description?.trim() || null,
        imageUrl: image?.trim() || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        accentTone: selectedStatus === 'LIVE' ? 'secondary' : 'muted',
        tags: JSON.stringify(parsedTags.length ? parsedTags : ['Web Development'])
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
    const project = await prisma.project.findUnique({
      where: { slug: req.params.slug }
    });

    if (!project) {
      return res.status(404).send('Project not found.');
    }

    return res.render('project-form', {
      pageTitle: 'Edit Project',
      formMode: 'edit',
      formAction: `/projects/${project.slug}/edit`,
      navigationItems,
      project: projectToFormData(project),
      statusOptions: [
        { value: 'LIVE', label: 'Live' },
        { value: 'IN_PROGRESS', label: 'In Progress' },
        { value: 'STALLED', label: 'Stalled' }
      ]
    });
  } catch (error) {
    console.error('Failed to load project for edit:', error);
    return res.status(500).send('Failed to load project.');
  }
});

router.post('/:slug/edit', async (req, res) => {
  const {
    title,
    category,
    status,
    image,
    tags,
    description
  } = req.body;

  if (!title || !category) {
    return res.status(400).send('Title and category are required.');
  }

  try {
    const existingProject = await prisma.project.findUnique({
      where: { slug: req.params.slug }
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

    await prisma.project.update({
      where: { id: existingProject.id },
      data: {
        category: category.trim(),
        title: title.trim(),
        slug,
        status: selectedStatus,
        description: description?.trim() || null,
        imageUrl: image?.trim() || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        accentTone: selectedStatus === 'LIVE' ? 'secondary' : 'muted',
        tags: JSON.stringify(parsedTags.length ? parsedTags : ['Web Development'])
      }
    });

    return res.redirect('/projects');
  } catch (error) {
    console.error('Failed to update project:', error);
    return res.status(500).send('Failed to update project.');
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { slug: req.params.slug }
    });

    if (!project) {
      return res.status(404).send('Project not found.');
    }

    const viewProject = mapDbProjectToView(project);
    
    res.render('project-detail', {
      pageTitle: project.title,
      project: viewProject,
      navigationItems
    });
  } catch (error) {
    console.error('Failed to load project detail:', error);
    return res.status(500).send('Failed to load project.');
  }
});

router.post('/:slug/delete', async (req, res) => {
  try {
    const existingProject = await prisma.project.findUnique({
      where: { slug: req.params.slug }
    });

    if (!existingProject) {
      return res.status(404).send('Project not found.');
    }

    // Soft delete: set status to ARCHIVED
    await prisma.project.update({
      where: { id: existingProject.id },
      data: { status: 'ARCHIVED' }
    });
    return res.redirect('/projects');
  } catch (error) {
    console.error('Failed to delete project:', error);
    return res.status(500).send('Failed to delete project.');
  }
});

module.exports = router;
