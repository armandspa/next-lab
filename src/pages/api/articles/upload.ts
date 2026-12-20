import type { NextApiRequest, NextApiResponse } from "next";
import type { Request, Response } from "express";
import { upload } from "@/lib/upload";


export const config = {
	api: {
		bodyParser: false,
	},
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	if (req.method !== "POST") {
		return res.status(405).json({
			message: "Method not allowed",
		});
	}

	// Adaptasi tipe Next.js ke Express untuk Multer
	const multerReq = req as unknown as Request;
	const multerRes = res as unknown as Response;

	upload.single("image")(multerReq, multerRes, (err?: unknown) => {
		if (err) {
			return res.status(400).json({
				message: err,
			});
		}

		const file = multerReq.file;

		if (!file) {
			return res.status(400).json({
				message: "File tidak ditemukan",
			});
		}

		return res.status(200).json({
			message: "Upload berhasil",
			url: `/api/articles/uploads/temp/${file.filename}`,
			filename: file.filename,
		});
	});
}
