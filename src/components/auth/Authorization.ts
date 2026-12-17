export const Authorization = async ({
	setStatus,
	setUser,
}: {
	setStatus?: (status: boolean) => void;
	setUser?: (user: null) => void;
}) => {
	try {
		const token = localStorage.getItem("token");
		const response = await fetch("/api/users/access", {
			method: "GET",
			headers: {
				Authorization: `${token}`,
				"Content-Type": "application/json",
			},
		});

		const data = await response.json();
		// console.log(data)
		if (setUser) {
			setUser(data.data);
		}
		if (setStatus) {

			if (data.condition === true) return setStatus(true);
			if (data.condition === false) return setStatus(false);
		}
		// return data;
	} catch (err) {
		console.error(err);
		// return setStatus(false);
	}
};
