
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
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
type Session = {
  id?: string;
  address: string;
  date: string;
  time: string;
  coachId?: string;
};

export default function PlayerSessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/player/sessions", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.ok) {
          setSessions(data.sessions as Session[]);
        } else {
          // eslint-disable-next-line no-console
          console.error("Failed to load sessions", data?.error);
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Error loading sessions", err);
      }
    })();
  }, []);
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Upcoming Sessions</h1>
      <p className="text-muted-foreground">
        Here are the coaching sessions scheduled by your coach.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Scheduled Sessions</CardTitle>
          <CardDescription>
            You can join any of the upcoming sessions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Address</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session, index) => (
                <TableRow key={session.id ?? index}>
                  <TableCell>{session.address}</TableCell>
                  <TableCell>{session.date}</TableCell>
                  <TableCell>{session.time}</TableCell>
                  <TableCell>
                    <Button variant="outline">Join</Button>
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

