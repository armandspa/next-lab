import type { NextApiRequest, NextApiResponse } from "next";
import { authorize } from "@/auth/authorization";
export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		const token = req.headers.authorization;
		console.log("Authorization token:", token);
		const authResult = await authorize({ token: token as string });

		if (!authResult.success) {
			return res.status(401).json({ error: authResult.error });
		}

		if (req.method === "GET") {
			if (authResult.data.role === process.env.ROLE_ADMIN) {
				return res.status(403).json({
					success: false,
					error: "Forbidden",
				});
			}
		}
	} catch (err) {
		console.error("Internal server error:", err);
		return res.status(500).json({ error: "Internal server error" });
	}
}
