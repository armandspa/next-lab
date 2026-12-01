import type { NextApiRequest, NextApiResponse } from "next";

import { keywords } from "@/services/articles/keywords";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {

        const {title} = req.query;

        const response = await keywords({title: title as string});

        return res.status(200).json({ keywords: response });

	} catch (err) {
		console.error("internal server error:", err);
		return res.status(500).json({ error: "internal server error" });
	}
}
