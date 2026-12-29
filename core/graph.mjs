export function validateGraph(graph) {
  const nodes = Array.isArray(graph?.nodes) ? graph.nodes : [];
  const edges = Array.isArray(graph?.edges) ? graph.edges : [];
  const nodeIds = new Set();
  const errors = [];

  for (const node of nodes) {
    if (!node?.id) {
      errors.push({ code: "missing_node_id" });
      continue;
    }
    if (nodeIds.has(node.id)) {
      errors.push({ code: "duplicate_node_id", id: node.id });
    }
    nodeIds.add(node.id);
  }

  const edgeKeys = new Set();
  for (const edge of edges) {
    if (!nodeIds.has(edge?.from) || !nodeIds.has(edge?.to)) {
      errors.push({ code: "dangling_edge", edge });
      continue;
    }
    const key = `${edge.from}::${edge.relation || "related"}::${edge.to}`;
    if (edgeKeys.has(key)) {
      errors.push({ code: "duplicate_edge", key });
    }
    edgeKeys.add(key);
  }

  return {
    ok: errors.length === 0,
    nodeCount: nodeIds.size,
    edgeCount: edges.length,
    errors
  };
}

export function exportCanonicalGraph(graph) {
  const nodes = [...(graph?.nodes || [])].sort((a, b) => String(a.id).localeCompare(String(b.id)));
  const edges = [...(graph?.edges || [])].sort((a, b) =>
    `${a.from}:${a.relation || ""}:${a.to}`.localeCompare(`${b.from}:${b.relation || ""}:${b.to}`)
  );
  return {
    version: graph?.version || "0.1.0",
    nodes,
    edges
  };
}
