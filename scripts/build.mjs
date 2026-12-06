#!/usr/bin/env node
/**
 * 由 data/*.json 產生 stations/、roles/、RESOURCES.md、CREATORS.md、PRODUCTS.md，
 * 並代換 README.md 裡 <!-- BEGIN:x --> 與 <!-- END:x --> 之間的區塊。
 *
 * 產生的檔案開頭有「自動產生」註記，NEVER 手改，改 data/ 後重跑：
 *   node scripts/build.mjs
 * 加 --check 只比對不寫入（CI 用），有差異或資料有誤時以非零狀態結束。
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync } from "node:fs";

const CHECK = process.argv.includes("--check");
const root = new URL("../", import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, root), "utf8"));

const { stations: STATIONS, roles: ROLES } = read("data/curated.json");
const creators = read("data/creators.json");
const resources = read("data/resources.json");

const GEN = "<!-- 本檔由 scripts/build.mjs 自動產生，請改 data/ 後重跑，不要手改 -->";
const REPO = "https://github.com/iamvista/awesome-ai-learning-tw";

const TYPE = {
  site: "入口頁",
  tool: "免費工具",
  "free-course": "免費課程",
  article: "文章",
  video: "影片",
  channel: "頻道",
  newsletter: "電子報",
  template: "模板",
  "open-source": "開源專案",
  deck: "簡報",
  book: "書",
  handbook: "手冊",
  "paid-course": "付費課程",
};
// 站內各段的排列順序：先能直接動手的，再到讀的
const FREE_ORDER = ["tool", "free-course", "template", "open-source", "video", "deck", "article", "channel", "newsletter", "site"];

// ---------- 資料檢查 ----------
const errors = [];
const byKey = (arr, k) => Object.fromEntries(arr.map((x) => [x[k], x]));
const ST = byKey(STATIONS, "no");
const RO = byKey(ROLES, "slug");
const CR = byKey(creators, "slug");
const seen = new Set();
for (const r of resources) {
  const at = `resources.json「${r.id}」`;
  if (seen.has(r.id)) errors.push(`${at}：期望 id 唯一，實際重複`);
  seen.add(r.id);
  if (!TYPE[r.type]) errors.push(`${at}：期望 type 為 ${Object.keys(TYPE).join("/")}，實際「${r.type}」`);
  if (!CR[r.creator]) errors.push(`${at}：期望 creator 存在於 creators.json，實際「${r.creator}」`);
  if (!/^https:\/\//.test(r.url)) errors.push(`${at}：期望 https 完整網址，實際「${r.url}」`);
  if (!r.stations?.length || r.stations.some((s) => !ST[s])) errors.push(`${at}：期望 stations 為 00 到 09，實際 ${JSON.stringify(r.stations)}`);
  if (r.roles?.some((s) => !RO[s])) errors.push(`${at}：期望 roles 為 ${Object.keys(RO).join("/")}，實際 ${JSON.stringify(r.roles)}`);
  if (typeof r.free !== "boolean") errors.push(`${at}：期望 free 為 true 或 false`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

// ---------- 共用 ----------
const free = resources.filter((r) => r.free);
const paid = resources.filter((r) => !r.free);
const sortRes = (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title, "zh-Hant");
const fileOf = (s) => `stations/${s.no}-${s.slug}.md`;
const stLink = (no, base = "") => `[第 ${no} 站｜${ST[no].title}](${base}${fileOf(ST[no])})`;
const by = (r) => (creators.length > 1 ? `｜${CR[r.creator].name}` : "");
const item = (r) => `- [${r.title}](${r.url})：${r.desc}${r.featured ? "　⭐" : ""}${by(r)}`;
const groupByType = (list, order) =>
  order
    .map((t) => [t, list.filter((r) => r.type === t).sort(sortRes)])
    .filter(([, l]) => l.length);

const out = new Map();
const emit = (path, body) => out.set(path, `${GEN}\n\n${body.trim()}\n`);

// ---------- stations/ ----------
for (const s of STATIONS) {
  const inSt = (r) => r.stations.includes(s.no);
  const f = free.filter(inSt);
  const p = paid.filter(inSt).sort(sortRes);
  const idx = STATIONS.indexOf(s);
  const prev = STATIONS[idx - 1];
  const next = STATIONS[idx + 1];
  const nav = [prev && `← ${stLink(prev.no, "../")}`, `[回到總覽](../README.md)`, next && `${stLink(next.no, "../")} →`].filter(Boolean).join("｜");
  let body = `# 第 ${s.no} 站｜${s.title}

${nav}

**這一站解決什麼**：${s.solves}

**走完這一站**：${s.outcome}

> ${s.reminder}
`;
  for (const [t, l] of groupByType(f, FREE_ORDER)) body += `\n## ${TYPE[t]}\n\n${l.map(item).join("\n")}\n`;
  if (!f.length) body += `\n這一站的資源還在整理中，歡迎[推薦資源](../CONTRIBUTING.md)。\n`;
  if (p.length) {
    body += `\n## 付費延伸（作者自製）\n\n以下是收錄作者自己的付費課程與手冊，列出來方便想深入的人，不是這一站的必要條件。\n\n${p.map(item).join("\n")}\n`;
  }
  body += `\n---\n\n${nav}\n`;
  emit(fileOf(s), body);
}

// ---------- roles/ ----------
for (const r of ROLES) {
  let body = `# ${r.title}

[回到總覽](../README.md)

${r.intro}

建議路線：${r.path.map((no) => `第 ${no} 站`).join(" → ")}
`;
  if (r.seeAlso) body += `\n> 延伸閱讀：[${r.seeAlso.title}](${r.seeAlso.url})\n`;
  for (const no of r.path) {
    const picks = free
      .filter((x) => x.stations.includes(no) && (x.roles ?? []).includes(r.slug))
      .sort(sortRes)
      .slice(0, 6);
    body += `\n## ${stLink(no, "../")}\n\n`;
    body += picks.length ? `${picks.map(item).join("\n")}\n` : `這一站還沒有專為${r.title}挑選的資源，先看[整站清單](../${fileOf(ST[no])})。\n`;
  }
  emit(`roles/${r.slug}.md`, body);
}

// ---------- RESOURCES.md ----------
{
  let body = `# 免費資源總表

[回到總覽](README.md)

共 ${free.length} 項，依類型排列。⭐ 是各類型裡建議先看的項目。付費課程與手冊另列在 [PRODUCTS.md](PRODUCTS.md)。
`;
  for (const [t, l] of groupByType(free, FREE_ORDER)) {
    body += `\n## ${TYPE[t]}（${l.length}）\n\n| 資源 | 說明 | 站別 |\n|---|---|---|\n`;
    body += l.map((r) => `| [${r.title}](${r.url})${r.featured ? " ⭐" : ""} | ${r.desc} | ${r.stations.map((no) => `[${no}](${fileOf(ST[no])})`).join("、")} |`).join("\n") + "\n";
  }
  emit("RESOURCES.md", body);
}

// ---------- CREATORS.md ----------
{
  let body = `# 收錄作者

[回到總覽](README.md)

這份地圖以資源為主，作者是資源的出處。每位作者的資料由作者本人確認，收錄標準見 [CONTRIBUTING.md](CONTRIBUTING.md)。
`;
  for (const c of creators) {
    const n = resources.filter((r) => r.creator === c.slug);
    body += `\n## ${c.name}${c.brand ? `（${c.brand}）` : ""}\n\n${c.intro}\n\n- **適合**：${c.audience}\n- **收錄**：${n.filter((r) => r.free).length} 項免費資源、${n.filter((r) => !r.free).length} 項付費延伸\n`;
    if (c.sites?.length) {
      body += `\n### 網站\n\n| 網站 | 內容 | 適合 |\n|---|---|---|\n${c.sites.map((s) => `| [${s.name}](${s.url}) | ${s.desc} | ${s.audience} |`).join("\n")}\n`;
    }
    if (c.channels?.length) body += `\n### 頻道\n\n${c.channels.map((h) => `- [${h.label}](${h.url})`).join("\n")}\n`;
  }
  emit("CREATORS.md", body);
}

// ---------- PRODUCTS.md ----------
{
  let body = `# 付費延伸（作者自製）

[回到總覽](README.md)

**利益揭露**：以下是收錄作者自己的付費課程、手冊與書，由作者本人提供，不是這份地圖的推薦排名。地圖裡的每一站都可以只靠免費資源走完。
`;
  for (const c of creators) {
    const l = paid.filter((r) => r.creator === c.slug);
    if (!l.length) continue;
    body += `\n## ${c.name}\n`;
    for (const [t, g] of groupByType(l, ["paid-course", "handbook", "book"])) body += `\n### ${TYPE[t]}\n\n${g.map(item).join("\n")}\n`;
  }
  emit("PRODUCTS.md", body);
}

// ---------- README 區塊 ----------
const blocks = {
  stats: `${STATIONS.length} 站學習路線｜${free.length} 項免費資源｜${paid.length} 項付費延伸｜${creators.length} 位作者`,
  tasks: `| 你現在…… | 從這一站開始 |\n|---|---|\n${STATIONS.map((s) => `| ${s.symptom} | ${stLink(s.no)} |`).join("\n")}`,
  roles: ROLES.map((r) => `- **[${r.title}](roles/${r.slug}.md)**：${r.intro}`).join("\n"),
  featured: free
    .filter((r) => r.featured)
    .sort(sortRes)
    .slice(0, 10)
    .map(item)
    .join("\n"),
  creators: creators.map((c) => `- **${c.name}**${c.brand ? `（${c.brand}）` : ""}：${c.intro}`).join("\n"),
};
let readme = readFileSync(new URL("README.md", root), "utf8");
for (const [k, v] of Object.entries(blocks)) {
  const re = new RegExp(`(<!-- BEGIN:${k} -->)[\\s\\S]*?(<!-- END:${k} -->)`);
  if (!re.test(readme)) errors.push(`README.md：期望有 <!-- BEGIN:${k} --> 區塊，實際找不到`);
  readme = readme.replace(re, (_, a, b) => `${a}\n${v}\n${b}`);
}
out.set("README.md", readme);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

// ---------- 寫入或比對 ----------
// 站別或身分改名後，舊的產生檔要清掉
for (const dir of ["stations", "roles"]) {
  for (const f of readdirSync(new URL(`${dir}/`, root))) {
    const p = `${dir}/${f}`;
    if (!out.has(p)) (CHECK ? errors.push(`${p}：期望不存在（已無對應資料），實際仍在`) : unlinkSync(new URL(p, root)));
  }
}
let diff = 0;
for (const [p, body] of out) {
  const u = new URL(p, root);
  const cur = existsSync(u) ? readFileSync(u, "utf8") : null;
  if (cur === body) continue;
  diff++;
  if (CHECK) errors.push(`${p}：期望與 data/ 產生結果一致，實際不同，請跑 node scripts/build.mjs`);
  else writeFileSync(u, body);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(CHECK ? `產生檔一致（${out.size} 個檔案）` : `已產生 ${out.size} 個檔案，${diff} 個有變動`);
