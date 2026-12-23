export default function Navbar() {
	return (
		<header className="sticky top-0 z-20 flex h-16 items-center justify-end border-b border-white/10 bg-slate-900/90 px-4 backdrop-blur-md sm:px-6">
	{/* Icon profil */}
	<button
		type="button"
		aria-label="Profil"
		className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white ring-2 ring-white/10 transition hover:scale-105 hover:ring-4 hover:ring-indigo-500/40"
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
	);
}
