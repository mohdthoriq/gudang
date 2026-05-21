import { Search, Plus, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { useDebounce } from "@/hooks/use-debounce"

interface ModelListHeaderProps {
  onRegisterClick?: () => void;
}

export function ModelListHeader({ onRegisterClick }: ModelListHeaderProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  
  const [searchValue, setSearchValue] = useState(searchParams.get('search') || '')
  const debouncedSearch = useDebounce(searchValue, 500)

useEffect(() => {
  const currentSearch = searchParams.get('search') || '';
  if (debouncedSearch === currentSearch) return;

  const params = new URLSearchParams(searchParams.toString());
  
  if (debouncedSearch) {
    params.set('search', debouncedSearch);
  } else {
    params.delete('search');
  }
  
  params.set('page', '1'); 

  router.push(`${pathname}?${params.toString()}`, { scroll: false });

}, [debouncedSearch, pathname, router]);

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      {/* Judul Halaman */}
      <div className="flex justify-between items-center gap-x-8 mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Model Registry</h1>
        <div className="relative flex-1 max-w-md ">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by Model Name, SKU, or Category..."
            className="pl-10 h-10 bg-white border-slate-300 focus:visible:ring-slate-300 ring-offset-0"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
      </div>

      {/* Bar Pencarian & Aksi */}
      <div className="flex flex-col md:flex-row justify-between gap-4">

        <div className="flex gap-2">
          <Button variant="outline" className="h-11 gap-2 shadow-sm border-border">
            <Filter className="h-4 w-4" /> Filters
          </Button>
          <Button 
            className="h-11 gap-2 bg-indigo-900 hover:bg-indigo-800 shadow-md transition-all active:scale-95"
            onClick={onRegisterClick}
          >
            <Plus className="h-4 w-4" /> Register Model
          </Button>
        </div>
      </div>
    </div>
  )
}
