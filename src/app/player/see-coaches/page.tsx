"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";

type Coach = {
  name: string;
  sport: string;
  id?: string;
};

export default function SeeCoachesPage() {
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const [selected, setSelected] = useState<any | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const handleRequest = async (coachId?: string, coachName?: string) => {
    if (!coachId) return;
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coachId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to send request');
      toast({ title: 'Request Sent!', description: `Your request to ${coachName ?? 'coach'} has been sent successfully.` });
    } catch (e: any) {
      toast({ title: 'Failed to send request', description: e?.message || 'Try again later', variant: 'destructive' });
    }
  };

  const openCoach = async (id?: string) => {
    if (!id) return;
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
      } catch (e: any) {
        if (active) setError(e?.message || 'Failed to load coaches');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    }
  }, []);

  return (
    <>
      <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <h1 className="text-2xl font-bold">Available Coaches</h1>
        <p className="text-muted-foreground">Here you can see all registered coaches.</p>

        {error && <p className="text-sm text-red-500">{error}</p>}
        <div className="space-y-4">
          {loading && <p>Loading...</p>}
          {(!loading && coaches.length === 0) && <p className="text-sm text-muted-foreground">No coaches found.</p>}
          {coaches.map((coach) => (
            <Card key={coach.name}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex gap-4 items-center">
                  <span className="font-semibold">{coach.name}</span>
                  <span className="text-muted-foreground">{coach.sport}</span>
                </div>
                <div className="flex gap-2">
                  {/* View Profile Dialog */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" onClick={() => openCoach(coach.id)}>View Profile</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{selected?.fullName || coach.name}</DialogTitle>
                        <DialogDescription>{selected?.sport || coach.sport}</DialogDescription>
                      </DialogHeader>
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
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>

                  {/* Confirm Request Dialog */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button onClick={() => { /* opens dialog */ }}>Request</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Send Request</DialogTitle>
                        <DialogDescription>
                          DO You want to send, request to Coach?
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex justify-end gap-2 pt-2">
                        <DialogClose asChild>
                          <Button variant="secondary">No</Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button onClick={() => handleRequest(coach.id, coach.name)}>Yes</Button>
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
