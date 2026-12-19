import { consoleAsyncStorage } from "next/dist/server/app-render/console-async-storage.external";
import { useEffect, useState } from "react";

type Article = {
	id: number;
	title: string;
	date: string;
	username: string;
	published: boolean;
};

const Table = () => {
	const [articles, setArticles] = useState<Article[]>([]);
	const [flash, setFlash] = useState("");

	async function handleDelete({ id }: { id: number }) {
		try {
			const token = localStorage.getItem("token");
			const response = await fetch("/api/articles?id=" + id, {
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
			setArticles((prevUsers) =>
				prevUsers.filter((article) => article.id !== id),
			);
			setFlash("success");
		} catch (err) {
			console.error(err);
		}
	}

	useEffect(() => {
		async function main() {
			try {
				// setFlash("")
				const token = localStorage.getItem("token");

				const response = await fetch("/api/articles", {
					method: "GET",
					headers: {
						Authorization: `${token}`,
						"Content-Type": "application/json",
					},
				});

				const result = await response.json();

				setArticles(result.data);
			} catch (err) {
				console.error(err);
			}
		}

		main();
	}, []);

	// console.log(flash);

	return (
		<>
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

			<div className="overflow-x-auto">
				<table className="w-full text-left text-sm">
					<thead className="bg-gray-50 text-xs uppercase text-gray-500">
						<tr>
							<th className="px-6 py-4 font-semibold">No</th>
							<th className="px-6 py-4 font-semibold">
								Judul Artikel
							</th>
							<th className="px-6 py-4 font-semibold">Penulis</th>
							<th className="px-6 py-4 font-semibold">Tanggal</th>
							<th className="px-6 py-4 font-semibold">Status</th>
							<th className="px-6 py-4 text-center font-semibold">
								Aksi
							</th>
						</tr>
					</thead>

					<tbody className="divide-y divide-gray-100 text-gray-700">
						{articles?.map((article, index) => (
							<tr key={article.id} className="hover:bg-gray-50">
								<td className="px-6 py-4">{index + 1}</td>
								<td className="px-6 py-4 font-medium text-gray-900">
									{article.title}
								</td>
								<td className="px-6 py-4">
									{article.username}
								</td>
								<td className="px-6 py-4">{article.date}</td>
								<td className="px-6 py-4">
									<span
										className={`rounded-full px-3 py-1 text-xs font-medium ${
											article.published
												? "bg-green-100 text-green-700"
												: "bg-red-100 text-red-700"
										}`}
									>
										{article.published
											? "Published"
											: "Draft"}
									</span>
								</td>
								<td className="px-6 py-4">
									<div className="flex justify-center gap-3">
										<button className="font-medium text-blue-600 hover:text-blue-800">
											Edit
										</button>
										<button
											onClick={() =>
												handleDelete({
													id: article.id,
												})
											}
											className="font-medium text-red-600 hover:text-red-800"
										>
											Hapus
										</button>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</>
	);
};

export default Table;
