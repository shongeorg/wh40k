# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshots.spec.ts >> 🎨 Visual Regression Tests >> Homepage visual regression
- Location: tests-full\screenshots.spec.ts:166:3

# Error details

```
Error: A snapshot doesn't exist at C:\Users\panKit\Desktop\wh40k\tests-full\screenshots.spec.ts-snapshots\homepage-desktop-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - navigation [ref=e3]:
      - list [ref=e4]:
        - listitem [ref=e5]:
          - link "WH40K" [ref=e6] [cursor=pointer]:
            - /url: /
      - list [ref=e7]:
        - listitem [ref=e8]:
          - link "home" [ref=e9] [cursor=pointer]:
            - /url: /
        - listitem [ref=e10]:
          - link "Imperium" [ref=e11] [cursor=pointer]:
            - /url: /imperium
        - listitem [ref=e12]:
          - link "Chaos" [ref=e13] [cursor=pointer]:
            - /url: /chaos
        - listitem [ref=e14]:
          - link "Xenos" [ref=e15] [cursor=pointer]:
            - /url: /xenos
        - listitem [ref=e16]:
          - link "Primarchs" [ref=e17] [cursor=pointer]:
            - /url: /primarchs
  - main [ref=e18]:
    - heading "Warhammer 40,000" [level=1] [ref=e19]
    - heading "In the grim darkness of the far future, there is only war." [level=2] [ref=e20]
    - list [ref=e21]:
      - listitem [ref=e22]:
        - link "Imperium Imperium The vast empire of humanity, ruled by the God-Emperor on the Golden Throne." [ref=e23] [cursor=pointer]:
          - /url: /imperium
          - img "Imperium" [ref=e24]
          - heading "Imperium" [level=3] [ref=e25]
          - paragraph [ref=e26]: The vast empire of humanity, ruled by the God-Emperor on the Golden Throne.
      - listitem [ref=e27]:
        - link "Chaos Chaos The dark forces of the Ruinous Powers — traitor legions, daemons, and the fallen." [ref=e28] [cursor=pointer]:
          - /url: /chaos
          - img "Chaos" [ref=e29]
          - heading "Chaos" [level=3] [ref=e30]
          - paragraph [ref=e31]: The dark forces of the Ruinous Powers — traitor legions, daemons, and the fallen.
      - listitem [ref=e32]:
        - link "Xenos Xenos The alien threats beyond the Imperium — Orks, Necrons, Tyranids, and more." [ref=e33] [cursor=pointer]:
          - /url: /xenos
          - img "Xenos" [ref=e34]
          - heading "Xenos" [level=3] [ref=e35]
          - paragraph [ref=e36]: The alien threats beyond the Imperium — Orks, Necrons, Tyranids, and more.
  - contentinfo [ref=e37]:
    - generic [ref=e38]:
      - paragraph [ref=e39]: © 2026 WH40K. All rights reserved.
      - paragraph [ref=e40]: Warhammer 40,000
```

# Test source

```ts
  72  |     try {
  73  |       await nav.waitFor({ state: 'visible', timeout: 5000 });
  74  |       const screenshot = await nav.screenshot();
  75  |       expect(screenshot).toBeTruthy();
  76  |       console.log(`📸 Navigation screenshot made (${browserName})`);
  77  |     } catch (e) {
  78  |       console.log(`⚠️ Navigation not found (${browserName})`);
  79  |     }
  80  |   });
  81  | 
  82  |   test('Footer screenshot', async ({ page, baseURL, browserName }) => {
  83  |     await page.setViewportSize({ width: 1920, height: 1080 });
  84  |     await page.goto('/');
  85  |     await page.waitForLoadState('networkidle');
  86  |     
  87  |     const footer = page.locator('footer').first();
  88  |     
  89  |     try {
  90  |       await footer.waitFor({ state: 'visible', timeout: 5000 });
  91  |       const screenshot = await footer.screenshot();
  92  |       expect(screenshot).toBeTruthy();
  93  |       console.log(`📸 Footer screenshot made (${browserName})`);
  94  |     } catch (e) {
  95  |       console.log(`⚠️ Footer not found (${browserName})`);
  96  |     }
  97  |   });
  98  | 
  99  |   test('About page screenshot', async ({ page, baseURL, browserName }) => {
  100 |     await page.setViewportSize({ width: 1920, height: 1080 });
  101 |     await page.goto('/about');
  102 |     await page.waitForLoadState('networkidle');
  103 |     
  104 |     const screenshot = await page.screenshot({ fullPage: true });
  105 |     
  106 |     expect(screenshot).toBeTruthy();
  107 |     console.log(`📸 About page screenshot made (${browserName})`);
  108 |   });
  109 | 
  110 |   test('Login page screenshot', async ({ page, baseURL, browserName }) => {
  111 |     await page.setViewportSize({ width: 1920, height: 1080 });
  112 |     await page.goto('/login');
  113 |     await page.waitForLoadState('networkidle');
  114 |     
  115 |     const screenshot = await page.screenshot({ fullPage: true });
  116 |     
  117 |     expect(screenshot).toBeTruthy();
  118 |     console.log(`📸 Login page screenshot made (${browserName})`);
  119 |   });
  120 | 
  121 |   test('📋 Screenshot Summary Report', async ({ page, baseURL, browserName }) => {
  122 |     console.log('\n' + '='.repeat(60));
  123 |     console.log('📸 SCREENSHOT TEST REPORT');
  124 |     console.log('='.repeat(60));
  125 |     console.log(`📍 Base URL: ${baseURL}`);
  126 |     console.log(`🌐 Browser: ${browserName}`);
  127 |     console.log(`📅 Date: ${new Date().toLocaleString('uk-UA')}`);
  128 |     console.log('='.repeat(60));
  129 |     
  130 |     const viewports = [
  131 |       { name: 'Desktop', width: 1920, height: 1080 },
  132 |       { name: 'Tablet', width: 768, height: 1024 },
  133 |       { name: 'Mobile', width: 375, height: 667 },
  134 |     ];
  135 |     
  136 |     for (const vp of viewports) {
  137 |       await page.setViewportSize({ width: vp.width, height: vp.height });
  138 |       await page.goto('/');
  139 |       await page.waitForLoadState('networkidle');
  140 |       
  141 |       const screenshot = await page.screenshot({ fullPage: false });
  142 |       
  143 |       console.log(`✅ ${vp.name} (${vp.width}x${vp.height}): ${screenshot.length} bytes`);
  144 |     }
  145 |     
  146 |     console.log('\n' + '='.repeat(60));
  147 |     console.log('✅ Screenshot tests completed');
  148 |     console.log('='.repeat(60) + '\n');
  149 |     
  150 |     expect(true).toBeTruthy();
  151 |   });
  152 | });
  153 | 
  154 | /**
  155 |  * 🎨 Visual Regression Tests (порівняння скріншотів)
  156 |  * 
  157 |  * Ці тести зберігають еталонні скріншоти і порівнюють з новими
  158 |  * Для першого запуску - створюються еталони
  159 |  * Для наступних - порівнюються з відхиленнями
  160 |  * 
  161 |  * Для оновлення еталонів: npx playwright test --update-snapshots
  162 |  */
  163 | test.describe('🎨 Visual Regression Tests', () => {
  164 |   test.describe.configure({ timeout: 15000, retries: 0 });
  165 | 
  166 |   test('Homepage visual regression', async ({ page, baseURL }, testInfo) => {
  167 |     await page.setViewportSize({ width: 1920, height: 1080 });
  168 |     await page.goto('/');
  169 |     await page.waitForLoadState('networkidle');
  170 |     
  171 |     // Зберігаємо як еталон або порівнюємо
> 172 |     expect(await page.screenshot()).toMatchSnapshot('homepage-desktop.png', {
      |                                     ^ Error: A snapshot doesn't exist at C:\Users\panKit\Desktop\wh40k\tests-full\screenshots.spec.ts-snapshots\homepage-desktop-win32.png, writing actual.
  173 |       maxDiffPixels: 100 // Допускаємо 100 пікселів відхилень
  174 |     });
  175 |     
  176 |     console.log(`🎨 Homepage visual regression check passed`);
  177 |   });
  178 | 
  179 |   test('Mobile homepage visual regression', async ({ page, baseURL }, testInfo) => {
  180 |     await page.setViewportSize({ width: 375, height: 667 });
  181 |     await page.goto('/');
  182 |     await page.waitForLoadState('networkidle');
  183 |     
  184 |     expect(await page.screenshot()).toMatchSnapshot('homepage-mobile.png', {
  185 |       maxDiffPixels: 100
  186 |     });
  187 |     
  188 |     console.log(`🎨 Mobile homepage visual regression check passed`);
  189 |   });
  190 | });
  191 | 
  192 | /**
  193 |  * 📱 Device-specific Screenshots
  194 |  * 
  195 |  * Скріншоти на емульованих пристроях
  196 |  */
  197 | test.describe('📱 Device Screenshots', () => {
  198 |   test.describe.configure({ timeout: 15000, retries: 0 });
  199 | 
  200 |   test('iPhone 12 screenshot', async ({ page, baseURL, browserName }) => {
  201 |     await page.goto('/');
  202 |     await page.waitForLoadState('networkidle');
  203 |     
  204 |     const screenshot = await page.screenshot({ fullPage: true });
  205 |     
  206 |     expect(screenshot).toBeTruthy();
  207 |     console.log(`📱 iPhone 12 screenshot made (${browserName})`);
  208 |   });
  209 | 
  210 |   test('Pixel 5 screenshot', async ({ page, baseURL, browserName }) => {
  211 |     await page.goto('/');
  212 |     await page.waitForLoadState('networkidle');
  213 |     
  214 |     const screenshot = await page.screenshot({ fullPage: true });
  215 |     
  216 |     expect(screenshot).toBeTruthy();
  217 |     console.log(`📱 Pixel 5 screenshot made (${browserName})`);
  218 |   });
  219 | 
  220 |   test('iPad Pro screenshot', async ({ page, baseURL, browserName }) => {
  221 |     await page.goto('/');
  222 |     await page.waitForLoadState('networkidle');
  223 |     
  224 |     const screenshot = await page.screenshot({ fullPage: true });
  225 |     
  226 |     expect(screenshot).toBeTruthy();
  227 |     console.log(`📱 iPad Pro screenshot made (${browserName})`);
  228 |   });
  229 | });
  230 | 
```