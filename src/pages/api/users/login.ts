import type { NextApiRequest, NextApiResponse } from "next";

import { login } from "@/services/users/login";

type Data = {
	email: string;
	password: string;
};

export default async function POST(
	req: NextApiRequest & { body: Data },
	res: NextApiResponse,
) {
	try {
		// check if the request method is POST
		if (req.method !== "POST") {
			return res.status(405).json({ error: "Method not allowed" });
		}

		const { email, password } = req.body;

		const user = await login({
			email: email,
			password: password,
		});

		if (!user.success) {
			return res.status(user.status).json({ error: user.error });
		}

		return res.status(user.status).json({ data: user.data });
	} catch (err) {
		console.error("Database Error:", err);
		res.status(500).json({ error: "Database error" });
	}
}
