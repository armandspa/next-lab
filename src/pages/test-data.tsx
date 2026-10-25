// // app/page.tsx
// import { getUser } from "@/service/user";

// export default async function Home() {
//   const userCount = await getUser();
//   console.log("Jumlah user di halaman:", userCount);

//   return (
//     <main>
//       <h1>Halaman Data</h1>
//       <p>Jumlah user: {userCount}</p>
//     </main>
//   );
// }
import type { InferGetServerSidePropsType, GetServerSideProps } from "next";
// src/pages/test-data.tsx
import { getUser } from "@/service/user";

// const getUserProps = async () => {
//   const userCount = await getUser();
//   return {
//     props: { userCount, nama: "John Doe" }, // akan diteruskan ke komponen sebagai props
//   };
// };

export const getServerSideProps: GetServerSideProps = async () => {
  const userCount = await getUser();
  
  const nama = userCount > 0 ? "John Doe 3" : "John Doe 2";

    return {
      props: { userCount, nama: nama }, // akan diteruskan ke komponen sebagai props
    };
  
};

export default function TestData({
  userCount,
  nama,
}: {
  userCount: number;
  nama: string;
}) {
  return (
    <main>
      <h1>Halaman Data</h1>
      <p>Jumlah user: {userCount}</p>
      <p>Nama: {nama}</p>
    </main>
  );
}
