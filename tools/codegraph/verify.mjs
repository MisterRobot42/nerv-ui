import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

const cwd = resolve(import.meta.dirname, '../..')
const run = (...args) => execFileSync(process.execPath, ['tools/codegraph/cli.mjs', ...args], {
  cwd, encoding: 'utf8', timeout: 60000, maxBuffer: 8 * 1024 * 1024
})
const status = JSON.parse(run('status', '--strict', '--json'))
assert.equal(status.backend, 'node-sqlite')
assert.equal(status.index.filesWithParseErrors, 0)
assert.match(run('telemetry', 'status'), /disabled/)
const files = JSON.parse(run('files', '--format', 'flat', '--json'))
for (const { path } of files) {
  assert.doesNotMatch(path, /(^|\/)(node_modules|\.codex|\.env[^/]*|tools\/codegraph)(\/|$)/)
  assert.doesNotMatch(path, /^(public|skills|dist|\.next)\/|^tailwind\.preset\.js$/)
}
function check(symbol, source, caller) {
  const links = JSON.parse(run('callers', symbol, '--limit', '100', '--json'))
  assert.ok(links.targets.some(entry => entry.filePath === source), source)
  assert.ok(links.callers.some(entry =>
    entry.filePath === caller && entry.relationships.includes('calls')), caller)
  console.log(caller, '→', symbol, 'in', source)
}
check('Button', 'src/components/Button/Button.tsx', 'src/components/SystemDialog/SystemDialog.tsx')
console.log(status.fileCount, 'files,', status.nodeCount, 'nodes,', status.edgeCount, 'edges')
