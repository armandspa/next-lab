export default function Logout({ handleLogout }: { handleLogout: () => void }) {
	return (
		<>
			<button
				onClick={handleLogout}
				className="fixed bottom-6 right-20 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-red-600/30 transition-all duration-200 hover:scale-110 hover:bg-gray-700 active:scale-95"
				title="Logout"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.8"
					stroke="currentColor"
					className="h-6 w-6"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M18 15l3-3m0 0-3-3m3 3H9"
					/>
				</svg>
			</button>
		</>
	);
}
