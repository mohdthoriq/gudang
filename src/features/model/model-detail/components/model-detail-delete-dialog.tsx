'use client'

import { ConfirmDialog } from "@/components/dialog/confirm.dialog"
import { ModelData } from "@/types/domain/model"

interface ModelDeleteDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: () => void
    model: ModelData | null
    isLoading?: boolean
};

export function ModelDeleteDialog({ open, onOpenChange, onConfirm, model, isLoading }: ModelDeleteDialogProps) {
    if (!model) return null;

    return (
        <ConfirmDialog
            open={open}
            onOpenChange={onOpenChange}
            title='Hapus Model Kendaraan'
            desc={
                <p className='text-muted-foreground text-sm'>
                    Apakah Anda yakin ingin menghapus model{' '}
                    <span className='font-bold'>{model.name}</span>? Tindakan
                    ini tidak dapat dibatalkan.
                </p>
            }
            destructive // Memberikan warna merah/danger pada tombol konfirmasi
            confirmText='Hapus'
            isLoading={isLoading}
            handleConfirm={onConfirm}
        />
    )
}