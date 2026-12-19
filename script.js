const $ = id => document.getElementById(id);
const {profile, links, news} = window.SITE_DATA;
const root = document.documentElement;
let zh = root.lang.startsWith('zh');
const tr = value => zh ? value.zh : value.en;
function save(key, value) {
  try { localStorage.setItem('tk-' + key, value); } catch {}
}
$('photo').onerror = () => $('photo').hidden = true;
$('photo').src = profile.portrait.src;
$('github').href = links.github;
$('email').href = 'mailto:' + links.email;
$('year').textContent = new Date().getFullYear();
function render() {
  root.lang = zh ? 'zh-CN' : 'en';
  root.dataset.ready = '';
  delete root.dataset.languagePending;
  $('lang').textContent = zh ? 'EN' : '中文';
  $('theme').ariaLabel = zh ? '切换明暗模式' : 'Toggle theme';
  $('photo').alt = tr(profile.portrait.alt);
  $('intro').textContent = tr(profile.intro);
  $('email').textContent = zh ? '邮箱 ↗' : 'Email ↗';
  $('newsTitle').textContent = zh ? '动态' : 'News';
  $('news').replaceChildren();
  for (const item of [...news].sort((a,b) => b.date.localeCompare(a.date))) {
    const row = document.createElement('div');
    const date = document.createElement('time');
    date.dateTime = date.textContent = item.date;
    const label = document.createElement(item.url ? 'a' : 'span');
    if (item.url) label.href = item.url;
    label.textContent = tr(item.text);
    row.append(date,label);
    $('news').append(row);
  }
  window.dispatchEvent(new Event('languagechange'));
}
$('lang').onclick = () => { zh = !zh; save('language',zh?'zh':'en'); render(); };
$('theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme',root.dataset.theme);
};
render();
