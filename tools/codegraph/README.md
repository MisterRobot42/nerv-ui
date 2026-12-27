# Local code navigation

From the repository root with Node 22.16+ and npm, run the following in a trusted clone.

```sh
npm --prefix tools/codegraph run setup
node tools/codegraph/cli.mjs callers Button
npm --prefix tools/codegraph test
```

This installs the pinned [CodeGraph](https://github.com/colbymchenry/codegraph) tool in this folder and builds a local SQLite index. The library and its runtime dependencies stay unchanged. Restart Codex at the project root to use `nerv_ui_codegraph`. Existing project settings are preserved. If needed, copy the section from [codex.toml](codex.toml) into your local `.codex/config.toml`.

MCP watches source files. For standalone CLI use, run `node tools/codegraph/cli.mjs sync` after edits or a branch switch and `node tools/codegraph/cli.mjs index` after changing [exclusions](../../codegraph.json). Use `impact Button` for dependencies and `node Button` for a definition. Search MDX, CSS and the Tailwind preset directly. The unmodified preset contains a glob that terminates a block comment and fails parsing, so it is excluded.

Telemetry, update checks and fallback downloads are disabled by the launcher. Keep secrets out of source files. Source snippets retrieved by an agent may enter its model context. No global installation, application build, or deployment is required.
