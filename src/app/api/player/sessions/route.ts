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

// GET /api/player/sessions -> list sessions from player's accepted coach(es)
export async function GET() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const db = await getDb();
    const requestsCol = db.collection('requests');
    const sessionsCol = db.collection('sessions');

    const playerId = new ObjectId(auth.sub);

    // Find accepted coach-player relationships
    const accepted = await requestsCol
      .find({ playerId, status: 'accepted' } as any)
      .project({ coachId: 1 } as any)
      .toArray();

    const coachIds = accepted.map((r: any) => r.coachId).filter(Boolean);

    if (coachIds.length === 0) {
      return NextResponse.json({ ok: true, sessions: [] });
    }

    const list = await sessionsCol
      .find({ coachId: { $in: coachIds } } as any)
      .sort({ createdAt: -1 })
      .toArray();

    const sessions = list.map((s: any) => ({
      id: s._id?.toString(),
      address: s.address,
      date: s.date,
      time: s.time,
      createdAt: s.createdAt,
      coachId: (typeof s.coachId === 'string' ? s.coachId : (s.coachId as ObjectId).toHexString()),
    }));

    return NextResponse.json({ ok: true, sessions });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
