import { useState, useEffect } from "react";
import ArticleTable from "./ArticlesTable";

type Article = {
	id: number;
	title: string;
	category: string;
	status: string;
	date: string;
	username: string;
};

export default function Artikel() {
	const [search, setSearch] = useState("");
	const [article, setArtcle] = useState<Article[]>([]);

	useEffect(() => {
		async function GetArticle() {
			try {
				// const response = await fetch("/api/articles");
				const token = localStorage.getItem("token");
				if (!token) {
					console.log("ok");
				}

				const response = await fetch("/api/articles", {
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

				setArtcle(data.data);
			} catch (error) {
				console.error(error);
			}
		}

		GetArticle();
	}, []);
	// console.log(article);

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
			<ArticleTable article={article} />
		</div>
	);
}
