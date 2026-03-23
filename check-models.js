const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

console.log('Available models in Prisma Client:');
const models = Object.keys(prisma).filter(key => 
  !key.startsWith('_') && 
  !key.startsWith('$') &&
  typeof prisma[key] === 'object'
);

models.forEach(model => console.log('-', model));

console.log('\nAll properties:');
Object.keys(prisma).forEach(key => {
  if (!key.startsWith('_') && !key.startsWith('$')) {
    console.log(`${key}: ${typeof prisma[key]}`);
  }
});

process.exit(0); 