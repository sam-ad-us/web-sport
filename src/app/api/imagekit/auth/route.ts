import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import crypto from 'crypto';

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try { return verifyToken(token); } catch { return null; }
}

// GET /api/imagekit/auth -> returns token, expire, signature for client-side ImageKit uploads
export async function GET() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      return NextResponse.json({ ok: false, error: 'Missing IMAGEKIT_PRIVATE_KEY' }, { status: 500 });
    }

    const token = crypto.randomBytes(16).toString('hex');
    const expire = Math.floor(Date.now() / 1000) + 60 * 30; // 30 minutes
    const signature = crypto
      .createHmac('sha1', privateKey)
      .update(token + expire)
      .digest('hex');

    return NextResponse.json({ ok: true, token, expire, signature });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
