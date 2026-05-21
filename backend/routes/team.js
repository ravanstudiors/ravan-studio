const express = require('express');
const multer = require('multer');
const path = require('path');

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
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

const defaultImage = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80';

const seedTeamMembers = [
  {
    name: 'Julianne Smith',
    role: 'Lead Frontend Architect',
    bio: 'Spearheading our headless commerce initiatives with a focus on performant, high-conversion UI patterns and React ecosystems.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHLFL8CrXgYA7gQIFZWkfG_doTp1SAYVQOv8CiSVOdi7i5tuCfUqI7c8bAMkqiGrmnQYOClvV1p5bk3dysY0cDevwxTIzhcVd5VWad0erSQfkYzCD5kz2x75OJBC1-GQOXHFtdpgSMLgXAowJ4aK7p4NxTsRxYL129jMwrY153iVsXO4ioXppVAIqc32Q9b8VGwcUI4rYuMVzmi-CWLlsjfNXsUkwsu4pfgxB01ARRp_uiRxW1EYUmYt20b6ztSAHQxmgsW3LVg20',
    highlighted: true
  },
  {
    name: 'Marcus Reed',
    role: 'Senior Systems Engineer',
    bio: 'Architecting robust server-side infrastructures and API design, ensuring Sovereign\'s editorial tools are lightning-fast and secure.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDV--b_0YWKo9u_OlIHx0h4bN3ZaZiMlbH8RFgq9xCLW4qHqE52Hpm0-kgJBTiT6Nu-lsVfDmXj7Y1ZzCuNXFKvsXBdJO_VG8UY77PdIJjpsy0NMHdli6offye4X1Wfun_8vXl7JSke0XTW9VfLdestO7bCOZnAhgepscDapuRHqFOChdtf5QFRFBkzJGH-9s6_cq7WXkhH7XtKdJ67boDldENxvhbGDvGrEtm0BcI3KTZVzFDl1GMauberzV-Hm-eLAhh65xTfF58',
    highlighted: false
  },
  {
    name: 'Elena Vance',
    role: 'UX Strategy Lead',
    bio: 'Bridging the gap between editorial requirements and user experience through rigorous research and high-fidelity prototyping.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBYRtFxylwET_LMC2O25UAZG08jKnHuQPr3RTU3VZwFPz0S1DArXX41yZ21hqkyn7sCpnwaC81-E-j4UAvTfXKeN9Xzv_TZM4nomMWXFPx3NL2C0p1gznMzCUBT8rVly-Lhgh85iY_G4_MzssaVbDD6aB9fPiH5ErV7q3OW8RCBflnggzApkkjyipt4JFZtaUIwmoSMaAMJMjbXsR0lmcP0anUPLR-xr73WfHmlQO1H2YLmTweVS7yoqld_fABGTxkgs1leR3Z_TYE',
    highlighted: false
  },
  {
    name: 'Tobias Klein',
    role: 'Editorial Design Lead',
    bio: 'Expert in digital typography and grid systems, Tobias ensures every project maintains a high-end, sovereign aesthetic.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA_31ti5uFlgE5zsRSFz1h7aBTPbapDPLYNkelK7DA1Gaplwvkxhmze0xTtSKM_EiKtJ2LMF-2xzDfbPiYnfGMTQ0o9mL5USE374ajAsPo6ZynB21FV51T-68mE6dL9NDzoJ6sroC11M1Evt8kSk15owLAnUTp7yKNC5BzDucJnK-eF0lnXWUk-gG2R_Oaxr6HmC2OE9wTU5dW4CWkfd1MiBNPAmhrRx4H_3sNp1yAbJ_p7GRBl3mrv8rWRrDaih4zv4BC4rkRvvYc',
    highlighted: false
  },
  {
    name: 'Sarah Chen',
    role: 'DevOps Specialist',
    bio: 'Managing our CI/CD pipelines and cloud deployments with military precision and an unwavering focus on uptime.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIXK7lkz88QcmJFI2g8zo5oJkClmQhdArIPbtBpaaCgJSc4fHuL9fU8XmPsIJCG8oxnxncY6_6bkgTcK70qCgxn0EAkYOUkt-UKGP7eFwYAJ_XoMOyejy3_RhdfHBtEmOmJeSBnXqxCMlj2ZsNAIIRRu2XXNqexzglvQj5MwxJiShsjC6K5nreoMPLxQXRO-TRJymv9CIGpb2R2MZzGl9tou7WcT5yo1gLYVkGEuQHGuL15N7FnDH-in6RmYgtDUCAIe_gQLNblJY',
    highlighted: false
  }
];

function withTeamNav() {
  return navigationItems.map((item) => ({
    ...item,
    active: item.href === '/team'
  }));
}

async function ensureSeedTeamMembers() {
  // Auto-seeding disabled - comment out to prevent re-adding seed data
  // const count = await prisma.teamMember.count();
  // if (count > 0) return;
  // await prisma.teamMember.createMany({ data: seedTeamMembers });
}

function parseHighlighted(value) {
  return value === 'on' || value === 'true';
}

function mapMember(member) {
  return {
    ...member,
    image: member.imageUrl || defaultImage
  };
}

router.get('/', async (req, res) => {
  try {
    const pageSize = 6;
    const rawPage = Number.parseInt(req.query.page, 10);
    const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    await ensureSeedTeamMembers();
    const allMembers = await prisma.teamMember.findMany({
      orderBy: [{ highlighted: 'desc' }, { createdAt: 'asc' }]
    });

    const totalMembers = allMembers.length;
    const totalPages = Math.max(1, Math.ceil(totalMembers / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const skip = (safePage - 1) * pageSize;

    const members = allMembers.slice(skip, skip + pageSize);

    return res.render('team', {
      pageTitle: 'Team Collective',
      navigationItems: getNavigationItems('/team', req.session.role),
      teamMembers: members.map(mapMember),
      pagination: {
        currentPage: safePage,
        totalPages
      }
    });
  } catch (error) {
    console.error('Failed to load team members:', error);
    return res.status(500).send('Failed to load team members.');
  }
});

router.get('/new', (req, res) => {
  return res.render('team-form', {
    pageTitle: 'Add Team Member',
    navigationItems: getNavigationItems('/team/new', req.session.role),
    formMode: 'create',
    formAction: '/team/new',
    member: {
      name: '',
      role: '',
      bio: '',
      imageUrl: '',
      highlighted: false
    }
  });
});

router.post('/new', upload.single('profileImage'), async (req, res) => {
  console.log('Received form data:', req.body);
  console.log('Received file:', req.file);
  
  const { name, role, bio, highlighted } = req.body;
  
  // Check for empty strings as well as undefined/null
  if (!name || !role || !bio || name.trim() === '' || role.trim() === '' || bio.trim() === '') {
    console.log('Validation failed - name:', name, 'role:', role, 'bio:', bio);
    return res.status(400).send('Name, role, and bio are required.');
  }

  try {
    // Handle profile image URL
    let imageUrl = defaultImage;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
      console.log('Using uploaded image:', imageUrl);
    } else {
      console.log('No file uploaded, using default image');
    }

    await prisma.teamMember.create({
      data: {
        name: name.trim(),
        role: role.trim(),
        bio: bio.trim(),
        imageUrl: imageUrl,
        highlighted: parseHighlighted(highlighted)
      }
    });

    return res.redirect('/team');
  } catch (error) {
    console.error('Failed to create team member:', error);
    return res.status(500).send('Failed to create team member.');
  }
});

router.get('/:id/edit', async (req, res) => {
  try {
    const member = await prisma.teamMember.findUnique({
      where: { id: req.params.id }
    });

    if (!member) {
      return res.status(404).send('Team member not found.');
    }

    return res.render('team-form', {
      pageTitle: 'Edit Team Member',
      navigationItems: getNavigationItems('/team/edit', req.session.role),
      formMode: 'edit',
      formAction: `/team/${member.id}/edit`,
      member
    });
  } catch (error) {
    console.error('Failed to load team member:', error);
    return res.status(500).send('Failed to load team member.');
  }
});

router.post('/:id/edit', upload.single('profileImage'), async (req, res) => {
  const { name, role, bio, highlighted } = req.body;
  if (!name || !role || !bio) {
    return res.status(400).send('Name, role, and bio are required.');
  }

  try {
    const existing = await prisma.teamMember.findUnique({
      where: { id: req.params.id }
    });

    if (!existing) {
      return res.status(404).send('Team member not found.');
    }

    // Handle profile image URL
    let imageUrl = existing.imageUrl; // Keep existing image by default
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    await prisma.teamMember.update({
      where: { id: req.params.id },
      data: {
        name: name.trim(),
        role: role.trim(),
        bio: bio.trim(),
        imageUrl: imageUrl,
        highlighted: parseHighlighted(highlighted)
      }
    });

    return res.redirect('/team');
  } catch (error) {
    console.error('Failed to update team member:', error);
    return res.status(500).send('Failed to update team member.');
  }
});

router.post('/:id/delete', async (req, res) => {
  try {
    const existing = await prisma.teamMember.findUnique({
      where: { id: req.params.id }
    });

    if (!existing) {
      return res.status(404).send('Team member not found.');
    }

    await prisma.teamMember.delete({
      where: { id: req.params.id }
    });

    return res.redirect('/team');
  } catch (error) {
    console.error('Failed to delete team member:', error);
    return res.status(500).send('Failed to delete team member.');
  }
});

router.get('/invite', (req, res) => {
  return res.redirect('/team/new');
});

module.exports = router;
