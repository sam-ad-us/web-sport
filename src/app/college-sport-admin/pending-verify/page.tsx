
"use client";

import { useState } from "react";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type PendingRequest = {
  name: string;
  sport: string;
  avatar: string;
};

const initialPendingPlayers: PendingRequest[] = [
  {
    name: "Rohan Verma",
    sport: "Basketball",
    avatar: "https://picsum.photos/seed/rohan/100/100",
  },
];

const initialPendingCoaches: PendingRequest[] = [
  {
    name: "Priya Singh",
    sport: "Tennis",
    avatar: "https://picsum.photos/seed/priya/100/100",
  },
];

export default function PendingVerifyPage() {
  const [pendingPlayers, setPendingPlayers] = useState(initialPendingPlayers);
  const [pendingCoaches, setPendingCoaches] = useState(initialPendingCoaches);

  const handleApprovePlayer = (playerName: string) => {
    setPendingPlayers(pendingPlayers.filter((p) => p.name !== playerName));
  };

  const handleRejectPlayer = (playerName: string) => {
    setPendingPlayers(pendingPlayers.filter((p) => p.name !== playerName));
  };

  const handleApproveCoach = (coachName: string) => {
    setPendingCoaches(pendingCoaches.filter((c) => c.name !== coachName));
  };

  const handleRejectCoach = (coachName: string) => {
    setPendingCoaches(pendingCoaches.filter((c) => c.name !== coachName));
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Pending Verification</h1>
      <p className="text-muted-foreground">
        Review and approve pending verification requests.
      </p>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Pending Player Requests</CardTitle>
            <CardDescription>
              These are the players awaiting verification from the college.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Sport</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingPlayers.map((request) => (
                  <TableRow key={request.name}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage
                            src={request.avatar}
                            alt={request.name}
                            data-ai-hint="person portrait"
                          />
                          <AvatarFallback>
                            {request.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{request.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{request.sport}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View Form
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="default" size="sm">
                              Approve
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Do you want to approve?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This action will mark the request as approved.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>No</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  handleApprovePlayer(request.name)
                                }
                              >
                                Yes
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                              Reject
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Do you want to Reject this form?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will
                                permanently reject the verification request.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>No</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleRejectPlayer(request.name)}
                              >
                                Yes
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending Coach Requests</CardTitle>
            <CardDescription>
              These are the coaches awaiting verification from the college.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Sport</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingCoaches.map((request) => (
                  <TableRow key={request.name}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage
                            src={request.avatar}
                            alt={request.name}
                            data-ai-hint="person portrait"
                          />
                          <AvatarFallback>
                            {request.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{request.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{request.sport}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View Form
                        </Button>
                         <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="default" size="sm">
                              Approve
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Do you want to approve?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This action will mark the request as approved.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>No</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  handleApproveCoach(request.name)
                                }
                              >
                                Yes
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                              Reject
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Do you want to Reject this form?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will
                                permanently reject the verification request.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>No</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleRejectCoach(request.name)}
                              >
                                Yes
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
