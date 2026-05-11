const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

if (!prisma.resource) {
  // Stale `@prisma/client` (dev server booted before `prisma generate`, or duplicate install).
  const msg =
    '[Prisma] Generated client is out of date — `Resource` model is missing. Stop all backend Node processes ' +
    '(free the query engine DLL on Windows), then run `npm run db:generate`, then start again.';
  console.error(msg);
  throw new Error('Prisma client missing Resource delegate. Run db:generate in backend and restart.');
}

module.exports = prisma;
