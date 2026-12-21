import type { NextApiRequest, NextApiResponse } from "next";

import jwt, { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";

export default async function GET(req: NextApiRequest, res: NextApiResponse) {
	try {
		// check if the request method is GET
		if (req.method !== "GET") {
			return res.status(405).json({ error: "method not allowed" });
		}

		const token = req.headers.authorization;

		// Check token
		if (!token || typeof token !== "string") {
			return res.status(401).json({ error: "Unauthorized" });
		}

		// Check secret
		const secret = process.env.ACCESS_TOKEN_SECRET;

		if (!secret) {
			throw new Error("ACCESS_TOKEN_SECRET is not defined");
		}

		interface UserPayload extends jwt.JwtPayload {
			id: number;
			name: string;
			role: string;
		}

		const user = jwt.verify(token, secret) as UserPayload;

		return res.status(200).json({
			condition: true,
			data: {
				name: user.name,
				role: user.role,
			},
		});
	} catch (err) {
		console.error(err)
		if (err instanceof TokenExpiredError) {
			return res
				.status(401)
				.json({ error: "Token expired", condition: false });
		}

		if (err instanceof JsonWebTokenError) {
			return res
				.status(401)
				.json({ error: "Invalid token", condition: false });
		}

		return res
			.status(500)
			.json({ error: "Internal server error", condition: false });
	}
}
