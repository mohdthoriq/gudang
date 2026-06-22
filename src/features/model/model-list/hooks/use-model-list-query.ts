import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { QUERY_KEY } from '@/constants/query-key'
import apiClient from '@/lib/api-client'
import { PaginationApiResponse, PaginatedResult, ApiResponse } from '@/types'
// import { ModelListItem } from '../types'
import { ModelData } from '@/types/domain/model'

export interface ModelsQueryParams {
  page?: number
  limit?: number
  search?: string
  categoryId?: string
  groupId?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export function useModelsQuery(params?: ModelsQueryParams) {
  return useQuery<PaginatedResult<ModelData> | undefined>({
    queryKey: [
      QUERY_KEY.MODELS,
      params?.page,
      params?.limit,
      params?.search,
      params?.categoryId,
      params?.groupId,
      params?.sortBy,
      params?.sortOrder,
    ],
    queryFn: async () => {
      const queryParams = new URLSearchParams({
        ...(params?.page ? { page: params.page.toString() } : {}),
        ...(params?.limit ? { limit: params.limit.toString() } : {}),
        ...(params?.search ? { search: params.search } : {}),
        ...(params?.categoryId ? { category_id: params.categoryId } : {}),
        ...(params?.groupId ? { group_id: params.groupId } : {}),
        ...(params?.sortBy ? { sortBy: params.sortBy } : {}),
        ...(params?.sortOrder ? { sortOrder: params.sortOrder } : {}),
      })

      const url = queryParams.toString()
        ? `/model?${queryParams.toString()}`
        : '/model'

      const response = await apiClient.get<ApiResponse<PaginatedResult<ModelData>>>(url)
      
      return response.data.data ?? undefined
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
    retry: 1,
  })
}