import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { profilesCollection, usersCollection } from '@/lib/users';
import { ObjectId } from 'mongodb';
import { z } from 'zod';
import type { CoachProfile } from '@/types/user';

const CoachProfileSchema = z.object({
  fullName: z.string().min(1),
  sport: z.string().min(1),
  bio: z.string().optional().default(''),
  address: z.string().optional().default(''),
  age: z.coerce.number().int().min(0).optional(),
  experience: z.coerce.number().int().min(0).optional(),
  qualifications: z.string().optional().default(''),
  sportQualifications: z.string().optional().default(''),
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
    if (auth.role !== 'coach') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const col = await profilesCollection<CoachProfile>('coach');
    const profile = await col.findOne({ userId: new ObjectId(auth.sub) } as any);
    if (!profile) return NextResponse.json({ ok: true, profile: null });

    return NextResponse.json({ ok: true, profile: {
      fullName: profile.fullName,
      sport: profile.sport,
      bio: profile.bio ?? '',
      address: profile.address ?? '',
      age: profile.age ?? null,
      experience: profile.experience ?? null,
      qualifications: profile.qualifications ?? '',
      sportQualifications: profile.sportQualifications ?? '',
      email: (profile as any).email,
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
    if (auth.role !== 'coach') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const json = await req.json();
    const parsed = CoachProfileSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });
    }

    const userId = new ObjectId(auth.sub);
    const profileCol = await profilesCollection<CoachProfile>('coach');
    await profileCol.updateOne(
      { userId } as any,
      { $set: { ...parsed.data } } as any,
      { upsert: true }
    );

    // keep embedded user profile in sync
    const usersCol = await usersCollection();
    await usersCol.updateOne({ _id: userId } as any, { $set: { profile: parsed.data } } as any);

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
