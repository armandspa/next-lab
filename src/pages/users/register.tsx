import { useState } from "react";
import StepAccount from "@/components/dashboard/StepAccount";
import StepProfil from "@/components/dashboard/StepProfil";

export default function Register() {
	const [informasi, setInformasi] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState<"success" | "error" | null>(null);
	const [formData, setFormData] = useState({
		nama: "",
		email: "",
		username: "",
	});
	const [step, setStep] = useState(1);

	async function handleStepSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

		try {
			const form = e.currentTarget;
			const { nama, email, username } =
				form.elements as typeof form.elements & {
					nama: HTMLInputElement;
					email: HTMLInputElement;
					username: HTMLInputElement;
				};

			setFormData({
				nama: nama.value,
				email: email.value,
				username: username.value,
			});
		} catch (error) {
			console.error("Error handling step submit:", error);
		} finally {
			setStep(2);
		}
	}

	async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

		setLoading(true);
		setInformasi(null);
		setStatus(null);

		try {
			const form = e.currentTarget;
			const { password } = form.elements as typeof form.elements & {
				password: HTMLInputElement;
			};

			console.log(password.value);
			console.log(formData.nama);

			const response = await fetch("/api/users/register", {
				method: "POST",
				body: JSON.stringify({
					name: formData.nama,
					email: formData.email,
					password: password.value,
					username: formData.username,
				}),
				headers: {
					"Content-Type": "application/json",
				},
			});

			if (!response.ok) {
				const errorData = await response.json();
				const message = errorData.error;
				return setInformasi(
					`Your registration could not be completed. Please try again! ${message}`
				);
			}

			setStatus("success");
			setInformasi("Your registration was successful");

			form.reset();
		} catch (error) {
			// console.error("Error registering user:", error);
			setStatus("error");
			setInformasi(
				"Your registration could not be completed. Please try again !",
			);
		} finally {
			setTimeout(() => {
				// setInformasi(null);
				// setStatus(null);
				setStep(1);
				setLoading(false);
			}, 1000);
			// setLoading(false);
		}
	}

	// const dataLoading = true;

	return (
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

				{step === 1 && (
					<StepAccount
						onSubmit={handleStepSubmit}
						loading={loading}
					/>
				)}

				{/* step account*/}
				{step === 2 && (
					<StepProfil onSubmit={handleSubmit} loading={loading} />
				)}

				{/* Announcement */}
				<div className="announcement mt-4 mb-3.5">
					{!loading && informasi && (
						<p
							className={`notification ${
								status === "success" ? "success" : "error"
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
						href="/user/login"
						className="text-indigo-600 hover:text-indigo-800 font-semibold"
					>
						Login here
					</a>
				</p>
			</div>
		</div>
	);
}
