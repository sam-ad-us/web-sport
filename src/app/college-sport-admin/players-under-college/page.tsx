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

export default function PlayersUnderCollegePage() {
  const players = [
    {
      name: "Aarav Sharma",
      sport: "Cricket",
      status: "Verified",
      avatar: "https://picsum.photos/seed/aarav/100/100",
    },
    {
      name: "Vivaan Gupta",
      sport: "Football",
      status: "Verified",
      avatar: "https://picsum.photos/seed/vivaan/100/100",
    },
    {
      name: "Aditya Singh",
      sport: "Cricket",
      status: "Verified",
      avatar: "https://picsum.photos/seed/aditya/100/100",
    },
  ];

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Players Under College</h1>
      <p className="text-muted-foreground">A list of all verified players from your college.</p>

      <Card>
        <CardHeader>
          <CardTitle>Verified Players</CardTitle>
          <CardDescription>
            These players have been successfully verified by the college.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Player</TableHead>
                <TableHead>Sport</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {players.map((player) => (
                <TableRow key={player.name}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="person portrait" />
                        <AvatarFallback>
                          {player.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{player.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{player.sport}</TableCell>
                  <TableCell>
                    <Badge variant="default">{player.status}</Badge>
                  </TableCell>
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
