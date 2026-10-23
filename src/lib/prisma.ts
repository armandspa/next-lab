

// lib/prisma.ts
// import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/../generated/prisma/client";

/**
 * Deklarasi tipe globalThis agar TypeScript mengenali properti `prisma`.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Buat adapter. Logger hanya aktif di development agar log
 * di production tetap bersih.
 */
const adapter  = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
  allowPublicKeyRetrieval: true,
  // logger:
  //   process.env.NODE_ENV === "development"
  //     ? {
  //         network: (info) => console.log("[MariaDB network]", info),
  //         query: (info) => console.log("[MariaDB query]", info),
  //         error: (error) => console.error("[MariaDB error]", error),
  //         warning: (info) => console.warn("[MariaDB warning]", info),
  //       }
  //     : undefined,
});

/**
 * Pakai instance lama jika ada (dari hot reload sebelumnya),
 * kalau tidak, buat baru.
 */

export const prisma: PrismaClient =
  globalForPrisma.prisma ?? new PrismaClient({ adapter });

/**
 * Simpan ke global hanya di development.
 * Di production tidak perlu karena tidak ada hot reload.
 */
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}