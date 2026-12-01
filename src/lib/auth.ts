import { NextAuthOptions, getServerSession } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';

// 1. Define authOptions here
export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const [u] = await db.select().from(users).where(eq(users.email, credentials.email as string));
        if (!u) return null;
        if (!(await bcrypt.compare(credentials.password as string, u.passwordHash))) return null;
        return { id: u.id, email: u.email, name: u.name };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) { 
      if (user) token.id = user.id; 
      return token; 
    },
    async session({ session, token }) { 
      if (session.user) (session.user as any).id = token.id; 
      return session; 
    },
  },
};

// 2. Export the session helper
export async function getSession() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;
  return {
    ...session,
    userId: (session.user as any).id,
  };
}