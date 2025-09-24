
"use client";
import { useEffect, useState } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function RejectReasonForm({ onSubmit }: { onSubmit: (reason: string) => void }) {
  const [reason, setReason] = useState<string>("");
  return (
    <div className="grid gap-3 pt-2">
      <div className="grid gap-2">
        <Label htmlFor="reject-reason">Reason</Label>
        <Textarea id="reject-reason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Write a short reason..." />
      </div>
      <div className="flex justify-end gap-2">
        <DialogClose asChild>
          <Button variant="secondary">Cancel</Button>
        </DialogClose>
        <DialogClose asChild>
          <Button onClick={() => onSubmit(reason)} disabled={!reason.trim()}>Send</Button>
        </DialogClose>
      </div>
    </div>
  );
}

type Applicant = {
  id: string;
  name: string;
  sport?: string;
  college?: string;
  email?: string;
  createdAt?: string;
  rollNo?: string;
  age?: number | null;
  fatherName?: string;
};

export default function NewApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/coach/requests', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to load requests');
      setApplicants(data.applicants || []);
    } catch (e: any) {
      setError(e?.message || 'Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  const handleRejectWithReason = async (id: string, reason: string) => {
    try {
      const res = await fetch(`/api/coach/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reject', reason }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to update');
      toast({ title: 'Rejected', description: 'Reason sent to player' });
      setApplicants((prev) => prev.filter((a) => a.id !== id));
    } catch (e: any) {
      toast({ title: 'Failed', description: e?.message || 'Try again', variant: 'destructive' });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDecision = async (id: string, action: 'accept' | 'reject') => {
    try {
      const res = await fetch(`/api/coach/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to update');
      toast({ title: action === 'accept' ? 'Accepted' : 'Rejected' });
      setApplicants((prev) => prev.filter((a) => a.id !== id));
    } catch (e: any) {
      toast({ title: 'Failed', description: e?.message || 'Try again', variant: 'destructive' });
    }
  };

  const handleSendForm = async (requestId: string) => {
    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to create form');
      toast({ title: 'Form sent to player' });
      // Optionally keep the applicant pending, or remove if your flow considers it moved to forms
    } catch (e: any) {
      toast({ title: 'Failed to send form', description: e?.message || 'Try again', variant: 'destructive' });
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">New Applicants</h1>
      <p className="text-muted-foreground">
        Here you can review new player applications.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Applicant List</CardTitle>
          <CardDescription>
            Review the players who have applied for your coaching.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="text-sm text-red-500">{error}</p>}
          {loading && <p>Loading...</p>}
          {(!loading && applicants.length > 0) ? (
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
                {applicants.map((applicant) => (
                  <TableRow key={applicant.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={`https://picsum.photos/seed/${encodeURIComponent(applicant.name)}/100/100`} alt={applicant.name} data-ai-hint="person portrait" />
                          <AvatarFallback>
                            {applicant.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium">{applicant.name}</span>
                          {applicant.email && <span className="text-xs text-muted-foreground">{applicant.email}</span>}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{applicant.college || '-'}</TableCell>
                    <TableCell>{applicant.rollNo || '-'}</TableCell>
                    <TableCell>{applicant.age ?? '-'}</TableCell>
                    <TableCell>{applicant.fatherName || '-'}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="default" size="sm">Accept</Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Confirm</DialogTitle>
                              <DialogDescription>
                                do you want to accept this player or send a form for filling to knowing -
                              </DialogDescription>
                            </DialogHeader>
                            <div className="flex justify-end gap-2 pt-2">
                              <DialogClose asChild>
                                <Button variant="secondary" size="sm" onClick={() => handleSendForm(applicant.id)}>send form</Button>
                              </DialogClose>
                              <DialogClose asChild>
                                <Button variant="default" size="sm" onClick={() => handleDecision(applicant.id, 'accept')}>accept</Button>
                              </DialogClose>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="destructive" size="sm">Reject</Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Reject Player</DialogTitle>
                              <DialogDescription>
                                Please provide a reason for rejecting this player. This will be visible to the player.
                              </DialogDescription>
                            </DialogHeader>
                            <RejectReasonForm onSubmit={(reason) => handleRejectWithReason(applicant.id, reason)} />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              No new applicants at this time.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
