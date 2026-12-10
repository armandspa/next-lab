export default function StepLogin({
	onSubmit,
	loading = false,
	disabled = false,
}: {
	onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
	loading: boolean;
	loadingText?: string;
	text?: string;
	disabled?: boolean;
}) {
	return (
		<form onSubmit={onSubmit} className="space-y-4">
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

			{/* <button
				type="submit"
				disabled={loading || disabled}
				className="w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
				
			> */}
			<button
				type="submit"
				disabled={loading || disabled}
				className="w-full py-3 px-4 mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform cursor-pointer transition-all duration-200 disabled:opacity-60 disabled:transform-none flex items-center justify-center gap-2"
			>
				{loading ? (
					<>
						<span className=" w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
						<span>Loading...</span>
					</>
				) : (
					<span>Login</span>
				)}
			</button>
		</form>
	);
}
