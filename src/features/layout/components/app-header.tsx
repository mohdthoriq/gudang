"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

/**
 * FILE: src/features/layout/components/app-header.tsx
 * KEGUNAAN: Menampilkan header atas, judul halaman, dan tombol penutup sidebar.
 * EDIT DI SINI: Jika ingin mengubah posisi tombol toggle atau gaya judul halaman.
 */
import { Bell, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSearch } from "@/context/search-provider";

export const AppHeader = () => {
  const pathname = usePathname();
  const { setOpen } = useSearch();

  const pageTitle = pathname.split("/").pop()?.replace(/-/g, " ") || "Dashboard";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border px-6 bg-white sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-xl font-bold capitalize text-foreground tracking-tight">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Global Search Trigger */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-9 w-9 text-muted-foreground"
          onClick={() => setOpen(true)}
        >
          <Search className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
          <Bell className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-4" />

        <div className="flex items-center gap-2 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-medium leading-none">Admin User</p>
            <p className="text-[10px] text-muted-foreground">Manager</p>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full bg-primary/10 text-primary">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};

