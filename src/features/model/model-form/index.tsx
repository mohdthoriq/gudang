'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useModelByIdQuery } from './hooks/use-model-form-query'
import { ModelsFormContent } from './components/model-form-page'

export function ModelForm({ currentRowId }: { currentRowId?: string }) {
  const router = useRouter() // Gunakan router dari Next.js

  const response = useModelByIdQuery(
    currentRowId ? { id: currentRowId } : undefined
  )
  const currentRow = response.data

  return (
    <Card>
      <CardHeader className='flex flex-row justify-between'>
        <div className='flex flex-col gap-3'>
          <CardTitle>
            {currentRow ? 'Edit Model' : 'Tambah Model Baru'}
          </CardTitle>
          <CardDescription>
            Isi form di bawah ini untuk menyimpan data model.
          </CardDescription>
        </div>
        <Button
          variant={'link'}
          onClick={() => router.back()} // Menggunakan router.back() Next.js
        >
          Kembali
        </Button>
      </CardHeader>
      <CardContent>
        <ModelsFormContent currentRow={currentRow} />
      </CardContent>
    </Card>
  )
}
