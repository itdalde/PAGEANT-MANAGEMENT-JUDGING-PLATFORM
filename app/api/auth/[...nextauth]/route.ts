import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '../../../../lib/db'
import { PrismaAdapter } from '@next-auth/prisma-adapter'

const handler = NextAuth({
  adapter: PrismaAdapter(prisma as any),
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: { email: { label: 'Email', type: 'text' } },
      async authorize(credentials) {
        if (!credentials?.email) return null
        const user = await prisma.user.findUnique({ where: { email: credentials.email } })
        if (!user) return null
        return { id: user.id, name: user.name, email: user.email, role: user.role }
      }
    })
  ],
  pages: {
    signIn: '/auth/signin'
  },
  session: { strategy: 'database' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = (user as any).role
      return token
    },
    async session({ session, token }) {
      ;(session as any).user.role = token.role
      return session
    }
  },
  secret: process.env.NEXTAUTH_SECRET
})

export { handler as GET, handler as POST }
