import type { NextApiRequest, NextApiResponse } from "next";
import { validateLoginData } from "@/validation/validation";
import { login } from "@/service/login";

type Data = {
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

        const { email, password } = req.body;
		console.log("Received data:", { email, password });

        const { error, value } = await validateLoginData({
			email,
			password,
		});

        if (error) {
            return res.status(400).json({ error: error.details[0].message });
        }

        console.log("Validated data:", value);

        const user = await login({
            email: value.email,
            password: value.password,
        });

        // console.log("Login result:", user);
        if (!user.success) {
            return res.status(401).json({ error: user.error });
        }

        return res.status(200).json({ data: user.data });
    } catch (err) {
        console.error("database error:", err);
		res.status(500).json({ error: "Database error" });
    }
}
