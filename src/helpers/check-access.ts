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
		if (data.condition === true) return setStatus(true)
		return data;
	} catch (err) {
		return setStatus(false)
	}
};
