import { useEffect, useState, createContext } from "react";
import { useRouter } from "next/router";

import { Authorization } from "@/components/auth/Authorization";

import Sidebar from "@/components/dashboard/Sidebar";
import Navbar from "@/components/dashboard/Navbar";

type Props = {
	children: React.ReactNode;
};

type User = {
	name: string;
	role: string;
};

export default function DashboardLayout({ children }: Props) {
	const router = useRouter();
	const [status, setStatus] = useState<boolean | null>(null);
	const [user, setUser] = useState<User | null>(null);
	console.log(user);
	useEffect(() => {
		if (!router.isReady) return;

		const token = localStorage.getItem("token");

		if (token) {
			setTimeout(() => {
				Authorization({ token, setStatus, setUser });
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

	return (
		<div className="flex min-h-screen bg-gray-100">
			<Sidebar />

			<div className="flex flex-1 flex-col">
				<Navbar />

				<main className="flex-1 p-6">{children}</main>
			</div>
		</div>
	);
}
