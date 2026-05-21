export interface DashboardStats {
  totalStock: number;
  lowStock: number;
  modelsCount: number;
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