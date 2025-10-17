import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10); // set your admin password

  await prisma.user.upsert({
    where: { username: 'admin' }, // avoid duplicate if run multiple times
    update: {}, // do nothing if exists
    create: {
      username: 'admin',
      password: hashedPassword,
      isAdmin: true,
    },
  });

  console.log('Admin user created/exists');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
