import { useState } from "react";

// routes
import Articles from "@/components/dashboard/Articles";
import SidebarMax from "@/components/dashboard/SidebarMax";
import SidebarMin from "@/components/dashboard/SidebarMin";
import Users from "@/components/dashboard/Users"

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
