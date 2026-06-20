import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, "client"), { recursive: true });
await mkdir(path.join(dist, "server"), { recursive: true });
await mkdir(path.join(dist, ".openai"), { recursive: true });

await cp(path.join(root, "public"), path.join(dist, "client"), { recursive: true });
await cp(path.join(root, "worker", "index.js"), path.join(dist, "server", "index.js"));
await cp(path.join(root, ".openai", "hosting.json"), path.join(dist, ".openai", "hosting.json"));
await cp(path.join(root, "drizzle"), path.join(dist, ".openai", "drizzle"), { recursive: true });
await writeFile(path.join(dist, "server", "image-config.json"), JSON.stringify({ images: { unoptimized: true } }, null, 2));

console.log("Built Sites artifact in dist/");
