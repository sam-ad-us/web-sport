export type UserRole = 'player' | 'coach' | 'admin';

export interface BaseUser {
  _id?: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: Date;
}

export interface PlayerProfile {
  fullName: string;
  college: string;
  rollNo: string;
  age: number;
  fatherName: string;
}

export interface CoachProfile {
  fullName: string;
  sport: string;
  bio?: string;
  address?: string;
  age?: number;
  experience?: number; // in years
  qualifications?: string; // text blob
  sportQualifications?: string; // text blob
}

export interface AdminProfile {
  fullName: string;
}

export interface UserDocument extends BaseUser {
  profile: PlayerProfile | CoachProfile | AdminProfile;
}
