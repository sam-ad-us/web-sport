import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { profilesCollection, usersCollection } from '@/lib/users';
import { ObjectId } from 'mongodb';
import { z } from 'zod';
import type { PlayerProfile } from '@/types/user';

const PlayerProfileSchema = z.object({
  fullName: z.string().min(1),
  college: z.string().min(1),
  rollNo: z.string().min(1),
  age: z.coerce.number().int().min(1),
  fatherName: z.string().min(1),
  avatar: z.string().url().optional(),
});

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const col = await profilesCollection<PlayerProfile>('player');
    const profile = await col.findOne({ userId: new ObjectId(auth.sub) } as any);
    if (!profile) return NextResponse.json({ ok: true, profile: null });

    return NextResponse.json({ ok: true, profile: {
      fullName: profile.fullName,
      college: profile.college,
      rollNo: profile.rollNo,
      age: profile.age,
      fatherName: profile.fatherName,
      email: profile.email,
      avatar: (profile as any).avatar,
    }});
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const json = await req.json();
    const parsed = PlayerProfileSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });
    }

    const userId = new ObjectId(auth.sub);
    const profileCol = await profilesCollection<PlayerProfile>('player');
    await profileCol.updateOne(
      { userId } as any,
      { $set: { ...parsed.data } } as any,
      { upsert: true }
    );

    // Also keep embedded profile in users collection in sync
    const usersCol = await usersCollection();
    await usersCol.updateOne({ _id: userId } as any, { $set: { profile: parsed.data } } as any);

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
