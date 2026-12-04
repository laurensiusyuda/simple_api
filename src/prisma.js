import { PrismaClient } from "@prisma/client";

// Simpan instance di globalThis agar tidak membuat koneksi baru
// setiap kali file di-reload (mis. saat `node --watch`).
const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
