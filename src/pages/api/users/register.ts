// npm package
import type { NextApiRequest, NextApiResponse } from "next";
import { register } from "@/backends/services/users/register";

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
			return res.status(405).json({ error: "Method not allowed" });
		}

		const { name, username, email, password } = req.body;

		const response = await register({
			name,
			username,
			email,
			password, // Replace with actual hashed password logic
		});

		if (!response.success) {
			return res.status(response.status).json({ error: response.error });
		}

		return res.status(response.status).json({ data: response.data });
	} catch (err) {
		console.error("Internal server error:", err);
		res.status(500).json({ error: "Internal server error" });
	}
}
