// Turns a review's Markdown into a page to open in a browser. No script runs on
// it, it loads nothing, and HTML, links and pictures in the text stay plain text.
import { Marked } from './vendor/marked.mjs'
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const TONE = { Blocker: 'red', 'Should fix': 'orange', Nit: 'grey', 'False alarm': 'grey', 'Already fixed': 'green', Duplicate: 'grey' }
const marked = new Marked({ gfm: true, async: false, renderer: {
  html: ({ text }) => esc(text),
  image: ({ text }) => esc(text),
  link(t) {
    const own = /^pr-\d+\.md$/.exec(t.href)
    const words = this.parser.parseInline(t.tokens)
    return own ? `<a href="${t.href.replace(/md$/, 'html')}">${words}</a>` : words
  },
  heading(t) {
    const words = this.parser.parseInline(t.tokens)
    const label = t.depth === 3 && Object.keys(TONE).find((k) => t.text.startsWith(k + ': '))
    return label ? `<h3><span class="tag ${TONE[label]}">${label}</span> ${words.slice(label.length + 2)}</h3>` : `<h${t.depth}>${words}</h${t.depth}>`
  },
  code({ text, lang }) {
    if (lang !== 'diff') return `<pre><code>${esc(text)}</code></pre>`
    return '<pre class="diff"><code>' + text.split('\n').map((l) => {
      const c = /^(diff |index |--- |\+\+\+ |new file|deleted file)/.test(l) ? 'file' : l[0] === '@' ? 'at' : l[0] === '+' ? 'add' : l[0] === '-' ? 'del' : ''
      return `<span class="${c}">${esc(l) || ' '}</span>`
    }).join('') + '</code></pre>'
  }
} })
const CSS = `
:root{color-scheme:light dark;--bg:#fff7ec;--card:#fff;--ink:#1d0a16;--soft:#6b5561;--line:#eadccb;--accent:#c4420f;--red:#b3123a;--orange:#c4420f;--green:#14724a;--grey:#6b5561;--add:#e3f6e8;--del:#fde6e6}
@media(prefers-color-scheme:dark){:root{--bg:#1d0a16;--card:#2a1421;--ink:#fff1e2;--soft:#c5aebb;--line:#4a2f3f;--accent:#ff8a4c;--red:#ff7a94;--orange:#ff8a4c;--green:#62d39b;--grey:#c5aebb;--add:#17402c;--del:#50202c}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:900px;margin:0 auto;padding:48px 24px 80px}
h1{font-size:2.1rem;line-height:1.2;margin:0 0 .6em}h2{font-size:1.45rem;margin:2em 0 .6em;padding-bottom:.25em;border-bottom:3px solid var(--accent)}h3{font-size:1.15rem;line-height:1.4;margin:1.6em 0 .4em}
.tag{display:inline-block;font-size:.8rem;font-weight:700;padding:.15em .7em;border-radius:99px;border:2px solid currentColor;margin-right:.35em;vertical-align:.1em}
.red{color:var(--red)}.orange{color:var(--orange)}.green{color:var(--green)}.grey{color:var(--grey)}
blockquote{margin:.6em 0;padding:.6em 1em;background:var(--card);border-left:4px solid var(--line);border-radius:0 8px 8px 0}blockquote>:first-child{margin-top:0}blockquote>:last-child{margin-bottom:0}
table{border-collapse:collapse;width:100%;background:var(--card);border-radius:8px;overflow:hidden;margin:1em 0}th,td{text-align:left;padding:.55em .9em;border-bottom:1px solid var(--line)}th{color:var(--soft);font-size:.9rem}
code{font:.88em/1.5 ui-monospace,"JetBrains Mono",Menlo,Consolas,monospace;overflow-wrap:anywhere}pre{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:1em;overflow-x:auto}pre code{overflow-wrap:normal}
.diff span{display:block;padding:0 .4em}.add{background:var(--add)}.del{background:var(--del)}.at,.file{color:var(--soft)}
a{color:var(--accent)}hr{border:0;border-top:1px solid var(--line);margin:2.5em 0 1em}hr~p{color:var(--soft);font-size:.9rem}
`
export const page = (title, md) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${esc(title)}</title><style>${CSS}</style></head><body><main>
${marked.parse(md)}</main></body></html>
`
