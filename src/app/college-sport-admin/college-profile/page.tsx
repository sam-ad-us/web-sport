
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

export default function CollegeProfilePage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-2xl font-bold mb-4">College Profile</h1>

        <Card>
          <CardHeader>
            <CardTitle>Manage Your College's Profile</CardTitle>
            <CardDescription>
              Update your college's public information here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="college-name">College Name</Label>
                <Input id="college-name" placeholder="Your College Name" />
              </div>

               <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="A brief description of your college's sports culture and facilities."
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="address">Full Address</Label>
                <Textarea id="address" placeholder="Enter the full address of the college" />
              </div>

               <div className="grid gap-2">
                <Label htmlFor="website-url">College Official Website Link</Label>
                <Input id="website-url" placeholder="https://example.com" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="logo-url">College Logo URL</Label>
                  <Input id="logo-url" placeholder="https://example.com/logo.png" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cover-photo-url">Cover Photo URL</Label>
                  <Input id="cover-photo-url" placeholder="https://example.com/cover.jpg" />
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
