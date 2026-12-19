import type { NextApiRequest, NextApiResponse } from "next";
import type { Request, Response } from "express";

import multer from "multer";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

// Pastikan folder tersedia
const uploadDir = path.join(process.cwd(), "public/uploads/temp");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
	destination: uploadDir,

	filename: (req, file, cb) => {
		const ext = path.extname(file.originalname).toLowerCase();
		cb(null, `${randomUUID()}${ext}`);
	},
});

const upload = multer({
	storage,

	limits: {
		fileSize: 5 * 1024 * 1024,
		files: 1,
	},

	fileFilter: (req, file, cb) => {
		const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

		if (!allowedTypes.includes(file.mimetype)) {
			return cb(new Error("Format gambar tidak didukung"));
		}

		cb(null, true);
	},
});

export const config = {
	api: {
		bodyParser: false,
	},
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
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
			url: `/uploads/temp/${file.filename}`,
			filename: file.filename,
		});
	});
}
