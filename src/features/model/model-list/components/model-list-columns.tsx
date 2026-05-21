import { type ColumnDef } from '@tanstack/react-table'
import { ModelListItem } from '../types'
import { DataTableRowActions } from './model-list-row-action'
import { Checkbox } from '@/components/ui/checkbox'
import { LongText } from '@/components/long-text'
import { DataTableColumnHeader } from '@/components/data-table'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

export const modelColumns: ColumnDef<ModelListItem>[] = [
  {
    id: 'select',
    header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && 'indeterminate')
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label='Select all'
          className='translate-y-[2px] border-[#a8a8a8]'
        />
    ),
    cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label='Select row'
          className='translate-y-[2px] border-[#a8a8a8]'
        />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  // {
  //   accessorKey: 'skuCode',
  //   header: ({ column }) => {
  //     return (
  //       <DataTableColumnHeader
  //         column={column}
  //         title='SKU'
  //       />
  //     )
  //   },
  //   cell: ({ row }) => (
  //     <div className='p-2'>
  //       <LongText className='font-medium text-slate-700'>{row.original.skuCode}</LongText>
  //     </div>
  //   ),
  //   meta: {
  //     className: cn(
  //       'w-full min-w-[150px] drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]',
  //       'ps-0.5 max-md:sticky @xl/content:table-cell @xl/content:drop-shadow-none'),
  //   },
  // },
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <DataTableColumnHeader
          column={column}
          title='Nama'
        />
      )
    },
    cell: ({ row }) => (
      <div className='w-full min-w-48 overflow-hidden p-2'>
        <LongText className='truncate'>{row.original.name}</LongText>
      </div>
    ),
    meta: {
      className: 'w-full min-w-[150px]',
    },
  },
{
    accessorKey: 'category',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Kategori' />,
    cell: ({ row }) => {
      const categoryData = row.original.category as any;
      const categoryName = typeof categoryData === 'object' ? categoryData?.name : categoryData;

      return (
        <div className='p-2 text-slate-600'>
          {categoryName || '-'}
        </div>
      )
    },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Status' />,
    cell: ({ row }) => {
      const status = row.original.status;
      return (
        <div className='p-2'>
          <Badge 
            variant={status === 'ACTIVE' ? 'default' : status === 'DRAFT' ? 'outline' : 'secondary'}
            className={cn(
              status === 'ACTIVE' && 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100',
              status === 'DRAFT' && 'text-amber-600 border-amber-200',
              status === 'ARCHIVED' && 'bg-slate-100 text-slate-500'
            )}
          >
            {status}
          </Badge>
        </div>
      )
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => <DataTableRowActions row={row} />,
    meta: {
      className: 'w-full min-w-[150px]',
    },
  }
]