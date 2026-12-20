import { readdir } from "node:fs/promises";
import path from "node:path";

const publicDir = path.resolve(process.cwd(), "public");
const forbidden = [];

async function walk(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".tar.gz")) {
      forbidden.push(path.relative(process.cwd(), fullPath));
    }
  }
}

await walk(publicDir);

if (forbidden.length > 0) {
  console.error("Build blocked: source archives must not be placed under public/:");
  for (const file of forbidden) console.error(` - ${file}`);
  process.exit(1);
}

console.log("Public archive check passed.");
