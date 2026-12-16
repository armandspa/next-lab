import { useRouter } from "next/router";

export default function Custom404() {
	const router = useRouter();

	setTimeout(() => {
		return router.replace("/dashboard");
	}, 3000);

	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-950">
			<div className="text-center">
				<div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-indigo-500"></div>

				<p className="mt-5 text-sm text-gray-400">Redirecting...</p>
			</div>
		</div>
	);
}
