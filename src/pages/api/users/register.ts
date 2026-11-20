import type { NextApiRequest, NextApiResponse } from "next";
import { validateRegister } from "@/validations/user-validation";
import { register } from "@/services/users/register";

type Data = {
	name: string;
	username: string;
	email: string;
	password: string;
};

export default async function POST(
	req: NextApiRequest & { body: Data },
	res: NextApiResponse,
) {
	try {
		
		// check if the request method is POST
		if (req.method !== "POST") {
			return res.status(405).json({ error: "Method not allowed" });
		}

		const { name, username, email, password } = req.body;

		const { error, value } = await validateRegister({
			name,
			username,
			email,
			password,
		});
		
		if (error) {
			return res.status(400).json({ error: error.details[0].message });
		}

		const user = await register({
			name: value.name,
			username: value.username,
			email: value.email,
			password: value.password, // Replace with actual hashed password logic
		});

		if (!user.success) {
			return res.status(user.status).json({ error: user.error });
		}

		return res.status(user.status).json({ data: user.data });
	} catch (err) {
		console.error("database error:", err);
		res.status(500).json({ error: "Database error" });
	}
}
