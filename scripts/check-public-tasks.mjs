// Run with Playwright and its Chromium browser installed. Set BROWSER_CHANNEL=chrome to use Chrome.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';

const site = 'https://andyzhang666666.github.io';
const entries = [
  '/llm-output-eval/?sample=e06&dimension=structure',
  '/agent-bench/',
  '/rag-lab/',
  '/bundle-lab/simulate/',
  '/growth-experiment-lab/#read',
];
const read = name => readFile(new URL('../' + name, import.meta.url), 'utf8');
const menu = en => '/studio/menu/?' + (en ? 'lang=en&' : '') + 'example=compare';
const task = (path, en) => {
  if (!en) return path;
  if (path === entries[0]) return path + '&lang=en';
  if ([entries[1],entries[2],entries[3]].includes(path)) return path + '?lang=en';
  return path;
};
assert.equal(await read('README.md'), await read('README.en.md'), 'Keep the default and English copy identical');
let catalogRoutes;
for (const name of ['README.md', 'README.en.md', 'README.zh-CN.md']) {
  const en = name !== 'README.zh-CN.md';
  const markdown = await read(name);
  const indexName = en ? 'PROJECTS.en.md' : 'PROJECTS.md';
  const catalog = await read(indexName);
  for (const [,link] of catalog.matchAll(/\]\((https:\/\/andyzhang666666\.github\.io\/[^)]+)\)/g)) {
    const url = new URL(link);
    if (['/agent-bench/','/rag-lab/','/llm-output-eval/workspace/','/cases/agent-workflow/'].includes(url.pathname)
        || (url.pathname === '/' && ['#work','#evidence-search','#jd'].includes(url.hash))) {
      assert.equal(url.searchParams.get('lang'), en ? 'en' : null, indexName + ' language handoff: ' + link);
    }
  }
  assert(catalog.includes('06 / 30') && catalog.includes('07 / 01'), indexName + ' should use the two visible policy dates');
  assert(markdown.includes('](' + indexName + ')'), name + ' needs its project index');
  const [nav,body] = markdown.split('<p>\n<picture>');
  assert(body && nav.split('\n').filter(Boolean).length === 1, name + ' needs one task line above the cover');
  assert(nav.includes('#resumes)'), name + ' needs the CV link');
  assert(markdown.includes('mailto:andy_zzz@yeah.net'), name + ' needs the public contact');
  const diary = task(entries[0],en) + '#diary-judge';
  const margin = entries[3] + '?v=1&sample=cola-rice&adoption=0.25&discount=0.12' + (en?'&lang=en':'');
  const archive='/llm-output-eval/runs/' + (en?'?lang=en':'');
  assert(nav.includes('](' + site + archive + ')'), name + ' needs the archive shortcut');
  const score=JSON.parse(await read('docs/decisions/g18.json'));
  assert.equal(score.axis,'coherence');
  assert.deepEqual(score.runs,[4,1,4]);
  assert.deepEqual(score.overall,[2,1,2]);
  assert(body.includes(score.source),name + ' must cite the frozen report');
  const covers=[...body.matchAll(/(?:srcset|src)="(assets\/g18\/[^"]+\.svg)"/g)].map(m=>m[1]);
  assert.equal(new Set(covers).size,8);
  for (const part of covers) {
    const asset=await read(part);
    assert(asset.includes('G18 / COHERENCE'),part);
    assert.equal(asset.includes('@keyframes'),!part.endsWith('-still.svg'));
  }
  const actions=[diary,task(entries[1],en),margin];
  let previous = -1;
  for (const path of actions) {
    const position=body.indexOf('](' + site + path + ')');
    assert(position > previous, name + ' is missing an ordered task link: ' + path);
    previous = position;
  }
  assert(body.includes('](' + site + task(entries[0],en) + ')'), name + ' lost the opening review');
  assert(body.includes('#L4074-L4295)'), name + ' lost the raw diary record');
  assert(body.includes('<details>') && body.includes('</details>'), name + ' needs the reasoning behind the score');
  assert.equal((body.match(/^### /gm)||[]).length,3);
  // All earlier tasks remain available through both project indexes.
  for (const path of [menu(en), ...entries.map(path => task(path, en))]) {
    assert(catalog.includes('](' + site + path + ')'), indexName + ' is missing a public task: ' + path);
  }
  const projectLinks = [...catalog.matchAll(/^\*\*\[[^\]]+\]\(([^)]+)\)/gm)].map(match => match[1]);
  const statedCount = catalog.match(en ? /(\d+) projects and cases/i : /(\d+)\s*项作品与案例/);
  assert(statedCount, indexName + ' should name its catalog size');
  assert.equal(projectLinks.length, Number(statedCount[1]), indexName + ' count differs from copy');
  const routes=projectLinks.map(href => {
    const url=new URL(href);
    assert.equal(url.origin,site);
    url.searchParams.delete('lang');
    url.searchParams.sort();
    return url.pathname + url.search + url.hash;
  }).sort();
  assert.equal(new Set(routes).size, routes.length, indexName + ' repeats a route');
  if(catalogRoutes)assert.deepEqual(routes,catalogRoutes,'Catalog routes differ between languages');
  else catalogRoutes=routes;
  assert.equal(new Set(projectLinks).size, projectLinks.length, indexName + ' has a duplicate project URL');
  assert(projectLinks.includes(site + '/decision-lab/'), indexName + ' is missing Decision Studio');
  for(const item of ['first-flight/','next-screen/','studio/script/','studio/credits/','demos/filing-eval/','tasteroom/','renovation/','suibianju/','poker-squid-lab/']) {
    const entry = projectLinks.find(href => href.startsWith(site+'/'+item));
    assert(entry, indexName + ' is missing ' + item);
    assert.equal(new URL(entry).searchParams.get('lang'), en ? 'en' : null, entry);
  }
  for(const anchor of ['#f05','#sandbox','#project-fde','#project-research-agent','#project-content','#project-poker-quiz']){
    assert(projectLinks.some(href => new URL(href).hash === anchor), indexName + ' lost ' + anchor);
  }
}

console.log(`Passed: bilingual entry order, email, CVs and two ${catalogRoutes.length}-project catalogs.`);
if (process.argv.includes('--static')) process.exit(0);
const { chromium }=createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined });
try {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  const writes = [];
  await context.route('**/*', route => {
    const method = route.request().method();
    if (['GET', 'HEAD', 'OPTIONS'].includes(method)) return route.continue();
    writes.push(method);
    return route.abort();
  });
  const page = await context.newPage();
  for (const en of [false, true]) {
    await page.goto(site + menu(en));
    assert.equal(await page.locator('#query').inputValue(), 'shawerma chicken wrap');
    // The three visible cards must agree with the query and with the rule order.
    const cards = page.locator('#menus [data-rule]');
    assert.deepEqual(await cards.evaluateAll(nodes => nodes.map(node => node.dataset.rule)),
      ['literal', 'alias', 'wide']);
    const ranks = cards.locator('summary .rank');
    assert.deepEqual(await ranks.allInnerTexts(),
      en ? ['Not found', '#1', '#2'] : ['未召回', '第 1 名', '第 2 名']);
    assert.deepEqual(await ranks.evaluateAll(nodes => nodes.map(node => node.dataset.rank)), ['0', '1', '2']);
    assert.match(await cards.nth(1).locator('summary small').innerText(),
      en ? /Chicken shawarma wrap/i : /鸡肉沙威玛卷/);
    assert.match(await cards.nth(2).locator('summary small').innerText(),
      en ? /Falafel wrap/i : /鹰嘴豆饼卷/);
    await page.selectOption('#mode', 'wide');
    const [download] = await Promise.all([page.waitForEvent('download'), page.click('#export')]);
    const { rows } = JSON.parse(await readFile(await download.path(), 'utf8'));
    assert.equal(rows.length, 18);
    assert.equal(rows.filter(row => row.after.includes(row.expected)).length, 18);
    assert.equal(rows.filter(row => row.after[0] === row.expected).length, 14);
  }

  for(const en of [false,true]){
    // A candidate edition can point to an offline export until the static site is released.
    const archive=process.env.EVAL_ARCHIVE_URL || site + '/llm-output-eval/runs/';
    await page.goto(archive + (en?'?lang=en':''));
    await page.locator('#runs button').first().waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'),en?'en':'zh-CN');
    assert.equal(await page.locator('#examples button').count(),30);
    assert.deepEqual(await page.locator('#runs b').allTextContents(),['4/5','1/5','4/5']);
    await page.locator('#pair').click();
    assert.deepEqual(await page.locator('#runs b').allTextContents(),['1/5','1/5','1/5']);
    await page.goto(site + task(entries[0], en) + '#diary-judge');
    const box=page.locator('#diary-judge');
    await box.getByRole('button',{name:en ? /A different reading of the genre/ : /对材料类型的判断变了/}).click();
    const diaryText=await box.innerText();
    assert.match(diaryText,/4\s*\/\s*5[\s\S]*1\s*\/\s*5[\s\S]*4\s*\/\s*5/);
    await box.getByRole('button',{name:en ? /Ask a reviewer first/ : /先请人确认用途/}).waitFor();
  }

  await page.goto(site + entries[0]);
  await page.getByRole('button', { name: /定位到原文/ }).click();
  const quote = page.locator('mark').filter({ hasText: '他看清了那人胸牌上的' }).first();
  await quote.waitFor({ state: 'visible' });
  assert(await quote.evaluate(el => {
    const rect = el.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < innerHeight;
  }), 'The cited source must be in the viewport');
  assert.match(await page.locator('body').innerText(), /结构完整性\n核对评分档 ↓\n2\/5/);

  await page.goto(site + entries[1]);
  await page.locator('button[data-case="timeout"]').click();
  await page.locator('#finish').click();
  const verdict = page.locator('#verdict');
  await verdict.waitFor();
  assert.equal(await verdict.locator('.recap-card').count(), 2);
  assert.match(await verdict.innerText(), /条跟进记录/);
  assert.match(await verdict.innerText(), /程序案例/);

  await page.goto(site + entries[2]);
  const source = page.locator('#sources');
  await source.getByText(/14/).first().waitFor();
  const settings = page.locator('#conditionSettings');
  if (!await settings.evaluate(el => el.open)) await settings.locator('summary').click();
  await page.locator('#date').fill('2026-06-30');
  await page.locator('#date').press('Tab');
  await page.locator('#stale').waitFor();
  await page.locator('#staleRerun').click();
  await source.getByText(/30/).first().waitFor();
  assert.match(await page.locator('#runScope').innerText(), /2026-06-30/);

  await page.goto(site + entries[4]);
  await page.getByRole('heading', { name: '暂不全量，仍有条件待核对', exact: true }).waitFor();
  assert(await page.getByText(/p = 0.0492/).first().isVisible());
  assert(await page.getByLabel(/预设最低业务提升/).isVisible());
  const guardrail = page.getByLabel(/留存、退款、投诉与成本护栏/);
  await guardrail.selectOption('fail');
  assert.equal(await guardrail.inputValue(), 'fail');

  for(const en of [false,true]){
    await page.goto(site + task(entries[3],en));
    const receipt = page.locator('.trial-receipt');
    assert.equal(await receipt.locator('#receipt-adoption').inputValue(), '12');
    assert.equal(await receipt.locator('#receipt-discount').inputValue(), '12');
    for(const [percent, margin] of [[6, '+¥13.44'],[8, '−¥7.54']]){
      await receipt.getByRole('button',{name:(en?'Discount ':'折扣 ')+percent+'%',exact:true}).click();
      await receipt.locator('[data-receipt-net]').filter({hasText:margin}).waitFor();
      assert.equal(await receipt.locator('[data-receipt-net]').innerText(),margin);
      assert.equal(await receipt.locator('#receipt-adoption').inputValue(),'12');
    }
    await page.goto(site + entries[3] + '?v=1&sample=cola-rice&adoption=0.25&discount=0.12' + (en?'&lang=en':''));
    await receipt.locator('[data-receipt-net]').filter({hasText:'+¥0.44'}).waitFor();
    await receipt.locator('.receipt-stress button').click();
    assert.equal(await receipt.locator('[data-after-cent]').innerText(),'−¥0.56');
  }
  assert.deepEqual(writes, []);
  console.log('Passed: menu rankings, 30-text archive, diary replay, quote review, lost-response replay, date-scoped retrieval, rollout guardrails and discount ledger.');
} finally {
  await browser.close();
}
