"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";

export default function CoachPlayersPage() {
  const [players, setPlayers] = useState<{ id: string; name: string; college?: string; email?: string; rollNo?: string; age?: number | null; fatherName?: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/coach/players', { cache: 'no-store' });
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

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">My Players</h1>
      <p className="text-muted-foreground">Here you can manage your players.</p>

      <Card>
        <CardHeader>
          <CardTitle>Player List</CardTitle>
          <CardDescription>
            A list of all players you are currently coaching.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="text-sm text-red-500">{error}</p>}
          {loading && <p>Loading...</p>}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Player</TableHead>
                <TableHead>College</TableHead>
                <TableHead>Roll No</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Father's Name</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {players.map((player) => (
                <TableRow key={player.id || player.name}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={`https://picsum.photos/seed/${encodeURIComponent(player.name)}/100/100`} alt={player.name} data-ai-hint="person portrait" />
                        <AvatarFallback>
                          {player.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{player.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{player.college || '-'}</TableCell>
                  <TableCell>{player.rollNo || '-'}</TableCell>
                  <TableCell>{player.age ?? '-'}</TableCell>
                  <TableCell>{player.fatherName || '-'}</TableCell>
                  <TableCell>
                    <Button asChild variant="outline" size="sm">
                      <Link href="#">View Profile</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}