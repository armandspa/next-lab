
type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  role: "admin" | "user";
  status: "active" | "inactive";
};

const users: User[] = [
  {
    id: 1,
    name: "Raya Pratama",
    username: "rayap",
    email: "raya@example.com",
    role: "admin",
    status: "active",
  },
  {
    id: 2,
    name: "Andi Saputra",
    username: "andi",
    email: "andi@example.com",
    role: "user",
    status: "active",
  },
  {
    id: 3,
    name: "Budi Santoso",
    username: "budi",
    email: "budi@example.com",
    role: "user",
    status: "inactive",
  },
];

export default function Users() {
  return (
    <div className="w-full overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Data Pengguna
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Kelola semua pengguna aplikasi.
          </p>
        </div>

        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          + Tambah User
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Username</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
                      {user.name.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-900">
                      {user.name}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4 text-gray-600">
                  @{user.username}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {user.email}
                </td>

                <td className="px-6 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    user.role === "admin"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {user.role}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    user.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {user.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <button className="mr-3 font-medium text-indigo-600 hover:text-indigo-800">
                    Edit
                  </button>
                  <button className="font-medium text-red-600 hover:text-red-800">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-gray-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          Menampilkan {users.length} pengguna
        </p>

        <div className="flex gap-2">
          <button className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
            Sebelumnya
          </button>
          <button className="rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white">
            1
          </button>
          <button className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
            Selanjutnya
          </button>
        </div>
      </div>
    </div>
  );
}
