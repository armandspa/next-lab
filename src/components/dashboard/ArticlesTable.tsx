type Article = {
    title: string;
    username: string;
    id: number;
}

export default function ArticleTable({ article }: { article: Article[] }) {

    return(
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

						<tbody>
							{article.map((e) => (
								<tr className="hover:bg-gray-50" key={e.id}>
									<td className="whitespace-nowrap px-6 py-4 font-medium text-gray-700 capitalize">
										{e.title}
									</td>
									<td className="whitespace-nowrap px-6 py-4 font-medium text-gray-700 capitalize">
										{e.username}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
			
    )

}