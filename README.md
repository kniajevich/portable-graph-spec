# portable-graph-spec

Vendor-neutral personal graph and state-exchange format built to survive model, app, and storage migrations.

## Design Goals
- Explicit `nodes`, `edges`, and `provenance` without proprietary lock-in.
- Deterministic integrity checks for dangling references and duplicate IDs.
- Easy round-tripping with local files, Git ledgers, or edge workers.

## License
GNU GPLv3 (see `LICENSE`).
