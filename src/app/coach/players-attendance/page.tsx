"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Minus } from "lucide-react";

type Player = {
  id?: string;
  name: string;
  avatar?: string;
  totalAttendance: number;
};

export default function PlayersAttendancePage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [attendanceCounters, setAttendanceCounters] = useState<
    Record<string, number>
  >({});

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/coach/players", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.ok) {
          const list: Player[] = (data.players as any[]).map((p) => ({
            id: p.id,
            name: p.name || p.email,
            avatar: "",
            totalAttendance: 0,
          }));
          setPlayers(list);
        } else {
          // eslint-disable-next-line no-console
          console.error("Failed to load players", data?.error);
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Error loading players", err);
      }
    })();
  }, []);

  const handleCounterChange = (playerName: string, amount: number) => {
    setAttendanceCounters((prev) => ({
      ...prev,
      [playerName]: Math.max(0, (prev[playerName] || 0) + amount),
    }));
  };

  const handleSave = (playerName: string) => {
    setPlayers((prevPlayers) =>
      prevPlayers.map((player) =>
        player.name === playerName
          ? {
              ...player,
              totalAttendance:
                player.totalAttendance + (attendanceCounters[playerName] || 0),
            }
          : player
      )
    );
    setAttendanceCounters((prev) => ({
      ...prev,
      [playerName]: 0,
    }));
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Players Attendance</h1>
      <p className="text-muted-foreground">
        Here you can track player attendance for your sessions.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Sheet</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {players.map((player) => (
              <div
                key={player.id ?? player.name}
                className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3 border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    {player.avatar ? (
                      <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="person portrait" />
                    ) : null}
                    <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{player.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Total Attendance:
                  </span>
                  <span className="font-bold">{player.totalAttendance}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleCounterChange(player.name, -1)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="font-bold w-10 text-center">
                    {attendanceCounters[player.name] || 0}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleCounterChange(player.name, 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleSave(player.name)}
                    disabled={(attendanceCounters[player.name] || 0) === 0}
                  >
                    Save
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
