import { useState } from "react";
import { useRouter } from "next/router";
export default function Navbar() {
	const [active, setActive] = useState(false);
	const router = useRouter();

	async function showProfile() {
		try {
			if (active === false) {
				setActive(true);
			} else {
				setActive(false);
			}
		} catch (err) {}
	}

	async function handleLogout() {
		router.replace('users/logout')
	}

	console.log(active);

	return (
		<>
			<header className="sticky top-0 z-20 flex h-16 items-center justify-end border-b border-blue-200 bg-white px-4 shadow-sm sm:px-6">
				{/* Icon profil */}
				<button
					onClick={showProfile}
					type="button"
					aria-label="Profil"
					className="flex size-10 items-center justify-center rounded-full bg-[#4e73df] text-white ring-2 ring-blue-100 transition hover:scale-105 hover:bg-[#2e59d9] hover:ring-4 hover:ring-blue-100"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="size-5"
					>
						<circle cx="12" cy="8" r="4" />
						<path d="M4 21a8 8 0 0 1 16 0" />
					</svg>
				</button>
			</header>

			{/* show profil */}
			{active && (
				<div className="absolute right-0 top-16 z-50 w-64 animate-slide-in-right overflow-hidden border border-slate-200 bg-white shadow-xl">
					{/* Profile Header */}
					<div className="border-b border-slate-100 bg-[#f8f9fc] p-5 text-center">
						<div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#4e73df] text-2xl font-bold text-white ring-4 ring-blue-100">
							R
						</div>

						<h3 className="mt-3 text-sm font-bold text-slate-800">
							Raya
						</h3>

						<p className="mt-1 text-xs text-slate-500">
							raya@example.com
						</p>

						<span className="mt-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#4e73df]">
							Administrator
						</span>
					</div>

					{/* Menu */}
					<div className="p-2">
						<a
							href="/dashboard/profile"
							className="flex items-center gap-3 rounded-md px-4 py-3 text-sm text-slate-600 transition hover:bg-[#f8f9fc] hover:text-[#4e73df]"
						>
							<span className="text-base">👤</span>
							My Profile
						</a>

						<a
							href="/dashboard/settings"
							className="flex items-center gap-3 rounded-md px-4 py-3 text-sm text-slate-600 transition hover:bg-[#f8f9fc] hover:text-[#4e73df]"
						>
							<span className="text-base">⚙️</span>
							Settings
						</a>
					</div>

					{/* Footer */}
					<div className="border-t border-slate-100 p-2">
						<button onClick={handleLogout}
							type="button"
							className="flex w-full items-center gap-3 rounded-md px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
						>
							<span className="text-base">↪</span>
							Logout
						</button>
					</div>
				</div>
			)}
		</>
	);
}
