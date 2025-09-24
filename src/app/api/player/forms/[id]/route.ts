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

// GET /api/player/forms/[id] -> fetch single form
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const db = await getDb();
    const forms = db.collection('forms');
    const doc = await forms.findOne({ _id: new ObjectId(params.id), playerId: new ObjectId(auth.sub) } as any);
    if (!doc) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });

    return NextResponse.json({ ok: true, form: { id: doc._id.toString(), title: doc.title, fields: doc.fields, requestId: doc.requestId?.toString(), createdAt: doc.createdAt, status: doc.status } });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}

// PUT /api/player/forms/[id] -> submit form answers
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const db = await getDb();
    const forms = db.collection('forms');
    const body = await req.json();

    const res = await forms.updateOne(
      { _id: new ObjectId(params.id), playerId: new ObjectId(auth.sub) } as any,
      { $set: { answers: body?.answers || {}, status: 'submitted', submittedAt: new Date() } } as any
    );
    if (res.matchedCount === 0) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
