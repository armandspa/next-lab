import type { ReactElement } from "react";
import type { NextPageWithLayout } from "../_app";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FaHouseChimneyWindow } from "react-icons/fa6";

import DashboardLayout from "@/components/layouts/DashboardLayout";

const Dashboard: NextPageWithLayout = () => {
	const router = useRouter();
	const [flash, setMessage] = useState("");

	useEffect(() => {
		if (!router.isReady) return;
		const message = router.query.message;
		if (router.query.message) {
			function main() {
				if (typeof message === "string") {
					setMessage(message);
				}
			}
			main();
			router.replace("/dashboard", undefined, {
				shallow: true,
			});
		}
	}, [router, router.isReady, router.query.message]);

	return (
		<>
			{/* flash message */}
			{flash && (
				<div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 mb-6 p-4 text-green-700">
					<div>
						<p className="text-sm font-semibold">Login berhasil!</p>
						<p className="text-xs text-green-600">
							Selamat datang kembali.
						</p>
					</div>

					<button
						type="button"
						onClick={() => setMessage("")}
						className="rounded-md p-1 hover:bg-green-100"
					>
						✕
					</button>
				</div>
			)}

			{/*  */}
			<div className="space-y-6">
				{/* Header */}
				<div className="flex items-center gap-4 border border-l-4 border-slate-200 border-l-indigo-600 bg-white p-8 shadow-sm">
					<div className="flex h-14 w-14 shrink-0 items-center justify-center bg-indigo-600 text-2xl">
						🏠
					</div>
					<div>
						<h1 className="text-2xl font-bold tracking-wide">
							Dashboard
						</h1>
						<p className="mt-1 text-sm text-slate-500">
							Everything that matters, in one place
						</p>
					</div>
				</div>

				{/* Kartu statistik */}
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					<div className="flex items-center justify-between border border-t-4 border-slate-200 border-t-indigo-600 bg-white p-6 shadow-sm">
						<div>
							<p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
								Total Articles
							</p>
							<p className="mt-2 text-3xl font-bold">20</p>
						</div>
						<div className="flex h-12 w-12 items-center justify-center bg-indigo-50 text-xl">
							📰
						</div>
					</div>

					<div className="flex items-center justify-between border border-t-4 border-slate-200 border-t-sky-500 bg-white p-6 shadow-sm">
						<div>
							<p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
								Total Users
							</p>
							<p className="mt-2 text-3xl font-bold">50</p>
						</div>
						<div className="flex h-12 w-12 items-center justify-center bg-sky-50 text-xl">
							👥
						</div>
					</div>

					<div className="flex items-center justify-between border border-t-4 border-slate-200 border-t-pink-500 bg-white p-6 shadow-sm">
						<div>
							<p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
								Total Views
							</p>
							<p className="mt-2 text-3xl font-bold">1.200</p>
						</div>
						<div className="flex h-12 w-12 items-center justify-center bg-pink-50 text-xl">
							👁️
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

Dashboard.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Dashboard;
