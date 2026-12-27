# Working on NERV-UI

Use the local CodeGraph index for cross-component questions. Start with `codegraph_search` and `codegraph_callers` or `codegraph_impact`, then read only relevant definitions and tests. Without MCP, run `node tools/codegraph/cli.mjs sync` and `node tools/codegraph/cli.mjs callers Button`. See [setup](tools/codegraph/README.md). Use targeted text search for MDX, CSS, dynamic references or an unavailable index. Verify results against source and follow CONTRIBUTING.md.
