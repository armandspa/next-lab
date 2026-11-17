import { useState } from "react";


export default function Register() {
	const [informasi, setInformasi] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState<"success" | "error" | null>(null);

	async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

		const form = e.currentTarget;
		const { nama, email, password } =
			form.elements as typeof form.elements & {
				nama: HTMLInputElement;
				email: HTMLInputElement;
				password: HTMLInputElement;
			};

		setLoading(true);
		setInformasi(null);
		setStatus(null);

		try {
			const response = await fetch("/api/user/register", {
				method: "POST",
				body: JSON.stringify({
					name: nama.value,
					email: email.value,
					password: password.value,
				}),
				headers: {
					"Content-Type": "application/json",
				},
			});

			if (!response.ok) {
				throw new Error("Pendaftaran gagal!");
			}

			setStatus("success");
			setInformasi("registration success");

			form.reset();
		} catch (error) {
			console.error(error);
			setStatus("error");
			setInformasi("registration failed");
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
		<div className="wrapper-register">
			  <h1 className="text-3xl font-bold underline">
      Hello world!
    </h1>
			<form onSubmit={onSubmit}>
				<input type="text" name="nama" required placeholder="Nama" />
				<input type="email" name="email" required placeholder="Email" />
				<input
					type="password"
					name="password"
					required
					placeholder="Password"
				/>

				<button type="submit" disabled={loading}>
					{loading ? (
						<span className="loading-spinner"></span>
					) : (
						"Register"
					)}
				</button>
			</form>

			<div className="announcement">
				{loading && (
					<p className="loading-animation">
						waiting for the registration process....
					</p>
				)}
				

				{!loading && informasi && (
					<p className={`notification ${status}`}>{informasi}</p>
				)}
			</div>
		</div>
	);
}
