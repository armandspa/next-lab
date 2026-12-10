export default function StepLogin({
	onSubmit,
	loading,
    disabled = false,
}: {
	onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
	loading: boolean;
	loadingText?: string;
	text?: string;
    disabled?: boolean;
}) {
	return (
		<form onSubmit={onSubmit} className="flex flex-col gap-5">
			<div>
				<input
					type="email"
					name="email"
					placeholder="Email"
					required
					className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			<div>
				<input
					type="password"
					name="password"
					placeholder="Password"
					required
					className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			<button
				type="submit"
                disabled={loading || disabled}
				className="w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
			>
				Login
			</button>
		</form>
	);
}
