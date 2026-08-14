import { TransactionType } from '@prisma/client'
import { hash } from 'bcryptjs'
import { prismaClient } from './prisma.ts'

const prisma = prismaClient

async function main() {
  console.log('Iniciando seed...')

  // Remove os dados existentes
  await prisma.transaction.deleteMany()
  await prisma.category.deleteMany()
  await prisma.user.deleteMany()

  const password = await hash('123456', 10)

  const user = await prisma.user.create({
    data: {
      name: 'Caio Rafael',
      email: 'caio@example.com',
      password,
    },
  })

  const [salario, alimentacao, transporte, lazer, investimentos] = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Salário',
        description: 'Receitas provenientes do trabalho',
        icon: 'briefcase',
        color: '#4DAE67',
        userId: user.id,
      },
    }),

    prisma.category.create({
      data: {
        name: 'Alimentação',
        description: 'Mercado, restaurantes e lanches',
        icon: 'car',
        color: '#4B6DE6',
        userId: user.id,
      },
    }),

    prisma.category.create({
      data: {
        name: 'Transporte',
        description: 'Combustível, Uber e manutenção',
        icon: 'heart',
        color: '#7E3CE1',
        userId: user.id,
      },
    }),

    prisma.category.create({
      data: {
        name: 'Lazer',
        description: 'Cinema, viagens e entretenimento',
        icon: 'ticket',
        color: '#C63D7A',
        userId: user.id,
      },
    }),

    prisma.category.create({
      data: {
        name: 'Investimentos',
        description: 'Aportes mensais',
        icon: 'paw',
        color: '#C73B30',
        userId: user.id,
      },
    }),
  ])

  await prisma.transaction.createMany({
    data: [
      {
        title: 'Salário Julho',
        amount: 5500,
        type: TransactionType.INCOME,
        date: new Date('2026-07-31'),
        userId: user.id,
        categoryId: salario.id,
      },
      {
        title: 'Supermercado',
        amount: 420.9,
        type: TransactionType.EXPENSE,
        date: new Date('2026-08-01'),
        userId: user.id,
        categoryId: alimentacao.id,
      },
      {
        title: 'Uber',
        amount: 38.5,
        type: TransactionType.EXPENSE,
        date: new Date('2026-08-02'),
        userId: user.id,
        categoryId: transporte.id,
      },
      {
        title: 'Cinema',
        amount: 65,
        type: TransactionType.EXPENSE,
        date: new Date('2026-08-03'),
        userId: user.id,
        categoryId: lazer.id,
      },
      {
        title: 'Aporte CDB',
        amount: 1000,
        type: TransactionType.EXPENSE,
        date: new Date('2026-08-04'),
        userId: user.id,
        categoryId: investimentos.id,
      },
    ],
  })

  console.log('Seed executado com sucesso!')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
