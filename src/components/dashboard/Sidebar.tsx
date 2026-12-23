import Link from "next/link";
import { useRouter } from "next/router";
const menus = [
	{ name: "Dashboard", url: "/dashboard" },
	{ name: "Users", url: "/dashboard/users" },
	{ name: "Articles", url: "/dashboard/articles" },
	{ name: "Settings", url: "/dashboard/settings" },
];

type User = {
	name: string;
	role: string;
};

export default function Sidebar({ user }: { user: User | null }) {
	const router = useRouter();
	const role = user?.role;
	console.log("sidebar", role)
	return (
		<aside className="hidden w-64 shrink-0 flex-col bg-gray-900 p-5 text-white md:flex">
			<h1 className="mb-8 text-xl font-bold">Admin Panel</h1>

			<nav className="space-y-2">
				{menus
					?.filter((menu) => {
						if (role === "ADMIN") {
							console.log('menu')
							return menu.name !== "Articles";
						}
						if (role !== "ADMIN") {
							// console.log("menu")
							return menu.name !== "Users";
						}
					})
					.map((menu) => {
						const isActive = router.pathname === menu.url;

						return (
							<Link
								key={menu.name}
								href={menu.url}
								className={`block rounded-lg px-4 py-3 transition ${
									isActive
										? "bg-indigo-600 text-white"
										: "text-gray-300 hover:bg-gray-700"
								}`}
							>
								{menu.name}
							</Link>
						);
					})}
			</nav>
		</aside>
	);
}
