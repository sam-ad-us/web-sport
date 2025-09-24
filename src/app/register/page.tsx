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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState("player");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // player fields
  const [college, setCollege] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [fatherName, setFatherName] = useState("");
  // coach fields
  const [sport, setSport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      let profile: any;
      if (role === "player") {
        profile = { fullName, college, rollNo, age: Number(age), fatherName };
      } else if (role === "coach") {
        profile = { fullName, sport };
      } else {
        profile = { fullName };
      }
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role, profile }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data?.error || "Registration failed");
      }
      if (role === "player") router.push("/player");
      else if (role === "coach") router.push("/coach");
      else router.push("/college-sport-admin");
    } catch (err: any) {
      setError(err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Register</CardTitle>
          <CardDescription>
            Enter your information to create an account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <RadioGroup
                defaultValue="player"
                className="grid grid-cols-3 gap-4"
                value={role}
                onValueChange={setRole}
              >
                <div>
                  <RadioGroupItem
                    value="player"
                    id="player"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="player"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Player
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="coach"
                    id="coach"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="coach"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    Coach
                  </Label>
                </div>
                 <div>
                  <RadioGroupItem
                    value="admin"
                    id="admin"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="admin"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    College Sport Admin
                  </Label>
                </div>
              </RadioGroup>

              <div className="grid gap-2">
                <Label htmlFor="full-name">Full Name</Label>
                <Input id="full-name" placeholder="Your Name" required value={fullName} onChange={(e)=>setFullName(e.target.value)} />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required value={password} onChange={(e)=>setPassword(e.target.value)} />
              </div>

              {role === "player" && (
                <>
                  <div className="grid gap-2">
                    <Label htmlFor="college">College</Label>
                    <Input id="college" placeholder="Your College" required value={college} onChange={(e)=>setCollege(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="roll-no">Roll No</Label>
                    <Input id="roll-no" placeholder="Your Roll No." required value={rollNo} onChange={(e)=>setRollNo(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="Your Age" required value={age} onChange={(e)=>setAge(e.target.value === '' ? '' : Number(e.target.value))} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="father-name">Father's Name</Label>
                    <Input id="father-name" placeholder="Father's Name" required value={fatherName} onChange={(e)=>setFatherName(e.target.value)} />
                  </div>
                </>
              )}

              {role === "coach" && (
                <div className="grid gap-2">
                  <Label htmlFor="sport">Sport</Label>
                  <Input id="sport" placeholder="e.g. Cricket, Football" required value={sport} onChange={(e)=>setSport(e.target.value)} />
                </div>
              )}

              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating..." : "Create an account"}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link href="/login" className="underline">
                Log in
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="mx-auto w-full max-w-sm mt-8">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Register Your College</CardTitle>
          <CardDescription>
            Is your college not on our platform yet? Register it now.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" asChild>
            <Link href="/register-college">Register College</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
