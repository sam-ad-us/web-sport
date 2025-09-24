"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function PlayersPage() {
  const [players, setPlayers] = useState<{ id: string; name: string; college: string; avatar?: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<any | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/players', { cache: 'no-store' });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to load players');
        if (!active) return;
        setPlayers(data.players || []);
      } catch (e: any) {
        if (active) setError(e?.message || 'Failed to load players');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false };
  }, []);

  const openPlayer = async (id: string) => {
    setDetailLoading(true);
    setSelected(null);
    try {
      const res = await fetch(`/api/players/${id}`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to load player');
      setSelected(data.player);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
          Our Talented Players
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
          Meet the rising stars from colleges across the country.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {error && <p className="text-sm text-red-500">{error}</p>}
        {loading && <p>Loading...</p>}
        {(!loading && players.length === 0) && <p className="text-sm text-muted-foreground">No players found.</p>}
        {players.map((player) => (
          <Card key={player.id || player.name} className="overflow-hidden text-center">
            <div className="relative aspect-square">
              <Image
                src={player.avatar || `https://picsum.photos/seed/${encodeURIComponent(player.name)}/400/400`}
                alt={`Photo of ${player.name}`}
                fill
                className="object-cover"
                data-ai-hint="portrait person"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="font-headline text-xl font-bold">{player.name}</h3>
              <div className="mt-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" /> {player.college}
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="mt-4 w-full" onClick={() => player.id && openPlayer(player.id!)}>
                    View Profile
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{selected?.fullName || player.name}</DialogTitle>
                    <DialogDescription>{selected?.college || player.college}</DialogDescription>
                  </DialogHeader>
                  {/* Optional detail photo */}
                  <div className="relative w-full aspect-video mb-3">
                    <Image
                      src={selected?.avatar || player.avatar || `https://picsum.photos/seed/${encodeURIComponent(player.name)}/800/450`}
                      alt={`Photo of ${selected?.fullName || player.name}`}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  {detailLoading && <p>Loading...</p>}
                  {!detailLoading && selected && (
                    <div className="space-y-2 text-sm">
                      {selected.rollNo && <p><strong>Roll No:</strong> {selected.rollNo}</p>}
                      {selected.age != null && <p><strong>Age:</strong> {selected.age}</p>}
                      {selected.fatherName && <p><strong>Father's Name:</strong> {selected.fatherName}</p>}
                      {selected.email && <p><strong>Email:</strong> {selected.email}</p>}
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
