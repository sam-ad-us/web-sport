import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin } from "lucide-react";

export default function CollegesPage() {
  const colleges = [
    {
      name: "Maulana Azad National Urdu University",
      location: "Hyderabad, Telangana",
      image: "https://picsum.photos/seed/college1/600/400",
      logo: "https://picsum.photos/seed/logo1/100/100",
    },
    // Add more colleges here as they are registered
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">
          Registered Colleges
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
          Find top colleges nurturing sports talent across the nation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {colleges.map((college) => (
          <Card key={college.name} className="overflow-hidden">
            <div className="relative aspect-video">
              <Image
                src={college.image}
                alt={`Image of ${college.name}`}
                fill
                className="object-cover"
                data-ai-hint="college campus"
              />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0">
                   <Image
                    src={college.logo}
                    alt={`${college.name} logo`}
                    fill
                    className="object-contain rounded-full border"
                    data-ai-hint="university logo"
                  />
                </div>
                <div>
                  <CardTitle className="text-lg font-headline leading-tight">{college.name}</CardTitle>
                  <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" /> {college.location}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Button className="w-full" asChild>
                  <Link href="#">View College</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
