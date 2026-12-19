import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({args:['--enable-unsafe-swiftshader']});
try {
  const page = await browser.newPage({hasTouch:true});
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  await page.goto(process.argv[2], {waitUntil:'domcontentloaded'});
  await page.waitForSelector('canvas');
  assert.equal(await page.locator('#news div').count(),await page.evaluate(()=>window.SITE_DATA.news.length));
  await page.click('#start');
  await page.waitForFunction(()=>document.querySelector('#score').textContent.includes('1 / 10'));
  await page.keyboard.press('ArrowLeft');
  await page.click('#start');
  assert.equal(await page.locator('#lang').count(), 0);
  assert.doesNotMatch(await page.innerText('body'), /[\u4e00-\u9fff]/u);
  assert.equal(await page.textContent('#start'),'Resume');
  await page.setViewportSize({width:360,height:760});
  await page.tap('#start');
  await page.tap('#right');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
