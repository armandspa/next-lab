// For Example :
// <Flash message={message} setMessage={setMessage} status={status} />
// Recommended to be tied together with a flash hook

export default function Flash({
	message,
	setMessage,
	status,
}: {
	message: string | null;
	setMessage: React.Dispatch<React.SetStateAction<string>>;
	status: boolean;
}) {
	return (
		<>
			{message && (
				<div
					className="fixed inset-0 z-50 flex animate-[autohide_0.3s_ease-in_4s_both] items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
					role="dialog"
					aria-modal="true"
					aria-live="polite"
				>
					<div className="relative w-full max-w-sm animate-[popup_0.4s_ease-out_both] overflow-hidden rounded-xl border border-slate-200 bg-white p-7 text-center shadow-2xl">
						{/* Tombol tutup */}
						<button
							type="button"
							onClick={() => setMessage("")}
							className="absolute right-3 top-3 rounded-md p-2 text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-700"
							aria-label="Tutup"
						>
							✕
						</button>

						{/* Ikon */}
						<div
							className={`mx-auto mb-5 flex size-16 items-center justify-center rounded-full ring-8 ${
								status
									? "bg-blue-50 ring-blue-50/60"
									: "bg-red-50 ring-red-50/60"
							}`}
						>
							<div
								className={`flex size-12 items-center justify-center rounded-full text-2xl font-bold text-white shadow-md ${
									status
										? "bg-[#4e73df] shadow-blue-500/20"
										: "bg-[#e74a3b] shadow-red-500/20"
								}`}
							>
								{status ? "✓" : "✕"}
							</div>
						</div>

						<p className="mt-2 text-sm capitalize leading-relaxed text-slate-500">
							{message}
						</p>

						{/* Tombol */}
						<button
							type="button"
							onClick={() => setMessage("")}
							className={`mt-6 w-full rounded-md px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.98] ${
								status
									? "bg-[#4e73df] hover:bg-[#2e59d9]"
									: "bg-[#e74a3b] hover:bg-[#d52a1a]"
							}`}
						>
							Oke
						</button>

						{/* Progress bar */}
						<div
							className={`absolute bottom-0 left-0 h-1 w-full ${
								status ? "bg-blue-50" : "bg-red-50"
							}`}
						>
							<div
								className={`h-full origin-left animate-[shrink_4s_linear_both] ${
									status ? "bg-[#4e73df]" : "bg-[#e74a3b]"
								}`}
							/>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
