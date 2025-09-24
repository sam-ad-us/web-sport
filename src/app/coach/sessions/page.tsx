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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";

type Session = {
  id?: string;
  address: string;
  date: string;
  time: string;
};

export default function CoachSessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);

  // Load sessions on mount
  useEffect(() => {
    void fetchSessions();
  }, []);

  async function fetchSessions() {
    try {
      const res = await fetch("/api/coach/sessions", { cache: "no-store" });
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
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      address: formData.get("address") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
    };
    try {
      const res = await fetch("/api/coach/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        form.reset();
        await fetchSessions();
      } else {
        // eslint-disable-next-line no-console
        console.error("Failed to create session", data?.error);
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Error creating session", err);
    }
  };

  const handleDelete = (indexToDelete: number) => {
    const sess = sessions[indexToDelete];
    if (!sess?.id) {
      setSessions((prevSessions) => prevSessions.filter((_, index) => index !== indexToDelete));
      return;
    }
    void (async () => {
      try {
        const res = await fetch(`/api/coach/sessions/${sess.id}`, { method: "DELETE" });
        const data = await res.json();
        if (res.ok && data.ok) {
          await fetchSessions();
        } else {
          // eslint-disable-next-line no-console
          console.error("Failed to delete session", data?.error);
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Error deleting session", err);
      }
    })();
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Sessions</h1>
      <p className="text-muted-foreground">
        Here you can manage your coaching sessions.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Create a new session</CardTitle>
          <CardDescription>
            Fill in the details below to schedule a new coaching session.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-4 items-end gap-4">
              <div className="grid gap-2 md:col-span-2">
                <Label htmlFor="address">Sport Ground Address</Label>
                <Input
                  id="address"
                  name="address"
                  placeholder="Enter the ground address"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" name="date" type="date" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="time">Time</Label>
                <Input id="time" name="time" type="time" required />
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <Button type="submit">Save Session</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {sessions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Scheduled Sessions</CardTitle>
            <CardDescription>
              Here are all the sessions you have scheduled.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Address</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((session, index) => (
                  <TableRow key={session.id ?? index}>
                    <TableCell>{session.address}</TableCell>
                    <TableCell>{session.date}</TableCell>
                    <TableCell>{session.time}</TableCell>
                    <TableCell>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleDelete(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
