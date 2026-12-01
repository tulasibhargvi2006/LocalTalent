import { NextResponse } from 'next/server';
import { signUpload } from '@/lib/cloudinary';

export async function POST() {
  return NextResponse.json(signUpload());
}