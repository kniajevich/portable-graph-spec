import test from "node:test";
import assert from "node:assert/strict";
import { validateGraph, exportCanonicalGraph } from "../core/graph.mjs";

test("validates clean graph and exports deterministically", () => {
  const g = {
    version: "0.1.0",
    nodes: [{ id: "b", kind: "note" }, { id: "a", kind: "source" }],
    edges: [{ from: "b", to: "a", relation: "cites" }]
  };
  const check = validateGraph(g);
  assert.equal(check.ok, true);
  const exported = exportCanonicalGraph(g);
  assert.equal(exported.nodes[0].id, "a");
});

test("flags dangling edges and duplicate nodes", () => {
  const g = {
    version: "0.1.0",
    nodes: [{ id: "a" }, { id: "a" }],
    edges: [{ from: "a", to: "missing", relation: "links" }]
  };
  const check = validateGraph(g);
  assert.equal(check.ok, false);
  assert.equal(check.errors.length, 2);
});
