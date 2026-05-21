import { PrismaClient } from '@prisma/client'

async function main() {
  const prisma = new PrismaClient()
  const searchTerm = 'A' // Example search term
  
  console.log('Searching for models with term:', searchTerm)
  
  const results = await prisma.model.findMany({
    where: {
      OR: [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { variants: { some: { sku: { contains: searchTerm, mode: 'insensitive' } } } },
        { category: { name: { contains: searchTerm, mode: 'insensitive' } } },
        { group: { name: { contains: searchTerm, mode: 'insensitive' } } },
      ]
    },
    include: {
      variants: true,
      category: true,
      group: true
    }
  })
  
  console.log('Results count:', results.length)
  results.forEach(m => {
    console.log(`- ${m.name} (SKUs: ${m.variants.map(v => v.sku).join(', ')})`)
  })
  
  await prisma.$disconnect()
}

main()
