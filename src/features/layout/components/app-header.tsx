"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Bell, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSearch } from "@/context/search-provider";
import { Header } from "@/components/layout/header";

export const AppHeader = () => {
  const pathname = usePathname();
  const { setOpen } = useSearch();

  // Fungsi untuk membuat breadcrumb title
  // const getPageTitle = (path: string) => {
  //   const segments = path.split("/").filter(Boolean);
    
  //   if (segments.length === 0) return "Dashboard";

  //   const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  //   const formattedSegments = segments.map((segment) => {
  //     if (uuidRegex.test(segment)) {
  //       return "Detail";
  //     }
  //     return segment.replace(/-/g, " ");
  //   });

  //   return formattedSegments.join(" > ");
  // };

  // const pageTitle = getPageTitle(pathname);

  return (
    <Header fixed className="bg-white border-b border-border shadow-none">
      {/* KIRI: Sidebar trigger & Title */}
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        {/* <h1 className="text-xl font-bold capitalize text-foreground tracking-tight">
          {pageTitle}
        </h1> */}
      </div>

      {/* KANAN: Actions & Profile */}
      {/* 3. Tambahkan 'ml-auto' di sini agar area kanan ini terdorong maksimal ke ujung */}
      <div className="flex items-center gap-3 ml-auto">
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
      
    </Header>
  );
};
