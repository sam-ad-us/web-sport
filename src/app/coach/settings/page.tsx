import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function CoachSettingsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>
        <p className="text-muted-foreground mb-8">
          Manage your account settings and preferences.
        </p>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>
                Manage your public-facing coach profile.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/coach/profile">Go to Profile</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>
                Manage your account details and security.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-semibold">Delete Account</h3>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </p>
                </div>
                <Button variant="destructive">Delete Account</Button>
              </div>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>
                Manage how you receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                    <Label htmlFor="new-applicants-email" className="flex flex-col gap-1">
                        <span className="font-semibold">New Applicants</span>
                        <span className="font-normal text-muted-foreground">Receive an email when a new player applies for your coaching.</span>
                    </Label>
                    <Switch id="new-applicants-email" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="session-reminders-email" className="flex flex-col gap-1">
                        <span className="font-semibold">Session Reminders</span>
                        <span className="font-normal text-muted-foreground">Get reminders for your upcoming coaching sessions.</span>
                    </Label>
                    <Switch id="session-reminders-email" defaultChecked />
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
