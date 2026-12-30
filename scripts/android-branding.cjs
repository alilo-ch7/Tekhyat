const fs = require('fs');
const path = 'app/src/main/assets/game/assets/index-BKADp_PW.js';

if (!fs.existsSync(path)) {
  throw new Error('Android game copy not found: ' + path);
}

let source = fs.readFileSync(path, 'utf8');

const replacements = [
  [
    '/*! © 2026 TEKHYAT N11. All rights reserved. Third-party parts belong to their authors: see Crédits. */',
    '/*! KHAYAT HNA | خيط هنا. Android edition by alilo.ch7. Based on the original TEKHYAT N11 project. Original and third-party rights remain with their respective owners; see Crédits. */',
    1
  ],
  [
    'TEKHYAT <b>N11</b>',
    'KHAYAT <b>HNA</b>',
    1
  ],
  [
    '<b>TEKHYAT <span>N11</span></b><div lang="ar" dir="rtl" style="text-align:left">تخياط · الصابلات</div>',
    '<b>KHAYAT <span>HNA</span></b><div lang="ar" dir="rtl" style="text-align:left">خيط هنا · الصابلات</div>',
    1
  ],
  [
    '<h1>TEKHYAT <span>N11</span></h1><p lang="ar" dir="rtl" style="font-weight:800;font-size:22px">تخياط N11</p>',
    '<h1>KHAYAT <span>HNA</span></h1><p lang="ar" dir="rtl" style="font-weight:800;font-size:22px">خيط هنا</p>',
    1
  ],
  [
    'fillText(`TEKHYAT N11`',
    'fillText(`KHAYAT HNA`',
    2
  ],
  [
    '\nTEKHYAT N11\n',
    '\nKHAYAT HNA\n',
    1
  ],
  [
    '`تخياط N11`',
    '`خيط هنا`',
    3
  ],
  [
    'Dix voitures modélisées pour ce jeu : TEKHYAT N11.',
    'Dix voitures modélisées pour l’édition Android de KHAYAT HNA.',
    1
  ]
];

for (const [original, replacement, expected] of replacements) {
  const count = source.split(original).length - 1;

  if (count !== expected) {
    throw new Error(
      `Stopped safely: expected ${expected} occurrence(s), found ${count} for: ${original}`
    );
  }

  source = source.split(original).join(replacement);
  console.log(`OK: ${count} replacement(s)`);
}

fs.writeFileSync(path, source);
console.log('Android branding patch completed.');
