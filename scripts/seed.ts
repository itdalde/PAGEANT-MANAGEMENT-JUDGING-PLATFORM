import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('Seeding...')

  await prisma.analyticsData.deleteMany()
  await prisma.publicVote.deleteMany()
  await prisma.judgeScore.deleteMany()
  await prisma.judge.deleteMany()
  await prisma.award.deleteMany()
  await prisma.candidate.deleteMany()
  await prisma.district.deleteMany()
  await prisma.user.deleteMany()

  const admin = await prisma.user.create({
    data: { name: 'Admin', email: 'admin@example.com', role: 'ADMIN' }
  })

  const judgeUser = await prisma.user.create({
    data: { name: 'Judge 1', email: 'judge1@example.com', role: 'JUDGE' }
  })

  const judge = await prisma.judge.create({
    data: { userId: judgeUser.id, name: 'Judge One' }
  })

  const district1 = await prisma.district.create({ data: { name: 'District A' } })
  const district2 = await prisma.district.create({ data: { name: 'District B' } })

  const c1 = await prisma.candidate.create({
    data: { number: 1, fullName: 'Alice Beauty', districtId: district1.id, bio: 'Intro blurb for Alice' }
  })
  const c2 = await prisma.candidate.create({
    data: { number: 2, fullName: 'Bella Grace', districtId: district2.id, bio: 'Intro blurb for Bella' }
  })

  const award1 = await prisma.award.create({ data: { name: "People's Choice", type: 'SINGLE_VOTE', publicVoting: true } })
  const award2 = await prisma.award.create({ data: { name: 'Best Talent', type: 'SCORE_BASED', publicVoting: false } })

  // demo public user for OTP flow
  const publicUser = await prisma.publicUser.create({ data: { email: 'voter@example.com', verified: false } })
  console.log({ admin: admin.email, judge: judgeUser.email, district1: district1.name, publicUser: publicUser.email })
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
