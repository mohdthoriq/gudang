"use client"

import { use, useEffect, useState } from 'react'
import {
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
    VisibilityState,
    getFilteredRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    type Table as TanstackTable,
    SortingState
} from '@tanstack/react-table'
import { Trash2 } from 'lucide-react'

// import { cn } from '@/lib/utils'
import { useModels } from './model-list-provider'
import { modelColumns } from './model-list-columns'

import { useTableUrlState } from '@/hooks/use-table-url-state'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { DataTableToolbar } from '@/components/data-table/toolbar'
import { DataTablePagination } from '@/components/data-table/pagination'
import { DataTableBulkActions } from '@/components/data-table/bulk-actions'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { useBulkDeleteModelMutation } from '../hooks/use-model-list-mutation'
import { ModelListFilter } from './model-list-filter'
import { ModelsBulkDeleteDialog } from './model-list-bulk-delete-dialog'
import { ModelData } from '@/types/domain/model'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

export function ModelTable() {
    const {
        modelsData,
        isLoading,
        isFetching,
        search,
        navigate,
    } = useModels()

    const [rowSelection, setRowSelection] = useState({})
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const [sorting, setSorting] = useState<SortingState>([])
    const [bulkDeleteDialogOpen, setBulkDeleteDialogOpen] = useState(false)
    const deleteMutation = useBulkDeleteModelMutation()

    const {
        columnFilters,
        globalFilter,
        onColumnFiltersChange,
        // onPaginationChange,
        onGlobalFilterChange,
        // ensurePageInRange
    } = useTableUrlState({
        search,
        navigate,
        globalFilter: { enabled: true, key: 'search' }
    })

    const table = useReactTable({
        data: modelsData,
        columns: modelColumns,
        state: {
            sorting,
            rowSelection,
            columnFilters,
            columnVisibility,
            globalFilter,
        },
        // manualPagination: true,
        manualFiltering: true,
        manualSorting: true,
        enableRowSelection: true,
        getRowId: (row) => row.id,
        onGlobalFilterChange,
        // onPaginationChange,
        onColumnFiltersChange,
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnVisibilityChange: setColumnVisibility,
        // getPaginationRowModel: getPaginationRowModel(),
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
    })

    // useEffect(() => {
    //     if (serverPagination?.totalPages && serverPagination.totalPages !== 0) {
    //         ensurePageInRange(serverPagination.totalPages)
    //     }
    // }, [serverPagination?.totalPages, ensurePageInRange])


    const selectedRows = table.getFilteredSelectedRowModel().rows.map((row) => row.original)

    return (
        <div className={cn(
            'max-sm:has-[div[role="toolbar"]]:mb-16',
            'flex flex-1 flex-col gap-4'
        )}>
            {/* Toolbar Utama */}
            <DataTableToolbar table={table} searchPlaceholder='Cari ...'>
                <ModelListFilter search={search} navigate={navigate} />
            </DataTableToolbar>

            {/* Kontainer Tabel */}
            <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                <Table>
                    <TableHeader className="bg-muted/30">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="hover:bg-transparent">
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        colSpan={header.colSpan}
                                        className={cn(
                                            "font-bold text-[10px] uppercase tracking-widest",
                                            header.column.columnDef.meta?.className,
                                            header.column.columnDef.meta?.thClassName
                                        )}
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {isLoading || isFetching ? (
                            <TableLoading columnCount={table.getVisibleFlatColumns().length} />
                        ) : table.getRowModel().rows?.length ? (
                            <TableRows table={table} />
                        ) : (
                            <TableEmpty colSpan={table.getVisibleFlatColumns().length} />
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Navigasi & Aksi Massal */}

            <DataTableBulkActions table={table} entityName='model'>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            variant='destructive'
                            size='icon'
                            onClick={() => setBulkDeleteDialogOpen(true)}
                            className='size-8 rounded-lg bg-red-500/80 hover:bg-red-500 transition-colors'
                        >
                            <Trash2 className='size-4' />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side='top' className='bg-slate-800 text-slate-50'>
                        <p>Hapus Terpilih</p>
                    </TooltipContent>
                </Tooltip>
            </DataTableBulkActions>

            <ModelsBulkDeleteDialog
                open={bulkDeleteDialogOpen}
                onOpenChange={setBulkDeleteDialogOpen}
                selectedRows={selectedRows}
                isLoading={deleteMutation.isPending}
                onConfirm={(ids) => {
                    deleteMutation.mutate(
                        { ids },
                        {
                            onSuccess: () => {
                                setBulkDeleteDialogOpen(false)
                                table.resetRowSelection()
                            },
                        }
                    )
                }}
            />
        </div>
    )
}

// --- SUB-COMPONENTS ---

function TableLoading({ columnCount }: { columnCount: number }) {
    return (
        <>
            {Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index} className='hover:bg-transparent'>
                    {Array.from({ length: columnCount }).map((_, colIndex) => (
                        <TableCell key={colIndex}>
                            <Skeleton className='h-6 w-full' />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </>
    )
}

function TableRows({
    table,
}: {
    table: TanstackTable<ModelData>,
}) {
    const router = useRouter()
    const {
        setCurrentRow
    } = useModels()

    return (
        <>
            {table.getRowModel().rows.map((row) => (
                <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                    className="hover:bg-muted/20 transition-colors cursor-pointer group"
                    onClick={() => { setCurrentRow(row.original); router.push('/model/' + row.original.id) }}
                >
                    {row.getVisibleCells().map((cell) => (
                        <TableCell
                            key={cell.id}
                            onClick={(e) => {
                                if (cell.column.id === 'select' || cell.column.id === 'actions') {
                                    e.stopPropagation()
                                }
                            }}
                            className={cn(
                                cell.column.columnDef.meta?.className,
                                cell.column.columnDef.meta?.tdClassName
                            )}
                        >
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </>
    )
}

function TableEmpty({ colSpan }: { colSpan: number }) {
    return (
        <TableRow>
            <TableCell colSpan={colSpan} className='h-32 text-center text-slate-500 font-medium'>
                No results.
            </TableCell>
        </TableRow>
    )
}