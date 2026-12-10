import { useState } from "react";

const articles = [
	{
		id: 1,
		title: "Cara Memulai Belajar Next.js",
		category: "Programming",
		status: "Published",
		date: "10 Des 2026",
	},
	{
		id: 2,
		title: "Panduan Membuat REST API",
		category: "Tutorial",
		status: "Draft",
		date: "09 Des 2026",
	},
	{
		id: 3,
		title: "Mengenal Database Prisma",
		category: "Programming",
		status: "Published",
		date: "08 Des 2026",
	},
];

export default function ArtikelPage() {
	const [search, setSearch] = useState("");

	const filteredArticles = articles.filter((article) =>
		article.title.toLowerCase().includes(search.toLowerCase()),
	);

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">
						Daftar Artikel
					</h1>
					<p className="mt-1 text-sm text-gray-500">
						Kelola semua artikel website kamu.
					</p>
				</div>

				<button className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
					+ Tambah Artikel
				</button>
			</div>

			{/* Search */}
			<div className="flex flex-col gap-3 sm:flex-row">
				<input
					type="text"
					placeholder="Cari judul artikel..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
				/>

				<select className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm">
					<option>Semua Status</option>
					<option>Published</option>
					<option>Draft</option>
				</select>
			</div>

			{/* Table */}
			<div className="overflow-hidden border border-gray-200 bg-white shadow-sm">
				<div className="overflow-x-auto">
					<table className="w-full text-left text-sm">
						<thead className="bg-gray-50 text-xs uppercase text-gray-500">
							<tr>
								<th className="px-6 py-4">Artikel</th>
								<th className="px-6 py-4">Kategori</th>
								<th className="px-6 py-4">Status</th>
								<th className="px-6 py-4">Tanggal</th>
								<th className="px-6 py-4 text-right">Aksi</th>
							</tr>
						</thead>

						<tbody className="divide-y divide-gray-100">
							{filteredArticles.map((article) => (
								<tr
									key={article.id}
									className="hover:bg-gray-50"
								>
									<td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
										{article.title}
									</td>

									<td className="whitespace-nowrap px-6 py-4 text-gray-600">
										{article.category}
									</td>

									<td className="px-6 py-4">
										<span
											className={`rounded-full px-3 py-1 text-xs font-medium ${
												article.status === "Published"
													? "bg-green-50 text-green-700"
													: "bg-yellow-50 text-yellow-700"
											}`}
										>
											{article.status}
										</span>
									</td>

									<td className="whitespace-nowrap px-6 py-4 text-gray-500">
										{article.date}
									</td>

									<td className="whitespace-nowrap px-6 py-4 text-right">
										<div className="flex justify-end gap-3">
											<button className="font-medium text-indigo-600 hover:text-indigo-800">
												Edit
											</button>
											<button className="font-medium text-red-500 hover:text-red-700">
												Hapus
											</button>
										</div>
									</td>
								</tr>
							))}

							{filteredArticles.length === 0 && (
								<tr>
									<td
										colSpan={5}
										className="px-6 py-10 text-center text-gray-500"
									>
										Artikel tidak ditemukan.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}
