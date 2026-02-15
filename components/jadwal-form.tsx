"use client";

import { useActionState } from "react";
import { fetchKalibrasiByMonth } from "@/lib/action";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { signIn, useSession } from "next-auth/react";
import { DataTable } from "./table-jadwal-kalibrasi/data-table";
import { columns } from "./table-jadwal-kalibrasi/column";

const BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export default function KalibrasiForm() {
  const { data: session } = useSession();
  const [data, action, pending] = useActionState(fetchKalibrasiByMonth, []);

  return (
    <form action={action} className="space-y-4 ">
      <Field className="mt-4 ">
        <FieldLabel htmlFor="bulan">Pilih Bulan</FieldLabel>
        <div className=" flex gap-4 items-center">
          <Select name="bulan">
            <SelectTrigger className="w-58">
              <SelectValue placeholder="Pilih bulan" />
            </SelectTrigger>
            <SelectContent>
              {BULAN.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {session?.user ? (
            <Button type="submit" disabled={pending}>
              {pending ? "Mengambil data..." : "Tampilkan Data"}
            </Button>
          ) : (
            <Button onClick={() => signIn("google")}>
              Login untuk melihat data
            </Button>
          )}
        </div>
      </Field>

      {data.length > 0 && <DataTable columns={columns} data={data} />}
    </form>
  );
}
