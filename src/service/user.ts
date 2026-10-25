import { prisma } from "@/lib/prisma";

export async function getUser() {
  try {
    const count = await prisma.user.count();
    console.log("Jumlah user:", count);
    // return {
    //   props: { userCount: count, nama: "John Doe" }, // akan diteruskan ke komponen sebagai props
    // }; // Ganti dengan count jika
    return count; // Ganti dengan count jika Anda ingin mengembalikan jumlah user langsung
  } catch (e) {
    console.log(e);
    throw new Error("Failed to fetch user count");
  }
}
