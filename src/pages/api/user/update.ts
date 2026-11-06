import type { NextApiRequest, NextApiResponse } from "next";

import { authorize } from "../../../auth/authorization";

export default async function POST(req: NextApiRequest, res: NextApiResponse) {
	try {
		// console.log(req);
		const token = req.headers.authorization;
		const authResult = await authorize({ token: token as string });
		if (!authResult.success) {
			return res.status(401).json({ error: authResult.error });
		}
	} catch (err) {
		console.error("database error:", err);
		res.status(500).json({ error: "Database error" });
	}
}
