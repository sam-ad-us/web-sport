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

export default function CoachesUnderCollegePage() {
  const coaches = [
    {
      name: "Sam Ad Us",
      sport: "Chess",
      experience: "5 years",
      status: "Verified",
      avatar: "https://picsum.photos/seed/samadus/100/100",
    },
    // Add more coaches as they are verified
  ];

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Coaches Under College</h1>
      <p className="text-muted-foreground">A list of all verified coaches from your college.</p>

      <Card>
        <CardHeader>
          <CardTitle>Verified Coaches</CardTitle>
          <CardDescription>
            These coaches have been successfully verified by the college.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coach</TableHead>
                <TableHead>Sport</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coaches.map((coach) => (
                <TableRow key={coach.name}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={coach.avatar} alt={coach.name} data-ai-hint="person portrait" />
                        <AvatarFallback>
                          {coach.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{coach.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{coach.sport}</TableCell>
                  <TableCell>{coach.experience}</TableCell>
                  <TableCell>
                    <Badge variant="default">{coach.status}</Badge>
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
