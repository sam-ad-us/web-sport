import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

const IMAGEKIT_UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';

function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  try { return verifyToken(token); } catch { return null; }
}

export async function POST(req: Request) {
  try {
    const auth = getAuth();
    if (!auth) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      return NextResponse.json({ ok: false, error: 'Missing IMAGEKIT_PRIVATE_KEY' }, { status: 500 });
    }

    const form = await req.formData();
    const file = form.get('file');
    const fileName = (form.get('fileName') as string) || 'upload.jpg';
    const folder = (form.get('folder') as string) || '/avatars';

    if (!(file instanceof Blob)) {
      return NextResponse.json({ ok: false, error: 'Invalid file' }, { status: 400 });
    }

    // Convert to base64 per ImageKit requirement when uploading from server
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    const payload = new FormData();
    payload.set('file', `data:${file.type || 'application/octet-stream'};base64,${base64}`);
    payload.set('fileName', fileName);
    payload.set('folder', folder);

    const basicAuth = Buffer.from(`${privateKey}:`).toString('base64');
    const res = await fetch(IMAGEKIT_UPLOAD_URL, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
      },
      body: payload as any,
    });
    const data = await res.json();
    if (!res.ok) {
      // Pass through error from ImageKit
      return NextResponse.json({ ok: false, error: data?.message || 'Upload failed' }, { status: 400 });
    }

    return NextResponse.json({ ok: true, url: data?.url, fileId: data?.fileId, thumbnailUrl: data?.thumbnailUrl });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Failed' }, { status: 500 });
  }
}
