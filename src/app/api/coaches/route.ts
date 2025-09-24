import { NextResponse } from 'next/server';
import { profilesCollection } from '@/lib/users';
import type { CoachProfile } from '@/types/user';

export async function GET() {
  try {
    const col = await profilesCollection<CoachProfile>('coach');
    const cursor = col.find({}, { projection: { fullName: 1, sport: 1, email: 1, avatar: 1 } as any });
    const list = await cursor.toArray();
    const coaches = list.map((c: any) => ({
      id: c._id?.toString(),
      name: c.fullName,
      sport: c.sport,
      email: c.email || undefined,
      avatar: c.avatar || undefined,
    }));
    return NextResponse.json({ ok: true, coaches });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
