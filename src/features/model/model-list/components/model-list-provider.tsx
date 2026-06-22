"use client"

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useMemo,
  useState,
  useCallback,
} from 'react'
import type { PaginationMeta } from '@/types'
import useDialogState from '@/hooks/use-dialog-state'
import {
  useModelsQuery,
  type ModelsQueryParams,
} from '../hooks/use-model-list-query'
import { ModelData } from '@/types/domain/model'
import { useSearchParams } from 'next/navigation'

import { usePathname, useRouter } from 'next/navigation'
import { NavigateFn } from '@/hooks/use-table-url-state'


type ModelsDialogType = 'add' | 'edit' | 'delete' | 'view'

type ModelsContextType = {
  open: ModelsDialogType | null
  setOpen: (str: ModelsDialogType | null) => void
  currentRow: ModelData | null
  setCurrentRow: Dispatch<SetStateAction<ModelData | null>>
  modelsData: ModelData[]
  pagination: PaginationMeta
  isLoading: boolean
  isError: boolean
  isFetching: boolean
  paginationParams?: ModelsQueryParams
  search: Record<string, unknown>
  navigate: NavigateFn
}
  // expose current search object and navigate helper so children don't need props


const ModelsContext = createContext<ModelsContextType | null>(null)

export function ModelsProvider({
  children,
  paginationParams
}: {
  children: ReactNode
  paginationParams?: ModelsQueryParams
}) {
  const [open, setOpen] = useDialogState<ModelsDialogType>(null)
  const [currentRow, setCurrentRow] = useState<ModelData | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  const resolvedParams: ModelsQueryParams | undefined = useMemo(() => {
    if (paginationParams) return paginationParams

    return {
      page: searchParams.get('page') ? Number(searchParams.get('page')) : undefined,
      limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : 9999,
      search: searchParams.get('search') || undefined,
      categoryId: searchParams.get('category_id') || undefined,
      groupId: searchParams.get('group_id') || undefined,
      sortBy: searchParams.get('sortBy') || undefined,
      sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined,
    }
  }, [paginationParams, searchParams?.toString()])

  // build currentSearchObj and navigate helper to update search params
  const currentSearchObj = useMemo(() => {
    return Object.fromEntries(searchParams.entries())
  }, [searchParams?.toString()])

  const handleTableNavigate: NavigateFn = useCallback((opts) => {
    const params = new URLSearchParams(searchParams.toString())
    let nextParams: Record<string, unknown> = {}

    if (typeof opts.search === 'function') {
      nextParams = opts.search(currentSearchObj) as Record<string, unknown>
    } else if (typeof opts.search === 'object' && opts.search !== null) {
      nextParams = opts.search
    }

    Object.entries(nextParams).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') {
        params.delete(key)
      } else {
        params.set(key, String(value))
      }
    })

    const newUrl = `${pathname}?${params.toString()}`

    if (opts.replace) {
      router.replace(newUrl, { scroll: false })
    } else {
      router.push(newUrl, { scroll: false })
    }
  }, [pathname, router, searchParams?.toString(), currentSearchObj])

  // const paginationParams: ModelsQueryParams = {
  //   page: Number(searchParams.get('page')) || 1,
  //   limit: Number(searchParams.get('limit')) || 10,
  //   search: searchParams.get('search') || undefined,
  //   categoryId: searchParams.get('categoryId') || undefined,
  //   sortBy: searchParams.get('sortBy') || undefined,
  //   sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined,
  // }
  
  const {
    data: modelsData,
    isLoading: isLoadingModels,
    isError: isErrorModels,
    isFetching: isFetchingModels,
  } = useModelsQuery(resolvedParams)


  // Definisikan nilai provider dengan tipe ModelsContextType secara eksplisit
  const modelsProviderValues: ModelsContextType = {
    open,
    setOpen,
    currentRow,
    setCurrentRow,
    modelsData: modelsData?.data ?? [],
    pagination: modelsData?.pagination ?? {
      page: 1,
      limit: 10,
      totalItems: 0,
      totalPages: 1,
    },
    isLoading: isLoadingModels,
    isError: isErrorModels,
    isFetching: isFetchingModels,
    // paginationParams,
    search: currentSearchObj,
    navigate: handleTableNavigate,
  }

  return (
    <ModelsContext.Provider value={modelsProviderValues}>
      {children}
    </ModelsContext.Provider>
  )
}

// Hook kustom agar komponen anak bisa mengambil data dengan mudah
export const useModels = () => {
  const modelsContext = useContext(ModelsContext)

  if (!modelsContext) {
    throw new Error('useModels harus digunakan di dalam <ModelsProvider>')
  }

  return modelsContext
}
