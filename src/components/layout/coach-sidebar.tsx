"use client";

import {
  Home,
  Package,
  Users,
  Settings,
  User,
  UserPlus,
  CalendarCheck,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";

export function CoachSidebar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/coach", label: "Dashboard", icon: Home },
    { href: "/coach/sessions", label: "Sessions", icon: Package },
    { href: "/coach/my-players", label: "My Players", icon: Users },
    { href: "/coach/players-attendance", label: "Players Attendance", icon: CalendarCheck },
    { href: "/coach/new-applicants", label: "New Applicants", icon: UserPlus },
    { href: "/coach/profile", label: "Profile", icon: User },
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
                href="/coach/settings"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  pathname === "/coach/settings" && "bg-muted text-primary"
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
