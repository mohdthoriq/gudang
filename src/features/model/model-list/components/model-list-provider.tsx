"use client"

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useState,
} from 'react'
import { useSearchParams } from 'next/navigation'
import type { PaginationMeta } from '@/types'
import { ModelListItem } from '../types'
import useDialogState from '@/hooks/use-dialog-state'
import {
  useModelsQuery,
  type ModelsQueryParams,
} from '../hooks/use-model-list-query'

type ModelsDialogType = 'add' | 'edit' | 'delete' | 'view'

type ModelsContextType = {
  open: ModelsDialogType | null
  setOpen: (str: ModelsDialogType | null) => void
  currentRow: ModelListItem | null
  setCurrentRow: Dispatch<SetStateAction<ModelListItem | null>>
  modelsData: ModelListItem[]
  pagination: PaginationMeta
  isLoading: boolean
  isError: boolean
  paginationParams?: ModelsQueryParams
}

const ModelsContext = createContext<ModelsContextType | null>(null)

export function ModelsProvider({
  children
}: {
  children: ReactNode
}) {
  const [open, setOpen] = useDialogState<ModelsDialogType>(null)
  const [currentRow, setCurrentRow] = useState<ModelListItem | null>(null)

  const searchParams = useSearchParams()

  const paginationParams: ModelsQueryParams = {
    page: Number(searchParams.get('page')) || 1,
    limit: Number(searchParams.get('limit')) || 10,
    search: searchParams.get('search') || undefined,
    category_id: searchParams.get('category_id') || undefined,
    sortBy: searchParams.get('sortBy') || undefined,
    sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined,
  }
  
  const {
    data: queryResult,
    isLoading: isLoadingModels,
    isError: isErrorModels,
  } = useModelsQuery(paginationParams)


  // Definisikan nilai provider dengan tipe ModelsContextType secara eksplisit
  const modelsProviderValues: ModelsContextType = {
    open,
    setOpen,
    currentRow,
    setCurrentRow,
    modelsData: queryResult?.data ?? [],
    pagination: queryResult?.pagination ?? {
      page: paginationParams.page || 1,
      limit: paginationParams.limit || 10,
      total: 0,
      total_pages: 1,
    },
    isLoading: isLoadingModels,
    isError: isErrorModels,
    paginationParams,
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
