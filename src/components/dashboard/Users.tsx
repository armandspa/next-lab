import UsersTable from "@/components/dashboard/UsersTable";
import { useState, useEffect } from "react";

type User = {
	id: number;
	name: string;
	username: string;
	email: string;
	date: string;
	role: string;
};

export default function Users() {
	const [user, setUser] = useState<User[]>([]);

	try {
		useEffect(() => {
			async function Main() {
				try {
					// const response = await fetch("/api/articles");
					const token = localStorage.getItem("token");
					if (!token) {
						console.log("ok");
					}

					const response = await fetch("/api/users?limit=10&offer=0", {
						method: "GET",
						headers: {
							Authorization: `${token}`,
							"Content-Type": "application/json",
						},
					});

					if (!response.ok) {
						throw new Error("Gagal mengambil artikel");
					}
					
					const data = await response.json();
// console.log(data.data)
					setUser(data.data);
				} catch (error) {
					console.error(error);
				}
			}

			Main();
		}, []);

		// console.log(user)
	} catch (err) {}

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

			{/* table */}
			<UsersTable user={user} />

			<div className="flex flex-col gap-3 border-t border-gray-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-sm text-gray-500">
					{/* Menampilkan {users.length} pengguna */}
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
