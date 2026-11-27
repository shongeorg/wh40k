import { expect, test } from '@playwright/test';

test('canonical and social URLs are absolute', async ({ page }) => {
	await page.goto('/primarchs/I-lion-el-jonson/');

	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		'href',
		'https://wh40k-tau.vercel.app/primarchs/I-lion-el-jonson/'
	);
	await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
		'content',
		'https://wh40k-tau.vercel.app/og-image.png'
	);
});

test('hero image has intrinsic dimensions and high fetch priority', async ({ page }) => {
	await page.goto('/primarchs/I-lion-el-jonson/');

	const hero = page.locator('img.cover');
	await expect(hero).toHaveAttribute('width', /\d+/);
	await expect(hero).toHaveAttribute('height', /\d+/);
	await expect(hero).toHaveAttribute('fetchpriority', 'high');
	await expect(hero).not.toHaveAttribute('loading', 'lazy');
});

test('mobile drawer supports Escape and restores focus', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');

	const burger = page.getByRole('button', { name: 'Menu', exact: true });
	const drawer = page.locator('#site-drawer');

	await burger.click();
	await expect(drawer).toBeVisible();
	await expect(burger).toHaveAttribute('aria-expanded', 'true');

	await page.keyboard.press('Escape');
	await expect(drawer).toBeHidden();
	await expect(burger).toHaveAttribute('aria-expanded', 'false');
	await expect(burger).toBeFocused();
});

test('lore library exposes long-form articles', async ({ page }) => {
	await page.goto('/lore/');

	await expect(page.getByRole('heading', { level: 1 })).toContainText('Lore');
	const links = page.locator('.article-card');
	expect(await links.count()).toBeGreaterThanOrEqual(8);
	const meta = await page.locator('.library-meta').innerText();
	const wordCount = Number(meta.match(/([\d,]+) words/i)?.[1].replace(/,/g, '') ?? 0);
	expect(wordCount).toBeGreaterThanOrEqual(10000);
});

test('every lore article renders structured sections', async ({ page, request }) => {
	await page.goto('/lore/');
	const hrefs = await page.locator('.article-card').evaluateAll((nodes) =>
		nodes.map((node) => node.getAttribute('href')).filter((href): href is string => Boolean(href))
	);
	expect(hrefs.length).toBeGreaterThanOrEqual(8);

	for (const href of hrefs) {
		const response = await request.get(href);
		expect(response.ok(), `${href} should load`).toBeTruthy();
		await page.goto(href);
		await expect(page.locator('h1')).toBeVisible();
		expect(await page.locator('.prose section').count()).toBeGreaterThanOrEqual(6);
		await expect(page.locator('nav[aria-label="On this page"] a').first()).toBeVisible();
	}
});

test('robots and sitemap are served', async ({ request }) => {
	const robots = await request.get('/robots.txt');
	expect(robots.ok()).toBeTruthy();
	expect(await robots.text()).toContain('sitemap.xml');

	const sitemap = await request.get('/sitemap.xml');
	expect(sitemap.ok()).toBeTruthy();
	const body = await sitemap.text();
	expect(body).toContain('https://wh40k-tau.vercel.app/lore/');
});
