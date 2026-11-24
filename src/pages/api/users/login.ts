import type { NextApiRequest, NextApiResponse } from "next";
import { login } from "@/services/users/login";

export default async function POST(req: NextApiRequest, res: NextApiResponse) {
	try {
		// check if the request method is POST
		if (req.method !== "POST") {
			return res.status(405).json({ error: "method not allowed" });
		}

		const { email, password } = req.body;
		const user = await login({ email, password });

		if (!user.success) {
			return res.status(user.status).json({ error: user.error });
		}

		return res.status(user.status).json({ data: user.data });
	} catch (err) {
		console.error("internal server error:", err);
		res.status(500).json({ error: "internal server error" });
	}
}
