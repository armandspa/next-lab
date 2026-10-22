import "dotenv/config"
import { prisma } from '@/lib/prisma'

async function main() {
  await prisma.$connect()
  console.log('✅ Koneksi database berhasil')

  const count = await prisma.user.count()
  console.log('Jumlah user:', count)

  await prisma.$disconnect()
}

main().catch((e) => {
  console.error('❌ Gagal konek:', e)
  process.exit(1)
})