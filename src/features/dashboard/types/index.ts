import { PaginationMeta } from "@/types";

export interface DashboardStats {
  totalStock: number;
  lowStockSkus: number;
  activeModels: number;
}

export interface TransactionItem {
  id: string;
  type: string;
  sku: string;
  description: string;
  location: string;
  qty: string; 
  time: string;
}

export interface MainDashboardData {
  overview: DashboardStats;
  recentMovements: TransactionItem[];
  pagination: PaginationMeta;
}