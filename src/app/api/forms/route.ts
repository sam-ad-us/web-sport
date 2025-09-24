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

const CreateFormSchema = z.object({
  requestId: z.string().min(1),
  title: z.string().optional(),
  fields: z.array(z.object({
    name: z.string(),
    label: z.string(),
    type: z.enum(['text','number','textarea']).default('text')
  })).optional(),
});

// POST /api/forms  (coach -> create a form for a player's request)
export async function POST(req: Request) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'coach') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const json = await req.json();
    const parsed = CreateFormSchema.safeParse(json);
    if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });

    const db = await getDb();
    const requests = db.collection('requests');
    const forms = db.collection('forms');

    const requestId = new ObjectId(parsed.data.requestId);
    const reqDoc = await requests.findOne({ _id: requestId, coachId: new ObjectId(auth.sub) } as any);
    if (!reqDoc) return NextResponse.json({ ok: false, error: 'Request not found' }, { status: 404 });

    const defaultFields = [
      { name: 'height', label: 'Height (cm)', type: 'number' },
      { name: 'weight', label: 'Weight (kg)', type: 'number' },
      { name: 'position', label: 'Preferred Position', type: 'text' },
      { name: 'notes', label: 'Notes', type: 'textarea' },
    ];

    const doc = {
      coachId: new ObjectId(auth.sub),
      playerId: reqDoc.playerId as ObjectId,
      requestId,
      title: parsed.data.title || 'Player Additional Details',
      fields: parsed.data.fields || defaultFields,
      status: 'awaiting_player' as const,
      createdAt: new Date(),
    };
    const ins = await forms.insertOne(doc as any);

    return NextResponse.json({ ok: true, id: ins.insertedId.toString() });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
