const express = require('express');
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const { navigationItems } = require('../data/projects');

const router = express.Router();
const prisma = new PrismaClient();

// Middleware to ensure user is authenticated
function requireAuth(req, res, next) {
  if (req.session && req.session.adminId) {
    next();
  } else {
    res.redirect('/login');
  }
}

router.use(requireAuth);

function getNavigationItems(currentPath, userRole) {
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
}

// GET /profile/view
router.get('/view', (req, res) => {
  // We NO LONGER need to call prisma.findUnique here because 
  // app.js middleware already put 'admin' and 'userRole' into res.locals.
  res.render('profile-view', {
    pageTitle: 'View Profile',
    navigationItems: getNavigationItems('/profile/view', req.session.role)
  });
});

// GET /profile/edit
router.get('/edit', (req, res) => {
  // Same here: res.locals.admin is already available.
  res.render('profile-edit', {
    pageTitle: 'Edit Profile',
    navigationItems: getNavigationItems('/profile/view', req.session.role),
    error: req.query.error || null,
    success: req.query.success || null
  });
});

/**
 * KEEP THIS: Critical Prisma/Security Logic for POST
 * This ensures even if a user manually sends a POST request 
 * with password data, it is blocked unless they are a SUPER_ADMIN.
 */
router.post('/edit', async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword, role } = req.body;
    const isSuperAdmin = req.session.role === 'SUPER_ADMIN';

    const updateData = {
      name: `${firstName} ${lastName}`,
      email: email
    };

    // Only SUPER_ADMIN can update role
    if (isSuperAdmin && role) {
      updateData.role = role;
    }

    // Only SUPER_ADMIN can update password
    if (isSuperAdmin && password && password.trim() !== "") {
      if (password !== confirmPassword) {
        return res.redirect('/profile/edit?error=Passwords do not match');
      }
      if (password.length < 6) {
        return res.redirect('/profile/edit?error=Password too short');
      }
      updateData.password = await bcrypt.hash(password, 10);
    }

    await prisma.admin.update({
      where: { id: req.session.adminId },
      data: updateData
    });

    res.redirect('/profile/view?success=Profile updated');
  } catch (error) {
    console.error('Update error:', error);
    res.redirect('/profile/edit?error=Failed to update profile');
  }
});

// GET /profile/users
router.get('/users', async (req, res) => {
  try {
    if (req.session.role !== 'SUPER_ADMIN' && req.session.role !== 'ADMIN') {
      return res.status(403).send('Access Denied');
    }

    // We still need this Prisma call because we need ALL users, not just the current one
    const users = await prisma.admin.findMany({
      orderBy: { createdAt: 'desc' }
    });

    res.render('profile-users', {
      pageTitle: 'User Management',
      navigationItems: getNavigationItems('/profile/users', req.session.role),
      users
    });
  } catch (error) {
    console.error('Failed to load user list:', error);
    res.status(500).send('Failed to load user list');
  }
});

// GET /profile/add-user
router.get('/add-user', (req, res) => {
  if (req.session.role !== 'SUPER_ADMIN') {
    return res.status(403).send('Access Denied');
  }

  res.render('profile-add-user', {
    pageTitle: 'Add New User',
    navigationItems: getNavigationItems('/profile/users', req.session.role),
    error: req.query.error,
    formData: req.query.formData ? JSON.parse(decodeURIComponent(req.query.formData)) : {}
  });
});

// POST /profile/add-user
router.post('/add-user', async (req, res) => {
  try {
    if (req.session.role !== 'SUPER_ADMIN') {
      return res.status(403).send('Unauthorized');
    }

    const { firstName, lastName, email, role, password, confirmPassword } = req.body;

    if (!firstName || !lastName || !email || !role || !password) {
      return res.redirect('/profile/add-user?error=All fields are required');
    }

    if (password !== confirmPassword) {
      return res.redirect('/profile/add-user?error=Passwords do not match');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        name: `${firstName} ${lastName}`,
        role: role
      }
    });

    res.redirect('/profile/users?success=User created successfully');
  } catch (error) {
    console.error('Failed to create user:', error);
    res.redirect('/profile/add-user?error=Failed to create user');
  }
});

// GET /profile/users/:id/edit - Edit another user (SUPER_ADMIN only)
router.get('/users/:id/edit', async (req, res) => {
  try {
    if (req.session.role !== 'SUPER_ADMIN') {
      return res.status(403).send('Access Denied');
    }

    const user = await prisma.admin.findUnique({
      where: { id: req.params.id }
    });

    if (!user) {
      return res.status(404).send('User not found');
    }

    res.render('profile-edit-admin', {
      pageTitle: 'Edit User Profile',
      navigationItems: getNavigationItems('/profile/users', req.session.role),
      user: user,
      error: req.query.error || null,
      success: req.query.success || null,
      isEditingOtherUser: true
    });
  } catch (error) {
    console.error('Failed to load user for editing:', error);
    res.status(500).send('Failed to load user');
  }
});

// POST /profile/users/:id/edit - Update another user (SUPER_ADMIN only)
router.post('/users/:id/edit', async (req, res) => {
  try {
    if (req.session.role !== 'SUPER_ADMIN') {
      return res.status(403).send('Access Denied');
    }

    const { firstName, lastName, email, password, confirmPassword, role } = req.body;

    const updateData = {
      name: `${firstName} ${lastName}`,
      email: email,
      role: role
    };

    // Password update is optional
    if (password && password.trim() !== "") {
      if (password !== confirmPassword) {
        return res.redirect(`/profile/users/${req.params.id}/edit?error=Passwords do not match`);
      }
      if (password.length < 6) {
        return res.redirect(`/profile/users/${req.params.id}/edit?error=Password too short`);
      }
      updateData.password = await bcrypt.hash(password, 10);
    }

    await prisma.admin.update({
      where: { id: req.params.id },
      data: updateData
    });

    res.redirect('/profile/users?success=User profile updated');
  } catch (error) {
    console.error('Update error:', error);
    res.redirect(`/profile/users/${req.params.id}/edit?error=Failed to update profile`);
  }
});

// POST /profile/users/:id/delete - Delete user (SUPER_ADMIN only)
router.post('/users/:id/delete', async (req, res) => {
  try {
    if (req.session.role !== 'SUPER_ADMIN') {
      return res.status(403).send('Access Denied');
    }

    // Prevent self-deletion
    if (req.params.id === req.session.adminId) {
      return res.redirect('/profile/users?error=You cannot delete your own account');
    }

    await prisma.admin.delete({
      where: { id: req.params.id }
    });

    res.redirect('/profile/users?success=User deleted successfully');
  } catch (error) {
    console.error('Delete error:', error);
    res.redirect('/profile/users?error=Failed to delete user');
  }
});

module.exports = router;