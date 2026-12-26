/**
 * Locate the host DSH's shared `node_modules` for tests.
 *
 * DSH 0.4 installs its packages under the global DSH installation, while
 * `~/.dsh/profiles/node_modules` can be a stale symlink farm from an older
 * launcher. Prefer the running Node's global DSH, then the legacy farm.
 *
 * @param {string} relative - Package-relative probe path.
 * @returns {string | null} module root containing the probe, or null.
 */
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

export function findSharedModules(relative) {
  const candidates = []
  if (process.env.DSH_REVERSE_MODE_SHARED_MODULES) candidates.push(process.env.DSH_REVERSE_MODE_SHARED_MODULES)
  const nodePrefix = resolve(dirname(process.execPath), '..')
  candidates.push(
    join(nodePrefix, 'lib', 'node_modules', '@deepseek-ai', 'dsh', 'node_modules'),
    join(homedir(), '.dsh', 'profiles', 'node_modules'),
  )
  for (const candidate of candidates) {
    if (existsSync(join(candidate, ...relative.split('/')))) return candidate
  }
  return null
}
