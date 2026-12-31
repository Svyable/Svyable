// SPDX-License-Identifier: 0BSD
import {createHash, randomUUID} from 'node:crypto'
import {readFile, writeFile, rename, unlink} from 'node:fs/promises'
import {fileURLToPath, pathToFileURL} from 'node:url'

const FEED_URL = 'https://svyable.github.io/LibLib/profiles/integrations.json'
const OWNER = 129682319
const START = '<!-- liblib-verified-integrations:start -->'
const END = '<!-- liblib-verified-integrations:end -->'
const MAX_BYTES = 512 * 1024
const MAX_AGE = 72 * 60 * 60 * 1000
const sha = x => typeof x === 'string' && /^[0-9a-f]{40}$/.test(x)
const positive = x => Number.isSafeInteger(x) && x > 0
const login = x => typeof x === 'string' && /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(x)
const name = x => typeof x === 'string' && /^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/.test(x)
const repo = x => typeof x === 'string' && x.split('/').length === 2 && x.split('/').every(name)
const path = x => typeof x === 'string' && x.length <= 300 &&
  x.endsWith('.lean') && x.split('/').every(name)
const date = x => typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(x) &&
  Number.isFinite(Date.parse(x)) && (x.includes('.') ? new Date(x).toISOString() :
    new Date(x).toISOString().replace('.000Z','Z')) === x
const identity = x => x && positive(x.id) && login(x.login)
const unique = xs => new Set(xs).size === xs.length
const assert = (ok, message) => { if (!ok) throw new Error(message) }
const sorted = (rows, key) => [...rows].sort((a,b) => String(key(a)).localeCompare(String(key(b)), 'en'))
const safeDecl = x => typeof x === 'string' && x.length > 0 && x.length <= 300 &&
  !/[\u0000-\u001f\u007f<>\[\]`]/.test(x)

// The published schema is a bounded evidence manifest, not an executable instruction set.
export function validateFeed(feed, now = Date.now(), current = true) {
  assert(Number.isFinite(now), 'invalid clock')
  assert(feed?.schema === 1 && feed.owner === OWNER && Array.isArray(feed.records) &&
    feed.records.length > 0 && feed.records.length <= 8, 'invalid owner or schema')
  const ids = new Set(), moduleKeys = new Set(), blobs = new Set()
  for (const r of feed.records) {
    assert(r && repo(r.repo) && positive(r.number) &&
      r.id === r.repo.toLowerCase() + '#' + r.number && !ids.has(r.id), 'invalid/duplicate event')
    ids.add(r.id)
    assert(identity(r.author) && r.author.id === OWNER && r.author.login.toLowerCase() === 'svyable' &&
      identity(r.integrator) && r.integrator.id !== OWNER && sha(r.head) && sha(r.merge) &&
      date(r.mergedAt), 'invalid author, integrator, or pin')
    assert(r.status === 'verified' && date(r.lastVerified) && date(r.lastAttempt) &&
      r.lastVerified === r.lastAttempt && Date.parse(r.mergedAt) <= Date.parse(r.lastVerified) &&
      (!current || (Date.parse(r.lastVerified) <= now && now - Date.parse(r.lastVerified) <= MAX_AGE)),
      'not currently verified')
    assert(Array.isArray(r.runs) && r.runs.length > 0 && r.runs.length <= 4 &&
      r.runs.every(positive) && unique(r.runs), 'invalid run pins')
    assert(Array.isArray(r.originals) && r.originals.length > 0 && r.originals.length <= 8 &&
      r.originals.every(o => o && positive(o.number) && o.number !== r.number && sha(o.head)) &&
      unique(r.originals.map(o => o.number)), 'invalid original pins')
    assert(Array.isArray(r.modules) && r.modules.length > 0 && r.modules.length <= 8,
      'invalid module count')
    const declarations = new Set()
    for (const m of r.modules) {
      assert(m && path(m.path) && sha(m.commit) && sha(m.blob) &&
        r.originals.some(o => o.number === m.original), 'invalid module evidence')
      const k = r.repo.toLowerCase() + '@' + m.commit + ':' + m.path
      assert(!moduleKeys.has(k) && !blobs.has(m.blob), 'duplicate module evidence')
      moduleKeys.add(k); blobs.add(m.blob)
      assert(Array.isArray(m.declarations) && m.declarations.length > 0 &&
        m.declarations.length <= 500, 'invalid declaration count')
      for (const d of m.declarations) {
        assert(Array.isArray(d) && d.length === 2 && safeDecl(d[0]) && positive(d[1]) &&
          !declarations.has(d[0]), 'invalid/duplicate declaration receipt')
        declarations.add(d[0])
      }
    }
  }
  return feed
}

// Only semantic receipt fields, never refresh timestamps, influence the digest.
export function digest(r) {
  const normalized = {
    id:r.id, repo:r.repo.toLowerCase(), number:r.number,
    author:[r.author.id,r.author.login.toLowerCase()],
    integrator:[r.integrator.id,r.integrator.login.toLowerCase()],
    head:r.head, merge:r.merge, mergedAt:r.mergedAt,
    runs:[...r.runs].sort((a,b)=>a-b),
    originals:sorted(r.originals,o=>o.number).map(o=>[o.number,o.head]),
    modules:sorted(r.modules,m=>m.path).map(m=>[m.path,m.commit,m.blob,m.original,
      sorted(m.declarations,d=>d[0])])
  }
  return createHash('sha256').update(JSON.stringify(normalized)).digest('hex')
}
function render(r) {
  const base = 'https://github.com/' + r.repo
  const modules = sorted(r.modules,m=>m.path)
  const sources = modules.map(m =>
    '[source ' + m.commit.slice(0,8) + '](' + base + '/blob/' + m.commit + '/' + m.path + ')')
  const runs = [...r.runs].sort((a,b)=>a-b).map((n,i) =>
    '[CI ' + (i+1) + '](' + base + '/actions/runs/' + n + ')')
  const count = modules.reduce((n,m)=>n+m.declarations.length,0)
  return '- **' + r.repo + ', ' + r.mergedAt.slice(0,10) + ':** [Maintainer integration #' +
    r.number + '](' + base + '/pull/' + r.number + ') incorporates ' + count +
    ' declaration receipts across ' + modules.length + ' source modules. ' +
    [...sources,...runs,'[merge](' + base + '/commit/' + r.merge + ')'].join(' · ') +
    '. Credited upstream integration, not an additional PR authored by me.'
}
const countOccurrences = (s,part) => s.split(part).length - 1
function splitBlock(readme) {
  assert(countOccurrences(readme,START) === 1 && countOccurrences(readme,END) === 1,
    'expected one marker pair')
  const a = readme.indexOf(START), b = readme.indexOf(END)
  assert(a < b && (a===0 || readme[a-1]==='\n') && readme[a+START.length]==='\n' &&
    readme[b-1]==='\n' && (b+END.length===readme.length || readme[b+END.length]==='\n'),
    'markers must be ordered own lines')
  return {pre:readme.slice(0,a+START.length), block:readme.slice(a+START.length,b), post:readme.slice(b)}
}
function parseBlock(block, baseline) {
  if (block === baseline.block) {
    const records = validateFeed(baseline.feed, Date.now(), false).records
    assert(records.length === 1, 'baseline must be one receipt')
    return new Map([[records[0].id,{hash:digest(records[0]), line:block.trim()}]])
  }
  const lines = block.trim().split('\n')
  assert(lines.length > 0 && lines.length % 2 === 0, 'invalid generated block')
  const out = new Map()
  for (let i=0;i<lines.length;i+=2) {
    const [,id,hash] = /^<!-- liblib-integration:([a-z0-9][a-z0-9_.-]*\/[a-z0-9][a-z0-9_.-]*#\d+) ([0-9a-f]{64}) -->$/.exec(lines[i]) || []
    assert(id && !out.has(id) && lines[i+1].startsWith('- **'), 'invalid generated record')
    out.set(id,{hash,line:lines[i+1]})
  }
  return out
}
export function updateText(readme, feed, baseline, now = Date.now()) {
  try {
    const {pre,block,post} = splitBlock(readme)
    const existing = parseBlock(block,baseline)
    const records = validateFeed(feed, now).records
    const incoming = new Map(records.map(r=>[r.id,r]))
    assert([...existing.keys()].every(id=>incoming.has(id)), 'feed omitted an existing receipt')
    if (records.length===existing.size && records.every(r=>existing.get(r.id)?.hash===digest(r)))
      return {text:readme, changed:false, status:'unchanged', reason:'unchanged receipts'}
    const lines = []
    for (const r of sorted(records,r=>r.mergedAt + '/' + r.id).reverse()) {
      const hash = digest(r), prior = existing.get(r.id)
      lines.push('<!-- liblib-integration:' + r.id + ' ' + hash + ' -->')
      lines.push(prior?.hash===hash ? prior.line : render(r))
    }
    const text = pre + '\n' + lines.join('\n') + '\n' + post
    return {text, changed:text!==readme, status:'updated', reason:'verified receipt change'}
  } catch (error) {
    return {text:readme, changed:false, status:'held', reason:error.message}
  }
}
export async function fetchFeed(fetcher = fetch) {
  const response = await fetcher(FEED_URL,{redirect:'error',signal:AbortSignal.timeout(15000)})
  assert(response.ok && response.url===FEED_URL, 'public feed unavailable')
  const length = Number(response.headers.get('content-length') || 0)
  assert(Number.isFinite(length) && length <= MAX_BYTES, 'oversized feed')
  const chunks = []; let bytes = 0
  for await (const chunk of response.body) {
    bytes += chunk.length
    assert(bytes <= MAX_BYTES, 'oversized feed')
    chunks.push(chunk)
  }
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks)))
}
export async function syncFile({readme, baseline, getFeed = fetchFeed, now = Date.now()}) {
  try {
    const bytes = await readFile(readme)
    const original = new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes)
    const result = updateText(original, await getFeed(), baseline, now)
    if (result.changed) {
      const target = readme instanceof URL ? fileURLToPath(readme) : readme
      const temporary = target + '.liblib-' + randomUUID()
      try {
        await writeFile(temporary,result.text,{encoding:'utf8',flag:'wx'})
        await rename(temporary,target)
      } finally {
        await unlink(temporary).catch(()=>{})
      }
    }
    return result
  } catch (error) {
    return {changed:false, status:'held', reason:error.message}
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const baseline = JSON.parse(await readFile(new URL('./fixtures/profile-integration-baseline.json',import.meta.url),'utf8'))
  const result = await syncFile({readme:new URL('../README.md',import.meta.url),baseline})
  if (result.changed) console.log('Verified integration block updated.')
  else if (result.status === 'unchanged') console.log('README unchanged; current verified receipts match.')
  else console.log('README unchanged; feed stale, unavailable or invalid (or marker validation failed).')
}
