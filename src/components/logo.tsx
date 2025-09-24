import Link from 'next/link';
import { Dumbbell } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center space-x-2", className)}>
      <Dumbbell className="h-6 w-6 text-primary" />
      <span className="font-headline font-bold text-lg text-foreground">
        Khel Pathshala
      </span>
    </Link>
  );
}
