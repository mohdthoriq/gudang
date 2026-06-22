import { Suspense } from "react";
import Models from "@/features/model/model-list";

export const metadata = {
  title: "Model Registry | Inventory Control",
  description: "Manajemen katalog model baju dan produk",
};

export default function ModelPage() {
  return (
    <Suspense fallback={<div className="p-6 text-muted-foreground">Memuat data...</div>}>
      <Models />
    </Suspense>
  );
}
