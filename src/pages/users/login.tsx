import { useState } from "react";
import { useRouter } from "next/router";

import StepLogin from "@/components/auth/StepLogin";
import LoginProtected from "@/components/auth/LoginProtected";

export default function Login() {
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState<string | null>(null);
	const router = useRouter();

	async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

		setLoading(true);

		const form = e.currentTarget;
		const { email, password } = form.elements as typeof form.elements & {
			email: HTMLInputElement;
			password: HTMLInputElement;
		};

		try {
			const response = await fetch("/api/users/login", {
				method: "POST",
				body: JSON.stringify({
					email: email.value,
					password: password.value,
				}),
				headers: {
					"Content-Type": "application/json",
				},
			});

			if (response.status === 404) {
				setMessage("Login Failed: Email or password is incorrect");
			} else {
				setMessage("Login Failed: Account not found");
			}
			if (response.status === 200) {
				const data = await response.json();
				localStorage.setItem("token", data.data.access_token);
				setMessage(null);
				return router.push({
					pathname: "/users/dashboard",
					query: {
						message: "login success",
					},
				});
			}
			return null;
		} catch (error) {
			console.error("Error logging in:", error);
		} finally {
			setTimeout(() => {
				setLoading(false);
			}, 1000); // Set loading to false after 1 second
		}
	}

	return (
		<LoginProtected>
			<div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
				<div className="w-full max-w-md border border-gray-200 bg-white p-8 shadow-lg">
					<h1 className="mb-8 text-center text-3xl font-bold tracking-tight text-gray-900">
						Login
					</h1>

					<StepLogin onSubmit={onSubmit} loading={loading} />

					{/* Informasi jika login gagal */}
					{!loading && message && (
						<div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
							<div className="flex items-start gap-3">
								<span className="text-red-500">ⓘ</span>
								<div>
									{/* <p className="text-sm font-semibold text-red-700">
										Warning
									</p> */}
									<p className="mt-1 text-sm text-red-600">
										{message}
									</p>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</LoginProtected>
	);
}
