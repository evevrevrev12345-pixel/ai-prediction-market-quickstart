
import { GetServerSideProps } from 'next'
import { PrismaClient } from '@prisma/client'

type Props = { count: number }

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const prisma = new PrismaClient()
  await prisma.demo.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, message: 'Hello from SQLite via Prisma!' }
  })
  const count = await prisma.demo.count()
  await prisma.$disconnect()
  return { props: { count } }
}

export default function DbDemo({ count }: Props){
  return (
    <main style={{fontFamily:'system-ui, sans-serif', padding:24}}>
      <h2>Prisma/SQLite Demo</h2>
      <p>Demo rows in DB: <b>{count}</b></p>
      <p>If you see a number, your DB is set up.</p>
    </main>
  )
}
