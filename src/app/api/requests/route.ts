import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getDb } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { z } from 'zod';
import { usersCollection, profilesCollection } from '@/lib/users';

const CreateRequestSchema = z.object({
  coachId: z.string().min(1),
});

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

// POST /api/requests  -> player sends request to coach
export async function POST(req: Request) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'player') return NextResponse.json({ ok: false, error: 'Only players can send requests' }, { status: 403 });

    const json = await req.json();
    const parsed = CreateRequestSchema.safeParse(json);
    if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });

    const coachProfileId = parsed.data.coachId;
    if (!ObjectId.isValid(coachProfileId)) return NextResponse.json({ ok: false, error: 'Invalid coach id' }, { status: 400 });

    const db = await getDb();
    const col = db.collection('requests');
    const playerId = new ObjectId(auth.sub);
    const coachProfileObjId = new ObjectId(coachProfileId);

    // Resolve coach profile id to coach user id
    const coachProfilesCol = await profilesCollection('coach');
    const coachProfile = await coachProfilesCol.findOne({ _id: coachProfileObjId } as any);
    if (!coachProfile) return NextResponse.json({ ok: false, error: 'Coach not found' }, { status: 404 });
    const coachUserId: ObjectId = (coachProfile as any).userId;

    // prevent duplicates (pending)
    const existing = await col.findOne({ coachId: coachUserId, playerId, status: 'pending' } as any);
    if (existing) return NextResponse.json({ ok: true, already: true });

    // fetch player snapshot info
    const userCol = await usersCollection();
    const user = await userCol.findOne({ _id: playerId } as any);
    const playerProfile: any = user?.profile || {};

    const doc = {
      coachId: coachUserId,
      playerId,
      status: 'pending' as const,
      createdAt: new Date(),
      playerName: playerProfile.fullName || user?.email,
      playerCollege: playerProfile.college || '',
      playerEmail: user?.email,
      playerRollNo: playerProfile.rollNo || '',
      playerAge: typeof playerProfile.age === 'number' ? playerProfile.age : undefined,
      playerFatherName: playerProfile.fatherName || '',
    };
    const resIns = await col.insertOne(doc as any);

    return NextResponse.json({ ok: true, id: resIns.insertedId.toString() });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
