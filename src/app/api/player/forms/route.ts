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

// GET /api/player/forms -> list forms awaiting this player
export async function GET() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const db = await getDb();
    const forms = db.collection('forms');
    const list = await forms.find({ playerId: new ObjectId(auth.sub), status: 'awaiting_player' } as any).sort({ createdAt: -1 }).toArray();

    return NextResponse.json({ ok: true, forms: list.map((f: any) => ({
      id: f._id.toString(),
      title: f.title,
      fields: f.fields,
      requestId: f.requestId?.toString(),
      createdAt: f.createdAt,
    })) });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
