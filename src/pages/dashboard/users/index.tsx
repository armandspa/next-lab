import { useEffect, useState, type ReactElement } from "react";
import type { NextPageWithLayout } from "../.././_app";

import DashboardLayout from "@/components/layouts/DashboardLayout";
import AdminProtected from "@/components/auth/AdminProtected";

type User = {
	id: number;
	name: string;
	email: string;
	username: string;
};

const Users: NextPageWithLayout = () => {
	const [users, setUsers] = useState<User[]>([]);
	const [flash, setFlash] = useState("");

	async function handleDelete({ id }: { id: number }) {
		try {
			const token = localStorage.getItem("token");
			const response = await fetch("/api/users?id=" + id, {
				method: "DELETE",
				headers: {
					Authorization: `${token}`,
					"Content-Type": "application/json",
				},
			});
			const user = await response.json();
			if (!response.ok) {
				console.log(user);
				return setFlash(user.error);
			}
			setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
		} catch (err) {
			console.error(err);
		}
	}

	useEffect(() => {
		try {
			async function main() {
				const token = localStorage.getItem("token");
				const response = await fetch("/api/users", {
					method: "GET",
					headers: {
						Authorization: `${token}`,
						"Content-Type": "application/json",
					},
				});
				const result = await response.json();

				setUsers(result.data);
			}
			main();
		} catch (err) {
			console.error(err);
		}
	}, []);

	return (
		<AdminProtected>
			<div>
				<div className="mb-6 flex items-center justify-between">
					<h1 className="text-2xl font-bold">Users</h1>
				</div>
				{/* flash */}
				{flash && (
					<>
						<div className="fixed right-5 top-5 z-50 flex w-full max-w-sm items-start justify-between gap-3 rounded-lg border border-green-200 bg-white p-4 shadow-lg">
							<div className="flex items-start gap-3">
								<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
									✓
								</div>

								<div>
									{/* <p className="text-sm font-semibold text-gray-900">
									Success!
								</p> */}
									<p className="mt-1 text-sm text-gray-500">
										{flash}
									</p>
								</div>
							</div>

							<button
								type="button"
								onClick={() => setFlash("")}
								className="rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
								aria-label="Close"
							>
								✕
							</button>
						</div>
					</>
				)}

				<div className=" bg-white p-6 shadow">
					{/* tables */}

					<div className="w-full overflow-x-auto border border-gray-200">
						<table className="w-full text-left text-sm text-gray-600">
							<thead className="bg-gray-100 text-xs uppercase text-gray-700">
								<tr>
									<th className="px-6 py-4">No</th>
									<th className="px-6 py-4">Name</th>
									<th className="px-6 py-4">Email</th>
									<th className="px-6 py-4">Role</th>
									<th className="px-6 py-4">Status</th>
									<th className="px-6 py-4 text-center">
										Action
									</th>
								</tr>
							</thead>

							<tbody className="divide-y divide-gray-200">
								{users?.map((user) => (
									<>
										<tr
											key={user.id}
											className="bg-white hover:bg-gray-50"
										>
											<td className="px-6 py-4">1</td>
											<td className="px-6 py-4 font-medium text-gray-900">
												{user.name}
											</td>
											<td className="px-6 py-4">
												{user.email}
											</td>
											<td className="px-6 py-4">ADMIN</td>
											<td className="px-6 py-4">
												<span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
													Active
												</span>
											</td>
											<td className="px-6 py-4 text-center">
												<button className="mr-2 text-blue-600 hover:underline">
													Edit
												</button>
												<button
													onClick={() =>
														handleDelete({
															id: user.id,
														})
													}
													className="text-red-600 hover:underline"
												>
													Delete
												</button>
											</td>
										</tr>
									</>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</AdminProtected>
	);
};

Users.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Users;
