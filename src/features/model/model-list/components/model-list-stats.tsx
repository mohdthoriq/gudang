import { Card, CardContent } from "@/components/ui/card"
import { ModelStats } from "../types"
// Jika Anda menggunakan cn() dari shadcn, Anda bisa meng-import-nya. 
// Tapi di sini saya menggunakan template literal biasa agar langsung jalan.

export function ModelStatsBanner({ stats }: { stats: ModelStats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      
      {/* Total Models - Soft Indigo */}
      <Card className="bg-indigo-50 border border-indigo-100 shadow-sm">
        <CardContent className="p-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-500">
            Total Models
          </p>
          <h3 className="text-4xl font-bold mt-2 text-indigo-900">
            {stats?.totalModels}
          </h3>
        </CardContent>
      </Card>
      
      {/* Categories - Soft Violet */}
      <StatCardMini 
        label="CATEGORIES" 
        value={stats?.categoriesCount} 
        className="bg-violet-50 border-violet-100 shadow-sm"
        labelClass="text-violet-500"
        valueClass="text-violet-900"
      />
      
      {/* In Stock - Soft Emerald (Hijau Lembut) */}
      <StatCardMini 
        label="IN STOCK" 
        value={stats?.inStockCount} 
        className="bg-emerald-50 border-emerald-100 shadow-sm"
        labelClass="text-emerald-500"
        valueClass="text-emerald-900"
      />
      
      {/* Low Inventory - Soft Rose (Merah/Pink Lembut) */}
      <StatCardMini 
        label="LOW INVENTORY" 
        value={stats?.lowInventoryCount} 
        className="bg-rose-50 border-rose-100 shadow-sm"
        labelClass="text-rose-500"
        valueClass="text-rose-900"
      />
      
    </div>
  )
}

// Komponen StatCardMini sudah dimodifikasi untuk menerima kustomisasi warna
function StatCardMini({ 
  label, 
  value, 
  className = "", 
  labelClass = "text-muted-foreground", 
  valueClass = "" 
}: any) {
  return (
    <Card className={className}>
      <CardContent className="p-6">
        <p className={`text-[10px] font-bold uppercase tracking-widest ${labelClass}`}>
          {label}
        </p>
        <h3 className={`text-3xl font-bold mt-2 ${valueClass}`}>
          {value}
        </h3>
      </CardContent>
    </Card>
  )
}