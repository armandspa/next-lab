import type { NextApiRequest, NextApiResponse } from "next";
import { authorize } from "../../../auth/authorization";
import { update } from "@/service/users/update";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		const token = req.headers.authorization;
		console.log("Authorization token:", token);
		const authResult = await authorize({ token: token as string });

		if (req.method === "PUT" || req.method === "PATCH") {
			if (!authResult.success) {
				return res.status(401).json({ error: authResult.error });
			}

			interface RegisterBody {
				name: string;
			}

			const data = req.body as RegisterBody;
			const updateResult = await update(authResult, data); 

			return res.status(201).json(updateResult);
		}
		
		// http://localhost:3000/api/user?key=value
		if (req.method === "GET") {
			console.log("GET request received");
			console.log(req.query.key);
			return res.status(200).json({ message: "GET request received" });
		}

		
		if (req.method === "DELETE") {
			if (!authResult.success) {
				return res.status(401).json({ error: authResult.error });
			}
			if (!authResult.data.role || authResult.data.role !== "admin") {
				return res.status(403).json({ error: "Forbidden: Admins only" });
			}
			// logika hapus
			
			const { id } = req.query;
			console.log("DELETE request received for user ID:", id);
			
			return res.status(200).json({ message: "DELETE request received" });
		}
		return res.status(405).json({ error: "Method not allowed" });
	} catch (err) {
		console.error("Internal server error:", err);
		return res.status(500).json({ error: "Internal server error" });
	}
}
