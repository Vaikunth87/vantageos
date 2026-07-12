import NextAuth, { type DefaultSession } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      role: string
      siteId: string
    } & DefaultSession['user']
  }
  interface User {
    role: string
    siteId: string
  }
}

// Demo users — replace with DB lookup in production
const DEMO_USERS = [
  { id: 'u1', email: 'admin@cbre.com',      password: 'admin123',      name: 'Rajesh Kumar',    role: 'fm_admin',   siteId: 'kg360' },
  { id: 'u2', email: 'ops@cbre.com',         password: 'ops123',         name: 'Priya Nair',      role: 'fm_ops',     siteId: 'kg360' },
  { id: 'u3', email: 'security@cbre.com',    password: 'sec123',         name: 'Arjun Singh',     role: 'security',   siteId: 'kg360' },
  { id: 'u4', email: 'exec@cbre.com',        password: 'exec123',        name: 'Sunita Mehta',    role: 'executive',  siteId: 'kg360' },
  { id: 'u5', email: 'compliance@cbre.com',  password: 'comp123',        name: 'Deepak Sharma',   role: 'compliance', siteId: 'kg360' },
]

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const user = DEMO_USERS.find(
          u => u.email === credentials?.email && u.password === credentials?.password
        )
        if (!user) return null
        return { id: user.id, email: user.email, name: user.name, role: user.role, siteId: user.siteId }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.siteId = user.siteId
        token.id = user.id
      }
      return token
    },
    session({ session, token }) {
      session.user.role = token.role as string
      session.user.siteId = token.siteId as string
      session.user.id = token.id as string
      return session
    },
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
})
