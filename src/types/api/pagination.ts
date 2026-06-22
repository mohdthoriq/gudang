export interface PaginationMeta {
  page: number
  limit: number
  totalItems: number
  totalPages: number
}

export interface PaginatedResult<T> {
  data: T[]
  pagination: PaginationMeta
}

export function buildPaginationMeta(params: {
  page: number
  limit: number
  totalItems: number
}): PaginationMeta {
  const { page, limit, totalItems } = params
  const total_pages = Math.max(1, Math.ceil(totalItems / limit))

  return {
    page,
    limit: limit,
    totalItems,
    totalPages : total_pages,
  }
}
