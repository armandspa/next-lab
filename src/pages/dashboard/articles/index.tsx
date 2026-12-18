import { useEffect, useState, type ReactElement } from "react";
import type { NextPageWithLayout } from "../.././_app";
import Link from "next/link";

import DashboardLayout from "@/components/layouts/DashboardLayout";
import Table from "@/components/dashboard/articles/Table";
import Search from "@/components/dashboard/articles/Search";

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
						<Link href="/dashboard/articles/create">+ Tambah Artikel</Link>
					</button>
				</div>

				{/* <!-- Search --> */}
				<Search />

				{/* <!-- Table --> */}
				<Table />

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
		</>
	);
};

Index.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Index;
