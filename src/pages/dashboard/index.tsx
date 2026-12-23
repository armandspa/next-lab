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
				<div className="mb-6 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-700 shadow-sm">
					<div>
						<p className="text-sm font-bold">Login berhasil!</p>
						<p className="mt-1 text-xs text-emerald-600">
							Selamat datang kembali.
						</p>
					</div>

					<button
						type="button"
						onClick={() => setMessage("")}
						className="rounded-md p-1 transition-colors hover:bg-emerald-100"
					>
						✕
					</button>
				</div>
			)}

			{/* Dashboard */}
			<div className="space-y-6">
				{/* Header */}
				<div className="flex items-center gap-4 rounded-lg border border-slate-200 border-l-4 border-l-[#4e73df] bg-white p-6 shadow-sm sm:p-8">
					<div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-[#4e73df] text-2xl text-white shadow-sm">
						🏠
					</div>

					<div>
						<h1 className="text-2xl font-bold tracking-tight text-slate-800">
							Dashboard
						</h1>
						<p className="mt-1 text-sm text-slate-500">
							Everything that matters, in one place
						</p>
					</div>
				</div>

				{/* Kartu statistik */}
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{/* Total Articles */}
					<div className="flex items-center justify-between rounded-lg border border-slate-200 border-l-4 border-l-[#4e73df] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
						<div>
							<p className="text-xs font-bold uppercase tracking-wider text-[#4e73df]">
								Total Articles
							</p>
							<p className="mt-2 text-3xl font-bold text-slate-800">
								20
							</p>
						</div>

						<div className="flex size-12 items-center justify-center rounded-lg bg-blue-50 text-xl">
							📰
						</div>
					</div>

					{/* Total Users */}
					<div className="flex items-center justify-between rounded-lg border border-slate-200 border-l-4 border-l-[#1cc88a] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
						<div>
							<p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
								Total Users
							</p>
							<p className="mt-2 text-3xl font-bold text-slate-800">
								50
							</p>
						</div>

						<div className="flex size-12 items-center justify-center rounded-lg bg-emerald-50 text-xl">
							👥
						</div>
					</div>

					{/* Total Views */}
					<div className="flex items-center justify-between rounded-lg border border-slate-200 border-l-4 border-l-[#36b9cc] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
						<div>
							<p className="text-xs font-bold uppercase tracking-wider text-cyan-600">
								Total Views
							</p>
							<p className="mt-2 text-3xl font-bold text-slate-800">
								1.200
							</p>
						</div>

						<div className="flex size-12 items-center justify-center rounded-lg bg-cyan-50 text-xl">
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
