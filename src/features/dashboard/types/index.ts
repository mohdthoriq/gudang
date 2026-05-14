export interface DashboardStats {
  totalStock: number;
  lowStock: number;
  modelsCount: number;
  efficiency: string;
}

export interface TransactionItem {
  id: string;
  type: "IN" | "OUT";
  sku: string;
  description: string;
  location: string;
  qty: number;
  status: string;
  time: string;
}
