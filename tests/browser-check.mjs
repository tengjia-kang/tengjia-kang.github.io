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
  await page.click('#next');
  await page.getByText('Rings · 1 / 8').waitFor();
  await page.keyboard.press('ArrowUp');
  await page.getByText('Rings · 2 / 8').waitFor();
  await page.click('#next');
  assert.equal(await page.textContent('#next'),'Resume');
  await page.setViewportSize({width:360,height:760});
  await page.tap('#next');
  await page.tap('#down');
  await page.tap('#down');
  await page.getByText('Rings · 3 / 8').waitFor();
  await page.click('#theme');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
