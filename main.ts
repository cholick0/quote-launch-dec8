import { copyFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "POST.json");
const parsed = JSON.parse(readFileSync(src, "utf8"));
if (typeof parsed?.url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\//.test(parsed.url)) {
  throw new Error("POST.json must name an X post url");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
