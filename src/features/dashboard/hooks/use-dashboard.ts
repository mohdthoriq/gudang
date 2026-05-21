import { useQuery } from '@tanstack/react-query'
import type { ApiResponse } from '@/types'
import { DashboardStats, TransactionItem } from '../types'
import apiClient from '@/lib/api-client'

// Definisikan tipe balikan dari endpoint backend Anda
export interface MainDashboardData {
  stats: DashboardStats
  transactions: TransactionItem[]
}

export function useDashboardQuery() {
  return useQuery({
    queryKey: ['DASHBOARD', 'MAIN_OVERVIEW'],
    queryFn: async () => {
      // 1. Ambil data mentah dari Backend
      const response = await apiClient.get('/dashboard')
      const rawData = response.data.data

      // 2. 🚀 TERJEMAHKAN KE FORMAT FRONTEND (ADAPTER)
      const formattedData: MainDashboardData = {
        stats: {
          totalStock: rawData.overview.totalStock,
          lowStock: rawData.overview.lowStockSkus,
          modelsCount: rawData.overview.activeModels,
        },
        // Karena isi array-nya (id, type, sku, dll) sudah sama, 
        // kita bisa langsung pindahkan dari recentMovements ke transactions
        transactions: rawData.recentMovements 
      }

      // 3. Kembalikan data yang sudah rapi ke UI
      return formattedData
    },
  })
}