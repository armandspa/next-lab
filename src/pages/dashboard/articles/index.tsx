import type { ReactElement } from "react";
import type { NextPageWithLayout } from "../../_app";

import DashboardLayout from "@/components/layouts/DashboardLayout";
import Link from "next/link";

const index: NextPageWithLayout = () => {
	return (
		<div>
			<div className="mb-6 flex items-center justify-between">
				<h1 className="text-2xl font-bold">Articles</h1>

				<Link
					href="/dashboard/articles/create"
					className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
				>
					Add Article
				</Link>
			</div>

			<div className="rounded-lg bg-white p-6 shadow">Article List</div>
		</div>
	);
};

index.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default index;
