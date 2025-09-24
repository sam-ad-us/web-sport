import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { profilesCollection } from '@/lib/users';
import type { PlayerProfile } from '@/types/user';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ ok: false, error: 'Invalid id' }, { status: 400 });
    }
    const col = await profilesCollection<PlayerProfile>('player');
    const doc = await col.findOne({ _id: new ObjectId(id) } as any);
    if (!doc) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({
      ok: true,
      player: {
        id: doc._id?.toString(),
        fullName: doc.fullName,
        college: doc.college,
        rollNo: doc.rollNo,
        age: doc.age,
        fatherName: doc.fatherName,
        email: (doc as any).email,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
