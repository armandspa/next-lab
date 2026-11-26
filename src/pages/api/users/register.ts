// npm package
import type { NextApiRequest, NextApiResponse } from "next";
import { register } from "@/services/users/register";

type Data = {
	name: string;
	username: string;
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
			return res.status(405).json({ error: "method not allowed" });
		}

		const { name, username, email, password } = req.body;

		const user = await register({
			name,
			username,
			email,
			password, // Replace with actual hashed password logic
		});

		if (!user.success) {
			return res.status(user.status).json({ error: user.error });
		}

		return res.status(user.status).json({ data: user.data });
	} catch (err) {
		console.error("internal server error:", err);
		res.status(500).json({ error: "internal server error" });
	}
}
