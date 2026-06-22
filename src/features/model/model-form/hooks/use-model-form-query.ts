import apiClient from "@/lib/api-client"
import { ApiResponse } from "@/types"
import { ModelData } from "@/types/domain/model"
import { useQuery } from "@tanstack/react-query"

interface ModelFormQueryParams {
    id: string
}

export function useModelByIdQuery(params?: ModelFormQueryParams) {
    return useQuery<ModelData | null>({
        queryKey: ['models', params?.id],
        queryFn: async () => {
            const url = `/model/${params?.id}`
            const response = await apiClient.get<ApiResponse<ModelData>>(url)
            return response.data.data
        },
        enabled: !!params?.id,
        staleTime: 5 * 60 * 1000,
        retry: 1,
    })
}

export function useGroupsQuery() {
    return useQuery<{ id: string; name: string }[] | null>({
        queryKey: ['groups'],
        queryFn: async () => {
            const response = await apiClient.get<{ success: boolean; data: { id: string; name: string }[] }>('/group?limit=100')
            return response.data.data
        },
        staleTime: 5 * 60 * 1000,
    })
}

export function useCategoriesQuery() {
    return useQuery<{ id: string; name: string }[] | null>({
        queryKey: ['categories'],
        queryFn: async () => {
            const response = await apiClient.get<{ success: boolean; data: { id: string; name: string }[] }>('/category?limit=100')
            return response.data.data
        },
        staleTime: 5 * 60 * 1000,
    })
}