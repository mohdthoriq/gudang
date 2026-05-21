import { useQuery } from '@tanstack/react-query'
import { QUERY_KEY } from '@/constants/query-key'
import apiClient from '@/lib/api-client'

export interface ModelsQueryParams {
  page?: number
  limit?: number
  search?: string
  category_id?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export function useModelsQuery(params?: ModelsQueryParams) {
  return useQuery({
    queryKey: [
      QUERY_KEY.MODELS, 
      params?.page,
      params?.limit,
      params?.search,
      params?.category_id,
      params?.sortBy,
      params?.sortOrder,
    ],
    queryFn: async () => {
      // 1. Rangkai parameter URL
      const queryParams = new URLSearchParams({
        ...(params?.page ? { page: params.page.toString() } : {}),
        ...(params?.limit ? { limit: params.limit.toString() } : {}),
        ...(params?.search ? { search: params.search } : {}),
        ...(params?.category_id ? { category_id: params.category_id } : {}),
        ...(params?.sortBy ? { sortBy: params.sortBy } : {}),
        ...(params?.sortOrder ? { sortOrder: params.sortOrder } : {}),
      })

      const url = queryParams.toString()
        ? `/model?${queryParams.toString()}`
        : '/model'

      // 2. Tembak API menggunakan apiClient
      const response = await apiClient.get(url);
      
      if (!response.data) {
        throw new Error("Gagal mengambil data model");
      }

      return response.data.data;
    },
    staleTime: 5 * 60 * 1000,
  })
}
