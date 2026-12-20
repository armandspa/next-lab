import fs from "fs/promises";
import path from "path";

const tempDir = path.join(
  process.cwd(),
  "/uploads/temp"
);

export async function cleanupTempFiles() {
  console.log("Memeriksa folder:", tempDir);

  const files = await fs.readdir(tempDir);
  const now = Date.now();

  for (const filename of files) {
    const filePath = path.join(tempDir, filename);
    const stat = await fs.stat(filePath);

    const age = now - stat.mtimeMs;
    const maxAge = 2 * 60 * 1000;

    console.log(filename, "Umur:", Math.floor(age / 1000), "detik");

    if (age > maxAge) {
      await fs.unlink(filePath);
      console.log("File dihapus:", filename);
    }
  }
}