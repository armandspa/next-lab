import type { NextApiRequest, NextApiResponse } from "next";
import { validateUserData } from "@/validation/validation";
import { register } from "@/service/register";

type Data = {
	name: string;
	email: string;
	password: string;
};

export default async function POST(
	req: NextApiRequest & { body: Data },
	res: NextApiResponse,
) {
	try {
		
		// 
		if (req.method !== "POST") {
			return res.status(405).json({ error: "Method not allowed" });
		}

		const { name, email, password } = req.body;
		console.log("Received data:", { name, email, password });
		// return res.status(200).json({ message: "Data received successfully" });

		const { error, value } = await validateUserData({
			name,
			email,
			password,
		});
		
		if (error) {
			// console.log("Validation error:", error.details[0].message);
			return res.status(400).json({ error: error.details[0].message });
		}

		const user = await register({
			name: value.name,
			email: value.email,
			password: value.password, // Replace with actual hashed password logic
		});

		if (!user.success) {
			return res.status(400).json({ error: user.error });
		}

		return res.status(200).json({ data: user.data });
	} catch (err) {
		console.error("database error:", err);
		res.status(500).json({ error: "Database error" });
	}
}
