"use server";

import { google } from "googleapis";
import { PassThrough } from "stream";
import { auth } from "@/auth";
import { KalibrasiData } from "./types";

const formatTimestamp = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
};

async function getGoogleAuth() {
  const session = await auth();

  if (!session?.accessToken) throw new Error("Unauthorized");

  const oauth2Client = new google.auth.OAuth2(
    process.env.AUTH_GOOGLE_ID,
    process.env.AUTH_GOOGLE_SECRET,
  );
  oauth2Client.setCredentials({
    access_token: session.accessToken,
    refresh_token: session.refreshToken,
  });

  return oauth2Client;
}

export async function submitJobOrder(formData: FormData) {
  const line = formData.get("line") as string;
  const shift = formData.get("shift") as string;
  const uraian = formData.get("uraian") as string;
  const lampiran = formData.get("lampiran") as File | null;

  if (!line || !shift || !uraian) throw new Error("Form tidak lengkap");

  const authClient = await getGoogleAuth();
  const drive = google.drive({ version: "v3", auth: authClient });
  const sheets = google.sheets({ version: "v4", auth: authClient });

  let imageLink = "";
  let imageFormula = "";

  if (lampiran?.size) {
    const buffer = Buffer.from(await lampiran.arrayBuffer());
    const stream = new PassThrough();
    stream.end(buffer);

    const { data } = await drive.files.create({
      requestBody: {
        name: `job-order-${formatTimestamp()}.${lampiran.type.split("/")[1] || "jpg"}`,
        parents: [process.env.GOOGLE_DRIVE_FOLDER_ID!],
      },
      media: { mimeType: lampiran.type, body: stream },
      fields: "id",
    });

    if (!data.id) throw new Error("Upload gagal");

    await drive.permissions.create({
      fileId: data.id,
      requestBody: { role: "reader", type: "anyone" },
    });

    imageLink = `https://drive.google.com/uc?export=view&id=${data.id}`;
    imageFormula = `=IMAGE("${imageLink}")`;
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.ENGINEERING_SPREADSHEET_ID!,
    range: "Sheet1!A:F",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [formatTimestamp(), line, shift, uraian, imageLink, imageFormula],
      ],
    },
  });
}

export async function fetchKalibrasiByMonth(
  prevState: KalibrasiData[],
  formData: FormData,
): Promise<KalibrasiData[]> {
  const bulan = formData.get("bulan") as string;
  if (!bulan) return [];

  const session = await auth();
  if (!session?.accessToken) throw new Error("Unauthorized");

  const authClient = new google.auth.OAuth2(
    process.env.AUTH_GOOGLE_ID,
    process.env.AUTH_GOOGLE_SECRET,
  );

  authClient.setCredentials({
    access_token: session.accessToken,
    refresh_token: session.refreshToken,
  });

  const sheets = google.sheets({ version: "v4", auth: authClient });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.KALIBRASI_SPREADSHEET_ID!,
    range: `${bulan}!A2:Q`,
  });

  const rows = res.data.values || [];

  return rows.map((row) => ({
    id: row[0],
    kodeAlat: row[1] || "",
    namaAlat: row[2] || "",
    merk: row[3] || "",
    tipeSN: row[4] || "",
    tempatAlatArea: row[5] || "",
    f: row[6] || "",
    cap: row[7] || "",
    res: row[8] || "",
    range: row[9] || "",
    batasToleransi: row[10] || "",
    unit: row[11] || "",
    x: row[12] || "",
    note: row[13] || "",
    dueDate: row[14] || "",
    cal: row[15] || "",
    sert: row[16] || "",
    ket: row[17] || "",
  }));
}

// type ActionStateKalibrasi = {
//   success: boolean;
//   data: KalibrasiData[] | null;
//   error: string | null;
// };

// export async function fetchKalibrasiByMonth(
//   _prevState: ActionStateKalibrasi,
//   formData: FormData,
// ): Promise<ActionStateKalibrasi> {
//   try {
//     const bulan = formData.get("bulan");

//     if (typeof bulan !== "string" || bulan.length === 0) {
//       return {
//         success: false,
//         data: null,
//         error: "Bulan tidak valid",
//       };
//     }

//     const session = await auth();
//     if (!session?.accessToken) {
//       return {
//         success: false,
//         data: null,
//         error: "Unauthorized",
//       };
//     }

//     const authClient = new google.auth.OAuth2(
//       process.env.AUTH_GOOGLE_ID,
//       process.env.AUTH_GOOGLE_SECRET,
//     );

//     authClient.setCredentials({
//       access_token: session.accessToken,
//       refresh_token: session.refreshToken,
//     });

//     const sheets = google.sheets({
//       version: "v4",
//       auth: authClient,
//     });

//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: process.env.KALIBRASI_SPREADSHEET_ID!,
//       range: `${bulan}!A2:Q`,
//     });

//     const rows = response.data.values ?? [];

//     const mappedData: KalibrasiData[] = rows.map(
//       (row): KalibrasiData => ({
//         kodeAlat: row[0] ?? "",
//         namaAlat: row[1] ?? "",
//         merk: row[2] ?? "",
//         tipeSN: row[3] ?? "",
//         tempatAlatArea: row[4] ?? "",
//         f: row[5] ?? "",
//         cap: row[6] ?? "",
//         res: row[7] ?? "",
//         range: row[8] ?? "",
//         batasToleransi: row[9] ?? "",
//         unit: row[10] ?? "",
//         x: row[11] ?? "",
//         note: row[12] ?? "",
//         dueDate: row[13] ?? "",
//         cal: row[14] ?? "",
//         sert: row[15] ?? "",
//         ket: row[16] ?? "",
//       }),
//     );

//     console.log("Mapped Kalibrasi Data:", mappedData);

//     return {
//       success: true,
//       data: mappedData,
//       error: null,
//     };
//   } catch (error: unknown) {
//     console.error("Fetch Kalibrasi Error:", error);

//     return {
//       success: false,
//       data: null,
//       error:
//         error instanceof Error
//           ? error.message
//           : "Terjadi kesalahan tidak diketahui",
//     };
//   }
// }
