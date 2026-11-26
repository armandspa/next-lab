import type { NextApiRequest, NextApiResponse } from "next";
import { authorize } from "@/auth/authorization";
import { update } from "@/services/users/update";
import { remove } from "@/services/users/remove";
import { get } from "@/services/users/get";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		const token = req.headers.authorization;

		const authResult = await authorize({ token: token as string });

		if (!authResult.success) {
			return res.status(401).json({ error: authResult.error });
		}

		// update user
		if (req.method === "PUT" || req.method === "PATCH") {
			interface RegisterBody {
				name: string;
			}

			const data = req.body as RegisterBody;
			const response = await update(authResult, data);
			if (!response.success) {
				return res.status(response.status).json({
					error: response.error,
				});
			}
			return res.status(response.status).json({ data: response.data });
		}

		// get users
		if (req.method === "GET") {
			const role = authResult.data.role;

			// pagination
			const limit = req.query.limit as string | undefined;
			const offset = req.query.offset as string | undefined;

			const id = req.query.id as string | undefined;
			const response = await get({ role, id, limit, offset });
			if (!response.success) {
				return res.status(response.status).json({
					error: response.error,
				});
			}
			return res.status(response.status).json({ data: response.data });
		}

		// delete user
		if (req.method === "DELETE") {
			if (
				!authResult.data.role ||
				authResult.data.role !== process.env.ROLE_ADMIN
			) {
				return res
					.status(403)
					.json({ error: "forbidden: admins only", status: 403 });
			}
			
			// logika hapus
			const { id } = req.query;
			// Implement your delete logic here, e.g., call a service to delete the user by ID
			const response = await remove(id as string);
			if (!response.success) {
				res.status(response.status).json({
					error: response.error,
				});
			}

			return res.status(response.status).json({ message: response });
		}
		return res.status(405).json({ error: "method not allowed" });
	} catch (err) {
		console.error("internal server error:", err);
		return res.status(500).json({ error: "internal server error" });
	}
}
