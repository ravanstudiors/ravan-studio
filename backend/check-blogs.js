const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

(async () => {
  try {
    const blogs = await prisma.blog.findMany();
    console.log(`Total blogs: ${blogs.length}\n`);
    blogs.forEach((b, i) => {
      console.log(`Blog ${i + 1}:`);
      console.log('  ID:', b.id);
      console.log('  Title:', b.title);
      console.log('  Slug:', b.slug);
      console.log('  Status:', b.status);
      console.log('  Category:', b.category);
      console.log('  Excerpt:', b.excerpt.substring(0, 100));
      console.log('');
    });
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
})();
