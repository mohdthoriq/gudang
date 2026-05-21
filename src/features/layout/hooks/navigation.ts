import { 
  LayoutDashboard, 
  BookOpen, 
  Package, 
  History, 
  Settings 
} from "lucide-react";

export const NAV_ITEMS = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Model Catalog",
    url: "/model",
    icon: BookOpen,
  },
  {
    title: "Stock Control",
    url: "/dashboard/variant",
    icon: Package,
  },
  {
    title: "Order History",
    url: "/dashboard/history",
    icon: History,
  },
  {
    title: "System Setup",
    url: "/dashboard/settings",
    icon: Settings,
  },
];