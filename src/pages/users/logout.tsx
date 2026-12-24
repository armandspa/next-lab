import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Logout() {
	const router = useRouter();

	useEffect(() => {
		localStorage.clear();
		router.replace("/users/login");
	}, [router]);

	return <>Logout</>;
}
