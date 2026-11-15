import type { NextApiRequest, NextApiResponse } from "next";

import { authorize } from "@/auth/authorization";
import { update } from "@/service/users/update";
import { deleteUser } from "@/service/users/delete";
import { list } from "@/service/users/list";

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

		if (req.method === "PUT" || req.method === "PATCH") {
			// if (!authResult.success) {
			// 	return res.status(401).json({ error: authResult.error });
			// }

			interface RegisterBody {
				name: string;
			}

			const data = req.body as RegisterBody;
			const updateResult = await update(authResult, data);

			return res.status(201).json(updateResult);
		}

		// http://localhost:3000/api/user?id=value
		if (req.method === "GET") {
			
			const role = authResult.data.role;
			// console.log("GET request received");
			// console.log(req.query.id);
			const listResult = await list({ role });
			return res.status(200).json(listResult);
			// return res.status(200).json({ message: "GET request received" });
		}

		if (req.method === "DELETE") {
			// if (!authResult.success) {
			// 	return res.status(401).json({ error: authResult.error });
			// }
			if (!authResult.data.role || authResult.data.role !== "admin") {
				return res
					.status(403)
					.json({ error: "Forbidden: Admins only" });
			}
			// logika hapus

			const { id } = req.query;
			// Implement your delete logic here, e.g., call a service to delete the user by ID
			const deleteResult = await deleteUser(id as string);
			if (deleteResult?.success === false) {
				return res.status(400).json({ error: deleteResult.error });
			}

			return res.status(200).json({ message: deleteResult });
		}
		return res.status(405).json({ error: "Method not allowed" });
	} catch (err) {
		console.error("Internal server error:", err);
		return res.status(500).json({ error: "Internal server error" });
	}
}
