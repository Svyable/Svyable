// SPDX-License-Identifier: 0BSD
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp, mkdir, readFile, writeFile, rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {updateText, digest, syncFile, fetchFeed} from './sync-profile-integrations.mjs'

const baseline = JSON.parse(await readFile(new URL('./fixtures/profile-integration-baseline.json',import.meta.url),'utf8'))
const feed = baseline.feed
const now = Date.parse('2026-12-31T02:00:00Z')
const start = '<!-- liblib-verified-integrations:start -->'
const end = '<!-- liblib-verified-integrations:end -->'
const pre = '# Existing profile — unchanged\n\n' + start
const post = end + '\n\nExisting research, ranks and links.\n'
const baselineText = pre + baseline.block + post
function newReceipt() {
  const f = structuredClone(feed)
  const r = structuredClone(f.records[0])
  r.repo='Example/Verified'; r.number=42; r.id='example/verified#42'
  r.head='a'.repeat(40); r.merge='b'.repeat(40); r.runs=[123]
  r.originals=[{number:41,head:'c'.repeat(40)}]
  r.modules=[{path:'Examples/Certificate.lean',commit:'d'.repeat(40),
    blob:'e'.repeat(40),original:41,declarations:[['Example.certificate',9]]}]
  f.records.push(r)
  return f
}
const unchanged = (data, text=baselineText, clock=now) => {
  const got=updateText(text,data,baseline,clock)
  assert.equal(got.changed,false)
  assert.equal(got.text,text)
}
test('pinned current receipt and timestamp-only refresh are exact no-ops', ()=>{
  unchanged(feed)
  const f=structuredClone(feed)
  f.records[0].lastVerified=f.records[0].lastAttempt='2026-12-31T01:45:00Z'
  unchanged(f)
  assert.equal(digest(feed.records[0]),digest(f.records[0]))
})
test('new verified record changes only marker block; next refresh is idempotent', ()=>{
  const f=newReceipt()
  const got=updateText(baselineText,f,baseline,now)
  assert.equal(got.changed,true)
  assert.ok(got.text.startsWith(pre+'\n'))
  assert.ok(got.text.endsWith(post))
  assert.ok(got.text.includes(baseline.block.trim()))
  assert.ok(got.text.includes('https://github.com/Example/Verified/pull/42'))
  assert.ok(got.text.includes('not an additional PR authored by me'))
  unchanged(f,got.text)
  f.records.reverse()
  unchanged(f,got.text)
  // A feed omission is not authority to remove an existing verified record.
  unchanged(feed,got.text)
})
test('a changed verification pin changes the receipt; timestamps and order do not', ()=>{
  const f=structuredClone(feed)
  f.records[0].runs.push(123)
  const got=updateText(baselineText,f,baseline,now)
  assert.equal(got.changed,true)
  assert.ok(got.text.includes('/actions/runs/123'))
  f.records[0].runs.reverse()
  f.records[0].lastVerified=f.records[0].lastAttempt='2026-12-31T01:45:00Z'
  unchanged(f,got.text)
})
test('published toISOString millisecond timestamps validate and do not churn receipt digests',()=>{
  const f=newReceipt()
  for(const r of f.records) r.lastVerified=r.lastAttempt=new Date('2026-12-31T01:40:00.123Z').toISOString()
  const got=updateText(baselineText,f,baseline,now)
  assert.equal(got.changed,true)
  assert.equal(got.status,'updated')
  for(const r of f.records) r.lastVerified=r.lastAttempt=new Date('2026-12-31T01:50:00.987Z').toISOString()
  const repeat=updateText(got.text,f,baseline,now)
  assert.equal(repeat.changed,false)
  assert.equal(repeat.status,'unchanged')
  assert.equal(repeat.text,got.text)
  for(const bad of ['2026-12-31T01:50:00.9Z','2026-12-31T01:50:00.9999Z',
    '2026-12-31T01:50:00+00:00','2026-02-31T01:50:00.000Z','not a date']) {
    f.records[0].lastVerified=f.records[0].lastAttempt=bad
    const rejected=updateText(got.text,f,baseline,now)
    assert.equal(rejected.status,'held')
    assert.equal(rejected.text,got.text)
  }
})
test('reject mismatch, stale, bad pins, duplicate evidence and hostile content', ()=>{
  for(const mutate of [
    f=>f.owner=1, f=>f.schema=2, f=>f.records[0].author.id=2,
    f=>f.records[0].author.login='Somebody',
    f=>f.records[0].integrator.id=f.owner,
    f=>f.records[0].status='stale', f=>f.records[0].status='unavailable',
    f=>f.records[0].lastAttempt='2026-12-31T01:45:00Z',
    f=>f.records[0].lastVerified=f.records[0].lastAttempt='2027-01-01T00:00:00Z',
    f=>f.records[0].head='invalid',
    f=>f.records[0].merge='0'.repeat(39),
    f=>f.records[0].id='wrong#194',
    f=>f.records.push(structuredClone(f.records[0])),
    f=>f.records[0].runs.push(f.records[0].runs[0]),
    f=>f.records[0].modules.push(structuredClone(f.records[0].modules[0])),
    f=>f.records[0].modules[0].blob='invalid',
    f=>f.records[0].modules[0].path='../bad.lean',
    f=>f.records[0].modules[0].declarations.push(['<script>alert(1)</script>',1]),
    f=>f.records[0].repo='bad/<script>',
    f=>f.records[0].integrator.login='bad\n::error::injection',
    f=>f.records[0].modules[0].original=1234,
    f=>f.records=[]
  ]) {
    const f=newReceipt(); mutate(f); unchanged(f)
  }
  unchanged(feed,baselineText,now+4*24*3600*1000)
})
test('malformed marker and unrecognized existing block fail closed', ()=>{
  const f=newReceipt()
  for(const text of [baselineText.replace(start,''),baselineText.replace(end,''),
    baselineText+start, baselineText.replace(start,'prefix'+start),
    baselineText.replace(baseline.block,'\n- unrecognized manual content\n'),
    end+'\n'+start+'\n']) unchanged(f,text)
})
test('file entry point leaves original bytes unchanged on transport or malformed payload', async ()=>{
  const dir=await mkdtemp(join(tmpdir(),'profile-sync-'))
  try {
    const file=join(dir,'README.md'); await writeFile(file,baselineText)
    const fail=await syncFile({readme:file,baseline,getFeed:async()=>{throw Error('offline')},now})
    assert.equal(fail.changed,false); assert.equal(await readFile(file,'utf8'),baselineText)
    const got=await syncFile({readme:file,baseline,getFeed:async()=>newReceipt(),now})
    assert.equal(got.changed,true); assert.equal(await readFile(file,'utf8'),got.text)
    const repeat=await syncFile({readme:file,baseline,getFeed:async()=>newReceipt(),now})
    assert.equal(repeat.changed,false); assert.equal(await readFile(file,'utf8'),got.text)
  } finally {await rm(dir,{recursive:true,force:true})}
})
test('network adapter uses only fixed HTTPS URL and rejects wrong URL/oversized/malformed',async()=>{
  const expected='https://svyable.github.io/LibLib/profiles/integrations.json'
  const response=(url,body,length=0)=>({ok:true,url,headers:new Headers({'content-length':String(length)}),
    body:[Buffer.from(body)]})
  assert.deepEqual(await fetchFeed(async(url,options)=>{
    assert.equal(url,expected); assert.equal(options.redirect,'error')
    return response(expected,JSON.stringify(feed))
  }),feed)
  await assert.rejects(fetchFeed(async()=>response('https://wrong.invalid',JSON.stringify(feed))))
  await assert.rejects(fetchFeed(async()=>response(expected,'{}',600000)))
  await assert.rejects(fetchFeed(async()=>response(expected,'not json')))
})

test('actual workflow CLI invocation is no-op, verified update, then no-op',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'profile-cli-'))
  try {
    const scripts=join(dir,'scripts'), fixtures=join(scripts,'fixtures')
    await mkdir(fixtures,{recursive:true})
    const script=join(scripts,'sync-profile-integrations.mjs')
    const file=join(dir,'README.md')
    await writeFile(script,await readFile(new URL('./sync-profile-integrations.mjs',import.meta.url)))
    await writeFile(join(fixtures,'profile-integration-baseline.json'),JSON.stringify(baseline))
    await writeFile(file,baselineText)
    const launch = data => {
      const preload='Date.now=()=>'+now+'; globalThis.fetch=async(url)=>({ok:true,url,headers:new Headers(),body:[Buffer.from('+JSON.stringify(JSON.stringify(data))+')]})'
      const result=spawnSync(process.execPath,['--import','data:text/javascript,'+encodeURIComponent(preload),script],{encoding:'utf8'})
      assert.equal(result.status,0,result.stderr)
      return result.stdout
    }
    assert.match(launch(feed),/current verified receipts match/)
    assert.equal(await readFile(file,'utf8'),baselineText)
    const fresh=newReceipt()
    for(const r of fresh.records) r.lastVerified=r.lastAttempt=new Date('2026-12-31T01:40:00.123Z').toISOString()
    assert.match(launch(fresh),/Verified integration block updated/)
    const updated=await readFile(file,'utf8')
    assert.ok(updated.startsWith(pre+'\n') && updated.endsWith(post))
    for(const r of fresh.records) r.lastVerified=r.lastAttempt=new Date('2026-12-31T01:50:00.987Z').toISOString()
    assert.match(launch(fresh),/current verified receipts match/)
    assert.equal(await readFile(file,'utf8'),updated)
    fresh.records[0].status='stale'
    assert.match(launch(fresh),/feed stale, unavailable or invalid/)
    assert.equal(await readFile(file,'utf8'),updated)
  } finally {await rm(dir,{recursive:true,force:true})}
})
