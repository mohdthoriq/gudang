'use client'

import { Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useModelByIdQuery } from '../../model-form/hooks/use-model-form-query'
import { ModelsFormContent } from '../../model-form/components/model-form-page'

interface ModelFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRowId?: string | null // Jika null/undefined = Mode Add, jika ada string ID = Mode Edit
  onSuccess?: () => void
}

export function ModelFormDialog({
  open,
  onOpenChange,
  currentRowId,
  onSuccess,
}: ModelFormDialogProps) {
  // Hanya lakukan fetching data jika modal terbuka DAN currentRowId tersedia (Mode Edit)
  const { data: currentRow, isLoading } = useModelByIdQuery(
    currentRowId && open ? { id: currentRowId } : undefined
  )

  const handleSuccess = () => {
    if (onSuccess) onSuccess()
    onOpenChange(false) // Otomatis tutup dialog setelah submit berhasil
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[600px]'>
        <DialogHeader>
          <DialogTitle>
            {currentRowId ? 'Edit Model Kendaraan' : 'Tambah Model Baru'}
          </DialogTitle>
          <DialogDescription>
            Silakan isi formulir di bawah ini untuk {currentRowId ? 'memperbarui' : 'menambahkan'} data model.
          </DialogDescription>
        </DialogHeader>

        {/* Kondisi Loading: Mencegah form merender data kosong saat proses fetch mode Edit */}
        {currentRowId && isLoading ? (
          <div className='flex h-[200px] items-center justify-center'>
            <Loader2 className='h-8 w-8 animate-spin text-primary' />
          </div>
        ) : (
          <ModelsFormContent
            currentRow={currentRow}
            isModal={true}
            onSuccess={handleSuccess}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
