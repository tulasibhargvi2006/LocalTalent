import { NextResponse } from 'next/server';
import { db } from '@/db';
import { users } from '@/db/schema';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { eq } from 'drizzle-orm';

export async function DELETE(req: Request) {
  try {
    console.log("🔵 1. DELETE Request Started");

    const session = await getServerSession(authOptions);
    const ADMIN_EMAIL = '24B11DS038@adityauniversity.in'; 

    if (!session || session.user?.email !== ADMIN_EMAIL) {
      console.log("🔴 2. Unauthorized Attempt");
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('id');

    if (!userId) {
      console.log("🔴 3. Missing User ID");
      return NextResponse.json({ error: 'Missing User ID' }, { status: 400 });
    }

    console.log("🟡 4. Attempting to delete user from DB:", userId);
    
    await db.delete(users).where(eq(users.id, userId));
    
    console.log("🟢 5. User Deleted Successfully!");
    return NextResponse.json({ success: true });
    
  } catch (error: any) {
    console.error("🔴 6. DATABASE CRASHED:", error); 
    return NextResponse.json(
      { error: error.message || 'Database refused to delete user' }, 
      { status: 500 }
    );
  }
}