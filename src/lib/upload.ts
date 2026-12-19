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

export const upload = multer({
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
