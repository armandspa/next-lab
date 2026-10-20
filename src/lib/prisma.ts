// import "dotenv/config";
// import { PrismaMariaDb } from "@prisma/adapter-mariadb";
// import { PrismaClient } from "../../generated/prisma/client";

// const adapter = new PrismaMariaDb({
//   host: process.env.DATABASE_HOST,
//   user: process.env.DATABASE_USER,
//   password: process.env.DATABASE_PASSWORD,
//   database: process.env.DATABASE_NAME,
//   connectionLimit: 5,
//   allowPublicKeyRetrieval: true,
// });
// const prisma = new PrismaClient({ adapter });

// export { prisma };

import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../../generated/prisma/client";

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
  allowPublicKeyRetrieval: true,
  // logger: {
  //   network: (info) => console.log('[MariaDB network]', info),
  //   query: (info) => console.log('[MariaDB query]', info),
  //   error: (error) => console.error('[MariaDB error]', error),
  //   warning: (info) => console.warn('[MariaDB warning]', info),
  // },
});

const prisma = new PrismaClient({ adapter });
export { prisma };

// declare global {
//   var myMessage: string;
// }

// globalThis.myMessage = "Hello, World!";

// console.log("hello berapa kali ini dijalankan?");