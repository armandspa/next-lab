import { useEffect, useState, type ReactElement } from "react";
import type { NextPageWithLayout } from "../.././_app";

import DashboardLayout from "@/components/layouts/DashboardLayout";
// import Link from "next/link";

type User = {
	id: number;
	name: string;
	email: string;
	username: string;
};

const Users: NextPageWithLayout = () => {
	const [users, setUsers] = useState<User[]>([]);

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

				console.log(result);
				setUsers(result.data);
			}
			main();
		} catch (err) {}
	}, []);

	return (
		<div>
			<div className="mb-6 flex items-center justify-between">
				<h1 className="text-2xl font-bold">Users</h1>

			</div>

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
							{users.map((user) => (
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
											<button className="text-red-600 hover:underline">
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
	);
};

Users.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Users;
