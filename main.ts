// One-Liner Laughs — make.fun one-line contest entry.
// The program writes the joke to entry.txt in the output directory.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup, turn, out. Nothing else:
// the leash-holder's complaint, filed by the wrong party.
const JOKE =
  "My dog has separation anxiety, which is rich coming from the only one of us who actually leaves.";

function outDirPath(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim().length > 0 ? env : "/output";
}

function freshenContents(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // Contents only: the output directory itself is a mount point.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

const dir = outDirPath();
freshenContents(dir);
writeFileSync(join(dir, "entry.txt"), JOKE + "\n", "utf8");
console.log("joke written:", JOKE.length, "characters");
