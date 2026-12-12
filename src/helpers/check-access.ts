import { fchmod } from "fs";

export const checkAccess = async ({
	token,
	setStatus,
}: {
	token: string;
	 setStatus: (status: boolean) => void;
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
		console.log(data)
		if (data.condition === true) return setStatus(true)
		if (data.condition ===false) return setStatus(false)
		return data;
	} catch (err) {
		return setStatus(false)
	}
};
