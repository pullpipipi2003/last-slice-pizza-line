import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "Four roommates didn't spare my pepperoni out of manners; whoever eats me by fridge light has to cram this greasy box into the trash.";
writeFileSync(`${out}/entry.txt`, line, "utf8");
