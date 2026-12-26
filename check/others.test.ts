// What we say about our other repositories, compared with the list of them in company-org, as it stands on main.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { before, describe, test } from 'node:test'
import { parse } from 'yaml'

type Line = string | { team: string, visibility?: string, retired?: string }
type Repository = { name: string, team: string, open: boolean }
let all: Repository[] = []

/** 200, 404, or nothing when GitHub did not answer: that says nothing about our repository. */
const answer = async (address: string) => (await fetch(address, { method: 'HEAD', signal: AbortSignal.timeout(15_000) }).catch(() => undefined))?.status

/** The repositories where GitHub has no such page, or has one. */
async function where(path: string, status: number, repositories = all.filter(({ open }) => open)): Promise<string[]> {
  const found = await Promise.all(repositories.map(async ({ name }) => await answer(`https://github.com/pavedroads/${name}/${path}`) === status ? [name] : []))
  return found.flat()
}

before(async () => {
  const list = await fetch('https://raw.githubusercontent.com/pavedroads/company-org/main/repositories.yaml', { signal: AbortSignal.timeout(15_000) })
  assert.ok(list.ok, 'GitHub did not send the list of our repositories. Nothing is wrong with your change. Try again in a minute.')
  all = Object.entries(parse(await list.text()) as Record<string, Line>).map(([name, line]) => {
    const { team, visibility, retired } = typeof line === 'string' ? { team: line } as Exclude<Line, string> : line
    return { name, team, open: visibility !== 'private' && !retired }
  })
  // Its line in `company-org` comes first, and the repository a little later.
  const notYet = await where('tree/main', 404)
  all = all.filter(({ name }) => !notYet.includes(name))
  assert.ok(all.length > 15)
})

describe('Our other repositories', () => {
  test('CONTRIBUTING.md says for each one whether it takes a change', () => {
    const text = readFileSync(join(import.meta.dirname, '../CONTRIBUTING.md'), 'utf8')
    // The apps and the wikis share one line. The rest belongs to Platform and Security.
    const ofPlatform = all.filter(({ name, team, open }) => open && !name.startsWith('team-') && ['platform', 'security'].includes(team))
    assert.deepEqual(ofPlatform.filter(({ name }) => !text.includes(`\`${name}\``)).map(({ name }) => name), [], 'CONTRIBUTING.md does not say whether these take a change')
  })
  test('the drawing on the first page names each app of ours, and each team that has one', () => {
    const drawing = readFileSync(join(import.meta.dirname, '../docs/drawings/firm-and-platform.drawio'), 'utf8')
    const words = [...drawing.matchAll(/ (?:value|label)="([^"]*)"/g)].flatMap(([, text]) => text!.replace(/&lt;.*?&gt;/g, ' ').toLowerCase().split(/[^a-z-]+/))
    const apps = all.flatMap(({ name, team }) => { const app = /^product-[a-z]+-(?!practice-)(.+)$/.exec(name)?.[1]; return app ? [{ app, team }] : [] })
    assert.ok(apps.length > 4)
    assert.deepEqual([...new Set(apps.flatMap(({ app, team }) => [app, team]))].filter(name => !words.includes(name)), [], 'docs/drawings/firm-and-platform.drawio does not name them')
  })
  test('none has a form of its own, because ours do not show there then', async () => {
    assert.deepEqual(await where('tree/main/.github/ISSUE_TEMPLATE', 200, all.filter(({ name, open }) => open && name !== '.github')), [])
    assert.notEqual(await answer('https://github.com/pavedroads/.github/tree/main/.github/ISSUE_TEMPLATE'), 404, 'forms do not lie at this address any more, so this test finds nothing')
  })
  test('each one that is public has a licence', async () => {
    assert.deepEqual(await where('blob/main/LICENSE', 404), [])
  })
})
