import { ReactElement, useEffect } from "react";
import { useRouter } from "next/router";

import type { NextPageWithLayout } from "../../../_app";
import DashboardLayout from "@/components/layouts/DashboardLayout";

const Edit: NextPageWithLayout = () => {
	const router = useRouter();
	const { id } = router.query;

	useEffect(() => {
		if (!router.isReady || !id) return;

		async function main() {
			try {
				console.log("Article ID:", id);

				// Fetch data artikel berdasarkan ID
			} catch (err) {
				console.error(err);
			}
		}

		main();
	}, [router.isReady, id]);

	return <>Edit Artikel {id}</>;
};

Edit.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Edit;
