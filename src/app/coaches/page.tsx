"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Medal } from "lucide-react";

export default function CoachesPage() {
  const [coaches, setCoaches] = useState<{ id: string; name: string; sport: string; avatar?: string }[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/coaches', { cache: 'no-store' });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to load coaches');
        if (!active) return;
        setCoaches(data.coaches || []);
        // fetch current user role
        try {
          const meRes = await fetch('/api/auth/me', { cache: 'no-store' });
          if (meRes.ok) {
            const me = await meRes.json();
            setUserRole(me?.user?.role || null);
          }
        } catch {}
      } catch (e: any) {
        if (active) setError(e?.message || 'Failed to load coaches');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false };
  }, []);

  const openCoach = async (id: string) => {
    setDetailLoading(true);
    setSelected(null);
    try {
      const res = await fetch(`/api/coaches/${id}`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to load coach');
      setSelected(data.coach);
    } finally {
      setDetailLoading(false);
    }
  };

  const requestCoach = async (coachId: string, coachName: string) => {
    if (userRole !== 'player') {
      toast({ title: 'Only players can send requests', variant: 'destructive' });
      return;
    }
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coachId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to send request');
      toast({ title: 'Request sent', description: `Your request to ${coachName} has been sent.` });
    } catch (e: any) {
      toast({ title: 'Failed to send request', description: e?.message || 'Try again', variant: 'destructive' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
          Our Expert Coaches
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
          Find the right coach to guide you to success.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {error && <p className="text-sm text-red-500">{error}</p>}
        {loading && <p>Loading...</p>}
        {(!loading && coaches.length === 0) && <p className="text-sm text-muted-foreground">No coaches found.</p>}
        {coaches.map((coach) => (
          <Card key={coach.id || coach.name} className="overflow-hidden text-center">
            <div className="relative aspect-square">
              <Image
                src={coach.avatar || `https://picsum.photos/seed/${encodeURIComponent(coach.name)}/400/400`}
                alt={`Photo of ${coach.name}`}
                fill
                className="object-cover"
                data-ai-hint="portrait person"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="font-headline text-xl font-bold">{coach.name}</h3>
              <div className="mt-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Medal className="h-4 w-4" /> {coach.sport}
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="mt-4 w-full" onClick={() => coach.id && openCoach(coach.id)}>
                    View Profile
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{selected?.fullName || coach.name}</DialogTitle>
                    <DialogDescription>{selected?.sport || coach.sport}</DialogDescription>
                  </DialogHeader>
                  {/* Optional detail photo */}
                  <div className="relative w-full aspect-video mb-3">
                    <Image
                      src={selected?.avatar || coach.avatar || `https://picsum.photos/seed/${encodeURIComponent(coach.name)}/800/450`}
                      alt={`Photo of ${selected?.fullName || coach.name}`}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  {detailLoading && <p>Loading...</p>}
                  {!detailLoading && selected && (
                    <div className="space-y-2 text-sm">
                      {selected.bio && <p><strong>Bio:</strong> {selected.bio}</p>}
                      {selected.address && <p><strong>Address:</strong> {selected.address}</p>}
                      {selected.age != null && <p><strong>Age:</strong> {selected.age}</p>}
                      {selected.experience != null && <p><strong>Experience:</strong> {selected.experience} years</p>}
                      {selected.qualifications && <p><strong>Qualifications:</strong> {selected.qualifications}</p>}
                      {selected.sportQualifications && <p><strong>Sport Qualifications:</strong> {selected.sportQualifications}</p>}
                      {selected.email && <p><strong>Email:</strong> {selected.email}</p>}
                      {userRole === 'player' && (
                        <Button className="mt-4 w-full" onClick={() => selected?.id && requestCoach(selected.id, selected.fullName || coach.name)}>
                          Request
                        </Button>
                      )}
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
