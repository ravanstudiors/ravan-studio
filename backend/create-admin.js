#!/usr/bin/env node

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:./dev.db';
}

const bcrypt = require('bcryptjs');
const readline = require('readline');
const prisma = require('./lib/prisma');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function createAdmin() {
  try {
    console.log('--- Create New System User ---');

    // 1. Get and Validate Email
    const email = await new Promise((resolve) => {
      rl.question('Enter email: ', resolve);
    });

    if (!email.includes('@')) {
      console.error('❌ Invalid email format');
      rl.close();
      process.exit(1);
    }

    // Check if user already exists
    const existingAdmin = await prisma.admin.findUnique({
      where: { email }
    });

    if (existingAdmin) {
      console.error(`❌ User with email "${email}" already exists`);
      rl.close();
      process.exit(1);
    }

    // 2. Get and Validate Role
    console.log('\nAvailable Roles:');
    console.log('1. SUPER_ADMIN (Full access)');
    console.log('2. ADMIN (Management access, no users)');
    console.log('3. EDITOR (Blog access only)');
    
    let role = await new Promise((resolve) => {
      rl.question('\nEnter role (SUPER_ADMIN/ADMIN/EDITOR): ', (input) => resolve(input.toUpperCase().trim()));
    });

    const validRoles = ['SUPER_ADMIN', 'ADMIN', 'EDITOR'];
    if (!validRoles.includes(role)) {
      console.error('❌ Invalid role. Please choose SUPER_ADMIN, ADMIN, or EDITOR.');
      rl.close();
      process.exit(1);
    }

    // 3. Get and Validate Password
    const password = await new Promise((resolve) => {
      rl.question('Enter password (min 6 characters): ', resolve);
    });

    if (password.length < 6) {
      console.error('❌ Password must be at least 6 characters');
      rl.close();
      process.exit(1);
    }

    // 4. Hash and Save
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        role: role // This must match the Enum in your schema
      }
    });

    console.log('\n-------------------------------');
    console.log(`✅ ${role} created successfully!`);
    console.log(`📧 Email: ${admin.email}`);
    console.log(`🆔 ID: ${admin.id}`);
    console.log('-------------------------------\n');

    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating user:', error.message);
    rl.close();
    process.exit(1);
  }
}

createAdmin();