import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getDb } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try { return verifyToken(token); } catch { return null; }
}

// GET /api/player/notices -> list notifications for the logged-in player
export async function GET() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const db = await getDb();
    const col = db.collection('notifications');
    const playerId = new ObjectId(auth.sub);

    const list = await col
      .find({ playerId } as any)
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();

    const notices = list.map((n: any) => ({
      id: n._id?.toString(),
      type: n.type,
      message: n.message,
      coachId: n.coachId ? (typeof n.coachId === 'string' ? n.coachId : (n.coachId as ObjectId).toHexString()) : undefined,
      coachName: n.coachName,
      requestId: n.requestId ? (typeof n.requestId === 'string' ? n.requestId : (n.requestId as ObjectId).toHexString()) : undefined,
      createdAt: n.createdAt,
      read: !!n.read,
    }));

    return NextResponse.json({ ok: true, notices });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
