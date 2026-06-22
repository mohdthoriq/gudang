import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { QUERY_KEY } from '@/constants/query-key'
import apiClient from '@/lib/api-client'
import { BulkDeleteModelInput, DeleteModelInput } from '../types'

export function useDeleteModelMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (credentials: DeleteModelInput) => {
      // Menggunakan apiClient menggantikan deleteModelAction
      const response = await apiClient.delete(`/model/${credentials.id}`)
      return response.data
    },
    onMutate: () => {
      toast.loading('Menghapus model...', { id: 'models-toast' })
    },
    onSuccess: async () => {
      toast.dismiss('models-toast')
      // Refresh data di tabel otomatis
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.MODELS] })
      toast.success('Model berhasil dihapus.')
    },
    onError: () => {
      toast.dismiss('models-toast')
      toast.error('Gagal menghapus model.')
    },
  })
}

export function useBulkDeleteModelMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (credentials: BulkDeleteModelInput) => {
      // Menggunakan apiClient dengan method DELETE dan mengirim array ids di body
      const response = await apiClient.delete(`/model`, {
        data: { ids: credentials.ids }
      })
      return response.data
    },
    onMutate: () => {
      toast.loading('Menghapus model terpilih...', { id: 'models-bulk-toast' })
    },
    onSuccess: async () => {
      toast.dismiss('models-bulk-toast')
      // Refresh data di tabel otomatis
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEY.MODELS] })
      toast.success('Model terpilih berhasil dihapus.')
    },
    onError: () => {
      toast.dismiss('models-bulk-toast')
      toast.error('Gagal menghapus model terpilih.')
    },
  })
}
