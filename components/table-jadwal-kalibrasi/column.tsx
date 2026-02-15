"use client";

import { KalibrasiData } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { differenceInDays, parse, isValid } from "date-fns";

// Fungsi untuk menghitung status berdasarkan due date
const getDueDateStatus = (dueDate: string) => {
  if (!dueDate)
    return { variant: "secondary" as const, label: "-", days: null };

  try {
    // Parse format DD/MM/YYYY
    const due = parse(dueDate, "dd/MM/yyyy", new Date());
    if (!isValid(due))
      return { variant: "secondary" as const, label: "Invalid", days: null };

    const today = new Date();
    const daysUntilDue = differenceInDays(due, today);

    if (daysUntilDue < 0) {
      // Sudah lewat
      return {
        variant: "destructive" as const,
        // label: `Lewat ${Math.abs(daysUntilDue)} hari`,
        // days: daysUntilDue,
      };
    } else if (daysUntilDue <= 7) {
      // Merah: 0-7 hari (urgent)
      return {
        variant: "destructive" as const,
        // label: `${daysUntilDue} hari lagi`,
        // days: daysUntilDue,
      };
    } else if (daysUntilDue <= 14) {
      // Kuning: 8-30 hari (warning)
      return {
        variant: "warning" as const,
        // label: `${daysUntilDue} hari lagi`,
        // days: daysUntilDue,
      };
    } else {
      // Hijau: >30 hari (safe)
      return {
        variant: "success" as const,
        // label: `${daysUntilDue} hari lagi`,
        // days: daysUntilDue,
      };
    }
  } catch (error) {
    return { variant: "secondary" as const, label: "Error", days: null };
  }
};

export const columns: ColumnDef<KalibrasiData>[] = [
  {
    accessorKey: "id",
    header: "No",
  },
  {
    accessorKey: "kodeAlat",
    header: "Kode Alat",
  },
  {
    accessorKey: "namaAlat",
    header: "Nama Alat",
  },
  {
    accessorKey: "merk",
    header: "Merk",
  },
  {
    accessorKey: "tipeSN",
    header: "Tipe/SN",
  },
  {
    accessorKey: "tempatAlatArea",
    header: "Tempat Alat / Area",
  },
  {
    accessorKey: "f",
    header: "F",
  },
  {
    accessorKey: "cap",
    header: "Kapasitas",
  },
  {
    accessorKey: "res",
    header: "Resolusi",
  },
  {
    accessorKey: "range",
    header: "Range",
  },
  {
    accessorKey: "batasToleransi",
    header: "Batas Toleransi",
  },
  {
    accessorKey: "unit",
    header: "Unit",
  },
  {
    accessorKey: "x",
    header: "X",
  },
  {
    accessorKey: "note",
    header: "Catatan",
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
    cell: ({ row }) => {
      const dueDate = row.getValue("dueDate") as string;
      const status = getDueDateStatus(dueDate);

      return (
        <div className="flex flex-col items-center gap-1">
          <Badge variant={status.variant} className="text-xs">
            {dueDate}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "cal",
    header: "Tanggal Kalibrasi",
  },
  {
    accessorKey: "sert",
    header: "Tanggal Sertifikat",
  },
  {
    accessorKey: "ket",
    header: "Keterangan",
  },
];
