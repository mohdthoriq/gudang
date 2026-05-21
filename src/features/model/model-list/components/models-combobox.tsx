// import { type ReactNode, useMemo } from 'react'
// // Sesuaikan import type ModelCategory dengan yang ada di file types Anda
// import type { ModelCategory } from '@/types' 
// import { useComboboxQuery } from '@/hooks/use-combobox-query'
// import { ComboboxBase } from '@/components/combobox-base'
// // Sesuaikan path import ini dengan lokasi hook query kategori model Anda
// import {
//   type ModelCategoryQueryParams,
//   useModelCategoryQuery,
// } from '../hooks/use-model-category-query'

// interface ModelCategoryComboboxProps {
//   value?: string
//   onValueChange?: (value: string | undefined) => void
//   placeholder?: string
//   limit?: number
//   action?: ReactNode
//   disabled?: boolean
// }

// export function ModelCategoryCombobox({
//   value,
//   onValueChange,
//   placeholder = 'Pilih Kategori Model',
//   limit = 20,
//   action,
//   disabled,
// }: ModelCategoryComboboxProps) {
//   const {
//     allItems,
//     isLoading,
//     isError,
//     hasMore,
//     refetch,
//     loadMore,
//     setSearchTerm,
//   } = useComboboxQuery<ModelCategory, ModelCategoryQueryParams>({
//     queryHook: useModelCategoryQuery,
//     limit,
//   })

//   const selectedItem = useMemo(
//     () => allItems.find((item) => item.id === value) || null,
//     [allItems, value]
//   )

//   return (
//     <ComboboxBase
//       value={value}
//       onValueChange={onValueChange}
//       placeholder={placeholder}
//       searchPlaceholder='Cari kategori model...'
//       items={allItems}
//       selectedItem={selectedItem}
//       isLoading={isLoading}
//       isError={isError}
//       hasMore={hasMore}
//       onSearch={setSearchTerm}
//       onLoadMore={loadMore}
//       onRetry={refetch}
//       getLabel={(item) => item.name}
//       renderItem={(item) => (
//         <div className='flex flex-col'>
//           <span className='font-medium'>{item.name}</span>
//         </div>
//       )}
//       disabled={disabled}
//       action={action}
//     />
//   )
// }