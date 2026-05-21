import apiClient from "@/lib/api-client"
import { ApiResponse } from "@/types"
import { useQuery } from "@tanstack/react-query"

interface ModelFormQueryParams {
    id: string
}

export type ModelData = {
    id: string
    name: string
    groupId: string
    categoryId: string
    createdAt: Date
    updatedAt: Date
}

export function useModelByIdQuery(params?: ModelFormQueryParams) {
    return useQuery<ModelData | null>({
        queryKey: ['model-by-id', params?.id],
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