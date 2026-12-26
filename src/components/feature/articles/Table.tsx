
import { useEffect, useState } from "react";
import { router } from "next/client";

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

			<div className="overflow-x-auto rounded-b-lg border border-slate-200 bg-white shadow-sm">
				<table className="w-full whitespace-nowrap text-left text-sm">
					<thead className="border-b border-slate-200 bg-[#f8f9fc] text-xs uppercase tracking-wider text-slate-600">
						<tr>
							<th className="px-6 py-4 font-bold">No</th>
							<th className="px-6 py-4 font-bold">
								Judul Artikel
							</th>
							<th className="px-6 py-4 font-bold">Penulis</th>
							<th className="px-6 py-4 font-bold">Tanggal</th>
							<th className="px-6 py-4 font-bold">Status</th>
							<th className="px-6 py-4 text-center font-bold">
								Aksi
							</th>
						</tr>
					</thead>

					<tbody className="divide-y divide-slate-200 text-slate-600">
						{articles?.map((article, index) => (
							<tr
								key={article.id}
								className="transition-colors duration-150 hover:bg-[#f8f9fc]"
							>
								<td className="px-6 py-4 tabular-nums text-slate-500">
									{String(index + 1).padStart(2, "0")}
								</td>

								<td className="whitespace-normal px-6 py-4 font-semibold text-slate-800">
									{article.title}
								</td>

								<td className="px-6 py-4">
									<div className="flex items-center gap-3">
										<span className="flex size-8 items-center justify-center rounded-full bg-[#4e73df] text-xs font-bold uppercase text-white">
											{article.username?.charAt(0)}
										</span>
										{article.username}
									</div>
								</td>

								<td className="px-6 py-4 tabular-nums text-slate-600">
									{article.date}
								</td>

								<td className="px-6 py-4">
									<span
										className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
											article.published
												? "bg-emerald-100 text-emerald-700"
												: "bg-amber-100 text-amber-700"
										}`}
									>
										{article.published
											? "Published"
											: "Draft"}
									</span>
								</td>

								<td className="px-6 py-4">
									<div className="flex justify-center gap-2">
										<button 
										 onClick={() => router.push(`/dashboard/articles/${article.id}/edit`)}
										className="rounded-md bg-[#4e73df] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2e59d9]">
											Edit
										</button>

										<button
											onClick={() =>
												handleDelete({ id: article.id })
											}
											className="rounded-md bg-[#e74a3b] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#d52a1a]"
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
