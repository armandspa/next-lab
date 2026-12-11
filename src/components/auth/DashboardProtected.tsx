import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import { checkAccess } from "../../helpers/check-access";

export default function DashboardProtected({
	children,
}: {
	children: React.ReactNode;
}) {
	const router = useRouter();
	// const [status, setStatus] = useState(true);
	// null = checking, false = guest, true = authenticated
	const [status, setStatus] = useState<boolean | null>(null);

	useEffect(() => {
		if (!router.isReady) return;

		const token = localStorage.getItem("token");

		if (token) {
			setTimeout(() => {
				checkAccess({ token, setStatus });
			}, 0);
		} else {
			function main() {
				setStatus(false);
			}
			main();
		}
	}, [router.isReady]);

	// Redirect jika token valid
	useEffect(() => {
		if (status === false) {
			router.replace("/users/login");
		}
	}, [status, router]);

	if (status === null || status === false) {
		return null;
	}

	console.log(status);
	return <>{children}</>;
}
