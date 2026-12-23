import type { NextApiRequest, NextApiResponse } from "next";
import { update } from "@/backends/services/users/update";
import { remove } from "@/backends/services/users/remove";
import { get } from "@/backends/services/users/get";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		const session = JSON.parse(req.headers["x-user"] as string);

		if (!session.success) {
			return res.status(401).json({ error: session.error });
		}

		// update user
		if (req.method === "PUT" || req.method === "PATCH") {
			interface RegisterBody {
				name: string;
			}

			const data = req.body as RegisterBody;
			const response = await update(session, data);
			if (!response.success) {
				return res.status(response.status).json({
					error: response.error,
				});
			}
			return res.status(response.status).json({ data: response.data });
		}

		// get users
		if (req.method === "GET") {
			const role = session.data.role;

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
				!session.data.role ||
				session.data.role !== process.env.ROLE_ADMIN
			) {
				return res
					.status(403)
					.json({ error: "Forbidden: admins only" });
			}

			// logic delete
			const { id } = req.query;
			// Implement your delete logic here, e.g., call a service to delete the user by ID
			const response = await remove(id as string);
			if (!response.success) {
				return res.status(response.status).json({
					error: response.error,
				});
			}
			return res.status(response.status).json({ data: response.data });
		}
		return res.status(405).json({ error: "Method not allowed" });
	} catch (err) {
		console.error("Internal server error:", err);
		return res.status(500).json({ error: "Internal server error" });
	}
}
