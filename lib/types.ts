declare module "next-auth" {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
  }
}

declare module "next-auth" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
  }
}

export type KalibrasiData = {
  id: string;
  kodeAlat: string;
  namaAlat: string;
  merk: string;
  tipeSN: string;
  tempatAlatArea: string;
  f: string;
  cap: string;
  res: string;
  range: string;
  batasToleransi: string;
  unit: string;
  x: string;
  note: string;
  dueDate: string;
  cal: string;
  sert: string;
  ket: string;
};

export type ActionState<T> = {
  success: boolean;
  data: T | null;
  error: string | null;
};
