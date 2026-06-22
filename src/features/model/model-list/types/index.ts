import { z } from 'zod';


export interface ModelStats {
  totalModels: number
  categoriesCount: number
  inStockCount: number
  lowInventoryCount: number
}
// 1. Schema untuk Form Pembuatan Model (Create)
export const createModelSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Nama model minimal 2 karakter" }),
  
  // Menggunakan string UUID karena berelasi dengan tabel Group dan Category di backend
  groupId: z
    .string()
    .uuid({ message: "Format ID Grup tidak valid" })
    .min(1, { message: "Grup wajib dipilih" }),
  
  categoryId: z
    .string()
    .uuid({ message: "Format ID Kategori tidak valid" })
    .min(1, { message: "Kategori wajib dipilih" }),

  // Tambahan untuk menampung URL gambar hasil upload (sesuai fitur sebelumnya)
  images: z
    .array(z.string())
    .optional()
    .default([]),
});

// 2. Schema untuk Form Edit Model (Update)
export const updateModelSchema = createModelSchema.partial();

// 3. Schema untuk Aksi Hapus Massal (Bulk Delete)
export const bulkDeleteModelSchema = z.object({
  ids: z
    .array(z.string())
    .min(1, { message: "Minimal pilih 1 model untuk dihapus" }),
});

export const deleteModelSchema = z.object({
  id: z.string().uuid({ message: "Format ID model tidak valid" }),
});

// 4. Schema untuk Parameter Pencarian & Tabel (Query Params)
// export const queryModelSchema = z.object({
//   page: z.coerce.number().int().positive().default(1),
//   limit: z.coerce.number().int().positive().default(10),
//   search: z.string().optional(),
//   categoryId: z.string().uuid().optional(),
//   groupId: z.string().uuid().optional(),
  
//   // Tambahan untuk sorting tabel jika diperlukan
//   sortBy: z.string().optional(),
//   sortOrder: z.enum(['asc', 'desc']).optional(), 
// });

// ============================================================================
// EXPORT TYPES UNTUK DIGUNAKAN DI HOOKS & KOMPONEN
// ============================================================================

export type CreateModelFormData = z.infer<typeof createModelSchema>;
export type UpdateModelFormData = z.infer<typeof updateModelSchema>;
// export type QueryModelParams = z.infer<typeof queryModelSchema>;
export type BulkDeleteModelInput = z.infer<typeof bulkDeleteModelSchema>;
export type DeleteModelInput = z.infer<typeof deleteModelSchema>;