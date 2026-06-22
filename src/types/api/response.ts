import type { PaginationMeta } from './pagination'

export type ApiStatus = 'success' | 'error'

export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data: T | null
  pagination?:PaginationMeta
}

export interface PaginationApiResponse<T = unknown> {
  success: boolean
  message: string
  data: T
  pagination: PaginationMeta
}
