// Writes reviews/README.md, one row for each pull request, and the same page as HTML.
import { readFileSync, writeFileSync, appendFileSync, existsSync } from 'node:fs'
import { page } from './page.mjs'
const rows = process.argv.slice(2).filter((n) => existsSync(`reviews/.pr-${n}.json`)).map((n) => JSON.parse(readFileSync(`reviews/.pr-${n}.json`, 'utf8')))
const cell = (t) => String(t).replaceAll('|', '\\|')
const clean = rows.filter((r) => r.clean).length
const result = `${clean} of ${rows.length} pull requests came back clean`
const md = ['# Pull request reviews', '', `**${result}.** Nothing was posted or pushed to GitHub.`, '',
  '| Pull request | Rounds | Found | Fixed | Set aside | Result |', '| --- | --- | --- | --- | --- | --- |',
  ...rows.map((r) => `| [PR ${r.pr}](pr-${r.pr}.md): ${cell(r.title)} | ${r.rounds} | ${r.found} | ${r.fixed} | ${r.aside} | ${r.clean ? 'clean' : 'not clean yet'} |`), '',
  '---', '', 'Written by a looprail. The review loop is based on Chris Titus Tech\'s pr-readiness skill.', ''].join('\n')
writeFileSync('reviews/README.md', md)
writeFileSync('reviews/index.html', page('Pull request reviews', md))
if (process.env.LOOPRAIL_OUTPUTS) appendFileSync(process.env.LOOPRAIL_OUTPUTS, `result=${result}\n`)
console.log(result)
