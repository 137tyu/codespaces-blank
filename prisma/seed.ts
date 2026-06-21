import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.plan.upsert({
    where: { name: 'Free' },
    update: {},
    create: { name: 'Free', price: 0, description: '5 uploads / month, limited AI usage' }
  })

  await prisma.plan.upsert({
    where: { name: 'Premium' },
    update: {},
    create: { name: 'Premium', price: 999, description: 'Unlimited uploads and AI access' }
  })

  console.log('Seeded plans')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
