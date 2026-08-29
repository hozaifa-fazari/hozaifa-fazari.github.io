const fs = require('fs'), path = require('path');
const root = process.cwd();
const pages = [];
(function walk(d){
  for (const e of fs.readdirSync(d, {withFileTypes:true})){
    if (e.name === '.git' || e.name === 'assets') continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) pages.push(p);
  }
})(root);

let bad = 0, checked = 0;
const report = [];
const BANNED = ['passionate','innovative','cutting-edge','seamless','synergy','game-changing','affordable','competitive rates'];

for (const p of pages){
  const rel = path.relative(root, p).split(path.sep).join('/');
  const html = fs.readFileSync(p, 'utf8');
  const dir = path.dirname(p);
  const issues = [];

  // strip HTML comments: reserved (unpublished) blocks must not be audited as live
  const live = html.replace(/<!--[\s\S]*?-->/g, '');

  const refs = [...live.matchAll(/(?:href|src|poster|data-mp4|data-webm)="([^"]+)"/g)].map(m => m[1]);
  for (const r of refs){
    if (/^(https?:|mailto:|tel:|data:|#)/.test(r)) continue;
    checked++;
    let target = r.startsWith('/') ? path.join(root, r.slice(1)) : path.resolve(dir, r);
    if (r.endsWith('/')) target = path.join(target, 'index.html');
    if (!fs.existsSync(target)){ issues.push('MISSING: ' + r); bad++; }
  }

  // A page marked noindex is not a search result: canonical and OG cards
  // do not apply to it. The 404 and the PDF print source are both in that class.
  const indexed = !/name="robots"\s+content="[^"]*noindex/.test(live) && rel !== '404.html';

  if (indexed && !/rel="canonical"/.test(live)) issues.push('no canonical');
  if (!/fonts\.gstatic\.com/.test(live)) issues.push('no gstatic preconnect');
  if (!/display=swap/.test(live)) issues.push('no font-display swap');
  if (indexed && !/og:image/.test(live)) issues.push('no og:image');

  const h1 = (live.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) issues.push('h1 count ' + h1);

  const text = live.replace(/<script[\s\S]*?<\/script>/g, ' ')
                   .replace(/<style[\s\S]*?<\/style>/g, ' ')
                   .replace(/<[^>]+>/g, ' ').toLowerCase();
  for (const b of BANNED) if (text.includes(b)) issues.push('BANNED WORD: ' + b);

  // images must carry alt
  const imgs = [...live.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  const noAlt = imgs.filter(t => !/\balt=/.test(t)).length;
  if (noAlt) issues.push(noAlt + ' img without alt');

  report.push([rel, issues]);
}

console.log('pages: ' + pages.length + '   local refs checked: ' + checked + '   broken: ' + bad + '\n');
for (const [rel, iss] of report){
  console.log((iss.length ? 'FAIL  ' : 'ok    ') + rel + (iss.length ? '\n        ' + iss.join('\n        ') : ''));
}
