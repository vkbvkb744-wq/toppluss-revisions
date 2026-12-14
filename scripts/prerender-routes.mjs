// Runs after `vite build`. Writes dist/<route>/index.html for each public route,
// with its own canonical, og:url, title and description already in the raw HTML,
// so Google sees the correct canonical without needing to run JavaScript.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const BASE = "https://topplussrevisions.com";
const routes = [
  {
    path: "/browse",
    title: "Browse KCSE & CBC Notes, Past Papers, Marking Schemes | Toppluss Revisions",
    desc: "Browse and search KCSE and CBC revision notes, past papers, marking schemes and mock exams for Form 1-4 and Grade 1-12 in Kenya.",
  },
];

const html = readFileSync("dist/index.html", "utf8");

for (const r of routes) {
  const url = BASE + r.path;
  let out = html
    .replace(/<link rel="canonical"[^>]*>\s*/i, "")
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${r.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/i, `$1${r.desc}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/i, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/i, `$1${r.title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/i, `$1${r.desc}$2`)
    .replace("</title>", `</title>\n    <link rel="canonical" href="${url}" />`);
  mkdirSync("dist" + r.path, { recursive: true });
  writeFileSync(`dist${r.path}/index.html`, out);
  console.log("prerendered", r.path);
}
