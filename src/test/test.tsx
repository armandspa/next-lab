// import { prisma } from '@/lib/prisma'

// export default async function TestPage() {
//   const users: number = await prisma.user.count()

//   return (
//     <div>
//       <h1>Daftar User</h1>
//       <p>Jumlah user: {users}</p>
//     </div>
//   )
// }
// app/page.tsx (Ini otomatis Server Component)
// import { prisma } from '@/lib/prisma';

// export default async function Page() {
//   const posts = await prisma.user.findMany(); // Langsung ambil data di server
//   return (
//     <ul>
//       {posts.map((post) => (
//         <li key={post.id}>{post.name}</li>
//       ))}
//     </ul>
//   );
// }
// app/page.tsx
import Button from "@/component/ui/button";

export default function Home() {
  return (
    <main>
      <h1>Halaman Utama</h1>
      <Button />
    </main>
  );
}