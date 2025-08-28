import prisma from '../src/db';
import { hashPassword } from '../src/modules/auth';

async function main() {
  const users = [
    { username: 'alice', password: 'password123' },
    { username: 'bob', password: 'securepass' },
    { username: 'charlie', password: 'charliepass' }
  ];

  for (const user of users) {
    const hashed = await hashPassword(user.password);
    await prisma.user.upsert({
      where: { username: user.username },
      update: {},
      create: { username: user.username, password: hashed }
    });
  }
  console.log('Seeded users!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });