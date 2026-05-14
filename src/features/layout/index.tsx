import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppHeader } from "./components/app-header";
import { AppSidebar } from "./components/app-sidebar";

// Di src/features/layout/index.tsx
export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar /> {/* Kiri */}
      <SidebarInset>
        <AppHeader /> {/* Atas */}
        <main className="p-6 bg-background"> {/* Tengah */}
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
