import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  HeartPulse,
  Award,
  Users,
  Star,
  MapPin,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function Home() {
  const coaches = [
    {
      name: 'Ravi Kumar',
      sport: 'Cricket',
      experience: '10+ years',
      location: 'Delhi',
      image: 'https://picsum.photos/seed/coach1/300/400',
      rating: 4.8,
    },
    {
      name: 'Sunita Sharma',
      sport: 'Athletics',
      experience: '8 years',
      location: 'Mumbai',
      image: 'https://picsum.photos/seed/coach2/300/400',
      rating: 4.9,
    },
    {
      name: 'Amit Patel',
      sport: 'Football',
      experience: '12 years',
      location: 'Bangalore',
      image: 'https://picsum.photos/seed/coach3/300/400',
      rating: 4.7,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-card">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url('https://picsum.photos/seed/hero-bg/1600/900')` }}
          data-ai-hint="sports background"
        ></div>
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary leading-tight">
            Unlock Your Sporting Potential
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            Khel Pathshala connects students with expert sports coaches to
            nurture talent and promote a healthy, active lifestyle.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/register">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/coaches">Find a Coach</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Meet Our Top Coaches
            </h2>
            <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
              Learn from the best to become the best.
            </p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {coaches.map((coach, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="overflow-hidden">
                    <div className="relative aspect-[3/4]">
                      <Image
                        src={coach.image}
                        alt={`Coach ${coach.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint="portrait person"
                      />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-headline text-xl font-bold">{coach.name}</h3>
                          <p className="text-primary font-medium">{coach.sport}</p>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Star className="h-3 w-3" /> {coach.rating}
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{coach.experience} of experience</p>
                      <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" /> {coach.location}
                      </div>
                      <Button className="mt-4 w-full" asChild>
                        <Link href="/coaches">View Profile</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
