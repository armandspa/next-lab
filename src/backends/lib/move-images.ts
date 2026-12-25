// used before creating the API

import fs from "fs/promises";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "uploads");
const TEMP_DIR = path.join(UPLOAD_ROOT, "temp");
const ARTICLES_DIR = path.join(UPLOAD_ROOT, "articles");

// Mencegah path traversal (../) pada nama file
function safeName(filename: string) {
	return path.basename(filename);
}

async function moveTempToArticles(filename: string): Promise<string> {
	const name = safeName(filename);
	const from = path.join(TEMP_DIR, name);
	const to = path.join(ARTICLES_DIR, name);

	await fs.mkdir(ARTICLES_DIR, { recursive: true });

	try {
		await fs.rename(from, to);
	} catch (err) {
		// rename gagal jika beda drive/volume -> fallback copy + hapus
		if (err === "EXDEV") {
			await fs.copyFile(from, to);
			await fs.unlink(from);
		} else {
			throw err;
		}
	}

	return `/uploads/articles/${name}`;
}

// Ambil semua filename temp dari HTML/Markdown, pindahkan, lalu ganti URL-nya
export async function moveTempImagesInContent(content: string) {
	// const regex = /\/uploads\/temp\/([\w.\-]+)/g;
	const regex = /\/uploads\/(?:temp|articles)\/([\w.-]+)/g;

	const filenames = new Set<string>();

	let match: RegExpExecArray | null;
	while ((match = regex.exec(content)) !== null) {
		filenames.add(match[1]);
	}

	const images = [...filenames];

	let newContent = content;
	const moved: string[] = [];

	for (const filename of filenames) {
		try {
			// console.log('ini file name untuk dimasukan ke database', filename)
			const newUrl = await moveTempToArticles(filename);
			newContent = newContent
				.split(`/uploads/temp/${filename}`)
				.join(newUrl);
			moved.push(filename);
		} catch (err) {
			console.error(`Gagal memindahkan ${filename}:`, err);
		}
	}

	return { content: newContent, moved, images };
}
