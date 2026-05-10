const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

(async () => {
  try {
    // Update the DRAFT blog to PUBLISHED
    const updated = await prisma.blog.update({
      where: { slug: 'agency-com-blog' },
      data: { 
        status: 'PUBLISHED',
        publishedAt: new Date()
      }
    });
    
    console.log('✅ Blog updated to PUBLISHED:');
    console.log('  Title:', updated.title);
    console.log('  Status:', updated.status);
    console.log('  Published At:', updated.publishedAt);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
})();
