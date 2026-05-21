import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { type CreateModelFormData, createModelSchema } from '../types/model-form-schema'
import {
  useCreateModelMutation,
  useUpdateModelMutation,
} from './use-model-form-mutation'
import { AxiosError } from 'axios'
import { ApiResponse } from '@/types'

// Sesuaikan dengan tipe data Model Anda
type ModelData = {
  id: string
  name: string
  groupId: string
  categoryId: string
  createdAt: Date
  updatedAt: Date
}

type UseModelsFormProps = {
  currentRow?: ModelData | null
  onSuccess?: (data: ModelData) => void
}

export function useModelsForm({ currentRow, onSuccess }: UseModelsFormProps = {}) {
  const isEdit = !!currentRow

  const defaultValues = useMemo(
    () => ({
      name: currentRow?.name ?? '',
      groupId: currentRow?.groupId ?? '',
      categoryId: currentRow?.categoryId ?? '',
    }),
    [currentRow]
  )

  const form = useForm<CreateModelFormData>({
    resolver: zodResolver(createModelSchema),
    defaultValues,
  })

  useEffect(() => {
    if (currentRow) {
      form.reset(defaultValues)
    }
  }, [currentRow, form, defaultValues])

  const createMutation = useCreateModelMutation()
  const updateMutation = useUpdateModelMutation()

  const errors = form.formState.errors
  const firstError = Object.values(errors)[0]
  
  const mutationError = (createMutation.error || updateMutation.error) as ApiResponse<{
    available?: boolean
    message?: string
  }> | null

  const errorMessage =
    (mutationError
      ? mutationError.data?.message ||
        (mutationError as unknown as AxiosError<ApiResponse>).response?.data?.message ||
        mutationError.message
      : undefined) ||
    (firstError && 'message' in firstError
      ? (firstError.message as string)
      : undefined)

  const onSubmit = async (data: CreateModelFormData) => {
    try {
      if (isEdit && currentRow) {
        const response = await updateMutation.mutateAsync({
          id: currentRow.id,
          data,
        })
        form.reset()
        if (onSuccess) onSuccess(response)
        else history.back()
      } else {
        const response = await createMutation.mutateAsync(data)
        form.reset()
        if (onSuccess) onSuccess(response)
        else history.back()
      }
    } catch (error) {
      console.error(error)
    }
  }

  return {
    form,
    onSubmit,
    isSubmitting: createMutation.isPending || updateMutation.isPending,
    errorMessage
  }
}