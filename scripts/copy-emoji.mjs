// Copies the Noto emoji pictures into public/noto, so the app never calls another company's servers.
// File names have the FE0F variation selector stripped, so lookups don't depend on it.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const source = join("node_modules", "emoji-datasource-google", "img", "google", "64");
const target = join("public", "noto");

// Earlier versions used a different emoji set here. Remove it so it can't end up in a build.
rmSync(join("public", "emoji"), { recursive: true, force: true });

if (!existsSync(source)) {
  console.warn("[emoji] emoji-datasource-google is not installed; falling back to the device's emoji.");
  process.exit(0);
}

const files = readdirSync(source).filter((file) => file.endsWith(".png"));
const done = existsSync(target) ? readdirSync(target).length : 0;
if (done < files.length * 0.95) {
  mkdirSync(target, { recursive: true });
  for (const file of files) {
    const name = file.toLowerCase().replace(/-fe0f/g, "");
    cpSync(join(source, file), join(target, name));
  }
  console.log(`[emoji] copied ${files.length} Noto images to ${target}`);
}
