import { NextResponse } from 'next/server';
import { profilesCollection } from '@/lib/users';
import type { PlayerProfile } from '@/types/user';

export async function GET() {
  try {
    const col = await profilesCollection<PlayerProfile>('player');
    const cursor = col.find({}, { projection: { fullName: 1, college: 1, email: 1, avatar: 1 } as any });
    const list = await cursor.toArray();
    const players = list.map((p: any) => ({
      id: p._id?.toString(),
      name: p.fullName,
      college: p.college,
      email: p.email || undefined,
      avatar: p.avatar || undefined,
    }));
    return NextResponse.json({ ok: true, players });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
