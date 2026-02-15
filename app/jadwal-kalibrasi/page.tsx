import KalibrasiForm from "@/components/jadwal-form";
import React from "react";

export default function JadwalKalibrasiPage() {
  return (
    <section className="min-h-screen  max-w-7xl mx-auto p-4  ">
      <div>
        <h1 className="lg:text-6xl text-2xl font-bold  mt-20 leading-tight">
          Jadwal Kalibrasi
        </h1>
        <KalibrasiForm />
      </div>
    </section>
  );
}
