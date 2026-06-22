"use client"

import { ModelTable } from "./components/model-list-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Card, CardHeader } from "@/components/ui/card"
import { usePathname, useSearchParams } from "next/navigation"
import { ModelsProvider } from "./components/model-list-provider"
import { useRouter } from "next/navigation"
import { NavigateFn } from "@/hooks/use-table-url-state"
import { useCallback, useMemo } from "react"
// import { QueryModelParams } from "./types"
import { ModelsQueryParams } from "./hooks/use-model-list-query"

export function ModelListFeature() {
    // 1. Gunakan hook bawaan Next.js
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const currentSearchObj = useMemo(() => {
        return Object.fromEntries(searchParams.entries())
    }, [searchParams])

    // 🌟 OPTIMASI 2: Gunakan useCallback 
    // Agar memori tidak membuat ulang fungsi ini setiap kali layar di-render

    return (
        <Card className="border-none shadow-xl bg-white rounded-xl overflow-hidden">
            <CardHeader className="p-6 pb-2">
                <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6'>
                    <div>
                        <h2 className='text-xl font-bold tracking-tight text-slate-900'>
                            Daftar model
                        </h2>
                        <p className='text-sm text-muted-foreground mt-1'>
                            Kelola model di Perusahaan Anda.
                        </p>
                    </div>
                    <div>
                        <Button
                            variant="default"
                            className="h-10 px-4"
                            onClick={() => router.push('/model/add')}
                        >
                            <Plus className='mr-2 h-4 w-4' />
                            Tambah Model
                        </Button>
                    </div>
                </div>
                <hr />
            </CardHeader>
            <div className="p-6 pt-2 space-y-4">
                {/* 4. ModelTable sekarang menggunakan ModelsProvider untuk search/navigate */}
                <ModelTable />
            </div>
        </Card>
    )
}


function Models() {
    const searchParams = useSearchParams()

    const queryParams: ModelsQueryParams = useMemo(() => ({
        page: searchParams.get('page') ? Number(searchParams.get('page')) : undefined,
        limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : 9999,
        search: searchParams.get('search') || undefined,
        categoryId: searchParams.get('category_id') || undefined,
        groupId: searchParams.get('group_id') || undefined,
        sortBy: searchParams.get('sortBy') || undefined,
        sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined,
    }), [searchParams]) // Hanya hitung ulang jika URL berubah
    return (

        <ModelsProvider paginationParams={queryParams}>
            <ModelListFeature />
        </ModelsProvider>
    );
}

export default Models
