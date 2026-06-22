import { GlobalResponse } from "../api/global-response"
import { CategoryData } from "./category"
import { GroupData } from "./group"

// Opsional: Buat enum/type untuk status jika belum ada
export type ModelStatus = 'ACTIVE' | 'DRAFT' | 'ARCHIVED';

export interface ModelData extends GlobalResponse {
    name: string;
    skuCode?: string; // Tambahkan ini (opsional jika saat create belum ada, tapi wajib untuk list)
    status?: ModelStatus; 
    // Relasi Object (Berguna untuk dirender di Tabel)
    group: GroupData;
    category: CategoryData;
    // Foreign Keys (Berguna untuk defaultValues saat Edit Form)
    group_name: string;
    category_name: string;
    // Array URL gambar (Sesuai dengan hook form yang baru kita buat)
    // images?: string[]; 
    // variants?: ModelVariantData[]
    // variantCount?: number // Jika ingin menampilkan jumlah varian di tabel
}
