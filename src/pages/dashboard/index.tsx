import type { ReactElement } from "react";
import type { NextPageWithLayout } from "../_app";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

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
			<div>
				<h1 className="mb-6 text-2xl font-bold">Dashboard Overview</h1>

				<div className="grid grid-cols-3 gap-5">
					<div className="rounded-lg bg-white p-6 shadow">
						Total Articles: 20
					</div>

					<div className="rounded-lg bg-white p-6 shadow">
						Total Users: 50
					</div>

					<div className="rounded-lg bg-white p-6 shadow">
						Total Views: 1200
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
