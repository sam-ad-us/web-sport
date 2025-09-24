"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useRef, useState } from "react";
import { IKContext, IKUpload, IKImage } from "imagekitio-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PlayerProfilePage() {
  const [fullName, setFullName] = useState("");
  const [college, setCollege] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [fatherName, setFatherName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const uploadRef = useRef<any>(null);
  const nativeFileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  async function handleNativeFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setError(null);
      // Validate format and size (< 500 KB)
      const okType = ['image/jpeg', 'image/png'].includes(file.type);
      const okSize = file.size <= 500 * 1024;
      if (!okType) throw new Error('Only JPG or PNG images are allowed.');
      if (!okSize) throw new Error('Image must be smaller than 500 KB.');
      setUploading(true);
      // Upload via server proxy
      const fd = new FormData();
      fd.set('file', file);
      fd.set('fileName', `avatar-${Date.now()}-${file.name}`);
      fd.set('folder', '/avatars');
      const res = await fetch('/api/upload-image', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.url) throw new Error(data?.error || 'Upload failed');
      setAvatar(data.url);
      // Persist only the image URL
      const resSave = await fetch('/api/player/profile/avatar', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatar: data.url }),
      });
      const dsave = await resSave.json();
      if (!resSave.ok || !dsave?.ok) throw new Error(dsave?.error || 'Failed to save image');
      setSuccess('Profile picture updated.');
    } catch (err: any) {
      console.error('Native upload failed', err);
      setError(err?.message || 'Image upload failed');
    } finally {
      if (nativeFileRef.current) nativeFileRef.current.value = '';
      setUploading(false);
    }
  }

  async function removeAvatar() {
    try {
      setError(null);
      setSuccess(null);
      setUploading(true);
      const res = await fetch('/api/player/profile/avatar', { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'Failed to remove');
      setAvatar("");
      setSuccess('Profile picture removed.');
    } catch (e: any) {
      setError(e?.message || 'Failed to remove image');
    } finally {
      setUploading(false);
    }
  }

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/player/profile", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data?.error || "Failed to load profile");
        }
        if (data.profile) {
          const p = data.profile;
          if (!active) return;
          setFullName(p.fullName || "");
          setCollege(p.college || "");
          setRollNo(p.rollNo || "");
          setAge(typeof p.age === "number" ? p.age : "");
          setFatherName(p.fatherName || "");
          setEmail(p.email || "");
          setAvatar(p.avatar || "");
        }
      } catch (e: any) {
        if (active) setError(e?.message || "Failed to load profile");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch("/api/player/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, college, rollNo, age: Number(age), fatherName, avatar: avatar || undefined }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data?.error || "Failed to save profile");
      }
      setSuccess("Profile saved successfully.");
    } catch (e: any) {
      setError(e?.message || "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-2xl font-bold mb-4">Player Profile</h1>

        {/* Profile summary with current picture */}
        <Card className="mb-4">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={avatar || ""} alt={fullName || email || "Profile"} />
                <AvatarFallback>
                  {(fullName || email || "U").charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="text-lg font-semibold">{fullName || email || "Unnamed Player"}</div>
                {email && <div className="text-sm text-muted-foreground">{email}</div>}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Information</CardTitle>
            <CardDescription>
              Update your profile details here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-6" onSubmit={onSubmit}>
              {/* Avatar uploader */}
              <div className="grid gap-2">
                <Label>Profile Picture</Label>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-full border">
                    {avatar ? (
                      <IKImage urlEndpoint="https://ik.imagekit.io/sportweb" path={avatar.replace("https://ik.imagekit.io/sportweb", "")} transformation={[{ height: "64", width: "64" }]} alt="avatar" className="h-16 w-16 object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-xs text-muted-foreground">No image</div>
                    )}
                  </div>
                  <IKContext
                    publicKey="public_rwxi980XO6ko8oTAE9OapZs8bvo="
                    urlEndpoint="https://ik.imagekit.io/sportweb"
                    transformationPosition="path"
                    authenticationEndpoint="/api/imagekit/auth"
                  >
                    <IKUpload
                      fileName={`avatar-${Date.now()}`}
                      folder="/avatars"
                      inputRef={uploadRef}
                      style={{ display: 'none' }}
                      onSuccess={(res: any) => {
                        if (res && res.url) {
                          setAvatar(res.url);
                          // Save only the image URL immediately to the database
                          fetch('/api/player/profile/avatar', {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ avatar: res.url }),
                          }).then(async (r) => {
                            const d = await r.json().catch(() => ({}));
                            if (!r.ok || !d?.ok) {
                              console.error('Failed to persist avatar', d?.error);
                              setError('Failed to save image. You can try saving profile or re-upload.');
                            } else {
                              setSuccess('Profile picture updated.');
                            }
                          }).catch((e) => {
                            console.error('Persist avatar error', e);
                            setError('Failed to save image.');
                          });
                        }
                      }}
                      onError={(err: any) => {
                        console.error("Upload failed", err);
                        setError("Image upload failed");
                      }}
                    />
                  </IKContext>
                  {/* Native file input fallback (if ImageKit SDK unavailable) */}
                  <input ref={nativeFileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleNativeFileChange} />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      // Prefer ImageKit input if available; else fallback to native
                      if (uploadRef.current && typeof uploadRef.current.click === 'function') {
                        uploadRef.current.click();
                      } else {
                        nativeFileRef.current?.click();
                      }
                    }}
                    disabled={uploading}
                  >
                    {uploading ? 'Uploading...' : 'Add Profile Picture'}
                  </Button>
                  {avatar && (
                    <Button type="button" variant="destructive" onClick={removeAvatar} disabled={uploading}>
                      {uploading ? 'Working...' : 'Remove Picture'}
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="Your Name" value={fullName} onChange={(e)=>setFullName(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="college">College</Label>
                  <Input id="college" placeholder="Your College" value={college} onChange={(e)=>setCollege(e.target.value)} />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="rollNo">Roll No</Label>
                  <Input id="rollNo" placeholder="Your Roll No" value={rollNo} onChange={(e)=>setRollNo(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="Your Age" value={age} onChange={(e)=>setAge(e.target.value === '' ? '' : Number(e.target.value))} />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="fatherName">Father's Name</Label>
                  <Input id="fatherName" placeholder="Father's Name" value={fatherName} onChange={(e)=>setFatherName(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Your Email" value={email} readOnly />
                </div>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}
              {success && <p className="text-sm text-green-600">{success}</p>}
              <div className="flex justify-end">
                <Button type="submit" disabled={saving || loading}>{saving ? "Saving..." : "Save Changes"}</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
