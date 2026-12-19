import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const window = {};
vm.runInNewContext(readFileSync('data.js','utf8'), {window});
const {profile,news,site} = window.SITE_DATA;
const html = readFileSync('index.html','utf8');
assert(html.includes(site.title));
for(const item of [profile.intro,...news.map(n=>n.text)]) assert(item.en && item.zh);
for(const n of news) {
  assert.match(n.date,/^\d{4}-\d{2}(-\d{2})?$/);
  if(n.url) assert.equal(new URL(n.url).protocol,'https:');
}
for(const [,file] of html.matchAll(/<script[^>]* src="([^"]+)"/g)) new vm.Script(readFileSync(file,'utf8'));
console.log('Homepage data and scripts OK');
