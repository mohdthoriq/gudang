import apiClient from "@/lib/api-client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from 'sonner';

export function useModelMutation() {
    const queryClient = useQueryClient();

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            const response = await apiClient.delete(`/models/${id}`);
            return response.data;
        },
        onMutate: () => {
            toast.loading('Menghapus model...', { id: 'delete-model' });
        },
        onSuccess: async () => {
            toast.dismiss('model-delete-toast');
            await queryClient.invalidateQueries({ queryKey: ['models'] });
            toast.success('Model berhasil dihapus', { id: 'delete-model' });
        },
        onError: () => {
            toast.dismiss('delete-model');
            toast.error('Gagal menghapus model', { id: 'delete-model' });
        }
    })

    const bulkDeleteMutation = useMutation({
        mutationFn: async (ids: string[]) => {
            const response = await apiClient.delete('/model', { data: { ids } });
            return response.data;
        },
        onMutate: () => {
            toast.loading('Menghapus model...', { id: 'bulk-delete-model' });
        },
        onSuccess: async () => {
            toast.dismiss('bulk-delete-model');
            await queryClient.invalidateQueries({ queryKey: ['models'] });
            toast.success('Model berhasil dihapus', { id: 'bulk-delete-model' });
        },
        onError: () => {
            toast.dismiss('bulk-delete-model');
            toast.error('Gagal menghapus model', { id: 'bulk-delete-model' });
        }

    })

    return {
        deleteMutation,
        bulkDeleteMutation
    }
}
