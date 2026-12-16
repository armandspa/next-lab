import type { ReactElement } from "react";
import type { NextPageWithLayout } from "../../_app";

import DashboardLayout from "@/components/layouts/DashboardLayout";

const Create: NextPageWithLayout = () => {
	return (
		<div>
			create
		</div>
	);
};

Create.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Create;
