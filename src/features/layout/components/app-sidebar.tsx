"use client";

import * as React from "react";
import { NAV_ITEMS } from "../hooks/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Package } from "lucide-react";
import Link from "next/link";

/**
 * FILE: src/features/layout/components/app-sidebar.tsx
 * KEGUNAAN: Mengatur struktur, isi menu, dan footer dari Sidebar kiri.
 * EDIT DI SINI: Jika ingin menambah menu baru atau mengubah logo/identitas aplikasi.
 */
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar 
      collapsible="icon" // <--- INI PENTING: Membuat sidebar hanya menyisakan icon saat ditutup
      className="border-r border-sidebar-border bg-sidebar" 
      {...props}
    >
      <SidebarHeader className="h-16 border-b border-sidebar-border flex items-center px-6">

        {/* LOGO & NAMA APLIKASI: Edit di sini untuk ganti nama atau icon */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Package className="size-5" />
          </div>
        </div>
      </SidebarHeader>


      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground/70">
            Menu Utama
          </SidebarGroupLabel>
          <SidebarMenu>
            {NAV_ITEMS.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.url}
                  tooltip={{
                    children: item.title,
                    className: "bg-primary text-primary-foreground font-semibold",
                  }}
                  className={cn(
                    "transition-colors hover:bg-sidebar-accent",
                    pathname === item.url && "bg-primary text-primary-foreground font-medium hover:bg-primary/90 hover:text-primary-foreground"
                  )}
                >
                  <Link href={item.url}>
                    <item.icon className={cn(
                      "size-4",
                      pathname === item.url ? "text-primary-foreground" : "text-muted-foreground"
                    )} />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>

              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        {/* Placeholder untuk NavUser / Profile Dropdown */}
        {/* <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
            AD
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-sidebar-foreground">Admin Gudang</span>
            <span className="text-[10px] text-muted-foreground">Main Warehouse</span>
          </div>
        </div> */}
      </SidebarFooter>
    </Sidebar>
  );
}
