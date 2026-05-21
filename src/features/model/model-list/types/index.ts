export interface ModelStats {
  totalModels: number
  categoriesCount: number
  inStockCount: number
  lowInventoryCount: number
}

export interface ModelListItem {
  id: string
  name: string
  group: string
  category: string
  skuCode: string | null
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED'
  variantCount: number
}
