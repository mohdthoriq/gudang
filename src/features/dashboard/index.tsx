"use client";

import { useDashboard } from "./hooks/use-dashboard";
import { StatCard } from "./components/stat-card";
import { TableGroup } from "./components/table-group";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardFeature() {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse p-6">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-11 w-40 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <Skeleton className="xl:col-span-2 h-[500px] rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">
      {/* Header Khusus Gudang */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Overview Gudang</h1>
          <p className="text-sm text-muted-foreground">Monitoring stok dan mutasi barang secara real-time.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="rounded-xl h-11 px-6 border-border">
             Cetak Laporan
           </Button>
           <Button className="bg-primary hover:bg-primary/90 text-white gap-2 rounded-xl h-11 px-6 shadow-lg shadow-primary/20">
             <span className="material-symbols-outlined text-lg">add</span> 
             Update Stok
           </Button>
        </div>
      </div>

      {/* Metrics Gudang */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Stok Barang" 
          value={data?.stats.totalStock?.toLocaleString('id-ID') || 0} 
          icon="inventory_2" 
          variant="primary" 
          subText="Total unit di semua lokasi" 
        />
        <StatCard 
          label="Stok Menipis" 
          value={data?.stats.lowStock || 0} 
          icon="warning" 
          variant="error" 
          subText="Item di bawah batas minimum" 
        />
        <StatCard 
          label="Total Model Baju" 
          value={data?.stats.modelsCount || 0} 
          icon="category" 
          variant="primary" 
          subText="Kategori model aktif" 
        />
        <StatCard 
          label="Aktivitas Hari Ini" 
          value={data?.transactions.length || 0} 
          icon="history" 
          variant="secondary" 
          subText="Mutasi barang masuk/keluar" 
        />
      </div>

      {/* Konten Utama Gudang */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Histori Mutasi Barang */}
        <div className="xl:col-span-2">
          <TableGroup transactions={data?.transactions || []} />
        </div>

        {/* Info Tambahan Gudang */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
             <div className="flex items-center gap-2 mb-6 text-primary">
                <span className="material-symbols-outlined text-xl">warehouse</span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Status Gudang</span>
             </div>
             
             <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                   <span className="text-muted-foreground">Koneksi Database</span>
                   <div className="flex items-center gap-2 text-secondary font-bold">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                      </span>
                      Terhubung
                   </div>
                </div>
                <div className="flex justify-between items-center text-xs">
                   <span className="text-muted-foreground">Lokasi Aktif</span>
                   <span className="text-foreground font-bold text-right">Gudang Utama (Pusat)</span>
                </div>
                <div className="pt-4 border-t border-border mt-4">
                   <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Terakhir Update</p>
                   <p className="text-xs font-mono font-medium">{new Date().toLocaleString('id-ID')}</p>
                </div>
             </div>
          </div>

          {/* Banner Optimasi (Optional) */}
          <div className="rounded-2xl overflow-hidden relative border border-border h-[200px] shadow-sm">
             <div className="absolute inset-0 bg-primary/10">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
             </div>
             <div className="absolute inset-0 p-6 flex flex-col justify-center">
                <h4 className="text-primary font-bold text-lg mb-1">Butuh Bantuan?</h4>
                <p className="text-muted-foreground text-xs mb-4 leading-relaxed">
                  Hubungi tim IT jika ada kendala pada sinkronisasi stok atau printer label.
                </p>
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5 rounded-xl h-10 text-xs font-bold">
                  Buka Tiket Support
                </Button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
