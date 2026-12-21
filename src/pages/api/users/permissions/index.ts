import type { NextApiRequest, NextApiResponse } from "next";

import jwt, { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";

export default async function GET(req: NextApiRequest, res: NextApiResponse) {
	try {
		// check if the request method is GET
		if (req.method !== "GET") {
			return res.status(405).json({ error: "method not allowed" });
		}

		const session = JSON.parse(req.headers["x-user"] as string);

		if (!session.success) {
			return res.status(401).json({ condition: false });
		}

		return res.status(200).json({
			condition: true,
			data: {
				name: session.name,
				role: session.role,
			},
		});
	} catch (err) {
		return res
			.status(500)
			.json({ error: "Internal server error", condition: false });
	}
}
