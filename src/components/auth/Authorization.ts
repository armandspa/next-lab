export const Authorization = async ({
	token,
	setStatus,
	setUser,
}: {
	token: string;
	setStatus: (status: boolean) => void;
	setUser: (user: null) => void;
}) => {
	try {
		const response = await fetch("/api/users/access", {
			method: "GET",
			headers: {
				Authorization: `${token}`,
				"Content-Type": "application/json",
			},
		});

		const data = await response.json();
		// console.log(data)
		setUser(data.data);
		if (data.condition === true) return setStatus(true);
		if (data.condition === false) return setStatus(false);
		// return data;
	} catch (err) {
		return setStatus(false);
	}
};
