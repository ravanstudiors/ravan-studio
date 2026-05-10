const express = require('express');
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// GET /auth/login - Render the login page
router.get('/login', (req, res) => {
  // If user is already logged in, send them to dashboard
  if (req.session.adminId) {
    return res.redirect('/dashboard');
  }
  
  res.render('login', { 
    pageTitle: 'Login',
    error: req.query.error 
  });
});

// POST /auth/login - Handle the login form submission
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await prisma.admin.findUnique({
      where: { email: email }
    });

    if (!admin) {
      return res.redirect('/auth/login?error=Invalid email or password');
    }

    // Compare the provided password with the hashed password in the DB
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.redirect('/auth/login?error=Invalid email or password');
    }

    // Set up the session data
    req.session.adminId = admin.id;
    req.session.role = admin.role;

    // Save session and redirect
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.redirect('/auth/login?error=Server error');
      }
      // Redirect based on user role
      if (admin.role === 'EDITOR') {
        res.redirect('/blogs');
      } else {
        res.redirect('/dashboard');
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.redirect('/auth/login?error=An unexpected error occurred');
  }
});

// GET /auth/logout - Clear the session
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
    }
    res.redirect('/auth/login');
  });
});

module.exports = router;