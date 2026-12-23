// used to display image files with a route
// for example /api/articles/uploads/temp/ba0b83f1-e1d4-4ba4-8435-e3cac96eb009.png

import type { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";

const contentTypeMap: Record<string, string> = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".gif": "image/gif",
	".svg": "image/svg+xml",
};

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	if (req.method !== "GET") {
		res.setHeader("Allow", "GET");
		return res.status(405).json({
			message: "Method not allowed",
		});
	}

	const rawPath = req.query.path;

	const relativePath = Array.isArray(rawPath)
		? rawPath.join(path.sep)
		: rawPath;

	if (!relativePath || !relativePath.trim()) {
		return res.status(400).json({
			message: "Path tidak valid",
		});
	}

	const uploadsRoot = path.resolve(process.cwd(), "uploads");

	try {
		// Dapatkan lokasi asli folder uploads
		const realUploadsRoot = await fs.promises.realpath(uploadsRoot);

		// Normalisasi lokasi file yang diminta
		const requestedPath = path.resolve(realUploadsRoot, relativePath);

		// Periksa apakah lokasi masih berada di dalam uploads
		const resolvedRelativePath = path.relative(
			realUploadsRoot,
			requestedPath,
		);

		if (
			!resolvedRelativePath ||
			resolvedRelativePath === ".." ||
			resolvedRelativePath.startsWith(`..${path.sep}`) ||
			path.isAbsolute(resolvedRelativePath)
		) {
			return res.status(403).json({
				message: "Forbidden",
			});
		}

		// Periksa lokasi asli file untuk mencegah symlink traversal
		const realFilePath = await fs.promises.realpath(requestedPath);

		const realRelativePath = path.relative(realUploadsRoot, realFilePath);

		if (
			realRelativePath === ".." ||
			realRelativePath.startsWith(`..${path.sep}`) ||
			path.isAbsolute(realRelativePath)
		) {
			return res.status(403).json({
				message: "Forbidden",
			});
		}

		// Pastikan file benar-benar sebuah file
		const stats = await fs.promises.stat(realFilePath);

		if (!stats.isFile()) {
			return res.status(404).json({
				message: "File tidak ditemukan",
			});
		}

		// Tentukan MIME type
		const ext = path.extname(realFilePath).toLowerCase();

		res.setHeader(
			"Content-Type",
			contentTypeMap[ext] || "application/octet-stream",
		);

		res.setHeader("X-Content-Type-Options", "nosniff");
		res.setHeader("Content-Length", stats.size);

		// Untuk file sementara
		res.setHeader("Cache-Control", "private, no-store");

		// Kirim file menggunakan stream
		const stream = fs.createReadStream(realFilePath);

		stream.on("error", (error) => {
			console.error("File stream error:", error);

			if (!res.headersSent) {
				res.status(500).end();
			} else {
				res.destroy(error);
			}
		});

		stream.pipe(res);
	} catch (error) {
		const code = (error as NodeJS.ErrnoException).code;

		if (code === "ENOENT" || code === "ENOTDIR") {
			return res.status(404).json({
				message: "File tidak ditemukan",
			});
		}

		console.error("Upload handler error:", error);

		return res.status(500).json({
			message: "Internal server error",
		});
	}
}
