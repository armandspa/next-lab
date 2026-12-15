type Menu = {
	name: string;
	icon: string;
	href: string;
};

type User = {
	name: string;
	role: string;
};

type DashboardProps = {
	menus: Menu[];
	active: string;
	setActive: (name: string) => void;
	user: User | null;
};

export default function SidebarMax({
	menus,
	active,
	setActive,
	user,
}: DashboardProps) {
	return (
		<aside className="hidden w-64 shrink-0 flex-col bg-gray-900 p-5 text-white md:flex">
			<h1 className="mb-10 text-2xl font-bold">
				My<span className="text-indigo-400">Panel.</span>
			</h1>

			<p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
				Menu
			</p>

			{/* menu */}
			<nav className="space-y-2">
				{menus
					.filter((menu) => {
						if (user?.role !== "ADMIN" && menu.name === "Users") {
							return false;
						}

						if (
							user?.role === "ADMIN" &&
							menu.name === "Articles"
						) {
							return false;
						}

						return true;
					})
					.map((menu) => (
						<button
							key={menu.name}
							onClick={() => setActive(menu.name)}
							className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
								active === menu.name
									? "bg-indigo-600 text-white"
									: "text-gray-400 hover:bg-gray-800 hover:text-white"
							}`}
						>
							<span>{menu.icon}</span>
							{menu.name}
						</button>
					))}
			</nav>
		</aside>
	);
}
