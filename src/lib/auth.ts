import { NextAuthOptions, getServerSession } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const authOptions: NextAuthOptions = {
  // 1. Tell NextAuth where our custom login page is
  pages: {
    signIn: '/login',
  },
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        // 2. Strict check for missing fields
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        
        try {
          // 3. Look up the user
          const [u] = await db
            .select()
            .from(users)
            .where(eq(users.email, credentials.email as string));
            
          // 4. If no user exists, FAIL immediately
          if (!u) {
            console.log("❌ Login failed: User not found");
            return null; 
          }
          if (!u.emailVerified) {
        throw new Error('EmailNotVerified'); 
      }
          
          // 5. Check password
          const isValid = await bcrypt.compare(credentials.password as string, u.passwordHash);
          if (!isValid) {
            console.log("❌ Login failed: Incorrect password");
            return null;
          }
          
          // 6. Success
          console.log("✅ Login successful:", u.email);
          return { id: u.id, email: u.email, name: u.name };
          
        } catch (error) {
          console.error("Database error during login:", error);
          return null;
        }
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