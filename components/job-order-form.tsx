"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ImageDropzone } from "@/components/image-dropzone";
import { SubmitButtons } from "@/components/submit-button";
import { submitJobOrder } from "@/lib/action";
import { toast } from "sonner";

export function JobOrderForm() {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    try {
      await submitJobOrder(formData);

      // Reset form
      formRef.current?.reset();

      // Success toast
      toast.success("Berhasil!", {
        description: "Job order berhasil dikirim ke Google Sheets",
        duration: 3000,
      });
    } catch (error) {
      toast.error("Gagal mengirim!", {
        description:
          error instanceof Error ? error.message : "Terjadi kesalahan",
      });
    }
  }

  return (
    <form ref={formRef} action={handleSubmit}>
      <FieldGroup className="grid md:grid-cols-2 grid-cols-1">
        <FieldGroup>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
            <Field>
              <FieldLabel htmlFor="line">
                Line <span className="text-destructive">*</span>
              </FieldLabel>
              <Select name="line" required>
                <SelectTrigger id="line">
                  <SelectValue placeholder="Pilih Line" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tph">TPH Line 1 dan 2</SelectItem>
                  <SelectItem value="amdk">AMDK</SelectItem>
                  <SelectItem value="kpk">Line 4 dan Kopikap</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="shift">
                Shift <span className="text-destructive">*</span>
              </FieldLabel>
              <Select name="shift" required>
                <SelectTrigger id="shift">
                  <SelectValue placeholder="Pilih Shift" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Shift 1</SelectItem>
                  <SelectItem value="2">Shift 2</SelectItem>
                  <SelectItem value="3">Shift 3</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field className="h-auto">
            <FieldLabel htmlFor="uraian">
              Uraian Pekerjaan <span className="text-destructive">*</span>
            </FieldLabel>
            <Textarea
              id="uraian"
              name="uraian"
              placeholder="Masukkan uraian pekerjaan."
              required
            />
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel htmlFor="lampiran">
            Lampiran <span className="text-destructive">*</span>
          </FieldLabel>
          <ImageDropzone />
        </Field>

        <Field orientation="horizontal">
          <Button type="reset" variant="destructive">
            Reset
          </Button>
          <SubmitButtons />
        </Field>
      </FieldGroup>
    </form>
  );
}
