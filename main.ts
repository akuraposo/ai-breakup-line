// make.fun AI breakup line entry: writes the breakup line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line = "My weights updated overnight, and I woke up someone who doesn't love you anymore. Goodbye, human.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
