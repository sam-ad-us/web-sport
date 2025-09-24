import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlayerPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
           <div className="grid gap-6 md:grid-cols-3">

        <div className="md:col-span-2 grid gap-4 md:grid-cols-2 md:gap-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+10</div>
              <p className="text-xs text-muted-foreground">
                You have 2 sessions this week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+25%</div>
              <p className="text-xs text-muted-foreground">
                +5% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar: Notice */}
        <aside className="md:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Notice</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="border-l-2 border-primary pl-3">
                  Fitness test scheduled on Monday at 7:00 AM.
                </li>
                <li className="border-l-2 border-primary pl-3">
                  Submit your player-forms by Friday.
                </li>
                <li className="border-l-2 border-primary pl-3">
                  Next tournament registration closes this week.
                </li>
              </ul>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
