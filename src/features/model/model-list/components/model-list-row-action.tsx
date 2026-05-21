"use client"

import { useRouter } from 'next/navigation'
import { MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react'
import { type Row } from '@tanstack/react-table'
import { type ModelListItem } from '../types'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useBulkDeleteModelMutation } from '../hooks/use-model-list-mutation'

interface DataTableRowActionsProps {
  row: Row<ModelListItem>
}

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const router = useRouter()
  const model = row.original
  const deleteMutation = useBulkDeleteModelMutation()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          className='flex h-8 w-8 p-0 data-[state=open]:bg-muted'
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontal className='h-4 w-4' />
          <span className='sr-only'>Buka menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-[160px] bg-background z-50'>
        <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground font-bold">
          Actions: {model.skuCode}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {/* View Details - Bisa diarahkan ke halaman detail khusus model */}
        <DropdownMenuItem onClick={() => router.push(`/inventory/models/${model.id}`)}>
          <Eye className='mr-2 h-3.5 w-3.5 text-muted-foreground' />
          Lihat Detail
        </DropdownMenuItem>

        {/* Edit - Diarahkan ke folder model-form yang terpisah */}
        <DropdownMenuItem onClick={() => router.push(`/inventory/models/${model.id}/edit`)}>
          <Edit className='mr-2 h-3.5 w-3.5 text-muted-foreground' />
          Edit Model
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Delete - Triggers confirmation dialog */}
        <DropdownMenuItem 
          className='text-red-600 focus:text-red-600 focus:bg-red-50'
          disabled={deleteMutation.isPending}
          onClick={() => {
             if (window.confirm(`Apakah Anda yakin ingin menghapus model ${model.skuCode}?`)) {
                 deleteMutation.mutate({ ids: [model.id] })
             }
          }}
        >
          <Trash2 className='mr-2 h-3.5 w-3.5' />
          {deleteMutation.isPending ? 'Menghapus...' : 'Hapus'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}