const express = require('express');
const prisma = require('../lib/prisma');
const { navigationItems } = require('../data/projects');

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

const defaultImage =
  'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80';

const seedServices = [
  {
    name: 'Web Design & Development',
    slug: 'web-design-development',
    excerpt: 'Responsive websites and custom apps built for enterprise-grade performance.',
    description:
      'High-end responsive websites and custom web applications tailored for enterprise performance.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgTh5MCL-cZqEBDbxXXxD5J0WAHK6t7LibdePIjjy84Mre59zWzjFh6R-Qxis24M1hgcoigYEviNssbLdMyNC5Lg-e1fOD31Wp2FD3OnZcJidl2hZfE7Gi_2jTYqm197RKCe8A9XuYSJhVRRNt-XFwYWCkagFZqMa3YHzoDeQf5A7M_6GM769vxrn-tksX0ngnSFI09aLo0O5MfLQudqpoFTb43UqBbUasYOjxiLJXDvkHHxWcUPKMVpFCVDLCIwrIzdT5-DtspV8',
    category: 'Core'
  },
  {
    name: 'UI/UX Design',
    slug: 'ui-ux-design',
    excerpt: 'Human-centered interfaces and journeys that improve product adoption.',
    description:
      'User-centric interface design and seamless experience architecture focused on conversion and empathy.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA4cJyaM26tvKFfjy0Aq3Rw-zR-OBBNeMLk5fA-xucY290WuCbT5Cm9uky1NMKATfV9ohgg6_pXAZ5jdjFZIFV3AsgLny71PHmZGb9dqgA0FpsFD4UwDYVPzxIUB4n4GVle-v6MDNvejvc8lgCiyoPgTRC8FqIHYXcF64oRpdNuBXbl_WlsHM_SAhnX61SZeoPfUs3vFXndQLiXpbXzzxSdZDuqrVLwN7bu1KuMhx0yuj9B9VBCFli75cH7CpCuuTw_B3y5mr7ArNc',
    category: 'Creative'
  },
  {
    name: 'Search Engine Optimization (SEO)',
    slug: 'seo',
    excerpt: 'Technical and content strategies that boost organic search visibility.',
    description:
      'Strategic visibility and organic growth optimization through technical audits and authoritative content.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAAiXDbR_15r-fsB-VtmAzGbGWNhv04jrHf_SXfBxdXzFStMeZAwyiX1NmbfVKSWKqkRSjB_H01YTWp7coX7e1ymq1IWLlG9st1KbED0sN3wKj5OenOpx_o3VdFOqJ6yZzWIALka14s0Fmy9-I09DZXTTfWRb6P6W9h3VdEJYZF7NaTw-BFweEzqF9goDi3XYjJOfw_CZk67tuQ16XlW1iYIPsh7WAj03v8ySQ-mx23pQhB0_ByhEbMFVT9XcWFGn7adMWL7SWJg1I',
    category: 'Growth'
  },
  {
    name: 'Domain & Web Hosting',
    slug: 'domain-web-hosting',
    excerpt: 'Reliable domain and hosting infrastructure with secure uptime.',
    description:
      'Secure, high-performance infrastructure and domain management with 99.9% uptime guarantees.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8hr32dLCZE6Jj-qt6IjSEatGZJn53uNgzva6Z4gI4EfK-4R_hSVY5zXHnIy-zFPNvmrd8g6L6wm-efLpSVbI_u8OfCHd1pjhvXCzQ2HI0qBY3FRhr0Q_zCC9SpzRS0-MwDOZc3GJrp8G2ZVRSRsj47H_f9_ZshXpTULaUxV_LgIv34h4gdPfHN7ZsVOLqCEdhh1ir1UtFzDoCAdQeelcyLlCjPLir6VEjQtXTy8unGNxdcQxyf1w7zMfc8gDuFqE_EpqmA80tNTs',
    category: 'Infrastructure'
  }
];

function withServicesNav() {
  return navigationItems.map((item) => ({
    ...item,
    active: item.href === '/services'
  }));
}

function toSlug(value = '') {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

async function uniqueServiceSlug(name) {
  const base = toSlug(name) || 'service';
  let slug = base;
  let n = 1;
  while (true) {
    const exists = await prisma.service.findUnique({ where: { slug } });
    if (!exists) return slug;
    n += 1;
    slug = `${base}-${n}`;
  }
}

async function ensureSeedServices() {
  const count = await prisma.service.count();
  if (count > 0) return;
  for (const service of seedServices) {
    await prisma.service.create({ data: service });
  }
}

router.get('/', async (req, res) => {
  try {
    const pageSize = 6;
    const rawPage = Number.parseInt(req.query.page, 10);
    const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    await ensureSeedServices();
    const allServices = await prisma.service.findMany({ orderBy: { createdAt: 'asc' } });

    const totalServices = allServices.length;
    const totalPages = Math.max(1, Math.ceil(totalServices / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const skip = (safePage - 1) * pageSize;

    const services = allServices.slice(skip, skip + pageSize);

    return res.render('services', {
      pageTitle: 'Service Inventory',
      navigationItems: getNavigationItems('/services', req.session.role),
      services: services.map((s) => ({ ...s, image: s.imageUrl || defaultImage })),
      pagination: {
        currentPage: safePage,
        totalPages
      }
    });
  } catch (error) {
    console.error('Failed to load services:', error);
    return res.status(500).send('Failed to load services.');
  }
});

router.get('/new', (req, res) => {
  return res.render('service-form', {
    pageTitle: 'Add Service',
    navigationItems: getNavigationItems('/services/new', req.session.role),
    service: null,
    formAction: '/services/new',
    submitLabel: 'Create Service'
  });
});

router.get('/:slug/edit', async (req, res) => {
  try {
    const service = await prisma.service.findUnique({ where: { slug: req.params.slug } });
    if (!service) return res.status(404).send('Service not found.');
    return res.render('service-form', {
      pageTitle: `Edit ${service.name}`,
      navigationItems: getNavigationItems('/services/edit', req.session.role),
      service,
      formAction: `/services/${service.slug}/edit`,
      submitLabel: 'Update Service'
    });
  } catch (error) {
    console.error('Failed to load service edit form:', error);
    return res.status(500).send('Failed to load service edit form.');
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const service = await prisma.service.findUnique({ where: { slug: req.params.slug } });
    if (!service) return res.status(404).send('Service not found.');
    return res.render('service-detail', {
      pageTitle: service.name,
      navigationItems: getNavigationItems('/services/detail', req.session.role),
      service: {
        ...service,
        image: service.imageUrl || defaultImage
      }
    });
  } catch (error) {
    console.error('Failed to load service detail:', error);
    return res.status(500).send('Failed to load service detail.');
  }
});

router.post('/new', async (req, res) => {
  const { name, imageUrl, excerpt, description } = req.body;
  if (!name || !excerpt || !description) {
    return res.status(400).send('Service name, excerpt, and detail are required.');
  }

  try {
    await prisma.service.create({
      data: {
        name: name.trim(),
        slug: await uniqueServiceSlug(name),
        excerpt: excerpt.trim(),
        description: description.trim(),
        imageUrl: imageUrl?.trim() || null
      }
    });
    return res.redirect('/services');
  } catch (error) {
    console.error('Failed to create service:', error);
    return res.status(500).send('Failed to create service.');
  }
});

router.post('/:slug/edit', async (req, res) => {
  const { name, imageUrl, excerpt, description } = req.body;
  if (!name || !excerpt || !description) {
    return res.status(400).send('Service name, excerpt, and detail are required.');
  }

  try {
    const existing = await prisma.service.findUnique({ where: { slug: req.params.slug } });
    if (!existing) return res.status(404).send('Service not found.');

    let nextSlug = existing.slug;
    const trimmedName = name.trim();
    if (trimmedName !== existing.name) {
      nextSlug = await uniqueServiceSlug(trimmedName);
    }

    await prisma.service.update({
      where: { slug: req.params.slug },
      data: {
        name: trimmedName,
        slug: nextSlug,
        excerpt: excerpt.trim(),
        description: description.trim(),
        imageUrl: imageUrl?.trim() || null
      }
    });

    return res.redirect('/services');
  } catch (error) {
    console.error('Failed to update service:', error);
    return res.status(500).send('Failed to update service.');
  }
});

module.exports = router;
