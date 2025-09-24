import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { ObjectId } from 'mongodb';
import { usersCollection } from '@/lib/users';

export async function GET() {
  try {
    const token = cookies().get('token')?.value;
    if (!token) return NextResponse.json({ ok: false, user: null }, { status: 401 });
    const payload = verifyToken(token);
    const col = await usersCollection();
    const user = await col.findOne({ _id: new ObjectId(payload.sub) });
    if (!user) return NextResponse.json({ ok: false, user: null }, { status: 401 });
    return NextResponse.json({ ok: true, user: { _id: user._id?.toString(), email: user.email, role: user.role, profile: user.profile, createdAt: user.createdAt } });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
