import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getDb } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

// GET /api/coach/requests -> list pending requests for this coach
export async function GET() {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'coach') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const db = await getDb();
    const col = db.collection('requests');
    const coachId = new ObjectId(auth.sub);

    const list = await col
      .find({ coachId, status: 'pending' } as any)
      .sort({ createdAt: -1 })
      .toArray();

    const applicants = list.map((r: any) => ({
      id: r._id?.toString(),
      name: r.playerName,
      college: r.playerCollege || '',
      email: r.playerEmail || '',
      rollNo: r.playerRollNo || '',
      age: r.playerAge ?? null,
      fatherName: r.playerFatherName || '',
      createdAt: r.createdAt,
    }));

    return NextResponse.json({ ok: true, applicants });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
