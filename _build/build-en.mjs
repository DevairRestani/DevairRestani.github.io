// Gera en/index.html a partir de index.html (PT) + _build/en.json.
// Uso, na raiz do repositório:  node _build/build-en.mjs
// A pasta _build/ não é publicada pelo GitHub Pages (pastas com "_" são ignoradas).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SITE = "https://devairrestani.github.io";
let s = readFileSync("index.html", "utf8");
const EN = JSON.parse(readFileSync("_build/en.json", "utf8"));

const problems = [];
function rep(from, to, { all = false } = {}) {
  const n = s.split(from).length - 1;
  if (n === 0 || (!all && n > 1)) { problems.push(`"${from.slice(0, 60)}" encontrado ${n}×`); return; }
  s = s.split(from).join(to);
}

// 1. Textos com data-i18n: troca o conteúdo do elemento pela tradução
for (const [key, val] of Object.entries(EN)) {
  const re = new RegExp(`(<(\\w+)\\b[^>]*\\bdata-i18n="${key.replace(/\./g, "\\.")}"[^>]*>)([\\s\\S]*?)(</\\2>)`, "g");
  let hits = 0;
  s = s.replace(re, (_, open, _tag, _inner, close) => { hits++; return open + val + close; });
  if (!hits) problems.push(`chave sem elemento: ${key}`);
}

// 2. <head>: idioma, URL, título, descrição, Open Graph, Twitter
rep('<html lang="pt-BR">', '<html lang="en">');
rep(/<title>[^<]*<\/title>/.exec(s)[0], "<title>Devair Restani — Full Stack Developer | Vue.js, .NET, Azure</title>");
rep(/<meta name="description" content="[^"]*">/.exec(s)[0],
  '<meta name="description" content="Devair Restani, full stack developer since 2019: Vue.js, C#/.NET, Python and Azure. Production projects focused on performance, cost and architecture.">');
rep(`<link rel="canonical" href="${SITE}/">`, `<link rel="canonical" href="${SITE}/en/">`);
rep('<meta property="og:locale" content="pt_BR">\n<meta property="og:locale:alternate" content="en_US">',
    '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="pt_BR">');
rep(`<meta property="og:url" content="${SITE}/">`, `<meta property="og:url" content="${SITE}/en/">`);
rep(/<meta property="og:description" content="[^"]*">/.exec(s)[0],
  '<meta property="og:description" content="Full stack developer since 2019: Vue.js, C#/.NET, Python and Azure. Performance, architecture and product.">');
rep(/<meta property="og:image:alt" content="[^"]*">/.exec(s)[0],
  '<meta property="og:image:alt" content="Devair Restani, Full Stack Developer: Vue.js, C#/.NET, Python and Azure">');
rep(/<meta name="twitter:description" content="[^"]*">/.exec(s)[0],
  '<meta name="twitter:description" content="Full stack developer since 2019: Vue.js, C#/.NET, Python and Azure.">');
rep('title="Resumo em Markdown para agentes de IA"', 'title="Markdown summary for AI agents"');

// 3. Dados estruturados (JSON-LD) em inglês
const ldRe = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/;
const ld = JSON.parse(ldRe.exec(s)[2]);
ld.url = `${SITE}/en/`;
ld.inLanguage = "en";
ld.mainEntity.description = "Full stack developer since 2019: Vue.js, C#/.NET, Python and Azure, focused on performance, cost and architecture.";
ld.mainEntity.knowsAbout = ld.mainEntity.knowsAbout.map(k => ({
  "Desenvolvimento full stack": "Full stack development",
  "Performance web": "Web performance",
  "Arquitetura de software": "Software architecture",
})[k] ?? k);
s = s.replace(ldRe, (_, a, _b, c) => `${a}\n${JSON.stringify(ld, null, 2)}\n${c}`);

// 4. Seletor de idioma: EN passa a ser a página atual
rep('lang="pt-BR" aria-current="page" aria-label="Português">PT</a>', 'lang="pt-BR" aria-label="Português">PT</a>');
rep('lang="en" aria-label="English">EN</a>', 'lang="en" aria-current="page" aria-label="English">EN</a>');

// 5. Textos fixos fora do data-i18n (pré-render da trajetória e das camadas, alt da foto, índices)
rep('alt="Foto de Devair Restani"', 'alt="Photo of Devair Restani"');
rep('<div class="idx">03 · dados</div>', '<div class="idx">03 · data</div>');
rep('<i class="">dados</i>', '<i class="">data</i>', { all: true });
rep('<i class="on">dados</i>', '<i class="on">data</i>', { all: true });
const CAREER_EN = [
  ["Análise e Desenv. de Sistemas", "Systems Analysis &amp; Development"],
  ["estágio · full stack .NET", "internship · full stack .NET"],
  ["dev júnior ·", "junior developer ·"],
  ["dev web júnior", "junior web developer"],
  ["dev web pleno · full stack", "mid-level web developer · full stack"],
  ["–hoje</span>", "–now</span>"],
  ["cinza: períodos anteriores · laranja: atual</div>", "gray: past · orange: current</div>"],
];
const wfRe = /<div class="wf" id="wf"[\s\S]*?<div class="wf-note">[^<]*<\/div><\/div>/;
let wf = wfRe.exec(s)[0];
for (const [pt, en] of CAREER_EN) {
  if (!wf.includes(pt)) problems.push(`trajetória: "${pt}" não encontrado`);
  wf = wf.split(pt).join(en);
}
s = s.replace(wfRe, wf);

if (problems.length) { console.error("Falhou:\n- " + problems.join("\n- ")); process.exit(1); }
mkdirSync("en", { recursive: true });
writeFileSync("en/index.html", s.replace("<!doctype html>", "<!doctype html>\n<!-- Gerado por _build/build-en.mjs a partir de index.html. Não edite à mão. -->"));
console.log(`en/index.html gerado (${Object.keys(EN).length} textos traduzidos)`);
