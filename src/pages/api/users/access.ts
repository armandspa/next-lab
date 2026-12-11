import type { NextApiRequest, NextApiResponse } from "next";

export default function GET (req: NextApiRequest, res: NextApiResponse) {

    try {
        // check if the request method is POST
		if (req.method !== "GET") {
			return res.status(405).json({ error: "method not allowed" });
		}

        return res.status(200).json({data: "data"})

    } catch (err) {
        return res.status(400).json({error: 'server error'})
    }
}