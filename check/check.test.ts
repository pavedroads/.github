import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, test } from 'node:test'
import { parse } from 'yaml'
import { deadFiles, deadPages, links, loose, names, ours } from './look.ts'

const root = join(import.meta.dirname, '..')
const read = (file: string) => readFileSync(join(root, file), 'utf8')
const forms = readdirSync(join(root, '.github/ISSUE_TEMPLATE')).map(name => `.github/ISSUE_TEMPLATE/${name}`)
const pages = ['profile/README.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'SUPPORT.md', '.github/pull_request_template.md', ...forms]

describe('The first page says what is real', () => {
  const first = read('profile/README.md')
  test('A visitor after a talk: the first screen says what is invented, what is real, and where to begin', () => {
    const screen = first.split('\n').slice(0, 14).join('\n')
    for (const words of ['The firm is invented', 'The platform is real', 'Nobody can pay here', 'Begin here']) assert.ok(screen.includes(words), words)
  })
  test('a number that nobody measured is called a goal', () => {
    assert.deepEqual(loose(first), [])
    assert.deepEqual(loose('An app runs in 10 minutes.'), ['An app runs in 10 minutes.'])
    assert.deepEqual(loose('An app runs in 10 minutes. That is a goal.\n\n99.9% of calls, measured on 1 March'), [])
  })
})

describe('Every question has a form', () => {
  const form = (name: string) => parse(read(`.github/ISSUE_TEMPLATE/${name}.yml`)) as { title: string, labels?: unknown, body: { type: string, id?: string, attributes: { value?: string }, validations?: { required?: boolean } }[] }
  test('A wish without a number: who would use it and how often are a must', () => {
    const must = form('wish').body.filter(part => part.validations?.required).map(part => part.id)
    assert.deepEqual(must, ['want', 'who', 'often'])
  })
  test('each form says first which kind it is, and that a person answers within two weeks', () => {
    for (const name of ['question', 'wrong', 'wish']) {
      const { body, labels } = form(name)
      assert.match(body[0]!.attributes.value!, /^\*\*/, name)
      assert.match(body[0]!.attributes.value!, /A person answers within two weeks/, name)
      assert.equal(labels, undefined, `${name} sets a label. GitHub drops it without a word where the repository does not have it`)
    }
  })
  test('the handbook fills in the page and its version, so the form has these two', () => {
    const ids = form('wrong').body.map(part => part.id)
    assert.ok(ids.includes('where') && ids.includes('version'))
  })
})

describe('A flaw is reported in private', () => {
  test('SECURITY.md leads to the private report and to no e-mail address', () => {
    const text = read('SECURITY.md')
    assert.match(text, /\/security\/advisories\/new\)/)
    assert.match(text, /within 5 working days/)
  })
  test('no page holds an e-mail address', () => {
    for (const page of pages) assert.doesNotMatch(read(page), /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, page)
  })
})

describe("A stranger's change waits for us", () => {
  test('CONTRIBUTING.md says for each repository whether it takes a change, that two of us read it, and that nothing runs before', () => {
    const text = read('CONTRIBUTING.md')
    for (const name of ['.github', 'handbook', 'specs', 'org', 'pave', 'golden-paths', 'workflows', 'images', 'clusters', 'deployments', 'agents', 'guardrails', 'porthos']) assert.ok(text.includes(`\`${name}\``), name)
    assert.match(text, /Two of us read it/)
    assert.match(text, /Nothing runs until one of us has looked/)
  })
})

describe('Every pull request here is looked at', () => {
  test('no link to a file of ours leads nowhere', () => {
    for (const page of pages) assert.deepEqual(deadFiles(read(page), join(root, dirname(page)), root), [], page)
    assert.deepEqual(deadFiles('[a](gone.md) [b](https://github.com/pavedroads/.github/blob/main/GONE.md)', root, root).length, 2)
  })
  test('no link to a page elsewhere leads nowhere', async () => {
    assert.deepEqual(await deadPages(pages.flatMap(page => links(read(page))).filter(link => link.startsWith('https:') && !link.startsWith(ours) && !link.includes('/settings/'))), [])
  })
  test('no name with an @, because GitHub writes to that person', () => {
    for (const page of pages) assert.deepEqual(names(read(page)), [], page)
    assert.deepEqual(names('Thanks to @a-real-account, see `@types/node` and actions/checkout@v7'), ['@a-real-account'])
  })
})
