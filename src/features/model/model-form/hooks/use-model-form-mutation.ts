import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CreateModelFormData } from "../types/model-form-schema"
import apiClient from "@/lib/api-client"
import { toast } from "sonner"

export function useCreateModelMutation() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: async (data: CreateModelFormData) => {
            const response = await apiClient.post('/model', data)
            return response.data
        },
        onMutate: () => {
            toast.loading('Sedang menambahkan model...', {id: 'model-toast'})
        },
        onSuccess: async () => {
            toast.dismiss('model-toast')
            await queryClient.invalidateQueries({ queryKey: ['models']})
            toast.success('Model berhasil ditambahkan')
        },
        onError: (error: Error) => {
            toast.dismiss('model-toast')
            toast.error(error?.message || 'Gagal menambahkan model')
        }
    })
}

export function useUpdateModelMutation() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: async ({id, data}: {id: string, data: CreateModelFormData}) => {
            const response = await apiClient.put(`/model/${id}`, data)
            return response.data
        },
        onMutate: () => {
            toast.loading('Sedang memperbarui model...', {id: 'model-toast'})
        },
        onSuccess: async () => {
            toast.dismiss('model-toast')
            await queryClient.invalidateQueries({ queryKey: ['models']})
            toast.success('Model berhasil diperbarui')
        },
        onError: (error: Error) => {
            toast.dismiss('model-toast')
            toast.error(error?.message || 'Gagal memperbarui model')
        }
    })
}