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
  const actions=[entries[1],entries[0],entries[3]].map(path=>task(path,en));
  for (const part of [nav,body]) {
    let previous = -1;
    for(const path of actions) {
      const position=part.indexOf('](' + site + path + ')');
      assert(position > previous, name + ' is missing an ordered task link: ' + path);
      previous = position;
    }
  }
  assert.equal((body.match(/^### /gm)||[]).length,3);
  // All earlier tasks remain available through both project indexes.
  for (const path of [menu(en), ...entries.map(path => task(path, en))]) {
    assert(catalog.includes('](' + site + path + ')'), indexName + ' is missing a public task: ' + path);
  }
  const projectLinks = [...catalog.matchAll(/^\*\*\[[^\]]+\]\(([^)]+)\)/gm)].map(match => match[1]);
  assert.equal(projectLinks.length, 23, indexName + ' catalog size changed');
  assert.equal(new Set(projectLinks).size, projectLinks.length, indexName + ' has a duplicate project URL');
  assert(projectLinks.includes(site + '/decision-lab/'), indexName + ' is missing Decision Studio');
  for(const item of ['studio/script/','studio/credits/','demos/filing-eval/','tasteroom/','renovation/','suibianju/','poker-squid-lab/']) {
    const entry = projectLinks.find(href => href.startsWith(site+'/'+item));
    assert(entry, indexName + ' is missing ' + item);
    assert.equal(new URL(entry).searchParams.get('lang'), en ? 'en' : null, entry);
  }
  for(const anchor of ['#f05','#sandbox','#project-fde','#project-research-agent','#project-content','#project-poker-quiz']){
    assert(projectLinks.some(href => new URL(href).hash === anchor), indexName + ' lost ' + anchor);
  }
}

console.log('Passed: bilingual entry order, email, CVs and two 23-project catalogs.');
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

  await page.goto(site + entries[3]);
  const discount = page.getByRole('spinbutton', { name: '套餐折扣率数值' });
  assert.equal(Number(await discount.inputValue()), 12, 'Start from the built-in discount');
  for (const [percent, margin] of [[6, '13.44'], [8, '-7.54']]) {
    await discount.fill(String(percent));
    await discount.press('Tab');
    const result = page.getByText('当前草稿 · 增量毛利', { exact: true }).locator('..');
    await result.getByText('¥' + margin, { exact: true }).waitFor();
  }
  assert.deepEqual(writes, []);
  console.log('Passed: menu rankings, quote review, lost-response replay, date-scoped retrieval, rollout guardrails and discount ledger.');
} finally {
  await browser.close();
}
