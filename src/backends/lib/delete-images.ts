import fs from "fs/promises";
import path from "path";

export default async function deleteImages(images: string[]) {
	const baseDir = path.join(process.cwd(), "uploads", "articles");

	await Promise.all(
		images.map(async (filename) => {
			const safeName = path.basename(filename);
			const filePath = path.join(baseDir, safeName);

			try {
				await fs.unlink(filePath);
			} catch (err: unknown) {
				if (err instanceof Error) {
					console.log(err.message);
				}
			}
		}),
	);
}
