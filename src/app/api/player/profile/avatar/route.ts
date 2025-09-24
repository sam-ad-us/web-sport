import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { profilesCollection, usersCollection } from '@/lib/users';
import { ObjectId } from 'mongodb';
import { z } from 'zod';

const AvatarSchema = z.object({ avatar: z.string().url() });

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try { return verifyToken(token); } catch { return null; }
}

// PUT /api/player/profile/avatar  { avatar: string }
export async function PUT(req: Request) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const json = await req.json();
    const parsed = AvatarSchema.safeParse(json);
    if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });

    const userId = new ObjectId(auth.sub);

    // Update role profile
    const profileCol = await profilesCollection('player');
    await profileCol.updateOne(
      { userId } as any,
      { $set: { avatar: parsed.data.avatar } } as any,
      { upsert: true }
    );

    // Update embedded user profile
    const usersCol = await usersCollection();
    await usersCol.updateOne({ _id: userId } as any, { $set: { 'profile.avatar': parsed.data.avatar } } as any);

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}

// DELETE /api/player/profile/avatar -> remove avatar
export async function DELETE() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const userId = new ObjectId(auth.sub);
    const profileCol = await profilesCollection('player');
    await profileCol.updateOne({ userId } as any, { $unset: { avatar: '' } } as any);
    const usersCol = await usersCollection();
    await usersCol.updateOne({ _id: userId } as any, { $unset: { 'profile.avatar': '' } } as any);

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
