"use client";

import { PlayerSidebar } from "@/components/layout/player-sidebar";
import { Toaster } from "@/components/ui/toaster";
import { ToastProvider } from "@/components/ui/toast";

export default function PlayerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <PlayerSidebar />
      <main className="flex-1">
        <ToastProvider>
          {children}
          <Toaster />
        </ToastProvider>
      </main>
    </div>
  );
}
