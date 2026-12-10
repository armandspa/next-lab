export default function SidebarMin({
	menus,
	sidebarOpen,
	setActive,
	setSidebarOpen,
}: {
	menus: { name: string; icon: string; href: string }[];
	sidebarOpen: boolean;
	setActive: (name: string) => void;
	setSidebarOpen: (open: boolean) => void;
}) {
	return (
		<>
			{sidebarOpen && (
				<div className="fixed inset-0 z-50 md:hidden">
					<div
						className="absolute inset-0 bg-black/50"
						onClick={() => setSidebarOpen(false)}
					/>

					<aside className="relative h-full w-64 bg-gray-900 p-5 text-white">
						<button
							onClick={() => setSidebarOpen(false)}
							className="mb-8 text-white"
						>
							✕ Close
						</button>

						{/* Menu navigasi */}
						{menus.map((menu) => (
							<button
								key={menu.name}
								onClick={() => {
									setActive(menu.name);
									setSidebarOpen(false);
								}}
								className="mb-2 block w-full rounded-lg p-3 text-left hover:bg-blue-400"
							>
								{menu.name}
							</button>
						))}
					</aside>
				</div>
			)}
		</>
	);
}
