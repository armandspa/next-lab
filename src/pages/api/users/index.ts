import type { NextApiRequest, NextApiResponse } from "next";

import { authorize } from "@/auth/authorization";
import { update } from "@/services/users/update";
import { deleteUser } from "@/services/users/delete";
import { list } from "@/services/users/list";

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

    // update
    if (req.method === "PUT" || req.method === "PATCH") {
      interface RegisterBody {
        name: string;
      }

      const data = req.body as RegisterBody;
      const updateResult = await update(authResult, data);
      if (!updateResult.success) {
        return res.status(updateResult.status).json({
          error: updateResult.error,
        });
      }
      return res.status(updateResult.status).json(updateResult.data);
    }

    if (req.method === "GET") {
      const role = authResult.data.role;

      // pagination
      const limit = req.query.limit as string | undefined;
      const offset = req.query.offset as string | undefined;

      const id = req.query.id as string | undefined;
      const listResult = await list({ role, id, limit, offset });
      if (!listResult.success) {
        return res.status(listResult.status).json({
          error: listResult.error,
        });
      }
      return res.status(listResult.status).json({ data: listResult.data });
    }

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
      const deleteResult = await deleteUser(id as string);
      if (!deleteResult.success) {
        res.status(deleteResult.status).json({
          error: deleteResult.error,
        });
      }

      return res.status(deleteResult.status).json({ message: deleteResult });
    }
    return res.status(405).json({ error: "method not allowed" });
  } catch (err) {
    console.error("internal server error:", err);
    return res.status(500).json({ error: "internal server error" });
  }
}
