'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/coaches', label: 'Coaches' },
  { href: '/players', label: 'Players' },
  { href: '/colleges', label: 'Colleges' },
  { href: '/sports', label: 'Sports' },
];

// Only show auth buttons on these paths
const authButtonPaths = new Set<string>([
  '/',
  '/coaches',
  '/players',
  '/colleges',
  '/sports',
]);

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [user, setUser] = useState<any | null>(null);
  const showAuth = authButtonPaths.has(pathname || '/');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        const data = await res.json();
        if (!active) return;
        if (res.ok && data.ok && data.user) setUser(data.user);
        else setUser(null);
      } catch {
        if (active) setUser(null);
      }
    })();
    return () => { active = false; };
  }, [pathname]);

  const NavLink = ({
    href,
    label,
    className,
  }: {
    href: string;
    label: string;
    className?: string;
  }) => (
    <Link
      href={href}
      className={cn(
        'transition-colors hover:text-primary',
        pathname === href
          ? 'text-primary font-semibold'
          : 'text-muted-foreground',
        className
      )}
      onClick={() => setSheetOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium ml-10">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none">
                <Avatar className="h-8 w-8">
                  {/* If you later add avatar url in profile, replace src below */}
                  <AvatarImage src={user.profile?.avatar || ''} alt={user.profile?.fullName || user.email} />
                  <AvatarFallback>
                    {(user.profile?.fullName || user.email || 'U').charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="truncate">{user.profile?.fullName || user.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={user.role === 'coach' ? '/coach' : user.role === 'player' ? '/player' : '/admin'}>Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={user.role === 'player' ? '/player/profile' : user.role === 'coach' ? '/coach/profile' : '/admin'}>Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={async () => {
                    try {
                      await fetch('/api/auth/logout', { method: 'POST' });
                    } catch {}
                    setUser(null);
                    router.push('/');
                  }}
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            showAuth && (
              <>
                <Button variant="ghost" asChild><Link href="/login">Log In</Link></Button>
                <Button asChild><Link href="/register">Get Started</Link></Button>
              </>
            )
          )}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Logo />
              <nav className="grid gap-6 text-lg font-medium mt-10">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.href}
                    {...link}
                    className="text-muted-foreground"
                  />
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
