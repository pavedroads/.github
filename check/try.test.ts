// Types what the first page tells a visitor to type, in an empty folder, and looks whether it does what the page says.
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const page = readFileSync(join(import.meta.dirname, '../profile/README.md'), 'utf8')
const [begin, then] = [...page.matchAll(/```console\n([\s\S]*?)```/g)].map(([, text]) => text!.split('\n').filter(line => line.startsWith('$ ')).map(line => line.slice(2)))

test('Try it: the commands of the first page work in an empty folder', { timeout: 120_000 }, async t => {
  const folder = mkdtempSync(join(tmpdir(), 'front-door-')), port = await freePort()
  // Nothing of whoever runs this test is used: no settings, no sign-in, and a port that nobody else has.
  const env = { PATH: process.env.PATH, HOME: folder }, here = (line: string) => line.replaceAll('7090', `${port}`)
  t.after(() => rmSync(folder, { recursive: true, force: true }))

  const steps = begin!.slice(0, -1), last = begin!.at(-1)!
  const got = spawnSync('bash', ['-ec', steps.join('\n')], { cwd: folder, env, encoding: 'utf8' })
  assert.equal(got.status, 0, got.stderr)

  const standIn = spawn('bash', ['-c', `exec ${here(last)}`], { cwd: join(folder, 'pave'), env })
  t.after(() => { standIn.kill() })
  await once(standIn.stdout, 'data')

  const [address, ...commands] = then!.map(here)
  const answers = commands.map(command => spawnSync('bash', ['-c', `${address}\n${command}`], { cwd: join(folder, 'pave'), env, encoding: 'utf8' }))
  const said = answers.map(({ stdout, stderr }) => `${stdout}${stderr}`)
  assert.match(said[0]!, /Signed in as Leila/)
  // A repository is called after its app. Soon it says what kind of app it is too: app-api-vouchers.
  assert.match(said[1]!, /repository pavedroads\/(app-api-)?vouchers\n[\s\S]*Nothing was made/)
  assert.match(said[2]!, /Agreed[\s\S]*Cost/)
  assert.match(said[3]!, /payouts still calls it[\s\S]*Remove that line/)
  assert.deepEqual(answers.map(({ status }) => status), [0, 0, 0, 6])
})

async function freePort(): Promise<number> {
  const server = createServer().listen(0, '127.0.0.1')
  await once(server, 'listening')
  const { port } = server.address() as { port: number }
  server.close()
  return port
}
