import type { NextApiRequest, NextApiResponse } from "next";
import { login } from "@/backends/services/users/login";

export default async function POST(req: NextApiRequest, res: NextApiResponse) {
	try {
		// check if the request method is POST
		if (req.method !== "POST") {
			return res.status(405).json({ error: "Method not allowed" });
		}

		const { email, password } = req.body;
		const response = await login({ email, password });

		if (!response.success) {
			return res.status(response.status).json({ error: response.error });
		}

		return res.status(response.status).json({ data: response.data });
	} catch (err) {
		console.error("Internal server error:", err);
		res.status(500).json({ error: "Internal server error" });
	}
}
