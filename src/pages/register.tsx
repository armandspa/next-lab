


export default function Register() {


	async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();


		// Mengumpulkan data form
		// const formData = new FormData(e.currentTarget);
        console.log(e.currentTarget.nama.value)
        console.log(e.currentTarget.email.value)
        console.log(e.currentTarget.password.value)

        const { nama, email, password } = e.currentTarget;

		// Kirim permintaan (FormData akan otomatis diatur Content-Type-nya)
		const response = await fetch("/api/user/register", {
			method: "POST",
			body: JSON.stringify({
                name: nama.value,
                email: email.value,
                password: password.value
            }),
            headers: {
                "Content-Type": "application/json",
            },
		});

        console.log(response)
		// const result = await response.json();
		// console.log(result);
        // console.log(formData)
		
	}

	return (
		<form onSubmit={onSubmit}>
			<input type="text" name="nama" required />
            <input type="text" name="email" required />
            <input type="password" name="password" required />
			<button type="submit" >
				register
			</button>
		</form>
	);
}
