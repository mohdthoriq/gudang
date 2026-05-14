import { 
  LayoutDashboard, 
  Layers, 
  Box, 
  ArrowLeftRight, 
  History 
} from "lucide-react";

export const NAV_ITEMS = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Data Master",
    url: "/dashboard/master",
    icon: Layers,
    children: [
      { title: "Grup", url: "/dashboard/master/group" },
      { title: "Kategori", url: "/dashboard/master/category" },
      { title: "Model", url: "/dashboard/master/model" },
    ],
  },
  {
    title: "Inventaris (Varian)",
    url: "/dashboard/variant",
    icon: Box,
  },
  {
    title: "Transaksi Stok",
    url: "/dashboard/transaction",
    icon: ArrowLeftRight,
  },
  {
    title: "Riwayat",
    url: "/dashboard/history",
    icon: History,
  },
  {
    title: "Feature",
    url: "/feature",
    icon: Layers,
  },
];