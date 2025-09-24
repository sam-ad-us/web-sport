import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRight,
  Bike,
  Dumbbell,
  Footprints,
  PersonStanding,
  ShipWheel,
  Swords,
  Users,
  UtensilsCrossed,
  Wind,
} from "lucide-react";
import Link from "next/link";

export default function SportsPage() {
  const outdoorSports = [
    {
      name: "Cricket",
      icon: <Dumbbell className="h-8 w-8" />,
    },
    {
      name: "Football",
      icon: <Footprints className="h-8 w-8" />,
    },
    {
      name: "Basketball",
      icon: <ShipWheel className="h-8 w-8" />,
    },
    {
      name: "Tennis",
      icon: <Wind className="h-8 w-8" />,
    },
    {
      name: "Athletics",
      icon: <PersonStanding className="h-8 w-8" />,
    },
  ];

  const indoorSports = [
    {
      name: "Badminton",
      icon: <Wind className="h-8 w-8" />,
    },
    {
      name: "Table Tennis",
      icon: <UtensilsCrossed className="h-8 w-8" />,
    },
    {
      name: "Chess",
      icon: <Users className="h-8 w-8" />,
    },
    {
      name: "Boxing",
      icon: <Swords className="h-8 w-8" />,
    },
    {
      name: "Volleyball",
      icon: <Bike className="h-8 w-8" />,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
          Explore Sports
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
          Discover a variety of sports and find the perfect coach to help you excel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold font-headline mb-6 text-center">
            Outdoor Sports
          </h2>
          <div className="grid gap-6">
            {outdoorSports.map((sport) => (
              <Card key={sport.name} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <Link href="#" className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-secondary p-3 rounded-lg">
                        {sport.icon}
                      </div>
                      <span className="font-semibold text-lg">{sport.name}</span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold font-headline mb-6 text-center">
            Indoor Sports
          </h2>
          <div className="grid gap-6">
            {indoorSports.map((sport) => (
              <Card key={sport.name} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <Link href="#" className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-secondary p-3 rounded-lg">
                        {sport.icon}
                      </div>
                      <span className="font-semibold text-lg">{sport.name}</span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}