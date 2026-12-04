// Przygotowuje media propozycji: prawdziwe zdjęcia i kadry z filmów z folderu od Marcina
// oraz prawdziwe materiały, które już są w repo strony. Wynik: public/media/*.webp i src/tresc/media-wymiary.json.
// Użycie: node scripts/media.mjs  (wymaga ffmpeg; folder źródłowy nie trafia do repo)
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir, tmpdir } from 'node:os';

const ZRODLO = process.env.ZRODLO || join(homedir(), 'Downloads/OneDrive_1_3.12.2026/EFFIMAT/Visual_Assets');
const REPO = process.env.REPO || join(process.cwd(), '../aurema-www/public/media/2026/12');
const CEL = 'public/media';
mkdirSync(CEL, { recursive: true });
const D = 'Effimat 26.01.07 portrætter og miljø billeder dag ';

// [klucz, plik w folderze źródłowym]
const ZDJECIA = [
  ['effimat-linia', 'Effimat/Pictures/Effimat_3maskiner.png'],
  ['effimat4-okno', `Effimat/Pictures/Effimat_4/${D}11156 b.jpg`],
  ['effimat4-okno-bok', `Effimat/Pictures/Effimat_4/${D}11168_b.jpg`],
  ['classic-hala', 'E-Classic/Pictures/E-Classic.jpg'],
  ['classic-okno', `E-Classic/Pictures/${D}11130.jpg`],
  ['classic-ekran', `E-Classic/Pictures/${D}11133.jpg`],
  ['classic-polki', `E-Classic/Pictures/${D}11138.jpg`],
  ['classic-wnetrze', `E-Classic/Pictures/${D}11143.jpg`],
  ['classic-bryla', `E-Classic/Pictures/${D}11147.jpg`],
  ['czesci-pojemniki', `E-Classic/Pictures/${D}11274.jpg`],
  ['szafa-sterownicza', `E-Classic/Pictures/${D}11283.jpg`],
  ['porter-lozko', 'E-Porter/MWB ved Porter.png'],
  ['pojemnik-przegrody', 'Effimat/Pictures/DJI_20241112095532_0003_D.JPG'],
  ['effimat-wieza', `Effimat/Pictures/${D}11166.jpg`],
  ['przenosnik-luk', `Effimat/Pictures/${D}11175.jpg`],
  ['effimat-wnetrze', `Effimat/Pictures/${D}11191.jpg`],
  ['dwie-osoby-classic', 'Effimat/Pictures/Effimat+classic+2mennesker.png'],
  ['effimat-przenosnik', 'Effimat/Pictures/Effimats_Halbyg.png'],
  ['pojemnik-okno', 'Effimat/Pictures/inde.JPG'],
  ['siedziba-effimat', 'Headquarter/EFFIMAT bygning.jpeg'],
  ['siedziba-slonce', 'Headquarter/EFFIMAT front.jpeg'],
  ['montaz-effimat', 'Production/Employee_working.png'],
];
// [klucz, film, sekunda]
const KADRY = [
  ['amr-odbior', 'Effimat/Video/Effimat_Stavanger.mp4', 2],
  ['operator-effimat4', 'Effimat/Video/EFFIMAT 4 medarbejder (169).mp4', 19],
  ['operator-wozek', 'Effimat/Video/EFFIMAT 4 medarbejder (169).mp4', 33],
  ['wieza-od-srodka', 'Effimat/Video/Effimat indefra (NY).mp4', 1],
  ['wieza-effimat4', 'Effimat/Video/Indeni Effimat 4.MP4', 4],
  ['przenosnik-brama', 'Branding_Videos/Effimat with Conveyor & Infeed from the back.mp4', 13],
  ['przenosnik-rolki', 'Branding_Videos/Effimat with Conveyor & Infeed from the back.mp4', 21],
  ['pojemniki-rzad', 'Branding_Videos/Effimat with Conveyor & Infeed from the back.mp4', 29],
  ['roboty-kompletacja', 'Branding_Videos/EFFIMAT Automated Powered by CBRE Intego - Grocery.mp4', 27],
  ['montaz-okablowanie', 'Production/Working in the production.MP4', 2],
  ['montaz-serwis', 'Production/Working on an Effimat solution.MP4', 3],
  ['classic-operator', 'E-Classic/Video/EClassic.mp4', 2],
  ['classic-taca', 'E-Classic/Video/EClassic.mp4', 17],
  ['hybryda', 'Hybrid solution/Hybrid løsning (2).mp4', 6],
  ['effimat4-z-gory', 'Hybrid solution/Hybrid løsning (2).mp4', 13],
];

const wymiary = {};
async function zapisz(klucz, wejscie) {
  const baza = sharp(wejscie, { limitInputPixels: false }).rotate();
  const duzy = await baza.clone().resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(CEL, `${klucz}.webp`));
  await baza.clone().resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(join(CEL, `${klucz}-900.webp`));
  wymiary[klucz] = { w: duzy.width, h: duzy.height };
  console.log(klucz, duzy.width, duzy.height, Math.round(duzy.size / 1024) + ' KB');
}

for (const [klucz, plik] of ZDJECIA) await zapisz(klucz, join(ZRODLO, plik));
for (const [klucz, film, t] of KADRY) {
  const tmp = join(tmpdir(), `kadr-${klucz}.png`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(t), '-i', join(ZRODLO, film), '-frames:v', '1', tmp]);
  await zapisz(klucz, tmp);
}
// Prawdziwe materiały z repo strony (kadry z filmów, pętle, broszury, logotypy): kopia bez zmian
for (const nazwa of readdirSync(REPO)) {
  if (/-\d+x\d+\.(webp|png)$/.test(nazwa)) continue;
  copyFileSync(join(REPO, nazwa), join(CEL, nazwa));
  if (/\.(webp|png)$/.test(nazwa) && !nazwa.startsWith('logo-')) {
    const m = await sharp(join(REPO, nazwa)).metadata();
    wymiary[nazwa.replace(/\.(webp|png)$/, '')] = { w: m.width, h: m.height };
  }
}
writeFileSync('src/tresc/media-wymiary.json', JSON.stringify(wymiary, null, 1));
console.log('gotowe', Object.keys(wymiary).length);
