import type { NextApiRequest, NextApiResponse } from "next";
import { authorize } from "@/auth/authorization";
import { add } from "@/services/articles/add";
import { list } from "@/services/articles/list";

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

		// Get user's articles
		if (req.method === "GET") {
			if (authResult.data.role === process.env.ROLE_ADMIN) {
				return res.status(403).json({
					success: false,
					error: "forbidden",
				});
			}

			const limit = (req.query.limit as string) || "5";
			const offset = (req.query.offset as string) || "0";

			console.log(offset, limit);

			const username = authResult.data.username;
			const response = await list({ username, limit, offset });
			if (!response.success) {
				return res.status(response.status).json({
					error: response.error,
				});
			}

			return res.status(response.status).json({
				data: response.data,
			});
		}

		// add article
		if (req.method === "POST") {
			if (authResult.data.role === process.env.ROLE_ADMIN) {
				return res.status(403).json({
					success: false,
					error: "forbidden",
				});
			}

			const username = authResult.data.username;
			const { title, content } = req.body;
			const response = await add({ username, title, content });
			if (!response.success) {
				return res
					.status(response.status)
					.json({ data: response.error });
			}
			return res.status(response.status).json({
				data: response.data,
			});
		}
	} catch (err) {
		console.error("internal server error:", err);
		return res.status(500).json({ error: "internal server error" });
	}
}
