import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Corporate review language, but every metric is a houseplant grievance.
const text =
  "Review: present daily, emotionally elsewhere; waters me when guilt strikes, talks to the fern more. Growth areas: sunlight, consistency, not moving me for guests. Rating: 3 leaves. Would photosynthesize for again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
