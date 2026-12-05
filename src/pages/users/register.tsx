import { useState } from "react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

export default function Register() {
	const [informasi, setInformasi] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState<"success" | "error" | null>(null);

	async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

		const form = e.currentTarget;
		const { nama, email, password, username } =
			form.elements as typeof form.elements & {
				nama: HTMLInputElement;
				email: HTMLInputElement;
				password: HTMLInputElement;
				username: HTMLInputElement;
			};

			// console.log(nama.value, email.value, password.value, username.value);

		setLoading(true);
		setInformasi(null);
		setStatus(null);

		try {
			const response = await fetch("/api/users/register", {
				method: "POST",
				body: JSON.stringify({
					name: nama.value,
					email: email.value,
					password: password.value,
					username: username.value,
				}),
				headers: {
					"Content-Type": "application/json",
				},
			});

			if (!response.ok) {
				throw new Error("warning: failed to register user");
			}

			setStatus("success");
			setInformasi("Your registration was successful");

			form.reset();
		} catch (error) {
			console.error(error);
			setStatus("error");
			setInformasi("Your registration could not be completed. Please try again !");
		} finally {
			setTimeout(() => {
				// setInformasi(null);
				// setStatus(null);
				setLoading(false);
			}, 5000);
			// setLoading(false);
		}
	}

	// const dataLoading = true;

	return (
		// <div className="wrapper-register">
		// 	<h1 className="text-3xl font-bold underline text-center">Hello world!</h1>
		// 	<p className="text-center">So I started to walk into the water...</p>
		// 	<form onSubmit={onSubmit}>
		// 		<input type="text" name="nama" required placeholder="Nama" />
		// 		<input
		// 			type="text"
		// 			name="username"
		// 			required
		// 			placeholder="Username"
		// 		/>
		// 		<input type="email" name="email" required placeholder="Email" />
		// 		<input
		// 			type="password"
		// 			name="password"
		// 			required
		// 			placeholder="Password"
		// 		/>

		// 		<button type="submit" disabled={loading}>
		// 			{loading ? (
		// 				<span className="loading-spinner"></span>
		// 			) : (
		// 				"Register"
		// 			)}
		// 		</button>
		// 	</form>

		// 	<div className="announcement">
		// 		{loading && (
		// 			<p className="loading-animation">
		// 				waiting for the registration process....
		// 			</p>
		// 		)}

		// 		{!loading && informasi && (
		// 			<p className={`notification ${status}`}>{informasi}</p>
		// 		)}
		// 	</div>
		// </div>
		<div className="min-h-screen flex items-center justify-center from-indigo-500 via-purple-500 to-pink-500 p-4">
			<div className="wrapper-register w-full max-w-md bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
				{/* Header */}
				<div className="text-center mb-8">
					<div className="inline-flex items-center justify-center w-16 h-16  from-indigo-500 to-purple-600 rounded-full mb-4 shadow-lg">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke-width="1.5"
							stroke="currentColor"
							className="size-6"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
							/>
						</svg>
					</div>
					<h1 className="text-3xl font-extrabold text-indigo-500 bg-clip-text ">
						Create Account
					</h1>
					<p className="text-gray-500 text-sm mt-2">
						Join us and start your journey
					</p>
				</div>

				{/* Form */}
				<form onSubmit={onSubmit} className="space-y-4">
					{/* name */}
					<Input type="text" name="nama" required placeholder=" Full Name" />

					{/* Username */}
					<Input type="text" name="username" required placeholder=" Username" />

					{/* Email */}
					<Input type="email" name="email" required placeholder=" Email" />

					{/* Password */}
					<Input type="password" name="password" required placeholder=" Password" />
				

					{/* button */}
					<Button loading={loading} text="Register" type="submit" />
				</form>

				{/* Announcement */}
				<div className="announcement mt-4 mb-3.5">
					

					{!loading && informasi && (
						<p
							className={`notification ${
								status === "success"
									? "success"
									: "error"
							}`}
						>
							{informasi}
						</p>
					)}
				</div>

				{/* Footer */}
				<p className="text-center text-xs text-gray-400 mt-6">
					Already have an account?{" "}
					<a
						href="/login"
						className="text-indigo-600 hover:text-indigo-800 font-semibold"
					>
						Login here
					</a>
				</p>
			</div>
		</div>
	);
}
