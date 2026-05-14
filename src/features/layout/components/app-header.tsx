"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

/**
 * FILE: src/features/layout/components/app-header.tsx
 * KEGUNAAN: Menampilkan header atas, judul halaman, dan tombol penutup sidebar.
 * EDIT DI SINI: Jika ingin mengubah posisi tombol toggle atau gaya judul halaman.
 */
export const AppHeader = () => {
  const pathname = usePathname();
  
  // Logika sederhana untuk merubah path menjadi judul (misal: /dashboard/category -> Category)
  const pageTitle = pathname.split("/").pop()?.replace(/-/g, " ") || "Dashboard";

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-4 bg-card sticky top-0 z-10">
      {/* TOMBOL TOGGLE SIDEBAR: Ada di samping tulisan Dashboard/Judul Halaman */}
      <SidebarTrigger className="-ml-1" />

      <Separator orientation="vertical" className="mr-2 h-4" />
      <h1 className="text-sm font-semibold capitalize text-foreground tracking-tight">
        {pageTitle}
      </h1>
    </header>
  );
};
