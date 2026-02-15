"use client";

import { Button } from "@/components/ui/button";
import { useFormStatus } from "react-dom";

export function SubmitButtons() {
  const { pending } = useFormStatus();

  return (
    <>
      <Button type="submit" disabled={pending}>
        {pending ? "Mengirim..." : "Kirim"}
      </Button>
    </>
  );
}
