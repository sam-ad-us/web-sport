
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
import { Textarea } from "@/components/ui/textarea";

export default function GetVerifiedPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-2xl font-bold mb-4">Get Verified</h1>
        <p className="text-muted-foreground mb-8">
          Verify your account by providing the necessary details and documents.
        </p>

        <Card>
          <CardHeader>
            <CardTitle>Verification Form</CardTitle>
            <CardDescription>
              Fill out the form below for verification. This will add a verified
              badge to your profile.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="full-name">Full Name</Label>
                  <Input id="full-name" placeholder="As per your college records" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="father-name">Father's Name</Label>
                  <Input id="father-name" placeholder="As per your college records" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="course">Course</Label>
                  <Input id="course" placeholder="e.g., B.Tech" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="roll-no">Roll No.</Label>
                  <Input id="roll-no" placeholder="Your college roll number" />
                </div>
              </div>

               <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="sports-preference">Sports Preference</Label>
                  <Input id="sports-preference" placeholder="e.g., Cricket" />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="address">Permanent Address</Label>
                <Textarea id="address" placeholder="As per your Aadhar or College ID" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="document">ID No. or UNIQ Sport ID</Label>
                <Input id="document" placeholder="Enter your ID number" />
                <p className="text-sm text-muted-foreground">
                  Please enter your College ID number or UNIQ Sport ID.
                </p>
              </div>

              <div className="flex justify-end">
                <Button type="submit">Submit for Verification</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
