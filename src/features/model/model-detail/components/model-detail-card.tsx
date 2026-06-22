'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ModelDetailRowActions } from "./model-detail-row-actions"
import { Separator } from "@/components/ui/separator"
import { Layers, Tag } from "lucide-react"
import { format } from "date-fns"
import { id as localeId } from 'date-fns/locale'
import { ModelData } from "@/types/domain/model"

interface ModelDetailCardProps {
    model: ModelData
}

export function ModelDetailCard({ model }: ModelDetailCardProps) {
    return (
        <>
            <Card className='border-border gap-1 overflow-hidden shadow-none'>
                <CardHeader>
                    <div className='flex items-center justify-between'>
                        <CardTitle className='flex items-center gap-2 text-lg font-bold tracking-tight'>
                            Model: {model.name}
                        </CardTitle>
                        <div className='flex items-center gap-1.5'>
                            {/* Panggil komponen aksi di pojok kanan */}
                            <ModelDetailRowActions model={model} />
                        </div>
                    </div>
                </CardHeader>
                <Separator />

                <CardContent className='px-6 pt-6 pb-8'>
                    <div className='grid grid-cols-1 gap-y-6 md:grid-cols-2 lg:grid-cols-3'>

                        {/* Kolom 1: Info Dasar */}
                        <div>
                            <p className='text-muted-foreground mb-2 text-[10px] font-bold tracking-widest uppercase'>
                                Informasi Model:
                            </p>
                            <div className='space-y-3'>
                                <div>
                                    <p className='text-sm font-medium text-muted-foreground'>Nama Model</p>
                                    <p className='text-primary text-base font-bold'>{model.name}</p>
                                </div>
                            </div>
                        </div>

                        {/* Kolom 2: Relasi (Group & Category) */}
                        <div>
                            <p className='text-muted-foreground mb-2 text-[10px] font-bold tracking-widest uppercase'>
                                Klasifikasi:
                            </p>
                            <div className='space-y-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='bg-muted/50 rounded-md p-2'>
                                        <Layers className='text-muted-foreground h-4 w-4' />
                                    </div>
                                    <div>
                                        <p className='text-xs font-medium text-muted-foreground'>Grup</p>
                                        {/* <p className='text-sm font-semibold'>{model.group?.name || model.groupId}</p> */}
                                    </div>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <div className='bg-muted/50 rounded-md p-2'>
                                        <Tag className='text-muted-foreground h-4 w-4' />
                                    </div>
                                    <div>
                                        <p className='text-xs font-medium text-muted-foreground'>Kategori</p>
                                        {/* <p className='text-sm font-semibold'>{model.category?.name || model.categoryId}</p> */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Kolom 3: Info Sistem */}
                        <div>
                            <p className='text-muted-foreground mb-2 text-[10px] font-bold tracking-widest uppercase'>
                                Detail Sistem:
                            </p>
                            <div className='space-y-3'>
                                <div>
                                    <p className='text-sm font-medium text-muted-foreground'>Tanggal Dibuat</p>
                                    <p className='text-sm font-semibold'>
                                        {model.createdAt
                                            ? format(new Date(model.createdAt), 'dd MMMM yyyy, HH:mm', {
                                                locale: localeId,
                                            })
                                            : '-'}
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </CardContent>
            </Card>
        </>
    )
}