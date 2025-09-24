"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type PlayerForm = {
  id: string;
  title: string;
  createdAt: string;
};

export default function PlayerNoticePage() {
  const [forms, setForms] = useState<PlayerForm[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notices, setNotices] = useState<any[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/player/forms", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data?.error || "Failed to load notices");
        if (!active) return;
        setForms((data.forms || []).map((f: any) => ({ id: f.id, title: f.title, createdAt: f.createdAt })));
        // Load rejection notices as well
        const res2 = await fetch("/api/player/notices", { cache: "no-store" });
        const data2 = await res2.json();
        if (res2.ok && data2.ok) {
          setNotices(data2.notices || []);
        }
      } catch (e: any) {
        if (active) setError(e?.message || "Failed to load notices");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Notice</h1>

      {/* Rejection notices */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Messages from your coach.</CardDescription>
        </CardHeader>
        <CardContent>
          {!loading && notices.length === 0 && (
            <p className="text-sm text-muted-foreground">No new notifications.</p>
          )}
          <div className="grid gap-3">
            {notices.map((n) => (
              <div key={n.id} className="border rounded-md p-3">
                <div className="text-sm">
                  {n.type === 'request_rejected' ? (
                    <>
                      <span className="font-medium">{n.coachName || 'Coach'}</span> rejected your request.
                      {n.message && (
                        <div className="text-xs text-muted-foreground mt-1">Reason: {n.message}</div>
                      )}
                    </>
                  ) : (
                    <span>{n.message}</span>
                  )}
                </div>
                <div className="text-[11px] text-muted-foreground mt-1">{new Date(n.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Forms from your coach</CardTitle>
          <CardDescription>Fill these forms requested by your coach.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="text-sm text-red-500">{error}</p>}
          {loading && <p>Loading...</p>}
          {!loading && forms.length === 0 && (
            <p className="text-sm text-muted-foreground">No new forms.</p>
          )}
          <div className="grid gap-3">
            {forms.map((form) => (
              <div key={form.id} className="flex items-center justify-between border rounded-md p-3">
                <div>
                  <div className="font-medium">{form.title}</div>
                  <div className="text-xs text-muted-foreground">Requested on {new Date(form.createdAt).toLocaleString()}</div>
                </div>
                <Link href="/player/player-forms">
                  <Button size="sm">Fill Form</Button>
                </Link>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
