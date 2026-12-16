import type { ReactElement } from "react";
import type { NextPageWithLayout } from "../_app";

import DashboardLayout from "@/components/layouts/DashboardLayout";

const Dashboard: NextPageWithLayout = () => {
	return (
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
	);
};

Dashboard.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Dashboard;
