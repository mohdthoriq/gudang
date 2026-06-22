import { useQuery, keepPreviousData } from '@tanstack/react-query'
import apiClient from '@/lib/api-client'
import { MainDashboardData } from '../types'
import { PaginationApiResponse } from '@/types'

// 1. Buat interface untuk parameter agar rapi dan mudah diperluas
export interface DashboardQueryParams {
  page?: number
  limit?: number
}

export function useDashboardQuery(params?: DashboardQueryParams) {
  return useQuery({
    // 2. WAJIB: Masukkan page & limit ke queryKey agar React Query nge-fetch ulang saat ganti halaman
    queryKey: ['DASHBOARD', 'MAIN_OVERVIEW', params?.page, params?.limit],
    
    queryFn: async () => {
      // 3. Susun URL parameter dengan aman
      const queryParams = new URLSearchParams()
      if (params?.page) queryParams.set('page', params.page.toString())
      if (params?.limit) queryParams.set('limit', params.limit.toString())

      const url = queryParams.toString()
        ? `/dashboard?${queryParams.toString()}`
        : '/dashboard'

      const response = await apiClient.get<PaginationApiResponse<MainDashboardData>>(url)

      // 4. Mencegah Stale State / Bug UI nyangkut dengan destructuring object
      return response.data.data
    },
    // Opsional: Tambahkan staleTime agar tidak terlalu sering loading saat pindah tab
    staleTime: 60 * 1000, 
    placeholderData: keepPreviousData,
  })
}
