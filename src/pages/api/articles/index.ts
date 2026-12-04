import type { NextApiRequest, NextApiResponse } from "next";
import { authorize } from "@/auth/authorization";
import { add } from "@/services/articles/add";
import { get } from "@/services/articles/get";
import { update } from "@/services/articles/update";
import { remove } from "@/services/articles/remove";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		const token = req.headers.authorization;
		console.log("Authorization token:", token);
		const authResult = await authorize({ token: token as string });

		// Get articles
		if (req.method === "GET") {
			let username = undefined;
			if (authResult.success) {
				username = authResult.data.username;
			}

			const search = req.query.search as string | undefined;
			const id = Number(req.query.id as string) || undefined;
			const limit = (req.query.limit as string) || "10";
			const offset = (req.query.offset as string) || "0";

			const response = await get({ search, id, username, limit, offset });

			if (!response.success) {
				return res.status(response.status).json({
					error: response.error,
				});
			}

			return res.status(response.status).json({
				data: response.data,
			});
		}

		if (!authResult.success) {
			return res.status(401).json({ error: authResult.error });
		}

		// post user's article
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

		// update user's aritcle
		if (req.method === "PATCH") {
			const id = req.query.id;
			if (typeof id !== "string") {
				return res.status(400).json({ error: "invalid id" });
			}
			const username = authResult.data.username;

			const { title, content } = req.body;
			const response = await update({ id, username, title, content });

			if (!response.success) {
				return res.status(response.status).json({
					error: response.error,
				});
			}

			return res.status(response.status).json({ data: response.data });
		}

		// delete user's article
		if (req.method === "DELETE") {
			const id = req.query.id;
			if (typeof id !== "string") {
				return res.status(400).json({ error: "invalid id" });
			}
			const username = authResult.data.username;
			const response = await remove({ id, username });
			if (!response.success) {
				return res
					.status(response.status)
					.json({ error: response.error });
			}

			return res.status(response.status).json({ data: response.data });
		}
	} catch (err) {
		console.error("internal server error:", err);
		return res.status(500).json({ error: "internal server error" });
	}
}
