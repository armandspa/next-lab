export default function Login() {
	async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();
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

           
           console.log("Response status:", response.status);
           if(response.ok) {
            // console.log("Login successful");
            const data = await response.json();
            console.log("Login successful:", data.data.id);
            localStorage.setItem("userId", data.data.id);
           }
		} catch (error) {
			console.error("Error logging in:", error);
		}
	}

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="text-3xl font-bold mb-4">Login</h1>
			<form onSubmit={onSubmit}>
				<div>
					<input
						type="email"
						name="email"
						placeholder="Email"
						required
					/>
				</div>
				<div>
					<input
						type="password"
						name="password"
						placeholder="Password"
						required
					/>
				</div>
				<button type="submit">Login</button>
			</form>
		</div>
	);
}
