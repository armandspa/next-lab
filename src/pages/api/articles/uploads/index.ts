import type { NextApiRequest, NextApiResponse } from "next";
import type { Request, Response } from "express";
import { upload } from "@/lib/upload";

export const config = {
	api: {
		bodyParser: false,
	},
};

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	if (req.method !== "POST") {
		return res.status(405).json({
			message: "Method not allowed",
		});
	}

	// Adaptasi tipe Next.js ke Express untuk Multer
	const multerReq = req as unknown as Request;
	const multerRes = res as unknown as Response;

	upload.single("image")(multerReq, multerRes, (err: unknown) => {
		if (err) {
			if (err instanceof Error) {
				return res.status(400).json({
					error: err.message,
				});
			}
			return res.status(400).json({
				error: err,
			});
		}

		const file = multerReq.file;

		if (!file) {
			return res.status(400).json({
				message: "File not found",
			});
		}

		return res.status(200).json({
			message: "Image has been successfully uploaded",
			url: `/api/articles/uploads/temp/${file.filename}`,
			filename: file.filename,
		});
	});
}
