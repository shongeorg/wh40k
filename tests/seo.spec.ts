import { test, expect } from '@playwright/test';

const pages = [
  { path: '/', title: 'WH40K', desc: 'Warhammer 40,000' },
  { path: '/imperium/', title: 'WH40K — Imperium', desc: 'The Imperium of Man' },
  { path: '/chaos/', title: 'WH40K — Chaos', desc: 'The Forces of Chaos' },
  { path: '/xenos/', title: 'WH40K — Xenos', desc: 'The alien races' },
  { path: '/primarchs/', title: 'WH40K — Primarchs', desc: 'The 20 Primarchs' },
  { path: '/primarchs/I-lion-el-jonson/', title: 'Lion El\'Jonson', desc: 'Primarch of the Dark Angels' },
  { path: '/primarchs/II-unknown/', title: 'II — Unknown', desc: 'The Lost Primarch' },
  { path: '/primarchs/III-fulgrim/', title: 'Fulgrim', desc: 'Primarch of the Emperor\'s Children' },
  { path: '/primarchs/IV-perturabo/', title: 'Perturabo', desc: 'Primarch of the Iron Warriors' },
  { path: '/primarchs/V-jaghatai-khan/', title: 'Jaghatai Khan', desc: 'Primarch of the White Scars' },
  { path: '/primarchs/VI-leman-russ/', title: 'Leman Russ', desc: 'Primarch of the Space Wolves' },
  { path: '/primarchs/VII-rogal-dorn/', title: 'Rogal Dorn', desc: 'Primarch of the Imperial Fists' },
  { path: '/primarchs/VIII-konrad-curze/', title: 'Konrad Curze', desc: 'Primarch of the Night Lords' },
  { path: '/primarchs/IX-sanguinius/', title: 'Sanguinius', desc: 'Primarch of the Blood Angels' },
  { path: '/primarchs/X-ferrus-manus/', title: 'Ferrus Manus', desc: 'Primarch of the Iron Hands' },
  { path: '/primarchs/XI-unknown/', title: 'XI — Unknown', desc: 'The Lost Primarch' },
  { path: '/primarchs/XII-angron/', title: 'Angron', desc: 'Primarch of the World Eaters' },
  { path: '/primarchs/XIII-roboute-guilliman/', title: 'Roboute Guilliman', desc: 'Primarch of the Ultramarines' },
  { path: '/primarchs/XIV-mortarion/', title: 'Mortarion', desc: 'Primarch of the Death Guard' },
  { path: '/primarchs/XV-magnus-the-red/', title: 'Magnus the Red', desc: 'Primarch of the Thousand Sons' },
  { path: '/primarchs/XVI-horus-lupercal/', title: 'Horus Lupercal', desc: 'Primarch of the Luna Wolves' },
  { path: '/primarchs/XVII-lorgar-aurelian/', title: 'Lorgar Aurelian', desc: 'Primarch of the Word Bearers' },
  { path: '/primarchs/XVIII-vulkan/', title: 'Vulkan', desc: 'Primarch of the Salamanders' },
  { path: '/primarchs/XIX-corvus-corax/', title: 'Corvus Corax', desc: 'Primarch of the Raven Guard' },
  { path: '/primarchs/XX-alpharius-omegon/', title: 'Alpharius Omegon', desc: 'Primarch of the Alpha Legion' },
  { path: '/chaos/chaos-daemons/', title: 'Chaos Daemons', desc: 'Chaos Daemons' },
  { path: '/chaos/chaos-space-marines/', title: 'Chaos Space Marines', desc: 'Chaos Space Marines' },
  { path: '/chaos/death-guard/', title: 'Death Guard', desc: 'The Death Guard' },
  { path: '/chaos/emperors-children/', title: 'Emperor\'s Children', desc: 'The Emperor\'s Children' },
  { path: '/chaos/thousand-sons/', title: 'Thousand Sons', desc: 'The Thousand Sons' },
  { path: '/chaos/world-eaters/', title: 'World Eaters', desc: 'The World Eaters' },
  { path: '/imperium/adepta-sororitas/', title: 'WH40K — Adepta Sororitas', desc: 'The Adepta Sororitas' },
  { path: '/imperium/adeptus-custodes/', title: 'WH40K — Adeptus Custodes', desc: 'The Adeptus Custodes' },
  { path: '/imperium/adeptus-mechanicus/', title: 'WH40K — Adeptus Mechanicus', desc: 'The Adeptus Mechanicus' },
  { path: '/imperium/astartes/', title: 'WH40K — Adeptus Astartes', desc: 'The Adeptus Astartes' },
  { path: '/imperium/astra-militarum/', title: 'WH40K — Astra Militarum', desc: 'The Astra Militarum' },
  { path: '/imperium/emperor/', title: 'WH40K — The Emperor', desc: 'The Emperor of Mankind' },
  { path: '/imperium/inquisition/', title: 'WH40K — Inquisition', desc: 'The Inquisition' },
  { path: '/imperium/high-lords-of-terra/', title: 'WH40K — High Lords of Terra', desc: 'The High Lords of Terra' },
  { path: '/imperium/imperial-navy/', title: 'Imperial Navy', desc: 'The Imperial Navy' },
  { path: '/imperium/collegia-titanica/', title: 'Collegia Titanica', desc: 'The Collegia Titanica' },
  { path: '/imperium/adeptus-terra/', title: 'Adeptus Terra', desc: 'The Adeptus Terra' },
  { path: '/imperium/astra-telepathica/', title: 'WH40K — Astra Telepathica', desc: 'The Astra Telepathica' },
  { path: '/imperium/navis-nobilite/', title: 'Navis Nobilite', desc: 'The Navis Nobilite' },
  { path: '/imperium/officio-assassinorum/', title: 'WH40K — Officio Assassinorum', desc: 'The Officio Assassinorum' },
  { path: '/imperium/planetary-governors/', title: 'Planetary Governors', desc: 'Planetary Governors' },
  { path: '/imperium/scribes/', title: 'Scribes', desc: 'The Scribes' },
  { path: '/imperium/servitors/', title: 'Servitors', desc: 'Servitors' },
  { path: '/imperium/sisters-of-silence/', title: 'Sisters of Silence', desc: 'The Sisters of Silence' },
  { path: '/imperium/the-masses/', title: 'The Masses', desc: 'The Masses' },
  { path: '/xenos/aeldari/', title: 'WH40K — Aeldari', desc: 'The Aeldari' },
  { path: '/xenos/drukhari/', title: 'WH40K — Drukhari', desc: 'The Drukhari' },
  { path: '/xenos/genestealer-cults/', title: 'WH40K — Genestealer Cults', desc: 'Genestealer Cults' },
  { path: '/xenos/leagues-of-votann/', title: 'WH40K — Leagues of Votann', desc: 'The Leagues of Votann' },
  { path: '/xenos/necrons/', title: 'WH40K — Necrons', desc: 'The Necrons' },
  { path: '/xenos/orks/', title: 'WH40K — Orks', desc: 'The Orks' },
  { path: '/xenos/tau-empire/', title: 'WH40K — T\'au Empire', desc: 'The T\'au Empire' },
  { path: '/xenos/tyranids/', title: 'WH40K — Tyranids', desc: 'The Tyranids' },
];

for (const page of pages) {
  test(`SEO: ${page.path}`, async ({ page: browserPage }) => {
    await browserPage.goto(page.path, { waitUntil: 'networkidle' });

    const title = await browserPage.title();
    expect(title).toContain(page.title);

    const metaDesc = await browserPage.locator('meta[name="description"]');
    await expect(metaDesc).toHaveAttribute('content', expect.stringContaining(page.desc));

    const ogTitle = await browserPage.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content');

    const ogDesc = await browserPage.locator('meta[property="og:description"]');
    await expect(ogDesc).toHaveAttribute('content', expect.stringContaining(page.desc));

    const ogType = await browserPage.locator('meta[property="og:type"]');
    await expect(ogType).toHaveAttribute('content', 'website');

    const canonical = await browserPage.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href');

    const twitterCard = await browserPage.locator('meta[name="twitter:card"]');
    await expect(twitterCard).toHaveAttribute('content', 'summary_large_image');

    const h1 = await browserPage.locator('h1').first();
    await expect(h1).toBeVisible();
  });
}
