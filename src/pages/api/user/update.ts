import type { NextApiRequest, NextApiResponse } from "next";


export default async function POST(req: NextApiRequest, res: NextApiResponse) {
	try {
		// console.log(req);
		const token = req.headers.authorization;
		console.log("Authorization token:", token);
	} catch (err) {
		console.error("database error:", err);
		res.status(500).json({ error: "Database error" });
	}
}
