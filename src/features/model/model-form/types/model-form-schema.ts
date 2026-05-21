import { z } from 'zod'

export const createModelSchema = z.object({
  name: z.string().min(1, 'Nama model harus diisi'),
  groupId: z.string().min(1, 'Grup harus dipilih'),
  categoryId: z.string().min(1, 'Kategori harus dipilih'),
})

export type CreateModelFormData = z.infer<typeof createModelSchema>

export const updateModelSchema = createModelSchema.extend({
  id: z.string().uuid(),
})

export type UpdateModelFormData = z.infer<typeof updateModelSchema>