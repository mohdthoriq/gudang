import { useEffect, useMemo, useRef, useState } from 'react'
import type { AxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { type ApiResponse } from '@/types'
import { type ModelData } from '@/types/domain/model'
import { toast } from 'sonner'
import {
  type CreateModelFormData,
  createModelSchema,
} from '../types/model-form-schema'
import {
  useCreateModelMutation,
  useUpdateModelMutation,
  // useUploadImageModel, // Pastikan mutation upload ini sudah didefinisikan
} from './use-model-form-mutation'

type UseModelsFormProps = {
  currentRow?: ModelData | null
  onSuccess?: (data: ModelData) => void
}

export function useModelsForm({
  currentRow,
  onSuccess,
}: UseModelsFormProps = {}) {
  const router = useRouter()
  // const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  // const [existingImages, setExistingImages] = useState<string[]>([])
  // const fileInputRef = useRef<HTMLInputElement>(null)

  const isEdit = !!currentRow
  
  const defaultValues = useMemo(
    () =>
      isEdit
        ? {
            name: currentRow?.name ?? '',
            groupId: (currentRow as any)?.groupId ?? currentRow?.group?.id ?? '',
            categoryId: (currentRow as any)?.categoryId ?? currentRow?.category?.id ?? '',
          }
        : {
            name: '',
            groupId: '',
            categoryId: '',
          },
    [currentRow, isEdit]
  )

  const form = useForm<CreateModelFormData>({
    resolver: zodResolver(createModelSchema),
    defaultValues: defaultValues,
  })

  // Sinkronisasi nilai form saat currentRow berubah (e.g. setelah fetch data)
  useEffect(() => {
    if (currentRow) {
      form.reset({
        name: currentRow.name ?? '',
        groupId: (currentRow as any).groupId ?? currentRow.group?.id ?? '',
        categoryId: (currentRow as any).categoryId ?? currentRow.category?.id ?? '',
      })
    }
  }, [currentRow, form])

  // const handleBoxClick = () => {
  //   fileInputRef.current?.click()
  // }

  // const handleDragOver = (e: React.DragEvent) => {
  //   e.preventDefault()
  // }

  // const handleDrop = (e: React.DragEvent) => {
  //   e.preventDefault()
  //   handleFileSelect(e.dataTransfer.files)
  // }

  // const handleFileSelect = (files: FileList | null) => {
  //   if (!files) return
  //   const newFiles = Array.from(files)
  //   setUploadedFiles((prev) => [...prev, ...newFiles])

  //   // OPTIMASI: Menggunakan Object URL untuk preview gambar. 
  //   // Jauh lebih ringan dan cepat daripada merender string Base64 yang berat di memori.
  //   const previewUrls = newFiles.map((file) => URL.createObjectURL(file))

  //   const currentImages = form.getValues('images') || []
  //   form.setValue('images', [...currentImages, ...previewUrls])
  // }

  // const removeFile = (indexToRemove: number, source: 'new' | 'existing') => {
  //   if (source === 'new') {
  //     setUploadedFiles((prev) =>
  //       prev.filter((_, index) => index !== indexToRemove)
  //     )
  //     const currentImages = (form.getValues('images') as string[]) || []
  //     form.setValue(
  //       'images',
  //       currentImages.filter((_, index) => index !== indexToRemove)
  //     )
  //   } else {
  //     setExistingImages((prev) =>
  //       prev.filter((_, index) => index !== indexToRemove)
  //     )
  //   }
  // }

  const createMutation = useCreateModelMutation()
  const updateMutation = useUpdateModelMutation()
  // const uploadImageMutation = useUploadImageModel()

  const errors = form.formState.errors
  const firstError = Object.values(errors)[0]
  
  const mutationError = (createMutation.error || updateMutation.error) as ApiResponse<{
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
      // let newImageUrls: string[] = []

      // if (uploadedFiles.length + existingImages.length > 10) {
      //   toast.error('Maksimal total 10 gambar')
      //   return
      // }

      // 1. Jalankan upload jika ada file baru yang dipilih
      // if (uploadedFiles.length > 0) {
      //   const formData = new FormData()
      //   uploadedFiles.forEach((file) => {
      //     formData.append('images', file)
      //   })

      //   const uploadResponse = await uploadImageMutation.mutateAsync(formData)

      //   if (
      //     uploadResponse?.status === 'success' &&
      //     Array.isArray(uploadResponse.data?.urls)
      //   ) {
      //     newImageUrls = uploadResponse.data.urls
      //   }
      // }

      // 2. Gabungkan file lama yang dipertahankan dan file baru hasil upload
      // const finalImages = [...existingImages, ...newImageUrls]

      // 3. Susun ulang payload data
      const payload = {
        ...data,
        // images: finalImages,
      }

      // 4. Eksekusi Create atau Update Model
      if (isEdit && currentRow) {
        const response = await updateMutation.mutateAsync({
          id: currentRow.id,
          data: payload,
        })
        form.reset()
        if (onSuccess) {
          onSuccess(response)
        } else {
          router.back()
        }
      } else {
        const response = await createMutation.mutateAsync(payload)
        form.reset()
        if (onSuccess) {
          onSuccess(response)
        } else {
          router.back()
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  return {
    form,
    onSubmit,
    isSubmitting:
      createMutation.isPending ||
      updateMutation.isPending,
    //   uploadImageMutation.isPending,
    // removeFile,
    // uploadedFiles,
    // existingImages,
    // handleBoxClick,
    // handleDragOver,
    // handleDrop,
    // fileInputRef,
    // handleFileSelect,
    errorMessage,
  }
}
