import { readFileSync, writeFileSync } from "node:fs";
import { planClass, demoInput, type ClassInput } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args: string[] = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang") {
    const lang = process.argv[i + 1];
    if (lang !== "en" && lang !== "pt" && lang !== "es") {
      console.error("error: --lang must be en|pt|es");
      process.exit(2);
    }
    i++;
  } else args.push(process.argv[i]);
}
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1989 1.0.0");
  else if (cmd === "demo") console.log(JSON.stringify(planClass(demoInput()), null, 2));
  else if (cmd === "class") {
    const input = JSON.parse(readFileSync(args[1], "utf-8")) as ClassInput;
    console.log(JSON.stringify(planClass(input), null, 2));
  } else if (cmd === "grafico") {
    const path = args[1] ?? "assets/grafico.svg";
    writeFileSync(path, graficoSvg());
    console.log(path);
  } else if (cmd === "serve") serve();
  else {
    console.error("usage: ara1989 demo|class <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
    process.exit(2);
  }
} catch (err) {
  console.error("error:", err instanceof Error ? err.message : err);
  process.exit(1);
}
