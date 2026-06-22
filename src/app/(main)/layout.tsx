// src/app/(main)/layout.tsx
'use client'
import AppShell from "@/features/layout";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
