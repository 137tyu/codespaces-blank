import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '../../../../lib/prisma'

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Demo Account',
      credentials: {
        email: { label: 'Email', type: 'text' },
        name: { label: 'Name', type: 'text' }
      },
      async authorize(credentials) {
        if (!credentials) return null
        // In demo mode we upsert a user by email
        const user = await prisma.user.upsert({
          where: { email: credentials.email },
          update: { name: credentials.name || credentials.email },
          create: {
            email: credentials.email,
            name: credentials.name || credentials.email,
            planId: (await prisma.plan.findUnique({ where: { name: 'Free' } }))?.id || ''
          }
        })
        return { id: user.id, name: user.name, email: user.email }
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async session({ session, token, user }) {
      return session
    }
  },
  secret: process.env.NEXTAUTH_SECRET
})
