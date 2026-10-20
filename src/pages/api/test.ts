import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    void prisma;
    // Tidak perlu $connect() — Prisma lazy-connect otomatis
    // const count = await prisma.user.count();
    // console.log("Jumlah user:", count);

    // Tidak perlu $disconnect() di server long-running

    // console.log(globalThis.myMessage);
    res.status(200).json({ name: "John Doe",});
  } catch (err) {
    console.error("❌ Database error:", err);
    res.status(500).json({ error: "Database error" });
  }
}