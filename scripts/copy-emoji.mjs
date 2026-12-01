// Copies the emoji artwork into public/emoji so the app never calls a third-party CDN.
// File names have the FE0F variation selector stripped, so lookups don't depend on it.
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const source = join("node_modules", "emoji-datasource-apple", "img", "apple", "64");
const target = join("public", "emoji");

if (!existsSync(source)) {
  console.warn("[emoji] emoji-datasource-apple is not installed; falling back to system emoji.");
  process.exit(0);
}

const files = readdirSync(source);
const done = existsSync(target) ? readdirSync(target).length : 0;
if (done < files.length * 0.95) {
  mkdirSync(target, { recursive: true });
  for (const file of files) {
    const name = file.toLowerCase().replace(/-fe0f/g, "");
    cpSync(join(source, file), join(target, name));
  }
  console.log(`[emoji] copied ${files.length} images to ${target}`);
}
