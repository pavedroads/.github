// What nobody may bring into a page here: a link that leads nowhere, a name that GitHub writes to, a number that nobody measured.
import { existsSync } from 'node:fs'
import { join } from 'node:path'

export const ours = 'https://github.com/pavedroads/.github/blob/main/'
const withoutCode = (text: string) => text.replace(/```[\s\S]*?```|`[^`\n]*`/g, code => code.replace(/[^\n]/g, ' '))

export function links(text: string): string[] {
  return [...withoutCode(text).matchAll(/\]\(([^)\s]+)\)|(?:url: |<)(https:[^\s>]+)/g)].map(found => (found[1] ?? found[2])!)
}

/** Links to files of this repository that are not there, also when they are written with their whole address. */
export function deadFiles(text: string, folder: string, root: string): string[] {
  return links(text).filter(link => {
    if (link.startsWith('#')) return false
    if (link.startsWith(ours)) return !existsSync(join(root, link.slice(ours.length).split('#')[0]!))
    return !/^[a-z]+:/.test(link) && !existsSync(join(folder, link.split('#')[0]!))
  })
}

/** A name with @ before it: GitHub writes to that person, whoever they are. */
export const names = (text: string): string[] => [...withoutCode(text).matchAll(/(?<![\w/.-])@[a-z\d][\w-]*/gi)].map(found => found[0])

/** Paragraphs and rows with a time or a share that do not say whether it is a goal or was measured. */
export const loose = (text: string): string[] => text.split(/\n\s*\n|\n(?=[|-])/)
  .filter(part => /\d\s*(%|(milliseconds?|seconds?|minutes?|hours?)\b)/i.test(part) && !/\b(goals?|measured)\b/i.test(part))
  .map(part => part.trim().slice(0, 80))

/** Asks the servers for the pages that others hold. Only "not there" counts: a server that is down says nothing about our link. */
export async function deadPages(all: string[]): Promise<string[]> {
  const dead: string[] = []
  await Promise.all([...new Set(all)].map(async address => {
    const answer = await fetch(address, { signal: AbortSignal.timeout(15_000) }).catch(() => undefined)
    if (answer?.status === 404 || answer?.status === 410) dead.push(address)
    if (!answer) console.log(`Could not be looked at: ${address}`)
  }))
  return dead.sort()
}
