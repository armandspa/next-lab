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
			<div className="w-full overflow-hidden border border-t-4 border-slate-200 border-t-black bg-white shadow-sm">
				{/* Header */}
				<div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<h2 className="text-xl font-bold tracking-wide text-slate-900">
							Articles list
						</h2>
						<p className="mt-1 text-sm text-slate-500">
							Write, edit, and publish your articles all in one place.
						</p>
					</div>

					<Link
						href="/dashboard/articles/create"
						className="inline-flex items-center justify-center gap-2 bg-black px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-colors hover:bg-blue-500"
					>
						<span className="text-lg leading-none">+</span>
						Tambah Artikel
					</Link>
				</div>

				{/* Search */}
				<Search />

				{/* Table */}
				<Table />

				{/* Pagination */}
				<div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-sm text-slate-500">
						Menampilkan{" "}
						<span className="font-semibold text-slate-900">3</span>{" "}
						dari{" "}
						<span className="font-semibold text-slate-900">3</span>{" "}
						artikel
					</p>

					<div className="flex items-center -space-x-px">
						<button className="border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100">
							Sebelumnya
						</button>
						<button className="relative border border-indigo-600 bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
							1
						</button>
						<button className="border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100">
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
