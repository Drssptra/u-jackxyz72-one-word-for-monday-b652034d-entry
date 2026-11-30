import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = `${outDir}/entry.txt`;
writeFileSync(file, "Startday", "utf8");
chmodSync(file, 0o644);
