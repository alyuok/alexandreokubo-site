// Gera carrosséis de Instagram no estilo tweet (1080x1350) a partir de dados.json.
// Uso: node scripts/carrossel/gerar.cjs [slug]   -> PNGs em previa/carrossel/<slug>/
// Cada carrossel recebe, no fim, um slide de CTA fixo. Regras do CFM: CRM e RQE em todos os slides.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const D = __dirname;
const ROOT = path.resolve(D, '../..');
const NM = path.join(ROOT, 'node_modules');
const OUT = path.join(ROOT, 'previa/carrossel');
const so = process.argv[2];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const url = (p) => 'file://' + p;
const css = `
@font-face{font-family:Fr;font-weight:100 900;src:url(${url(NM + '/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2')})}
@font-face{font-family:DM;font-weight:400;src:url(${url(NM + '/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff2')})}
@font-face{font-family:DM;font-weight:700;src:url(${url(NM + '/@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#f5efe6;font-family:DM;color:#343538;display:flex;flex-direction:column;padding:90px 96px 70px}
.top{height:8px;width:120px;background:#cba554;border-radius:4px;margin-bottom:70px}
.card{flex:1;display:flex;flex-direction:column;justify-content:center}
.head{display:flex;align-items:center;gap:26px;margin-bottom:48px}
.head img{width:120px;height:120px;border-radius:50%;border:4px solid #cba554}
.name{font-family:Fr;font-weight:600;font-size:44px}.handle{font-size:32px;color:#5d5e62}
.txt{white-space:pre-wrap;line-height:1.38}
.capa .txt{font-family:Fr;font-weight:600;line-height:1.2}
.foot{display:flex;justify-content:space-between;font-size:26px;color:#5d5e62;border-top:2px solid rgba(52,53,56,.14);padding-top:26px}
.cta{align-items:center;text-align:center}
.cta img{width:300px;height:300px;border-radius:50%;border:6px solid #cba554;margin-bottom:44px}
.cta h2{font-family:Fr;font-weight:600;font-size:62px;line-height:1.15;margin-bottom:18px}
.cta .h{font-size:40px;color:#7a5f27;font-weight:700;margin-bottom:56px}
.cta ul{list-style:none;padding:0;font-size:38px;line-height:1.5;text-align:left;background:#fff;border-left:8px solid #cba554;border-radius:12px;padding:36px 44px}
.cta li b{font-family:Fr;font-weight:600}
`;

const head = `<div class="head"><img src="${url(D + '/avatar.jpg')}"><div><div class="name">Dr. Alexandre Okubo</div><div class="handle">@alexandreokubodermato</div></div></div>`;
const foot = (i, n) => `<div class="foot"><span>Médico dermatologista · CRM-SP 90.743 · RQE 30.051</span><span>${i}/${n}${i < n ? ' ›' : ''}</span></div>`;

function slide(t, i, n) {
  const capa = i === 1;
  const size = capa ? (t.length < 60 ? 82 : 64) : t.length > 230 ? 44 : t.length > 170 ? 48 : 54;
  return `<body class="${capa ? 'capa' : ''}"><div class="top"></div><div class="card">${head}<div class="txt" style="font-size:${size}px">${esc(t)}</div></div>${foot(i, n)}</body>`;
}

function cta(n) {
  return `<body><div class="top"></div><div class="card cta"><img src="${url(D + '/avatar.jpg')}">
<h2>Siga para mais sobre pele, cabelo e unhas</h2><div class="h">@alexandreokubodermato</div>
<ul><li><b>Salve</b> este post para consultar depois</li><li><b>Envie</b> para quem precisa ler</li><li><b>Artigo completo</b>, com as fontes, no link da bio</li></ul>
</div>${foot(n, n)}</body>`;
}

(async () => {
  const dados = JSON.parse(fs.readFileSync(path.join(D, 'dados.json'), 'utf8')).filter((c) => !so || c.slug === so);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const tmp = path.join(D, '.tmp.html');
  for (const c of dados) {
    const dir = path.join(OUT, c.slug);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const n = c.slides.length + 1;
    const corpos = [...c.slides.map((t, k) => slide(t, k + 1, n)), cta(n)];
    for (let k = 0; k < corpos.length; k++) {
      fs.writeFileSync(tmp, `<html><head><meta charset="utf-8"><style>${css}</style></head>${corpos[k]}</html>`);
      await p.goto(url(tmp), { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(dir, String(k + 1).padStart(2, '0') + '.png') });
    }
    if (c.legenda) fs.writeFileSync(path.join(dir, 'legenda.txt'), c.legenda + '\n');
    console.log(c.slug, n, 'slides');
  }
  fs.rmSync(tmp, { force: true });
  await b.close();
})();
