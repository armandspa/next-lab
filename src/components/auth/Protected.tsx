import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import {CheckWebtoken} from "./../../helpers/CheckWebtoken"

export default function Protected({ children }: { children: React.ReactNode }) {
	const router = useRouter();
	const [status, setStatus] = useState<"loading" | "allowed">("loading");

	useEffect(() => {
		if (!router.isReady) return;

		const token = localStorage.getItem("token");
		console.log("ok");
		if (token) {
			console.log("ok");
			// CheckWebtoken({token})
			
			// router.replace("/users/dashboard");
		} else {
			setTimeout(() => {
				setStatus("allowed");
			}, 0);
		}
	}, [router]);

	// if (status === "loading") {
	// 	return <div>Loading...</div>;
	// }

	return <>{children}</>;
}
