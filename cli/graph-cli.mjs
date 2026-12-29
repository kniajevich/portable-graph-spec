import fs from "node:fs";
import { validateGraph, exportCanonicalGraph } from "../core/graph.mjs";

const [cmd, filePath] = process.argv.slice(2);

if (!cmd || !filePath || !fs.existsSync(filePath)) {
  console.error("usage: node cli/graph-cli.mjs {validate|export} <graph.json>");
  process.exit(2);
}

const graph = JSON.parse(fs.readFileSync(filePath, "utf8"));

if (cmd === "validate") {
  const res = validateGraph(graph);
  process.stdout.write(JSON.stringify(res, null, 2) + "\n");
  process.exit(res.ok ? 0 : 1);
}

if (cmd === "export") {
  const check = validateGraph(graph);
  if (!check.ok) {
    process.stderr.write(JSON.stringify(check, null, 2) + "\n");
    process.exit(1);
  }
  process.stdout.write(JSON.stringify(exportCanonicalGraph(graph), null, 2) + "\n");
  process.exit(0);
}

console.error("unknown command: " + cmd);
process.exit(2);
