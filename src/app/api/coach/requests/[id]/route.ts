import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getDb } from '@/lib/mongodb';
import { profilesCollection } from '@/lib/users';
import { ObjectId } from 'mongodb';
import { z } from 'zod';

const PatchSchema = z.object({ action: z.enum(['accept', 'reject']), reason: z.string().optional() });

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

// PATCH /api/coach/requests/[id] -> coach accepts/rejects
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    if (auth.role !== 'coach') return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });

    const { id } = params;
    if (!id || !ObjectId.isValid(id)) return NextResponse.json({ ok: false, error: 'Invalid id' }, { status: 400 });

    const json = await req.json();
    const parsed = PatchSchema.safeParse(json);
    if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });

    const db = await getDb();
    const col = db.collection('requests');
    const coachId = new ObjectId(auth.sub);

    const reqDoc = await col.findOne({ _id: new ObjectId(id), coachId } as any);
    if (!reqDoc) return NextResponse.json({ ok: false, error: 'Request not found' }, { status: 404 });

    const res = await col.updateOne(
      { _id: new ObjectId(id), coachId } as any,
      { $set: { status: parsed.data.action === 'accept' ? 'accepted' : 'rejected', decidedAt: new Date(), rejectReason: parsed.data.action === 'reject' ? (parsed.data.reason || '') : undefined } } as any
    );

    if (res.matchedCount === 0) return NextResponse.json({ ok: false, error: 'Request not found' }, { status: 404 });

    // If rejected, add a notification for the player with the coach's name and reason
    if (parsed.data.action === 'reject') {
      const notifications = db.collection('notifications');
      // Try to embed coach name if available from request snapshot or lookup
      let coachName = (reqDoc as any)?.coachName || (reqDoc as any)?.coachFullName || undefined;
      if (!coachName) {
        try {
          const coachProfiles = await profilesCollection('coach');
          const coachProfile: any = await coachProfiles.findOne({ userId: coachId } as any);
          coachName = coachProfile?.fullName || undefined;
        } catch (_) {
          // ignore profile lookup failure
        }
      }
      const doc = {
        type: 'request_rejected' as const,
        playerId: (reqDoc as any).playerId as ObjectId,
        coachId,
        coachName: coachName,
        message: parsed.data.reason || 'Your request was rejected',
        requestId: new ObjectId(id),
        createdAt: new Date(),
        read: false,
      };
      await notifications.insertOne(doc as any);
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}

