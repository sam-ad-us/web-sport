"use client";

import {
  Home,
  LineChart,
  Package,
  Settings,
  Users,
  User,
  ShieldCheck,
  Megaphone,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";

export function PlayerSidebar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/player", label: "Dashboard", icon: Home },
    { href: "/player/sessions", label: "Sessions", icon: Package },
    { href: "/player/performance", label: "Performance", icon: LineChart },
    { href: "/player/see-coaches", label: "Coaches", icon: Users },
    { href: "/player/profile", label: "Profile", icon: User },
    { href: "/player/get-verified", label: "Get Verified", icon: ShieldCheck },
    { href: "/player/notice", label: "Notice", icon: Megaphone },
  ];

  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Logo />
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  pathname === link.href && "bg-muted text-primary"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <Link
                href="/player/settings"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  pathname === "/player/settings" && "bg-muted text-primary"
                )}
              >
                <Settings className="h-4 w-4" />
                Settings
              </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
