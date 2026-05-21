"use client"

import { ModelTable } from "./components/model-list-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Card, CardHeader } from "@/components/ui/card"
import { usePathname, useSearchParams } from "next/navigation"
import { ModelsProvider } from "./components/model-list-provider"
import { useRouter } from "next/navigation"
import { NavigateFn } from "@/hooks/use-table-url-state"

export function ModelListFeature() {
    // 1. Gunakan hook bawaan Next.js
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    // Ubah ReadonlySearchParams milik Next.js menjadi Object biasa
    const currentSearchObj = Object.fromEntries(searchParams.entries())

    // 3. Buat Wrapper Function untuk prop navigate
    const handleTableNavigate: NavigateFn = (opts) => {
        const params = new URLSearchParams(searchParams.toString())
        let nextParams = {}

        if (typeof opts.search === 'function') {
            nextParams = opts.search(currentSearchObj)
        } else if (typeof opts.search === 'object' && opts.search !== null) {
            nextParams = opts.search
        }

        // Terapkan penambahan/penghapusan filter ke URL
        Object.entries(nextParams).forEach(([key, value]) => {
            if (value === undefined || value === null || value === '') {
                params.delete(key)
            } else {
                params.set(key, String(value))
            }
        })

        const newUrl = `${pathname}?${params.toString()}`

        // Update URL browser
        if (opts.replace) {
            router.replace(newUrl, { scroll: false })
        } else {
            router.push(newUrl, { scroll: false })
        }
    }

    return (
        <Card className="border border-slate-200 bg-white rounded-xl overflow-hidden">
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
                            className="bg-[#2b4cc4] hover:bg-[#233da1] text-white px-4 py-2 rounded-lg font-medium transition-all"
                            onClick={() => router.push('/products/add')}
                        >
                            <Plus className='mr-2 h-4 w-4' />
                            Tambah Model
                        </Button>
                    </div>
                </div>
                <hr />
            </CardHeader>
            <div className="p-6 pt-2 space-y-4">
                {/* 4. Oper objek search dan fungsi jembatannya ke tabel */}
                <ModelTable search={currentSearchObj} navigate={handleTableNavigate} />
            </div>
        </Card>
    )
}


function Models() {
    return (
        <ModelsProvider>
            <ModelListFeature />
        </ModelsProvider>
    );
}

export default Models
