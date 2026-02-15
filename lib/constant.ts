import {
  BookAlert,
  BookText,
  FileCheck,
  FileCog,
  ListChecks,
  LucideIcon,
  Repeat,
  Settings,
  SquarePen,
} from "lucide-react";

interface EngineeringItem {
  id: number;
  title: string;
  href: string;
  icon: LucideIcon;
}

interface KalibrasiItem {
  id: number;
  title: string;
  href: string;
  icon: LucideIcon;
}

interface ManualItem {
  id: number;
  title: string;
  href: string;
}

export const engineeringItems: EngineeringItem[] = [
  {
    id: 1,
    title: "Laporan Shift",
    href: "/laporan-shift",
    icon: BookAlert,
  },
  {
    id: 2,
    title: "Riwayat Peralatan",
    href: "/riwayat-peralatan",
    icon: ListChecks,
  },
  {
    id: 3,
    title: "Job Order",
    href: "/job-order",
    icon: FileCheck,
  },
  {
    id: 4,
    title: "Update Maintenance",
    href: "/update-maintenance",
    icon: Repeat,
  },
  {
    id: 5,
    title: "Part Request",
    href: "/part-request",
    icon: FileCog,
  },
  {
    id: 6,
    title: "MTBF",
    href: "/mtbf",
    icon: Settings,
  },
  {
    id: 7,
    title: "Manual dan Program",
    href: "/manual-dan-program",
    icon: BookText,
  },
  {
    id: 8,
    title: "Drawing",
    href: "/drawing",
    icon: SquarePen,
  },
];

export const kalibrasiItems: KalibrasiItem[] = [
  {
    id: 1,
    title: "Jadwal Kalibrasi",
    href: "/jadwal-kalibrasi",
    icon: BookAlert,
  },
];

export const tftcManual: ManualItem[] = [
  {
    id: 1,
    title: "UHT",
    href: "https://drive.google.com/drive/folders/12H5LO7__7cP-PXk-1y4tw4eCRKi5ZFDb?usp=drive_link",
  },
  {
    id: 2,
    title: "Filling",
    href: "https://drive.google.com/drive/folders/1p1Foc0VHqDxQte5SRbihz02MkHL-9xBA?usp=drive_link",
  },
  {
    id: 3,
    title: "Unscrambler",
    href: "https://drive.google.com/drive/folders/1p1Foc0VHqDxQte5SRbihz02MkHL-9xBA?usp=drive_link",
  },
  {
    id: 4,
    title: "Air Conveyor",
    href: "https://drive.google.com/drive/folders/1p1Foc0VHqDxQte5SRbihz02MkHL-9xBA?usp=drive_link",
  },
  {
    id: 5,
    title: "Rinser, Filler, Capper",
    href: "https://drive.google.com/drive/folders/1p1Foc0VHqDxQte5SRbihz02MkHL-9xBA?usp=drive_link",
  },
  {
    id: 6,
    title: "Cooler dan Conveyor System",
    href: "https://drive.google.com/drive/folders/1p1Foc0VHqDxQte5SRbihz02MkHL-9xBA?usp=drive_link",
  },
  {
    id: 7,
    title: "Shrink Label",
    href: "https://drive.google.com/drive/folders/1Z7ZXeoRJEQhv0DZd1FBk823r4Nvq_g3t?usp=drive_link",
  },
  {
    id: 8,
    title: "Shrink Tunnel",
    href: "https://drive.google.com/drive/folders/1wab3g7DHr8GZW55Zb0Tr_piKgOIe6frW?usp=drive_link",
  },
  {
    id: 9,
    title: "Wrap Around",
    href: "https://drive.google.com/drive/folders/1eW-C3iM3SBo56Ip0p6xNK0zDRBlzwIdt?usp=drive_link",
  },
  {
    id: 10,
    title: "Auto Palletizer",
    href: "https://drive.google.com/drive/folders/1p1Foc0VHqDxQte5SRbihz02MkHL-9xBA?usp=drive_link",
  },
];

export const kpkManual: ManualItem[] = [
  {
    id: 1,
    title: "Homogenizer",
    href: "https://drive.google.com/drive/folders/1mWo2DJ9iaLrvoighm1-dUI5fSctjw2eR?usp=drive_link",
  },
];

export const linesatuPlc: ManualItem[] = [
  {
    id: 1,
    title: "Ekstrak",
    href: "https://drive.google.com/drive/folders/1LGa-fZubGSnCplGZ47f5Uf_jk2PYqPgV?usp=drive_link",
  },
];

export const lineempatPlc: ManualItem[] = [
  {
    id: 1,
    title: "Wrap Around",
    href: "https://drive.google.com/drive/folders/1zFiXNpXOBgG0b-sPyM6Rxd31-l0cBlY0?usp=drive_link",
  },
];
