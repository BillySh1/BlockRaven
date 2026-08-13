import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import less from "less";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const stylesDirectory = path.join(root, "styles");
const inputFile = path.join(stylesDirectory, "index.less");
const outputFile = path.join(root, "app", "generated.css");
const watchMode = process.argv.includes("--watch");

async function compile() {
  const source = await readFile(inputFile, "utf8");
  const result = await less.render(source, {
    filename: inputFile,
    paths: [stylesDirectory],
    compress: process.env.NODE_ENV === "production",
  });

  await writeFile(
    outputFile,
    `/* Generated from styles/index.less. Do not edit directly. */\n${result.css}`,
    "utf8",
  );
  console.log("[styles] Less compiled");
}

await compile();

if (watchMode) {
  let timer;
  const watcher = watch(stylesDirectory, { recursive: true }, (_, filename) => {
    if (!filename?.endsWith(".less")) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      compile().catch((error) => console.error("[styles]", error.message));
    }, 80);
  });

  const nextBinary = path.join(root, "node_modules", "next", "dist", "bin", "next");
  const next = spawn(process.execPath, [nextBinary, "dev"], {
    cwd: root,
    env: process.env,
    stdio: "inherit",
  });

  const close = () => {
    watcher.close();
    next.kill("SIGTERM");
  };

  process.on("SIGINT", close);
  process.on("SIGTERM", close);
  next.on("exit", (code) => process.exit(code ?? 0));
}
