const express = require('express');

const prisma = require('../lib/prisma');
const { navigationItems } = require('../data/projects');
const { sendContactNotification, sendWelcomeEmail } = require('../lib/emailService');
const { handleEmailWebhook } = require('../lib/simpleEmailWebhook');
const { importEmailManually } = require('../lib/manualEmailImport');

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

const adminEmail = 'somayayousufi24@gmail.com';

const seedThreads = [
  {
    name: 'Elena Rodriguez',
    email: 'elena.rod@fintech-inc.com',
    company: 'Fintech Inc.',
    role: 'Product Lead',
    subject: 'Proposal for Fintech App Phase II',
    preview:
      'Hi Editorial Team, I was really impressed with the latest case study you published regarding the sovereign design approach...',
    timeLabel: '2:45 PM',
    receivedAtLabel: 'Oct 24, 2023, 2:45 PM',
    status: 'ACTIVE THREAD',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAGiNbVECzKMMSpRQ9D5gTPkC98bop4TnQH5sjy2d6w_8TnQL-VNrZaF6T1xCjD6qQrz9OngMe9_PUX0F8UkoriW2SWkUrOhThhuspU5dfVDExXB6EMcM3D1JxmbC8BKBMqyxh-FzDyE8_0T4Yo-pcOt_doYV6d1S9aatbWZOuWITvLLL04sVyAfPDg_qbok2X-LpdbyShrTx6qpLg0YyC4Ji7R-pAwkfuemtP1O3Ubfcw9QrF4wIa3GzZ-kHpIsofFx2AAhwI_C7w',
    excerpt:
      'We are looking for an agency that can help us pivot our current mobile banking experience into something more premium and curated.',
    body: [
      'Hi Editorial Team,',
      'I was really impressed with the latest case study you published regarding the sovereign design approach. We are looking for an agency that can help us pivot our current mobile banking experience into something more premium and curated.',
      'We have a rough brief ready for Phase II. Would you be available for a discovery call this Thursday at 2 PM PST?',
      'Looking forward to hearing from you,'
    ],
    archived: false,
    deleted: false
  },
  {
    name: 'Marcus Thorne',
    email: 'marcus@thorne-holdings.com',
    company: 'Thorne Holdings',
    role: 'Operations Director',
    subject: 'Re: Maintenance Contract',
    preview:
      'The update looks great. Just one small thing on the login monitoring side before we renew the contract...',
    timeLabel: '5h ago',
    receivedAtLabel: 'Oct 27, 2023, 9:10 AM',
    status: 'FOLLOW UP',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    excerpt:
      'The update looks great. Just one small thing on the login monitoring side before we renew the contract.',
    body: [
      'Hello team,',
      'The update looks great. Just one small thing on the login monitoring side before we renew the contract.',
      'Can you confirm whether failed login alerts can be forwarded to two separate department emails?',
      'Best,',
      'Marcus'
    ],
    archived: false,
    deleted: false
  },
  {
    name: 'Sarah Chen',
    email: 's.grant@creative-studio.io',
    company: 'Creative Studio',
    role: 'Brand Lead',
    subject: 'Brand Identity Scope',
    preview:
      'Can we schedule a call to talk through the branding phase and review the initial style references?',
    timeLabel: 'Yesterday',
    receivedAtLabel: 'Oct 26, 2023, 4:35 PM',
    status: 'PENDING REVIEW',
    avatarUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    excerpt:
      'Can we schedule a call to talk through the branding phase and review the initial style references?',
    body: [
      'Hi there,',
      'Can we schedule a call to talk through the branding phase and review the initial style references?',
      'Our team is available Friday afternoon if that works for your side.',
      'Thanks,',
      'Sarah'
    ],
    archived: false,
    deleted: false
  },
  {
    name: 'Julian Voss',
    email: 'voss@green-tech.de',
    company: 'Green Tech',
    role: 'Founder',
    subject: 'Sustainable Web Solutions',
    preview:
      'We are looking to migrate our current Shopify store into a lighter, more sustainable storefront experience...',
    timeLabel: 'Oct 23',
    receivedAtLabel: 'Oct 23, 2023, 11:20 AM',
    status: 'DISCOVERY',
    avatarUrl:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    excerpt:
      'We are looking to migrate our current Shopify store into a lighter, more sustainable storefront experience.',
    body: [
      'Hi Sovereign team,',
      'We are looking to migrate our current Shopify store into a lighter, more sustainable storefront experience.',
      'Could you share what a typical engagement timeline looks like for a project of this size?',
      'Regards,',
      'Julian'
    ],
    archived: false,
    deleted: false
  }
];

const seedSubmissions = [
  {
    name: 'David Miller',
    email: 'david.m@nexus-corp.net',
    subject: 'E-commerce Integration Inquiry',
    phone: '+1 (555) 902-1134',
    status: 'NEW',
    message:
      'We need help connecting our storefront, inventory sync, and CRM into one consistent workflow before Q1.',
    submittedAtLabel: 'Today, 11:14 AM'
  },
  {
    name: 'Sophia Grant',
    email: 's.grant@creative-studio.io',
    subject: 'Partnership Opportunity',
    phone: '+1 (555) 441-2290',
    status: 'READ',
    message:
      'We would like to explore a design and development partnership for a set of client launches in the next quarter.',
    submittedAtLabel: 'Yesterday, 3:42 PM'
  },
  {
    name: 'Julian Voss',
    email: 'voss@green-tech.de',
    subject: 'Sustainable Web Solutions',
    phone: '+49 30 123456',
    status: 'READ',
    message:
      'Our company is searching for a team that can redesign our digital presence around sustainability goals and performance.',
    submittedAtLabel: 'Oct 23, 9:08 AM'
  }
];

function withClientsNav() {
  return navigationItems.map((item) => ({
    ...item,
    active: item.href === '/clients'
  }));
}

function splitBodyParagraphs(body) {
  // Seed body is stored as a newline separated string.
  return String(body || '')
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);
}

function threadToView(thread) {
  return {
    id: thread.id,
    name: thread.name,
    email: thread.email,
    company: thread.company,
    role: thread.role,
    subject: thread.subject,
    preview: thread.preview,
    excerpt: thread.excerpt,
    avatar: thread.avatarUrl,
    timeLabel: thread.timeLabel,
    receivedAtLabel: thread.receivedAtLabel,
    status: thread.status,
    body: splitBodyParagraphs(thread.body)
  };
}

function toGmailComposeUrl({ to = '', subject = '', body = '', cc = '' }) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
    su: subject,
    body
  });

  if (cc) {
    params.set('cc', cc);
  }

  return `https://mail.google.com/mail/?${params.toString()}`;
}

async function ensureSeedClients() {
  const [threadsCount, submissionsCount] = await Promise.all([
    prisma.clientThread.count(),
    prisma.clientSubmission.count()
  ]);

  if (threadsCount === 0) {
    await prisma.clientThread.createMany({
      data: seedThreads.map((t) => ({
        name: t.name,
        email: t.email,
        company: t.company,
        role: t.role,
        subject: t.subject,
        preview: t.preview,
        excerpt: t.excerpt,
        avatarUrl: t.avatarUrl,
        timeLabel: t.timeLabel,
        receivedAtLabel: t.receivedAtLabel,
        status: t.status,
        // Store as paragraph blocks.
        body: t.body.join('\n\n'),
        archived: t.archived,
        deleted: t.deleted
      }))
    });
  }

  if (submissionsCount === 0) {
    await prisma.clientSubmission.createMany({
      data: seedSubmissions
    });
  }
}

async function renderClientsPage(req, res) {
  await ensureSeedClients();

  const composeOpen = req.query.compose === '1';
  const selectedThreadId = String(req.query.email || '').trim();
  const selectedSubmissionId = String(req.query.submission || '').trim();

  const [threads, selectedThread, selectedSubmission] = await Promise.all([
    prisma.clientThread.findMany({
      where: { archived: false, deleted: false },
      orderBy: { createdAt: 'desc' }
    }),
    selectedThreadId
      ? prisma.clientThread.findUnique({
          where: { id: selectedThreadId }
        })
      : Promise.resolve(null),
    selectedSubmissionId
      ? prisma.clientSubmission.findUnique({
          where: { id: selectedSubmissionId }
        })
      : Promise.resolve(null)
  ]);

  const selectedThreadView = selectedThread && !selectedThread.archived && !selectedThread.deleted
    ? threadToView(selectedThread)
    : threads[0]
      ? threadToView(threads[0])
      : null;

  return res.render('clients', {
    pageTitle: 'Clients',
    navigationItems: getNavigationItems('/clients', req.session.role),
    adminEmail,
    emailThreads: threads.map(threadToView),
    selectedThread: selectedThreadView,
    formSubmissions: undefined, // set below for exact shape
    selectedSubmission: selectedSubmission
      ? {
          id: selectedSubmission.id,
          name: selectedSubmission.name,
          email: selectedSubmission.email,
          subject: selectedSubmission.subject,
          phone: selectedSubmission.phone,
          status: selectedSubmission.status,
          message: selectedSubmission.message,
          submittedAtLabel: selectedSubmission.submittedAtLabel
        }
      : null,
    composeOpen,
    composeDraft: {
      to: req.query.to || '',
      subject: req.query.subject || '',
      body: req.query.body || ''
    }
  });
}

router.get('/', async (req, res) => {
  try {
    // Render uses submissions too; fetch them here.
    await ensureSeedClients();
    const selectedSubmission = req.query.submission
      ? await prisma.clientSubmission.findUnique({ where: { id: String(req.query.submission) } })
      : null;
    const submissions = await prisma.clientSubmission.findMany({ orderBy: { createdAt: 'desc' } });

    const composeOpen = req.query.compose === '1';
    const selectedThreadId = String(req.query.email || '').trim();

    const threads = await prisma.clientThread.findMany({
      where: { archived: false, deleted: false },
      orderBy: { createdAt: 'desc' }
    });

    const selectedThread = selectedThreadId
      ? await prisma.clientThread.findUnique({ where: { id: selectedThreadId } })
      : null;

    const selectedThreadView =
      selectedThread && !selectedThread.archived && !selectedThread.deleted
        ? threadToView(selectedThread)
        : threads[0]
          ? threadToView(threads[0])
          : null;

    const submissionsView = submissions.map((s) => ({
      id: s.id,
      name: s.name,
      email: s.email,
      subject: s.subject,
      phone: s.phone,
      status: s.status,
      message: s.message,
      submittedAtLabel: s.submittedAtLabel
    }));

    const selectedSubmissionView = selectedSubmission
      ? {
          id: selectedSubmission.id,
          name: selectedSubmission.name,
          email: selectedSubmission.email,
          subject: selectedSubmission.subject,
          phone: selectedSubmission.phone,
          status: selectedSubmission.status,
          message: selectedSubmission.message,
          submittedAtLabel: selectedSubmission.submittedAtLabel
        }
      : null;

    return res.render('clients', {
      pageTitle: 'Clients',
      navigationItems: getNavigationItems('/clients', req.session.role),
      adminEmail,
      emailThreads: threads.map(threadToView),
      selectedThread: selectedThreadView,
      formSubmissions: submissionsView,
      selectedSubmission: selectedSubmissionView,
      composeOpen,
      composeDraft: {
        to: req.query.to || '',
        subject: req.query.subject || '',
        body: req.query.body || ''
      }
    });
  } catch (error) {
    console.error('Failed to load clients:', error);
    return res.status(500).send('Failed to load clients.');
  }
});

router.get('/export', async (req, res) => {
  const [threads, submissions] = await Promise.all([
    prisma.clientThread.findMany({
      where: { archived: false, deleted: false },
      orderBy: { createdAt: 'desc' }
    }),
    prisma.clientSubmission.findMany({ orderBy: { createdAt: 'desc' } })
  ]);

  const rows = [
    ['Type', 'Name', 'Email', 'Subject', 'Phone', 'Status'],
    ...threads.map((thread) => ['Email', thread.name, thread.email, thread.subject, '', thread.status]),
    ...submissions.map((submission) => [
      'Form Submission',
      submission.name,
      submission.email,
      submission.subject,
      submission.phone,
      submission.status
    ])
  ];

  const csv = rows
    .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="client-communications-report.csv"');
  return res.send(csv);
});

router.post('/compose', (req, res) => {
  const { to, subject, body } = req.body;
  return res.redirect(
    toGmailComposeUrl({
      to: String(to || '').trim(),
      subject: String(subject || '').trim(),
      body: String(body || '').trim(),
      cc: adminEmail
    })
  );
});

router.post('/reply', async (req, res) => {
  const thread = await prisma.clientThread.findUnique({ where: { id: String(req.body.threadId || '') } });
  if (!thread) return res.status(404).send('Email thread not found.');

  const replyBody = String(req.body.replyBody || '').trim();
  const originalBodyParagraphs = splitBodyParagraphs(thread.body);
  const quotedOriginal = [
    '',
    '--- Original message ---',
    ...originalBodyParagraphs,
    '',
    `${thread.name} | ${thread.role || ''} | ${thread.company || ''}`.trim()
  ].join('\n');

  return res.redirect(
    toGmailComposeUrl({
      to: thread.email,
      subject: String(thread.subject).toLowerCase().startsWith('re:')
        ? thread.subject
        : `Re: ${thread.subject}`,
      body: `${replyBody}\n${quotedOriginal}`.trim(),
      cc: adminEmail
    })
  );
});

router.post('/emails/:id/archive', async (req, res) => {
  const id = String(req.params.id || '');
  await prisma.clientThread.update({ where: { id }, data: { archived: true } });
  return res.redirect('/clients');
});

router.post('/emails/:id/delete', async (req, res) => {
  const id = String(req.params.id || '');
  await prisma.clientThread.update({ where: { id }, data: { deleted: true } });
  return res.redirect('/clients');
});

router.post('/submissions/:id/read', async (req, res) => {
  const id = String(req.params.id || '');
  await prisma.clientSubmission.update({ where: { id }, data: { status: 'READ' } });
  return res.redirect(`/clients?submission=${encodeURIComponent(id)}`);
});

// Handle new contact form submissions with dynamic email
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, company, service, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and message are required fields.' 
      });
    }

    // Create contact submission record
    const submission = await prisma.clientSubmission.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim(),
        phone: phone ? String(phone).trim() : null,
        company: company ? String(company).trim() : null,
        service: service ? String(service).trim() : null,
        message: String(message).trim(),
        status: 'NEW',
        submittedAtLabel: new Date().toLocaleString()
      }
    });

    // Send email notification to admin
    const emailResult = await sendContactNotification({
      name: String(name).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : null,
      company: company ? String(company).trim() : null,
      service: service ? String(service).trim() : null,
      message: String(message).trim()
    });

    // Send welcome email to client
    await sendWelcomeEmail(String(email).trim(), String(name).trim());

    if (emailResult.success) {
      return res.json({ 
        success: true, 
        message: 'Contact form submitted successfully! We will get back to you soon.',
        submissionId: submission.id
      });
    } else {
      return res.status(500).json({ 
        success: false, 
        message: 'Form submitted but email notification failed. Please contact us directly.',
        error: emailResult.error
      });
    }

  } catch (error) {
    console.error('Contact form submission error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Failed to submit contact form. Please try again.' 
    });
  }
});

// Public webhook endpoint for email forwarding (Hostinger compatible) - no auth required
router.post('/webhook/email', async (req, res) => {
  try {
    // Handle different email forwarding formats
    const emailData = {
      from: req.body.from || req.headers['x-email-from'],
      subject: req.body.subject || req.headers['x-email-subject'],
      text: req.body.text || req.body.message || req.body.content,
      html: req.body.html,
      date: req.body.date || new Date()
    };
    
    const result = await handleEmailWebhook(prisma, emailData);
    
    if (result.success) {
      return res.json({ 
        success: true, 
        message: 'Email processed successfully',
        threadId: result.threadId
      });
    } else {
      return res.status(500).json({ 
        success: false, 
        message: 'Failed to process email',
        error: result.error
      });
    }

  } catch (error) {
    console.error('Email webhook error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Failed to process email' 
    });
  }
});

// Manual email import endpoint (for when forwarding doesn't work)
router.post('/import-email', async (req, res) => {
  try {
    const { from, subject, text, html } = req.body;
    
    if (!from || !subject) {
      return res.status(400).json({ 
        success: false, 
        message: 'From and subject are required fields' 
      });
    }
    
    const result = await importEmailManually(prisma, {
      from,
      subject,
      text: text || '',
      html: html || '',
      date: new Date()
    });
    
    if (result.success) {
      return res.json({ 
        success: true, 
        message: 'Email imported successfully',
        threadId: result.threadId
      });
    } else {
      return res.status(500).json({ 
        success: false, 
        message: 'Failed to import email',
        error: result.error
      });
    }
    
  } catch (error) {
    console.error('Manual email import error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Failed to import email' 
    });
  }
});

module.exports = router;
