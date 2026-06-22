import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from '@radix-ui/react-icons'
import { type Table } from '@tanstack/react-table'
import { cn, getPageNumbers } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type DataTablePaginationProps<TData> = {
  table: Table<TData>
  className?: string
}

export function DataTablePagination<TData>({
  table,
  className,
}: DataTablePaginationProps<TData>) {
  // TanStack Table default-nya menggunakan 0-indexed (Halaman 1 = index 0)
  const currentPage = table.getState().pagination.pageIndex + 1
  const totalPages = table.getPageCount()
  const pageNumbers = getPageNumbers(currentPage, totalPages)

  // Pengaman tombol navigasi untuk manualPagination (Server Side)
  const canPreviousPage = table.getCanPreviousPage() || currentPage > 1
  const canNextPage = table.getCanNextPage() || (totalPages > 0 && currentPage < totalPages)

  return (
    <div className={cn('flex items-center justify-between px-2 py-4 w-full gap-4', className)}>
      
      {/* SISI KIRI: Pemilih baris per halaman */}
      <div className='flex items-center gap-2'>
        <Select
          value={`${table.getState().pagination.pageSize}`}
          onValueChange={(value) => {
            table.setPageSize(Number(value))
          }}
        >
          <SelectTrigger className='h-9 w-[70px] bg-card'>
            <SelectValue placeholder={`${table.getState().pagination.pageSize}`} />
          </SelectTrigger>
          <SelectContent side='top'>
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className='hidden text-sm font-medium sm:block text-muted-foreground'>
          Baris per halaman
        </p>
      </div>

      {/* SISI KANAN: Navigasi Angka Halaman */}
      <div className='flex items-center space-x-2 sm:space-x-6 lg:space-x-8'>
        <div className='flex items-center justify-center text-sm font-medium whitespace-nowrap text-muted-foreground'>
          Halaman {totalPages > 0 ? currentPage : 0} dari {totalPages > 0 ? totalPages : 0}
        </div>

        <div className='flex items-center space-x-1.5'>
          {/* Tombol Halaman Pertama */}
          <Button
            variant='outline'
            className='size-8 p-0 hidden sm:flex'
            onClick={() => table.setPageIndex(0)}
            disabled={!canPreviousPage}
          >
            <DoubleArrowLeftIcon className='h-4 w-4' />
          </Button>

          {/* Tombol Previous */}
          <Button
            variant='outline'
            className='size-8 p-0'
            onClick={() => table.previousPage()}
            disabled={!canPreviousPage}
          >
            <ChevronLeftIcon className='h-4 w-4' />
          </Button>

          {/* Render Angka-Angka Halaman Dinamis */}
          {totalPages > 0 && pageNumbers.map((pageNumber, index) => (
            <div key={`${pageNumber}-${index}`}>
              {pageNumber === '...' ? (
                <span className='text-muted-foreground px-1.5 text-sm select-none'>...</span>
              ) : (
                <Button
                  variant={currentPage === pageNumber ? 'default' : 'outline'}
                  className='size-8 p-0 text-xs font-semibold'
                  onClick={() => {
                    table.setPageIndex(Number(pageNumber) - 1)
                  }}
                  disabled={currentPage === pageNumber}
                >
                  {pageNumber}
                </Button>
              )}
            </div>
          ))}

          {/* Tombol Next */}
          <Button
            variant='outline'
            className='size-8 p-0'
            onClick={() => table.nextPage()}
            disabled={!canNextPage}
          >
            <ChevronRightIcon className='h-4 w-4' />
          </Button>

          {/* Tombol Halaman Terakhir */}
          <Button
            variant='outline'
            className='size-8 p-0 hidden sm:flex'
            onClick={() => table.setPageIndex(totalPages - 1)}
            disabled={!canNextPage}
          >
            <DoubleArrowRightIcon className='h-4 w-4' />
          </Button>
        </div>
      </div>

    </div>
  )
}
