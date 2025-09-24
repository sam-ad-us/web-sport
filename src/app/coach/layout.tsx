import { CoachSidebar } from "@/components/layout/coach-sidebar";

export default function CoachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <CoachSidebar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
