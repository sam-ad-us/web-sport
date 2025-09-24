import { NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyUser } from '@/lib/users';
import { setAuthCookie, signToken } from '@/lib/auth';
import { toPublicUser } from '@/lib/users';

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = LoginSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });
    }
    const user = await verifyUser(parsed.data.email, parsed.data.password);
    if (!user) {
      return NextResponse.json({ ok: false, error: 'Invalid credentials' }, { status: 401 });
    }
    const publicUser = toPublicUser(user);
    const token = signToken({ sub: publicUser._id, role: publicUser.role });
    setAuthCookie(token);
    return NextResponse.json({ ok: true, user: publicUser });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Login failed' }, { status: 500 });
  }
}
