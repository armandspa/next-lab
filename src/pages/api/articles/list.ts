import type { NextApiRequest, NextApiResponse } from "next";
import { get } from "@/services/articles/get";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		if (req.method !== "GET") {
			return res.status(400).json({ error: "request forbidden" });
		}

		const limit = (req.query.limit as string) || "5";
		const offset = (req.query.offset as string) || "0";
		// console.log(offset, limit);
		// const username = undefined;
        const id = Number(req.query.id)
		const response = await get({id,limit, offset });

		if (!response.success) {
			return res.status(response.status).json({ error: response.error });
		}

		console.log(response);

		return res.status(response.status).json({
			data: response.data,
		});
	} catch (err) {
		console.error("internal server error:", err);
		return res.status(500).json({ error: "internal server error" });
	}
}
