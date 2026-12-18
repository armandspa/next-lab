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

	useEffect(() => {
		async function main() {
			try {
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

	console.log(articles);

	return (
		<>
			<div className="overflow-x-auto">
				<table className="w-full text-left text-sm">
					<thead className="bg-gray-50 text-xs uppercase text-gray-500">
						<tr>
							<th className="px-6 py-4 font-semibold">No</th>
							<th className="px-6 py-4 font-semibold">
								Judul Artikel
							</th>
							<th className="px-6 py-4 font-semibold">
								Kategori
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
									<td className="px-6 py-4">Teknologi</td>
									<td className="px-6 py-4">Admin</td>
									<td className="px-6 py-4">17 Des 2026</td>
									<td className="px-6 py-4">
										<span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
											Published
										</span>
									</td>
									<td className="px-6 py-4">
										<div className="flex justify-center gap-3">
											<button className="font-medium text-blue-600 hover:text-blue-800">
												Edit
											</button>
											<button className="font-medium text-red-600 hover:text-red-800">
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
