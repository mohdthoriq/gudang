import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppHeader } from "./components/app-header";
import { AppSidebar } from "./components/app-sidebar";
import { SearchProvider } from "@/context/search-provider";

// Di src/features/layout/index.tsx
export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <SearchProvider>
        <AppSidebar /> {/* Kiri */}
        <SidebarInset className="flex flex-col h-screen">
          <AppHeader /> {/* Atas */}
          <main className="bg-white flex-1 p-6"> {/* Tengah */}
            {children}
          </main>
        </SidebarInset>
      </SearchProvider>
    </SidebarProvider>
  );
}

