"use client";

import { useState } from "react";
import { useDashboardQuery } from "./hooks/use-dashboard";
import { StatCard } from "./components/stat-card";
import { TableGroup } from "./components/table-group";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardFeature() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const { data, isLoading, isFetching } = useDashboardQuery({ page: currentPage, limit: itemsPerPage });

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

  const allTransactions = data?.recentMovements || [];
  const totalItems = data?.pagination?.totalItems || 0;
  const totalPages = data?.pagination?.totalPages || 0;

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
        </div>
      </div>

      {/* Metrics Gudang */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Stok Barang"
          value={data?.overview?.totalStock?.toLocaleString('id-ID') || 0}
          icon="inventory_2"
          variant="primary"
          subText="Total unit di semua lokasi"
        />
        <StatCard
          label="Stok Menipis"
          value={data?.overview?.lowStockSkus?.toLocaleString('id-ID') || 0}
          icon="warning"
          variant="error"
          subText="Item di bawah batas minimum"
        />
        <StatCard
          label="Total Model Baju"
          value={data?.overview?.activeModels?.toLocaleString('id-ID') || 0}
          icon="category"
          variant="primary"
          subText="Kategori model aktif"
        />
        <StatCard
          label="Aktivitas Hari Ini"
          value={data?.recentMovements?.length || 0}
          icon="history"
          variant="secondary"
          subText="Mutasi barang masuk/keluar"
        />
      </div>

      {/* Konten Utama Gudang */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Histori Mutasi Barang */}
        <div className="xl:col-span-2">
          <TableGroup
            transactions={allTransactions}
            currentPage={currentPage}
            itemsPerPage={data?.pagination?.limit || 10}
            totalItems={totalItems}
            totalPages={totalPages}
            onPageChange={(newPage) => setCurrentPage(newPage)}
            isLoading={isFetching}
          />
        </div>
      </div>
    </div>
  );
}
