export default function FlashMessage({
	flash,
	handleCloseFlash,
}: {
	flash: string | null;
	handleCloseFlash: () => void;
}) {
	return (
		<>
			{flash && (
				<div
					className="fixed top-5 right-5 z-50 flex items-center gap-3 rounded-lg bg-white px-4 py-3 shadow-lg ring-1 ring-black/5 dark:bg-gray-800"
					role="alert"
				>
					<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40">
						<svg
							className="h-5 w-5 text-green-600 dark:text-green-400"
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
					</div>

					<div className="min-w-0">
						<p className="text-sm font-medium text-gray-900 dark:text-gray-100">
							Login successfully
						</p>
						<p className="text-xs text-gray-500 dark:text-gray-400">
							Selamat datang kembali!
						</p>
					</div>

					<button
						onClick={handleCloseFlash}
						className="ml-2 shrink-0 rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700"
						aria-label="Close"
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
			)}
		</>
	);
}
