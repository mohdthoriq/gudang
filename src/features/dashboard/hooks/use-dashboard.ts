"use client";

import { useState, useEffect } from "react";
import { getDashboardData } from "../action";
import { DashboardStats, TransactionItem } from "../types";
import { toast } from "sonner";

export const useDashboard = () => {
  const [data, setData] = useState<{ stats: DashboardStats; transactions: TransactionItem[] } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const result = await getDashboardData();
        if (!result.success) {
          toast.error(result.message);
          return;
        }
        setData({ stats: result.stats!, transactions: result.transactions! });
      } catch (e) {
        toast.error("Gagal mengambil data dari database");
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  return { data, isLoading };
};