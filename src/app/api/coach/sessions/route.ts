import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getDb } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { z } from 'zod';

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try { return verifyToken(token); } catch { return null; }
}

const CreateSessionSchema = z.object({
  address: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
});

// GET /api/coach/sessions -> list sessions created by this coach
export async function GET() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'coach') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const db = await getDb();
    const col = db.collection('sessions');
    const coachId = new ObjectId(auth.sub);

    const list = await col
      .find({ coachId } as any)
      .sort({ createdAt: -1 })
      .toArray();

    const sessions = list.map((s: any) => ({
      id: s._id?.toString(),
      address: s.address,
      date: s.date,
      time: s.time,
      createdAt: s.createdAt,
    }));

    return NextResponse.json({ ok: true, sessions });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}

// POST /api/coach/sessions -> create a session
export async function POST(req: Request) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'coach') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const json = await req.json();
    const parsed = CreateSessionSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });
    }

    const db = await getDb();
    const col = db.collection('sessions');
    const coachId = new ObjectId(auth.sub);

    const doc = {
      coachId,
      address: parsed.data.address,
      date: parsed.data.date,
      time: parsed.data.time,
      createdAt: new Date(),
    };

    const res = await col.insertOne(doc as any);

    return NextResponse.json({ ok: true, id: res.insertedId.toString() });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
