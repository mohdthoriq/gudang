'use client'

import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ModelDetailCard } from './components/model-detail-card'
import { useModelByIdQuery } from '../model-form/hooks/use-model-form-query'

export default function ModelDetail() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()

  // Ambil ID dari URL params (misalnya dari route /models/[id])
  const currentRowId = (params?.id as string) || searchParams.get('id') || undefined

  // Fetching data berdasarkan ID
  const { data: model, isLoading } = useModelByIdQuery(
    currentRowId ? { id: currentRowId } : undefined
  )

  // Handling Loading State
  if (isLoading) {
    return (
      <div className='flex h-[60vh] flex-col items-center justify-center gap-2 font-medium text-muted-foreground'>
        <Loader2 className='h-8 w-8 animate-spin text-primary' />
        Memuat data model...
      </div>
    )
  }

  // Handling Error / Data Kosong State
  if (!model) {
    return (
      <Card className='flex h-[60vh] flex-col items-center justify-center gap-4'>
          <CardContent className='flex flex-col items-center gap-4 pt-6'>
          <p className='text-muted-foreground'>Data model tidak ditemukan.</p>
          <Button onClick={() => router.back()} variant='soft'>
            <ArrowLeft className='mr-2 h-4 w-4' /> Kembali
          </Button>
        </CardContent>
      </Card>
    )
  }

  // Tampilan Utama
  return (
    <div className='space-y-4 font-sans'>
      <Card className='gap-1 border-none shadow-md'>
        <CardHeader className='py-3 border-b'>
          <div className='flex items-center justify-between'>
            <div>
              <h1 className='text-xl font-semibold'>
                Detail Model Kendaraan
              </h1>
            </div>
            <div className='flex gap-2'>
              <Button
                variant='soft'
                onClick={() => router.push('/model')}
                className='h-8 gap-2 px-3 text-xs'
              >
                <ArrowLeft className='h-3.5 w-3.5' /> Kembali
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className='p-4 md:p-6'>
          
          {/* Render Komponen Detail Utama */}
          <ModelDetailCard model={model} />

        </CardContent>
      </Card>
    </div>
  )
}
