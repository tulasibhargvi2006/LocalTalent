// import NextAuth, { NextAuthOptions } from 'next-auth';
// import Credentials from 'next-auth/providers/credentials';
// import bcrypt from 'bcryptjs';
// import { db } from '@/db';
// import { users } from '@/db/schema';
// import { eq } from 'drizzle-orm';
// import { authOptions } from '@/lib/auth';

// // 1. Export the options so we can use them in API routes
// export const authOptions: NextAuthOptions = {
//   session: { strategy: 'jwt' },
//   providers: [
//     Credentials({
//       credentials: { email: {}, password: {} },
//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) return null;
        
//         const [u] = await db
//           .select()
//           .from(users)
//           .where(eq(users.email, credentials.email as string));
          
//         if (!u) return null;
        
//         const isValid = await bcrypt.compare(credentials.password as string, u.passwordHash);
//         if (!isValid) return null;
        
//         return { id: u.id, email: u.email, name: u.name };
//       },
//     }),
//   ],
//   callbacks: {
//     async jwt({ token, user }) { 
//       if (user) token.id = user.id; 
//       return token; 
//     },
//     async session({ session, token }) { 
//       if (session.user) {
//         (session.user as any).id = token.id; 
//       }
//       return session; 
//     },
//   },
// };

// const handler = NextAuth(authOptions);

// export { handler as GET, handler as POST };
import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };