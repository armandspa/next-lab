import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useContext } from "react";
import { UserContext } from "@/components/auth/DashboardProtected";

import Articles from "@/components/dashboard/Articles";
import SidebarMax from "@/components/dashboard/SidebarMax";
import SidebarMin from "@/components/dashboard/SidebarMin";
import Users from "@/components/dashboard/Users";
import Logout from "@/components/ui/Logout";
import FlashMessage from "@/components/ui/FlashMessage";

import DashboardProtected from "@/components/auth/DashboardProtected";

import { menus } from "@/components/ui/Menu";

function DashboardContent() {
	const [active, setActive] = useState("Dashboard");
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [flash, setFlash] = useState<string | null>(null);
	const router = useRouter();
	const user = useContext(UserContext);

	console.log(user, "ini user");
	const message =
		router.isReady && typeof router.query.message === "string"
			? router.query.message
			: "";

	async function handleCloseFlash() {
		console.log("ok");
		setFlash(null);
	}

	// logout
	async function handleLogout() {
		console.log("ok");
		localStorage.clear();
		return router.replace("/users/login");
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

	return (
		<DashboardProtected>
			<div className="min-h-screen bg-slate-50 md:flex">
				{/* Sidebar */}
				<SidebarMax
					menus={menus}
					active={active}
					setActive={setActive}
					user={user}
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
					<FlashMessage
						flash={flash}
						handleCloseFlash={handleCloseFlash}
					/>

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
							{/* {active === "Articles" && <Articles />}
							{active === "Users" && <Users />} */}
							{user?.role === "ADMIN" && (
								<div className="flex flex-col border border-dashed border-gray-300 min-h-400 bg-white p-8 text-center">
									{active === "Users" && <Users />}
								</div>
							)}
							{user?.role !== "ADMIN" && (
								<div className="flex flex-col border border-dashed border-gray-300 min-h-400 bg-white p-8 text-center">
									{active === "Articles" && <Articles />}
								</div>
							)}
						</div>
					</section>

					{/* logout */}
					<Logout handleLogout={handleLogout} />
				</main>
			</div>
		</DashboardProtected>
	);
}

// Parent Dashboard
export default function Dashboard() {
	return (
		<DashboardProtected>
			<DashboardContent />
		</DashboardProtected>
	);
}
