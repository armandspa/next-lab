import { cleanupTempFiles } from "./cleanup-temp";

async function run() {
  try {
    await cleanupTempFiles();
    console.log("Temporary files cleanup completed");
  } catch (error) {
    console.error("Cleanup failed:", error);
  }
}

run();

setInterval(run, 2 * 60 * 1000);