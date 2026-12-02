import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);

const isDev = args.includes("--dev");
const positional = args.filter((a) => a !== "--dev");
const dayArg = positional[0];
const extraArgs = positional.slice(1);

if (!dayArg) {
  console.error("Usage: npm run run -- <day> [args...]");
  console.error("       npm run dev -- <day> [args...]");
  console.error("Example: npm run run -- 1");
  process.exit(1);
}

function resolveDayFolder(input) {
  const candidates = [];
  if (/^\d+$/.test(input)) {
    const num = Number(input);
    candidates.push(`day${String(num).padStart(2, "0")}`, `day${num}`);
  } else {
    candidates.push(input);
  }

  for (const name of candidates) {
    const entry = resolve(root, "src", name, "index.ts");
    if (existsSync(entry)) {
      return name;
    }
  }
  return null;
}

const dayFolder = resolveDayFolder(dayArg);
if (!dayFolder) {
  const padded = /^\d+$/.test(dayArg)
    ? `day${String(Number(dayArg)).padStart(2, "0")}`
    : dayArg;
  console.error(`Could not find src/${padded}/index.ts`);
  process.exit(1);
}

const npmBin = process.platform === "win32" ? "npx.cmd" : "npx";

if (isDev) {
  const entry = resolve(root, "src", dayFolder, "index.ts");
  execFileSync(npmBin, ["tsx", entry, ...extraArgs], {
    cwd: root,
    stdio: "inherit",
  });
} else {
  execFileSync(npmBin, ["tsc"], {
    cwd: root,
    stdio: "inherit",
  });
  const distEntry = resolve(root, "dist", dayFolder, "index.js");
  execFileSync(process.execPath, [distEntry, ...extraArgs], {
    cwd: root,
    stdio: "inherit",
  });
}
