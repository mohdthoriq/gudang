"use client";

import { useState, useEffect } from "react";
import { TransactionItem } from "../types";
import { cn } from "@/lib/utils";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface TableGroupProps {
  transactions: TransactionItem[];
}

export const TableGroup = ({ transactions }: TableGroupProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset to first page if transactions count changes
  useEffect(() => {
    setCurrentPage(1);
  }, [transactions.length]);

  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-lg text-foreground">Recent Inventory Movements</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="h-8 text-xs">Filter</Button>
          <Button variant="outline" size="sm" className="h-8 text-xs">Export</Button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[100px] font-bold text-[10px] uppercase tracking-widest">Type</TableHead>
              <TableHead className="font-bold text-[10px] uppercase tracking-widest">SKU / Description</TableHead>
              <TableHead className="font-bold text-[10px] uppercase tracking-widest">Location</TableHead>
              <TableHead className="text-right font-bold text-[10px] uppercase tracking-widest">Qty</TableHead>
              <TableHead className="text-right font-bold text-[10px] uppercase tracking-widest">Status</TableHead>
              <TableHead className="text-right font-bold text-[10px] uppercase tracking-widest">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  Belum ada transaksi hari ini.
                </TableCell>
              </TableRow>
            ) : (
              paginatedTransactions.map((t) => (
                <TableRow key={t.id} className="hover:bg-muted/20 transition-colors group">
                  <TableCell>
                    <div className={cn(
                      "inline-flex flex-col px-2 py-1 rounded text-[9px] font-black leading-tight border",
                      t.type === "IN" 
                        ? "bg-secondary/10 text-secondary border-secondary/20" 
                        : "bg-destructive/10 text-destructive border-destructive/20"
                    )}>
                      <span>STOCK</span>
                      <span>{t.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-mono text-xs font-bold text-primary tracking-tight">
                        {t.sku}
                      </span>
                      <span className="text-[11px] text-muted-foreground truncate max-w-[200px]">
                        {t.description}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-foreground/70 font-medium">
                    {t.location}
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-bold text-sm",
                    t.type === "IN" ? "text-secondary" : "text-destructive"
                  )}>
                    {t.type === "IN" ? "+" : "-"}{String(t.qty).padStart(2, '0')}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="material-symbols-outlined text-secondary text-sm fill-0">
                      check_circle
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-[11px] text-muted-foreground font-medium">
                    {t.time}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        
        {/* Footer Tabel */}
        <div className="px-6 py-3 bg-muted/10 border-t border-border flex justify-between items-center">
          <span className="text-[11px] text-muted-foreground">
            Showing {transactions.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1} to {Math.min(transactions.length, currentPage * itemsPerPage)} of {transactions.length} transactions
          </span>
          <div className="flex gap-1">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-7 w-7" 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="h-7 w-7"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};