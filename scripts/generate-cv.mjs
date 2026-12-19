// Optional maintenance command: node scripts/generate-cv.mjs
// Reads data.js and prints a static PDF with an installed Chrome/Chromium.
// GitHub Pages serves the resulting file directly; no runtime/build dependency.
import { accessSync, constants, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { delimiter, dirname, join, resolve, sep } from "node:path";
import { homedir, tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(root, "data.js"), "utf8"), sandbox);
const data = sandbox.window.SITE_DATA;
const text = (value) => typeof value === "string" ? value : value?.en || value?.zh || "";
const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const name = text(data.profile.name);

function link(url, label) {
  if (!url) return "";
  const absolute = new URL(url, data.site.url);
  if (!["http:", "https:", "mailto:"].includes(absolute.protocol)) return "";
  return `<a href="${escape(absolute.href)}">${escape(label)}</a>`;
}

function section(title, body) {
  return body ? `<section><h2>${escape(title)}</h2>${body}</section>` : "";
}

const papers = data.publications.filter((paper) => text(paper.title) && Number.isInteger(paper.year) && paper.year > 0)
  .slice().sort((a, b) => b.year - a.year);
const statusLabels = { accepted: "Accepted · to appear", published: "Published", preprint: "Preprint" };
const publicationHTML = papers.map((paper) => {
  const authors = (paper.authors || []).map((author) => author === name ? `<strong>${escape(author)}</strong>` : escape(author)).join(", ");
  const links = paper.links || {};
  const resources = [
    link(links.doi, paper.doi ? `doi: ${paper.doi}` : "DOI"),
    link(links.pdf, "PDF"), link(links.arxiv, "arXiv"), link(links.code, "Code"), link(links.bibtex, "BibTeX")
  ].filter(Boolean).join('<span aria-hidden="true"> · </span>');
  return `<li><h3>${escape(text(paper.title))}</h3>${statusLabels[paper.status] ? `<p class="status">${escape(statusLabels[paper.status])}</p>` : ""}<p class="authors">${authors}</p>
    <p class="venue">${escape(text(paper.venue))}${paper.publisher ? `, ${escape(paper.publisher)}` : ""}.</p>
    <p class="year">${paper.year}</p><p class="resources">${resources}</p></li>`;
}).join("");
const educationHTML = data.education.map((entry) => `<li><div class="entry-heading"><h3>${escape(text(entry.institution))}</h3>
  ${text(entry.period) ? `<span class="entry-date">${escape(text(entry.period))}</span>` : ""}</div><p>${escape(text(entry.role))}</p>
  ${text(entry.details) ? `<p class="meta">${escape(text(entry.details))}</p>` : ""}</li>`).join("");
const researchHTML = data.research.length ? `<p>${data.research.map((entry) => escape(text(entry.title))).join(" · ")}</p>` : "";
const projectsHTML = (data.projects || []).map((entry) => `<li><div class="entry-heading"><h3>${escape(text(entry.title))}</h3>
  ${text(entry.period) ? `<span class="entry-date">${escape(text(entry.period))}</span>` : ""}</div>
  ${text(entry.role) ? `<p class="meta"><strong>${escape(text(entry.role))}</strong></p>` : ""}
  ${text(entry.funding) ? `<p class="meta">${escape(text(entry.funding))}</p>` : ""}
  ${entry.grantNumber ? `<p class="meta">Grant / project no.: ${escape(entry.grantNumber)}</p>` : ""}
  <p class="project-description">${escape(text(entry.description))}</p></li>`).join("");
const awardsHTML = (data.awards || []).slice().sort((a, b) => (b.year || 0) - (a.year || 0))
  .map((entry) => `<li class="entry-heading"><span>${escape(text(entry.title))}</span><span class="entry-date">${escape(entry.year || "")}</span></li>`).join("");
const skillsHTML = (data.skills || []).map((entry) => `<div class="skill-row"><dt>${escape(text(entry.category))}</dt>
  <dd>${escape(entry.items.map((item) => text(item)).join(" · "))}</dd></div>`).join("");
const contacts = [link(data.links.email ? `mailto:${data.links.email}` : "", data.links.email), link(data.links.github, "GitHub")].filter(Boolean).join(" · ");
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${escape(name)} | Curriculum Vitae</title>
<style>
  @page { size: A4; margin: 18mm 19mm; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #2d3b4c; font: 11pt/1.45 Arial, "Noto Sans CJK SC", sans-serif; }
  h1, h2, h3, p { margin: 0; }
  h1 { color: #17365b; font: 28pt/1.2 Georgia, "Noto Serif CJK SC", serif; }
  .alternate { font: 16pt/1.5 "Noto Serif CJK SC", serif; color: #59697c; margin-left: 16px; }
  header { border-bottom: 1px solid #bdc8d6; padding-bottom: 10px; }
  .identity { margin-top: 9px; }
  .profile-link { margin-top: 5px; font-size: 10pt; }
  h2 { color: #17365b; font-size: 13pt; margin-bottom: 6px; break-after: avoid; }
  h3 { color: #17365b; font-size: 11pt; font-weight: 600; }
  section { margin-top: 15px; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { margin-bottom: 9px; break-inside: avoid; }
  .authors, .venue, .resources { margin-top: 3px; font-size: 10pt; }
  .status { margin-top: 3px; font-size: 10pt; font-weight: 600; color: #17365b; }
  .venue { font-style: italic; }
  .year, .meta { font-size: 10pt; margin-top: 3px; color: #59697c; }
  .entry-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; }
  .entry-heading h3 { min-width: 0; }
  .entry-date { white-space: nowrap; font-size: 9.5pt; color: #59697c; }
  .project-description { font-size: 10pt; margin-top: 5px; }
  dl { margin: 0; }
  .skill-row { display: grid; grid-template-columns: 135px 1fr; gap: 14px; margin-bottom: 5px; font-size: 10pt; break-inside: avoid; }
  dt { font-weight: 600; } dd { margin: 0; }
  .resources span { padding: 0 5px; color: #59697c; }
  a { color: #17365b; text-decoration: none; }
  footer { margin-top: 38px; padding-top: 12px; border-top: 1px solid #dfe5ed; font-size: 10pt; color: #59697c; }
</style></head><body>
<header><h1>${escape(name)}<span class="alternate" lang="zh-CN">${escape(data.profile.name.zh)}</span></h1>
  <p class="identity">${escape(text(data.profile.role))}<br>${escape(text(data.profile.institution))}</p>
  ${text(data.profile.location) ? `<p class="meta">${escape(text(data.profile.location))}</p>` : ""}
  <p class="profile-link">${contacts}</p></header>
<main>${section("Research interests", researchHTML)}${section("Education", educationHTML ? `<ul>${educationHTML}</ul>` : "")}
  ${section("Publications", publicationHTML ? `<ul>${publicationHTML}</ul>` : "")}
  ${section("Research experience", projectsHTML ? `<ul>${projectsHTML}</ul>` : "")}
  ${section("Honors & awards", awardsHTML ? `<ul>${awardsHTML}</ul>` : "")}
  ${section("Skills & languages", skillsHTML ? `<dl>${skillsHTML}</dl>` : "")}</main>
<footer>${link(data.site.url, data.site.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</footer>
</body></html>`;

function findChrome() {
  const executables = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"];
  const candidates = [process.env.CV_CHROME_BIN,
    ...executables.flatMap((name) => (process.env.PATH || "").split(delimiter).map((directory) => join(directory, name))),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"];
  const cache = join(homedir(), ".cache", "ms-playwright");
  if (existsSync(cache)) {
    const versions = readdirSync(cache).filter((entry) => /^chromium-\d+$/.test(entry))
      .sort((a, b) => Number(b.split("-")[1]) - Number(a.split("-")[1]));
    for (const version of versions) for (const directory of ["chrome-linux64", "chrome-linux"]) candidates.push(join(cache, version, directory, "chrome"));
  }
  for (const candidate of candidates.filter(Boolean)) {
    try { accessSync(candidate, constants.X_OK); return candidate; } catch (_) { /* Try the next installed browser. */ }
  }
  throw new Error("Install Chrome/Chromium or set CV_CHROME_BIN to its executable path.");
}

const output = resolve(root, data.cv.path);
if (!output.startsWith(root + sep) || !output.endsWith(".pdf")) throw new Error("cv.path must be a local PDF path inside this repository.");
const work = mkdtempSync(join(tmpdir(), "tengjia-cv-"));
try {
  const source = join(work, "cv.html");
  const pdf = join(work, "cv.pdf");
  writeFileSync(source, html);
  const result = spawnSync(findChrome(), ["--headless", "--no-sandbox", "--disable-dev-shm-usage", "--disable-background-networking", "--no-first-run",
    `--user-data-dir=${join(work, "profile")}`, "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, "--virtual-time-budget=1000", pathToFileURL(source).href],
  { encoding: "utf8", timeout: 30000 });
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr.slice(-1000));
  const bytes = readFileSync(pdf);
  if (bytes.subarray(0, 5).toString() !== "%PDF-" || bytes.length < 1000) throw new Error("Chrome did not produce a valid PDF.");
  mkdirSync(dirname(output), { recursive: true });
  copyFileSync(pdf, output);
  console.log(`Generated ${data.cv.path} from data.js (${papers.length} publication${papers.length === 1 ? "" : "s"}).`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
