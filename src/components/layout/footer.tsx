import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Twitter, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-muted-foreground text-sm">
              Nurturing talent, promoting fitness. Connecting students with the best sports coaches.
            </p>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground">For Players & Coaches</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/register" className="text-muted-foreground hover:text-primary">Player Register</Link></li>
              <li><Link href="/register" className="text-muted-foreground hover:text-primary">Coach Register</Link></li>
              <li><Link href="/coaches" className="text-muted-foreground hover:text-primary">Find Coaches</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground">For Colleges</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/register-college" className="text-muted-foreground hover:text-primary">College Register</Link></li>
              <li><Link href="/players" className="text-muted-foreground hover:text-primary">Players</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold text-foreground">About Khel Pathshala</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">About</Link></li>
              <li><Link href="/features" className="text-muted-foreground hover:text-primary">Features</Link></li>
              <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Khel Pathshala. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
