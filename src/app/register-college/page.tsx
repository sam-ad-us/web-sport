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
import Link from "next/link";

export default function RegisterCollegePage() {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <Card className="mx-auto w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">
            Register Your College
          </CardTitle>
          <CardDescription>
            Fill in the details below to get your college listed on Khel Pathshala.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="college-name">College Name</Label>
                <Input id="college-name" placeholder="Your College Name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Full Address</Label>
                <Textarea id="address" placeholder="Enter the full address of the college" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="City" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" placeholder="State" required />
                </div>
              </div>
               <div className="grid gap-2">
                <Label htmlFor="contact-person">Contact Person Name</Label>
                <Input id="contact-person" placeholder="Full Name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contact-email">Contact Email</Label>
                <Input id="contact-email" type="email" placeholder="official@example.com" required />
              </div>

              <Button type="submit" className="w-full">
                Submit for Verification
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Already registered?{" "}
              <Link href="/login" className="underline">
                Log in
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
