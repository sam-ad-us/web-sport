import { NextResponse } from 'next/server';
import { getMongoClient } from '@/lib/mongodb';

export async function GET() {
  try {
    const client = await getMongoClient();
    // Run a simple ping command to verify the connection
    await client.db().command({ ping: 1 });
    return NextResponse.json({ ok: true, message: 'MongoDB connection healthy' });
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, message: 'MongoDB connection failed', error: error?.message },
      { status: 500 }
    );
  }
}
