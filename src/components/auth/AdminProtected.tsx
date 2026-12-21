// Usage is generally placed on the dashboard page

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Authorization } from "./Authorization";

type User = {
	role?: "ADMIN" | "USER" | string;
	// ...field lain
};

type Props = {
	children: React.ReactNode;
};

export default function AdminProtected({ children }: Props) {
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const router = useRouter();

	const role = user?.role;
	useEffect(() => {
		let mounted = true;
		Authorization({ setUser }).finally(() => {
			if (mounted) setLoading(false);
		});
		return () => {
			mounted = false;
		};
	}, []);

	useEffect(() => {
		if (loading) return;
		if (role && role !== "ADMIN") {
			router.replace("/dashboard");
		}
	}, [role, loading, router]);

	if (loading) return <div>Loading...</div>;
	if (role !== "ADMIN") return null;

	return <>{children}</>;
}
