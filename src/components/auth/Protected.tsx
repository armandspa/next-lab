import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import { CheckWebtoken } from "./../../helpers/CheckWebtoken";

export default function Protected({ children }: { children: React.ReactNode }) {
	const router = useRouter();
	const [status, setStatus] = useState<"allowed" | "denied">("allowed");

	useEffect(() => {
		if (!router.isReady) return;

		const token = localStorage.getItem("token");

		if (token) {
			setTimeout(() => {
				CheckWebtoken({ token, setStatus })	
			}, 0);
			
		} else {
			setTimeout(() => {
				setStatus("allowed");
			}, 0);
		}
	}, [router]);

	if (status === "denied") {
		router.replace("/users/dashboard");
	}

	console.log(status);
	return <>{children}</>;
}
