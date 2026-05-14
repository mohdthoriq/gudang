"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { AppHeader } from "./app-header";

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      {/* Sidebar tetap diam di kiri */}
      <AppSidebar />
      
      <SidebarInset className="bg-background">
        {/* Navbar tetap diam di atas */}
        <AppHeader />
        
        {/* Hanya bagian ini yang berubah-ubah isinya */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};
