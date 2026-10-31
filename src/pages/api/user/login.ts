import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
	name: string;
	email: string;
};

export default async function POST(
	req: NextApiRequest & { body: Data },
	res: NextApiResponse,
) {
    try {
        return res.status(200).json({ data: "halaman login" });
    } catch (err) {
        console.error("database error:", err);
		res.status(500).json({ error: "Database error" });
    }
}
