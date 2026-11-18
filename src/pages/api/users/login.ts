import type { NextApiRequest, NextApiResponse } from "next";
import { login } from "@/service/users/login";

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
		console.log("Received data:", { email, password });

		

		// return
		const user = await login({
			email: email,
			password: password,
		});

		if (!user.success) {
			return res.status(401).json({ error: user.error });
		}

		return res.status(200).json({ data: user.data });
	} catch (err) {
		console.error("database error:", err);
		res.status(500).json({ error: "Database error" });
	}
}
