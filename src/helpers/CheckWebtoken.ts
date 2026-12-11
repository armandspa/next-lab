export const CheckWebtoken = async ({
	token,
	setStatus,
}: {
	token: string;
	 setStatus: (status: "allowed" | "denied") => void;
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
		if (data.condition === true) return setStatus("denied")
		return data;
	} catch (err) {
		return setStatus("allowed")
	}
};
