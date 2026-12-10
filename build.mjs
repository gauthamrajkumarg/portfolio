import { copyFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

mkdirSync("dist", { recursive: true });
for (const file of ["index.html", "tenant-first.html", "architecture.html", "tenant-first-reference.pdf", "motion.js"]) {
  copyFileSync(file, "dist/" + file);
}

execFileSync(
  process.execPath,
  ["node_modules/@tailwindcss/cli/dist/index.mjs", "-i", "tailwind.input.css", "-o", "dist/styles.css", "--minify"],
  { stdio: "inherit" }
);
