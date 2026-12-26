import icon from "lucide-react/icons/*";
import { FaUserGear } from "react-icons/fa6";
import { FaHouseChimneyWindow } from "react-icons/fa6";
import { FaGear } from "react-icons/fa6";
import { FaList } from "react-icons/fa6";
import Link from "next/link";
import { useRouter } from "next/router";
const menus = [
	{
		name: "Dashboard",
		url: "/dashboard",
		icon: <FaHouseChimneyWindow size={50} />,
	},
	{ name: "Users", url: "/dashboard/users", icon: <FaUserGear size={50} /> },
	{
		name: "Articles",
		url: "/dashboard/articles",
		icon: <FaList size={50} />,
	},
	{
		name: "Settings",
		url: "/dashboard/settings",
		icon: <FaGear size={50} />,
	},
];

type User = {
	name: string;
	role: string;
};

export default function Sidebar({ user }: { user: User | null }) {
	const router = useRouter();
	const role = user?.role;
	// console.log("sidebar", role);
	return (
		<aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-blue-800/30 bg-gradient-to-b from-[#4e73df] to-[#224abe] p-5 text-white shadow-xl md:flex">
			<h1 className="mb-8 flex items-center gap-3 text-xl font-bold tracking-tight">
				<span className="flex size-9 items-center justify-center rounded-xl bg-white/15 shadow-inner">
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="size-5"
					>
						<path d="M12 3 3 8l9 5 9-5-9-5Z" />
						<path d="m3 13 9 5 9-5" />
					</svg>
				</span>
				Admin Panel
			</h1>

			<nav className="space-y-2">
				<div className="mb-3 flex items-center gap-3 px-4">
					<h4
						id="menu-title"
						className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50"
					>
						Menu
					</h4>
					<span className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent" />
				</div>

				{menus
					?.filter((menu) => {
						if (role === "ADMIN") {
							return menu.name !== "Articles";
						}
						if (role !== "ADMIN") {
							return menu.name !== "Users";
						}
					})
					.map((menu) => {
						const isActive = router.pathname === menu.url;

						return (
							<Link
								key={menu.name}
								href={menu.url}
								className={`block rounded-lg px-4 py-3 text-sm font-medium tracking-[1px] transition-all duration-200 ${
									isActive
										? "bg-white/20 text-white shadow-md shadow-blue-900/10"
										: "text-white/75 hover:bg-white/10 hover:text-white"
								}`}
							>
								<div className="flex items-center gap-3">
									<span className="flex h-5 w-5 items-center justify-center">
										{menu.icon}
									</span>
									<span>{menu.name}</span>
								</div>
							</Link>
						);
					})}
			</nav>
		</aside>
	);
}
