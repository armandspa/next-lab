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
					<div className="fixed right-5 top-5 z-50 flex w-full max-w-sm items-start justify-between gap-3  border border-green-200 bg-white p-4 shadow-lg">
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

			<div className="overflow-x-auto border border-t-4 border-slate-200 border-t-black shadow-sm">
				<table className="w-full whitespace-nowrap text-left text-sm">
					<thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-widest text-slate-500">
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

					<tbody className="divide-y divide-slate-100 text-slate-600">
						{articles?.map((article, index) => (
							<tr
								key={article.id}
								className="transition-colors hover:bg-indigo-50/50"
							>
								<td className="px-6 py-4 tabular-nums text-slate-400">
									{String(index + 1).padStart(2, "0")}
								</td>
								<td className="whitespace-normal px-6 py-4 font-semibold text-slate-900">
									{article.title}
								</td>
								<td className="px-6 py-4">
									<div className="flex items-center gap-3">
										<span className="flex h-8 w-8 items-center justify-center bg-indigo-600 text-xs font-bold uppercase text-white">
											{article.username?.charAt(0)}
										</span>
										{article.username}
									</div>
								</td>
								<td className="px-6 py-4 tabular-nums">
									{article.date}
								</td>
								<td className="px-6 py-4">
									<span
										className={`inline-block border-l-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
											article.published
												? "border-emerald-500 bg-emerald-50 text-emerald-700"
												: "border-amber-500 bg-amber-50 text-amber-700"
										}`}
									>
										{article.published
											? "Published"
											: "Draft"}
									</span>
								</td>
								<td className="px-6 py-4">
									<div className="flex justify-center gap-2">
										<button className="border border-indigo-200 px-4 py-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white">
											Edit
										</button>
										<button
											onClick={() =>
												handleDelete({ id: article.id })
											}
											className="border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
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
