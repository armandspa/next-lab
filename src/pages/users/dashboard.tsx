import { useState, useEffect } from "react";
import { useRouter } from "next/router";

// routes
import Articles from "@/components/dashboard/Articles";
import SidebarMax from "@/components/dashboard/SidebarMax";
import SidebarMin from "@/components/dashboard/SidebarMin";
import Users from "@/components/dashboard/Users";

import DashboardProtected from "@/components/auth/DashboardProtected";

const menus = [
	{ name: "Dashboard", icon: "◫", href: "/dashboard" },
	{ name: "Users", icon: "♙", href: "/dashboard/users" },
	{ name: "Articles", icon: "▤", href: "/dashboard/articles" },
	{ name: "Settings", icon: "⚙", href: "/dashboard/settings" },
];

export default function Dashboard() {
	const [active, setActive] = useState("Dashboard");
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [flash, setFlash] = useState<string | null>(null);
	const router = useRouter();

	const message =
		router.isReady && typeof router.query.message === "string"
			? router.query.message
			: "";

	async function handleCloseFlash() {
		console.log('ok')
		setFlash(null)
	}

	useEffect(() => {
		if (!router.isReady) return;

		if (typeof router.query.message === "string") {
			function main() {
				setFlash(message);
			}
			main();
			router.replace("/users/dashboard", undefined, {
				shallow: true,
			});
		}
	}, [router, message]);
	console.log("nini flash", flash);
	return (
		<DashboardProtected>
			<div className="min-h-screen bg-slate-50 md:flex">
				{/* Sidebar */}
				<SidebarMax
					menus={menus}
					active={active}
					setActive={setActive}
				/>

				<SidebarMin
					menus={menus}
					sidebarOpen={sidebarOpen}
					setActive={setActive}
					setSidebarOpen={setSidebarOpen}
				/>

				{/* Main Content */}
				<main className="min-w-0 flex-1">
					{/* flash message */}
					{flash && (
							<div className="relative">
						<div
							role="alert"
							className="absolute right-4 top-4 z-50 flex w-full max-w-sm items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800 shadow-lg"
						>
							<svg
								className="h-5 w-5 flex-shrink-0 text-green-600"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M5 13l4 4L19 7"
								/>
							</svg>

							<div className="flex-1">
								<p className="font-medium">{flash}</p>
								<p className="text-sm text-green-700">
									Selamat datang kembali! Anda akan diarahkan
									ke dashboard.
								</p>
							</div>

							<button
								type="button"
								onClick={handleCloseFlash}
								aria-label="Tutup notifikasi"
								className="rounded p-1 text-green-600 transition hover:bg-green-100 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-400"
							>
								<svg
									className="h-4 w-4"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									stroke-width="2"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										d="M6 18L18 6M6 6l12 12"
									/>
								</svg>
							</button>
						</div>
					</div>
					)}
				

					{/* Navbar */}
					<header className="flex h-16 items-center justify-between border-b bg-white px-6">
						<button
							onClick={() => setSidebarOpen(!sidebarOpen)}
							className="text-xl md:hidden"
						>
							☰
						</button>

						<h2 className="font-semibold text-gray-800">
							{active}
						</h2>
					</header>

					{/* Page Content */}
					<section className="p-6 md:p-8">
						<div className="mb-8">
							<h1 className="text-2xl font-bold text-gray-900">
								Welcome back!
							</h1>
							<p className="mt-1 text-sm text-gray-500">
								Here is an overview of your dashboard.
							</p>
						</div>

						{/* Empty Dashboard */}
						<div className="flex flex-col border border-dashed border-gray-300 min-h-400 bg-white p-8 text-center">
							{active === "Articles" && <Articles />}
							{active === "Users" && <Users />}
						</div>
					</section>
				</main>
			</div>
		</DashboardProtected>
	);
}
