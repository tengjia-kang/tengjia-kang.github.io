const $ = id => document.getElementById(id);
const {profile, links, news} = window.SITE_DATA;
const root = document.documentElement;
$('photo').onerror = () => $('photo').hidden = true;
$('photo').src = profile.portrait.src;
$('github').href = links.github;
$('email').href = 'mailto:' + links.email;
$('year').textContent = new Date().getFullYear();
$('photo').alt = profile.portrait.alt.en;
$('intro').textContent = profile.intro.en;
for (const item of [...news].sort((a,b) => b.date.localeCompare(a.date))) {
  const row = document.createElement('div');
  const date = document.createElement('time');
  date.dateTime = date.textContent = item.date;
  const label = document.createElement(item.url ? 'a' : 'span');
  if (item.url) label.href = item.url;
  label.textContent = item.text.en;
  row.append(date,label);
  $('news').append(row);
}
$('theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('tk-theme', root.dataset.theme); } catch {}
};
