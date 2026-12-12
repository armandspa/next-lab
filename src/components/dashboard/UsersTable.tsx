import { useEffect, useState } from "react";
import { UserOrderByRelevanceFieldEnum } from "../../../generated/prisma/internal/prismaNamespaceBrowser";

type User = {
	id: number;
	name: string;
	username: string;
	email: string;
	date: string;
	role: string;
};

export default function UsersTable({ user }: { user: User[] }) {
	const [users, setUsers] = useState<User[]>(user);
	const [deletingId, setDeletingId] = useState<number | null>(null);
	const [error, setError] = useState("");
	console.log(users);
	const handleDelete = async (id: number) => {
		// Mencegah penghapusan berulang
		if (deletingId !== null) return;

		const confirmed = window.confirm(
			"Apakah kamu yakin ingin menghapus user ini?",
		);

		if (!confirmed) return;

		try {
			setDeletingId(id);
			setError("");

			const token = localStorage.getItem("token");

			if (!token) {
				throw new Error("Token tidak ditemukan");
			}

			const response = await fetch(`/api/users?id=${id}`, {
				method: "DELETE",
				headers: {
					Authorization: token,
				},
			});

			const result = await response.json();

			if (!response.ok) {
				throw new Error(result.message || "Gagal menghapus user");
			}

			// Perbarui state setelah server berhasil menghapus
			setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
		} catch (err) {
			setError(err instanceof Error ? err.message : "Terjadi kesalahan");
		} finally {
			setDeletingId(null);
		}
	};

	useEffect(() => {
		function main() {
			setUsers(user);
		}
		main();
	},[user]);

	return (
		<div className="overflow-x-auto">
			{error && (
				<p className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
					{error}
				</p>
			)}

			<table className="w-full text-left text-sm">
				<thead className="bg-gray-50 text-xs uppercase text-gray-500">
					<tr>
						<th className="px-6 py-4">User</th>
						<th className="px-6 py-4">Username</th>
						<th className="px-6 py-4">Email</th>
						<th className="px-6 py-4">Role</th>
						<th className="px-6 py-4 text-right">Aksi</th>
					</tr>
				</thead>

				<tbody className="divide-y divide-gray-100">
					{users.length > 0 ? (
						users.map((e) => (
							<tr key={e.id} className="hover:bg-gray-50">
								<td className="whitespace-nowrap px-6 py-4 font-medium text-gray-700">
									{e.name}
								</td>

								<td className="whitespace-nowrap px-6 py-4 text-gray-700">
									{e.username}
								</td>

								<td className="whitespace-nowrap px-6 py-4 text-gray-700">
									{e.email}
								</td>

								<td className="whitespace-nowrap px-6 py-4 text-gray-700">
									{e.role}
								</td>

								<td className="whitespace-nowrap px-6 py-4 text-right">
									<button
										onClick={() => handleDelete(e.id)}
										disabled={deletingId !== null}
										className="cursor-pointer text-red-600 hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-50"
									>
										{deletingId === e.id
											? "Menghapus..."
											: "Delete"}
									</button>
								</td>
							</tr>
						))
					) : (
						<tr>
							<td
								colSpan={5}
								className="px-6 py-10 text-center text-gray-500"
							>
								Belum ada pengguna.
							</td>
						</tr>
					)}
				</tbody>
			</table>
		</div>
	);
}
