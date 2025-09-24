import { getDb } from '@/lib/mongodb';
import type { UserDocument, UserRole, PlayerProfile, CoachProfile, AdminProfile } from '@/types/user';
import bcrypt from 'bcryptjs';
import { ObjectId, type Collection } from 'mongodb';

const COLLECTION = 'users';

// Ensure we only attempt to create indexes once per process
declare global {
  // eslint-disable-next-line no-var
  var _usersIndexEnsured: boolean | undefined;
}
globalThis._usersIndexEnsured ??= false;

export async function usersCollection() {
  const db = await getDb();
  const col = db.collection<UserDocument>(COLLECTION);
  if (!globalThis._usersIndexEnsured) {
    try {
      await col.createIndex({ email: 1 }, { unique: true, name: 'uniq_email' });
    } catch (_) {
      // ignore index errors (may already exist)
    }
    globalThis._usersIndexEnsured = true;
  }
  return col;
}

export async function findUserByEmail(email: string) {
  const col = await usersCollection();
  const normalized = email.trim().toLowerCase();
  // Primary: exact match on normalized email (fast path, uses index)
  const exact = await col.findOne({ email: normalized });
  if (exact) return exact;
  // Fallback: case-insensitive match for legacy records
  const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return col.findOne({ email: { $regex: `^${escaped}$`, $options: 'i' } as any } as any);
}

function roleCollectionName(role: UserRole): string {
  // As requested, use 'player' for players. Keep 'coach' and 'admin' for others.
  if (role === 'player') return 'player';
  if (role === 'coach') return 'coach';
  return 'admin';
}

export async function profilesCollection<T extends PlayerProfile | CoachProfile | AdminProfile>(role: UserRole) {
  const db = await getDb();
  const name = roleCollectionName(role);
  const col = db.collection<T & { _id?: ObjectId; userId: ObjectId; email: string; createdAt: Date }>(name);
  return col as Collection<T & { _id?: ObjectId; userId: ObjectId; email: string; createdAt: Date }>;
}

export async function createUser(params: {
  email: string;
  password: string;
  role: UserRole;
  profile: PlayerProfile | CoachProfile | AdminProfile;
}) {
  const col = await usersCollection();
  const email = params.email.trim().toLowerCase();
  const exists = await col.findOne({ email });
  if (exists) {
    throw new Error('Email already registered');
  }
  const passwordHash = await bcrypt.hash(params.password, 10);
  const doc: UserDocument = {
    email,
    passwordHash,
    role: params.role,
    profile: params.profile,
    createdAt: new Date(),
  };
  const res = await col.insertOne(doc as any);
  const rawId = res.insertedId as unknown;
  const id = typeof rawId === 'string' ? rawId : (rawId as ObjectId).toHexString();

  // Also save role-specific profile document in its own collection
  const profileCol = await profilesCollection(params.role as UserRole);
  await profileCol.insertOne({
    ...(params.profile as any),
    userId: typeof rawId === 'string' ? new ObjectId(id) : (rawId as ObjectId),
    email: params.email,
    createdAt: new Date(),
  });

  return { ...doc, _id: id };
}

export async function verifyUser(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  return user;
}

export type PublicUser = {
  _id: string;
  email: string;
  role: UserRole;
  profile: PlayerProfile | CoachProfile | AdminProfile;
  createdAt: Date;
};

export function toPublicUser(user: any): PublicUser {
  return {
    _id: (typeof user._id === 'string' ? user._id : (user._id as ObjectId).toHexString()) as string,
    email: user.email,
    role: user.role,
    profile: user.profile,
    createdAt: user.createdAt,
  };
}
