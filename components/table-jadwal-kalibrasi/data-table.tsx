"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      columnFilters,
    },
  });

  return (
    <div>
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter kode alat..."
          value={
            (table.getColumn("kodeAlat")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("kodeAlat")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
      </div>
      <div className="overflow-x-auto rounded-md border max-w-7xl mt-4">
        <Table>
          <TableHeader className="bg-primary">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const isId = header.column.id === "id";
                  const isKodeAlat = header.column.id === "kodeAlat";

                  // Hitung left offset untuk sticky columns
                  let stickyClass = "";
                  if (isId) {
                    stickyClass =
                      "sticky left-0 z-20 bg-primary shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]";
                  } else if (isKodeAlat) {
                    // Asumsikan lebar kolom id sekitar 60px, sesuaikan jika perlu
                    stickyClass =
                      "sticky left-[40px] z-20 bg-primary shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]";
                  }
                  return (
                    <TableHead
                      key={header.id}
                      className={
                        stickyClass
                          ? `${stickyClass} px-4 py-3 text-center`
                          : "px-4 py-3 text-center"
                      }
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => {
                    const isId = cell.column.id === "id";
                    const isKodeAlat = cell.column.id === "kodeAlat";

                    // Hitung left offset untuk sticky columns
                    let stickyClass = "";
                    if (isId) {
                      stickyClass =
                        "sticky left-0 z-10 bg-background shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]";
                    } else if (isKodeAlat) {
                      stickyClass =
                        "sticky left-[40px] z-10 bg-background shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]";
                    }

                    return (
                      <TableCell
                        key={cell.id}
                        className={
                          stickyClass
                            ? `${stickyClass} px-4 py-3 text-center`
                            : "px-4 py-3 text-center"
                        }
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
