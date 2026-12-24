// Writes one pull request's review as Markdown, and the same page as HTML.
//   node .agents/looprails/scripts/write-review.mjs --pr 5351 --title "..." --dir work/pr-5351 --head <commit> [--done "<your answer>"]
// Everything on it comes from the run's own state.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { page } from './page.mjs'

const arg = {}
for (let i = 2; i < process.argv.length; i += 2) arg[process.argv[i].slice(2)] = process.argv[i + 1] ?? ''
const done = 'done' in arg
const state = JSON.parse(readFileSync(process.env.LOOPRAIL_STATE, 'utf8'))
const LABEL = { blocker: 'Blocker', should: 'Should fix', nit: 'Nit', false_positive: 'False alarm', already_fixed: 'Already fixed', duplicate: 'Duplicate', missing: 'Not graded' }
const FIX = new Set(['blocker', 'should'])
const line = (t) => String(t ?? '').replace(/\s+/g, ' ').trim()
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`
const ran = (c) => c.skipped ? 'not run' : c.passed ? 'passed' : 'failed'
// Quoted text keeps its own Markdown but cannot start a heading of this page.
const quote = (t) => String(t ?? '').trim().split('\n').map((l) => ('> ' + l).trimEnd()).join('\n')

// One round is one run of the checks, with the verdicts that followed when they passed.
const rounds = []
for (const e of state.story) {
  if (e.what === 'checks') rounds.push({ checks: e, items: null })
  else if (rounds.length) rounds.at(-1).items = e.items
}
let sent = 0
for (const r of rounds) {
  r.fix = r.items ? r.items.filter((i) => FIX.has(i.severity)) : []
  r.back = !r.checks.passed || r.fix.length > 0
  if (r.back) r.fixed = state.fixes[sent++]
}
const last = rounds.at(-1)
const clean = Boolean(last && !last.back && last.items)
const all = rounds.flatMap((r) => r.items ?? [])
const toFix = all.filter((i) => FIX.has(i.severity))
const aside = all.filter((i) => !FIX.has(i.severity))
const diff = arg.head ? execFileSync('git', ['-C', arg.dir, 'diff', arg.head], { encoding: 'utf8', maxBuffer: 1 << 26 }).trimEnd() : ''
const stat = arg.head ? execFileSync('git', ['-C', arg.dir, 'diff', '--shortstat', arg.head], { encoding: 'utf8' }).trim() : ''

const out = []
out.push(`# PR ${arg.pr}: ${line(arg.title)}`, '')
out.push(clean ? `**Clean after ${plural(rounds.length, 'round')}.** ` +
    (all.length ? `${plural(all.length, 'finding')}: ${toFix.length} sent to the fixer, ${aside.length} set aside.` : 'Nobody found anything to fix.')
  : `**Still going, round ${rounds.length}.** ${plural(all.length, 'finding')} so far.`, '')
out.push('| Round | Checks | Found | Sent back | Set aside |', '| --- | --- | --- | --- | --- |')
rounds.forEach((r, i) => out.push(`| ${i + 1} | ${ran(r.checks)} | ${r.items ? r.items.length : 'not reviewed'} | ${r.back ? (r.fix.length || 'the checks') : 0} | ${r.items ? r.items.length - r.fix.length : 0} |`))
out.push('')
rounds.forEach((r, i) => {
  out.push(`## Round ${i + 1}`, '')
  if (!r.checks.skipped) out.push(`**Checks ${ran(r.checks)}.** ${line(r.checks.said)}`, '')
  if (r.items && !r.items.length) out.push('The reviewer and the skeptic found nothing.', '')
  for (const it of r.items ?? []) {
    out.push(`### ${LABEL[it.severity] ?? it.severity}: ${line(it.title)}`, '')
    out.push(`Found by the ${line(it.source)}${it.file ? ` in \`${line(it.file).replaceAll('`', '')}\`` : ''}.`, '')
    out.push(quote(it.body), '')
    out.push(`**Judge:** ${line(it.reason)}`, '')
  }
  if (r.fixed) out.push(`**Fixer:** ${line(r.fixed)}`, '')
  else if (r.back) out.push('Sent back to the fixer.', '')
})
if (clean) {
  out.push('## How it ended', '')
  out.push(`Round ${rounds.length} came back clean.${diff ? '' : ' The loop changed nothing.'} Nothing was posted or pushed to GitHub.`, '')
  if (done && state.decision) out.push(`**Your decision:** ${line(state.decision)}.`, '')
}
if (diff) {
  // A fence longer than any in the diff keeps the diff inside it.
  const fence = '`'.repeat(Math.max(3, ...[...diff.matchAll(/`+/g)].map((m) => m[0].length + 1)))
  out.push('## What the loop changed', '', stat ? `${stat[0].toUpperCase()}${stat.slice(1)}.` : '', '', `${fence}diff`, diff, fence, '')
}
out.push('---', '', 'Written by a looprail. The review loop is based on Chris Titus Tech\'s pr-readiness skill.', '')
mkdirSync('reviews', { recursive: true })
const md = out.join('\n')
writeFileSync(`reviews/pr-${arg.pr}.md`, md)
writeFileSync(`reviews/pr-${arg.pr}.html`, page(`PR ${arg.pr} review`, md))
writeFileSync(`reviews/.pr-${arg.pr}.json`, JSON.stringify({ pr: Number(arg.pr), title: line(arg.title), rounds: rounds.length, found: all.length, fixed: toFix.length, aside: aside.length, clean, stat, decision: state.decision }))
console.log(`Wrote reviews/pr-${arg.pr}.md: ${plural(rounds.length, 'round')}, ${plural(all.length, 'finding')}, ${clean ? 'clean' : 'still going'}.`)
