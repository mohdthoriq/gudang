import { useQuery } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';
import { ApiResponse } from '@/types';
import { ModelData } from '@/types/domain/model';

interface UseModelsQueryprops {
    page?: number;
    limit?: number;
    search?: string;
    groupId?: string;
    categoryId?: string;
}

export function useModelsQuery(params?: UseModelsQueryprops) {
    return useQuery({
        queryKey: ['models', params],
        queryFn: async () => {
            const response = await apiClient.get<ApiResponse<ModelData>>('/models', { params });
            return response.data;
        },
        staleTime: 60 * 1000,
    })
}