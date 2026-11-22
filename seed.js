const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  const productsPath = path.join(__dirname, 'src/data/products.json');
  const testimonialsPath = path.join(__dirname, 'src/data/testimonials.json');
  const promoPath = path.join(__dirname, 'src/data/promo.json');

  if (fs.existsSync(productsPath)) {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    for (const p of products) {
      await prisma.product.create({
        data: {
          name: p.name,
          category: p.category,
          tastingNotes: p.tastingNotes,
          price: p.price || 0,
          weightGram: p.weightGram || 0,
          image: p.image || '',
          badge: p.badge || null,
          available: p.available ?? true,
        },
      });
    }
    console.log(`Seeded ${products.length} products`);
  }

  if (fs.existsSync(testimonialsPath)) {
    const testimonials = JSON.parse(fs.readFileSync(testimonialsPath, 'utf8'));
    for (const t of testimonials) {
      await prisma.testimonial.create({
        data: {
          name: t.name,
          area: t.area,
          quote: t.quote,
          rating: t.rating || null,
        },
      });
    }
    console.log(`Seeded ${testimonials.length} testimonials`);
  }

  if (fs.existsSync(promoPath)) {
    const promo = JSON.parse(fs.readFileSync(promoPath, 'utf8'));
    await prisma.promo.create({
      data: {
        active: promo.active,
        title: promo.title || '',
        description: promo.description || '',
        validUntil: promo.validUntil || null,
      },
    });
    console.log('Seeded promo');
  }
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
