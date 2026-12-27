import { spawnSync } from 'node:child_process'
import { constants, copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

process.chdir(resolve(import.meta.dirname, '../..'))
const shim = resolve(import.meta.dirname, 'node_modules/@colbymchenry/codegraph/npm-shim.js')
if (!existsSync(shim)) {
  console.error('Run npm --prefix tools/codegraph run setup from the repository root.')
  process.exit(1)
}

Object.assign(process.env, {
  CODEGRAPH_TELEMETRY: '0',
  DO_NOT_TRACK: '1',
  CODEGRAPH_NO_DOWNLOAD: '1',
  CODEGRAPH_NO_UPDATE_CHECK: '1',
  CODEGRAPH_NO_INSTALL_REFRESH: '1',
  CODEGRAPH_MCP_TOOLS: 'search,callers,callees,impact,node,explore,status'
})

if (process.argv[2] === 'init') {
  const args = existsSync('.codegraph/codegraph.db') ? ['index'] : ['init', '--yes', '--local-only']
  const result = spawnSync(process.execPath, [shim, ...args], { stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)

  // Opt in only for this clone. Keep any existing Codex configuration intact.
  const template = 'tools/codegraph/codex.toml'
  const config = '.codex/config.toml'
  try {
    mkdirSync('.codex', { recursive: true })
    copyFileSync(template, config, constants.COPYFILE_EXCL)
    console.log('Restart Codex at the project root to use the local MCP server.')
  } catch (error) {
    if (error.code === 'EEXIST' && readFileSync(config).equals(readFileSync(template))) process.exit(0)
    if (!['EEXIST', 'EACCES', 'EROFS', 'EPERM'].includes(error.code)) throw error
    console.warn('Codex configuration preserved. If needed, add the section in ' + template + ' to ' + config)
  }
} else {
  await import('./node_modules/@colbymchenry/codegraph/npm-shim.js')
}
