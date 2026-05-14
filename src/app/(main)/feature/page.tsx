// src/app/(main)/feature/page.tsx
import React from 'react';

export default function FeaturePage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight">Feature Baru</h2>
        <p className="text-muted-foreground">
          Ini adalah contoh fitur baru yang otomatis menggunakan Sidebar dan Navbar yang sama.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 font-semibold">
            <span className="material-symbols-outlined text-primary">auto_awesome</span>
            Otomatis Terintegrasi
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Tidak perlu lagi mengimpor Sidebar atau Navbar di setiap page baru.
          </p>
        </div>
      </div>
    </div>
  );
}
