// Run: node tests/i18n.test.js
// Checks: identical keys in kk/ru/en, no empty text, every data-i18n key exists, UTF-8/lang declared,
// themes defined for each language, no placeholders or private data patterns left.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'translations.js'), 'utf8') + ';this.I18N=I18N;this.CONTACT=CONTACT;', ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
let fail = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
const keys = o => Object.keys(o).sort().join();
const L = ['ru', 'kk', 'en'];

ok(L.every(l => keys(ctx.I18N[l]) === keys(ctx.I18N.en)), 'T01 same keys in ru/kk/en');
for (const l of L) {
  const empty = Object.entries(ctx.I18N[l]).filter(([k, v]) => v === '' || v === undefined);
  ok(empty.length === 0, `T02 no empty values (${l})`);
  ['subjects', 'skills', 'certs', 'projects'].forEach(k =>
    ok(ctx.I18N[l][k].length === ctx.I18N.en[k].length, `T03 list "${k}" same length (${l})`));
}
const used = [...html.matchAll(/data-i18n(?:-aria|-alt)?="([^"]+)"/g)].map(m => m[1]);
ok(used.every(k => k in ctx.I18N.en), 'T04 every data-i18n key exists');
ok(/<meta charset="UTF-8">/.test(html) && /<html lang="[a-z]{2}"/.test(html), 'T05 UTF-8 and lang declared');
ok(L.every(l => css.includes(`html[data-theme="${l}"]`)), 'T06 background theme for each language');
ok(/Қ|ғ|ә|ү|ұ|і|ө|ң|һ/.test(JSON.stringify(ctx.I18N.kk)), 'T07 Kazakh-specific letters present');
const all = JSON.stringify(ctx.I18N);
ok(!/\[[^\]\[]{2,40}\]/.test(all), 'T09 no [placeholders] left');
ok(!/\+?\d[\d\s()-]{9,}\d/.test(all), 'T10 no phone-number-like strings');
ok(!/(пароль|password|api[_-]?key|secret)/i.test(all + html), 'T11 no secrets-like words');
ok(/<img[^>]+alt=/.test(html) && /data-i18n-alt/.test(html), 'T12 photo has translated alt text');
ok(fs.existsSync(path.join(root, 'photo.jpg')), 'T13 photo.jpg exists (add your photo!)');
console.log(ctx.CONTACT.email ? 'INFO email set' : 'INFO CONTACT.email is empty -> mail button hidden');
process.exit(fail ? 1 : 0);
