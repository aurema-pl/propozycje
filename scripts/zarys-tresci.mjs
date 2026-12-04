// Pokazuje strukturę treści: strony, sekcje i użyte pola (pomoc przy pisaniu komponentów).
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const d = join(process.cwd(), 'src/tresc/strony');
const opis = (v) => Array.isArray(v) ? `[${v.length}${v[0] && typeof v[0] === 'object' ? ':' + Object.keys(Object.assign({}, ...v)).join(',') : ''}]` : typeof v === 'object' ? `{${Object.keys(v).join(',')}}` : typeof v === 'string' ? (v.length > 28 ? v.slice(0, 28) + '…' : v) : v;
for (const p of readdirSync(d).filter((x) => x.endsWith('.ts'))) {
  const s = (await import(pathToFileURL(join(d, p)).href)).default;
  console.log(`\n## /${s.slug}/  „${s.tytul}”  opis:${s.opis ? s.opis.length : 'BRAK'}  okruszki:${s.okruszki?.length ?? 0}`);
  for (const k of s.sekcje) console.log('  - ' + k.typ + '  ' + Object.entries(k).filter(([n]) => n !== 'typ').map(([n, v]) => `${n}=${opis(v)}`).join('  '));
}
