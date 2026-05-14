"use server";

import prisma from "@/lib/prisma";

export async function getDashboardData() {
  try {
    // 1. Ambil Statistik menggunakan model Variant & Model
    const [totalStockResult, lowStockCount, modelsCount] = await Promise.all([
      prisma.variant.aggregate({ _sum: { stock: true } }),
      prisma.variant.count({ where: { stock: { lt: 10 } } }),
      prisma.model.count(),
    ]);

    // 2. Ambil Transaksi dari StockHistory
    const recentHistories = await prisma.stockHistory.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        variant: {
          include: {
            model: true // Mengambil nama baju dari relasi model
          },
        },
      },
    });

    const stats = {
      totalStock: totalStockResult._sum.stock || 0,
      lowStock: lowStockCount,
      modelsCount: modelsCount,
      efficiency: "98.2%",
    };

    const transactions = recentHistories.map((h) => ({
      id: h.id,
      type: h.type, // IN atau OUT
      sku: h.variant.sku || "N/A",
      description: `${h.variant.model.name} (${h.variant.color} - ${h.variant.size})`,
      location: "Gudang Utama",
      qty: h.quantity,
      status: "success",
      time: h.createdAt.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    }));

    return { success: true, stats, transactions };
  } catch (error) {
    console.error("Database Error:", error);
    // Kembalikan objek error, BUKAN toast
    return { success: false, message: "Gagal mengambil data dari database" };
  }
}
