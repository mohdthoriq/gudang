// src/app/(main)/layout.tsx
import AppShell from "@/features/layout";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
