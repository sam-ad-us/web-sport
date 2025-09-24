import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createUser, toPublicUser } from '@/lib/users';
import { setAuthCookie, signToken } from '@/lib/auth';

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['player', 'coach', 'admin']),
  profile: z.union([
    z.object({
      fullName: z.string().min(1),
      college: z.string().min(1),
      rollNo: z.string().min(1),
      age: z.coerce.number().int().min(1),
      fatherName: z.string().min(1),
    }),
    z.object({
      fullName: z.string().min(1),
      sport: z.string().min(1),
    }),
    z.object({
      fullName: z.string().min(1),
    }),
  ]),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = RegisterSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });
    }

    const user = await createUser(parsed.data);
    const publicUser = toPublicUser(user);
    const token = signToken({ sub: publicUser._id, role: publicUser.role });
    setAuthCookie(token);

    return NextResponse.json({ ok: true, user: publicUser });
  } catch (err: any) {
    const message = err?.message || 'Registration failed';
    const status = message.includes('Email already registered') ? 409 : 500;
    return NextResponse.json({ ok: false, error: message }, { status });
  }
}
