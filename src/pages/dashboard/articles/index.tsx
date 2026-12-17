import { useEffect, useState, type ReactElement } from "react";
import type { NextPageWithLayout } from "../.././_app";

import DashboardLayout from "@/components/layouts/DashboardLayout";

const Index: NextPageWithLayout = () => {
	return (
		<>
			{/* ```html */}
			<div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
				{/* <!-- Header --> */}
				<div className="flex flex-col gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<h2 className="text-lg font-semibold text-gray-800">
							Daftar Artikel
						</h2>
						<p className="mt-1 text-sm text-gray-500">
							Kelola semua artikel.
						</p>
					</div>

					<button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
						+ Tambah Artikel
					</button>
				</div>

				{/* <!-- Search --> */}
				<div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
					<input
						type="text"
						placeholder="Cari artikel..."
						className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500 sm:max-w-xs"
					/>

					<select className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 outline-none focus:border-blue-500">
						<option>Semua Status</option>
						<option>Published</option>
						<option>Draft</option>
					</select>
				</div>

				{/* <!-- Table --> */}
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
								<th className="px-6 py-4 font-semibold">
									Penulis
								</th>
								<th className="px-6 py-4 font-semibold">
									Tanggal
								</th>
								<th className="px-6 py-4 font-semibold">
									Status
								</th>
								<th className="px-6 py-4 text-center font-semibold">
									Aksi
								</th>
							</tr>
						</thead>

						<tbody className="divide-y divide-gray-100 text-gray-700">
							<tr className="hover:bg-gray-50">
								<td className="px-6 py-4">1</td>
								<td className="px-6 py-4 font-medium text-gray-900">
									Cara Membuat Website Modern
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

							<tr className="hover:bg-gray-50">
								<td className="px-6 py-4">2</td>
								<td className="px-6 py-4 font-medium text-gray-900">
									Belajar React untuk Pemula
								</td>
								<td className="px-6 py-4">Programming</td>
								<td className="px-6 py-4">Admin</td>
								<td className="px-6 py-4">16 Des 2026</td>
								<td className="px-6 py-4">
									<span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
										Draft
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

							<tr className="hover:bg-gray-50">
								<td className="px-6 py-4">3</td>
								<td className="px-6 py-4 font-medium text-gray-900">
									Panduan Belajar Next.js
								</td>
								<td className="px-6 py-4">Programming</td>
								<td className="px-6 py-4">Admin</td>
								<td className="px-6 py-4">15 Des 2026</td>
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
						</tbody>
					</table>
				</div>

				<div className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-sm text-gray-500">
						Menampilkan 3 dari 3 artikel
					</p>

					<div className="flex items-center gap-2">
						<button className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-500 hover:bg-gray-50">
							Sebelumnya
						</button>
						<button className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white">
							1
						</button>
						<button className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-500 hover:bg-gray-50">
							Selanjutnya
						</button>
					</div>
				</div>
			</div>
			```
		</>
	);
};

Index.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Index;
