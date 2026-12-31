import { expect, test } from '@playwright/test';
import sharp from 'sharp';
import AxeBuilder from '@axe-core/playwright';
import { Gravity } from '../src/scene/physics';

test('gravity controls preserve bounds, momentum, zoom, wave and reset', () => {
  const s = new Gravity();
  s.down(1, 0.5, 0.2, 0.01);
  s.move(1, 1, 0.25);
  s.up(1, true);
  const start = s.target.tilt;
  s.step(0.02);
  expect(s.target.tilt).toBeGreaterThan(start);
  s.down(2, 1, 1, 0.01);
  s.down(3, 2, 1, 0.01);
  s.move(3, 8, 1);
  expect(s.target.zoom).toBe(1.36);
  s.up(3, false);
  s.up(2, false);
  s.down(4, 0.8, -0.2, 0.01);
  s.up(4, true);
  expect(s.pulse).toBe(0);
  s.reset();
  expect(s.target.zoom).toBe(1);
  s.particles[0].x = 1.3;
  s.down(5, 1.3, 0, 0.1);
  s.move(5, 2 * Math.cos(s.inclination), 2 * Math.sin(s.inclination));
  s.up(5, false);
  expect(s.particles[0].r).toBeCloseTo(2);
});
test('automatic motion, black center and speed control without a drag', async ({ page }) => {
  await page.setViewportSize({ width: 840, height: 680 });
  await page.goto('/');
  await expect(page.locator('.hero .surface.ready canvas')).toBeVisible({ timeout: 16000 });
  const capture = async () => {
    const frame = await page.screenshot({ clip: { x: 480, y: 170, width: 310, height: 310 } });
    const { channels } = await sharp(frame).stats();
    // The live scene should be neutral, including the hottest parts of the disk.
    expect(channels[0].max).toBeGreaterThan(230);
    expect(Math.abs(channels[0].mean - channels[2].mean)).toBeLessThan(1);
    return sharp(frame).greyscale().raw().toBuffer();
  };
  await page.waitForTimeout(850);
  const a = await capture();
  await page.waitForTimeout(550);
  const b = await capture();
  const different = b.reduce((count, v, i) => count + (Math.abs(v - a[i]) > 15 ? 1 : 0), 0);
  // Check that a substantial part of the accretion disk moves on its own.
  expect(different / b.length).toBeGreaterThan(0.025);
  expect(b[110 * 310 + 155]).toBeLessThan(25);
  await page.getByLabel('Scene settings').click();
  const slider = page.getByRole('slider', { name: 'Flow speed' });
  await slider.press('End');
  await expect(slider).toHaveValue('2');
  await slider.press('Home');
  await expect(slider).toHaveValue('0.25');
});
test('live shader, scene controls and orbital skills', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await page.setViewportSize({ width: 1050, height: 760 });
  await page.goto('/');
  await expect(page.locator('.hero .surface.ready canvas')).toBeVisible({ timeout: 16000 });
  await page.mouse.move(810, 320);
  await page.mouse.down();
  await page.mouse.move(930, 390);
  await page.mouse.up();
  await page.getByLabel('Reset view').click();
  await page.getByLabel('Scene settings').click();
  await page.getByRole('button', { name: 'Low' }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.panel')).toHaveCount(0);
  await page.getByRole('link', { name: 'Skills' }).click();
  await expect(page.locator('.node')).toHaveCount(7, { timeout: 12000 });
  await page.getByRole('button', { name: 'AI Agents' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.explain h3')).toHaveText('AI Agents');
  await page.getByRole('button', { name: 'Software Development' }).click();
  await expect(page.getByRole('button', { name: 'Python' })).toBeVisible();
  await page.getByRole('button', { name: 'List', exact: true }).click();
  await expect(page.locator('dt')).toHaveCount(7);
  expect(errors).toEqual([]);
});
test('fallback remains readable with WebGL unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto('/');
  await page.getByLabel('Scene settings').click();
  await expect(page.locator('.panel')).toContainText('WebGL is unavailable');
  await expect(page.locator('canvas')).toHaveCount(0);
});
test.describe('portfolio content', () => {
  test.use({ reducedMotion: 'reduce' });
  test('portrait, timeline filters and expanded PDF', async ({ page }) => {
    await page.goto('/#about');
    await page.locator('.portrait img').evaluate((img: HTMLImageElement) => img.decode());
    await expect(page.locator('.portrait img')).toHaveAttribute('src', '/mohammed-aimman.jpg');
    const entries = page.locator('.timeline li');
    await expect(entries).toHaveCount(4);
    await page.getByRole('button', { name: 'Work', exact: true }).click();
    await expect(entries).toHaveCount(2);
    await expect(entries.last()).toContainText('Alchronix');
    await page.getByRole('button', { name: 'Education', exact: true }).click();
    await expect(entries).toHaveCount(2);
    await expect(entries.first()).toContainText('CGPA 7.8');
    await page.getByRole('button', { name: 'All', exact: true }).click();
    await expect(entries).toHaveCount(4);
    const pdf = await (await page.request.get('/resume.pdf')).body();
    expect(pdf.toString('latin1').match(/\/Type \/Page\b/g)).toHaveLength(2);
  });
  test('menu, downloads, contact draft and small viewports', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('canvas')).toHaveCount(0);
    expect(
      await page.evaluate(() =>
        performance.getEntriesByType('resource').some((r) => r.name.includes('/assets/three-')),
      ),
    ).toBe(false);
    for (const file of ['phone.webp', 'space.webp', 'social-preview.jpg']) {
      const asset = await page.request.get('/' + file);
      const { channels } = await sharp(await asset.body()).stats();
      expect(Math.abs(channels[0].mean - channels[2].mean)).toBeLessThan(2);
    }
    const download = page.waitForEvent('download');
    await page.locator('.hero').getByText('Download Resume').click();
    expect((await download).suggestedFilename()).toBe('resume.pdf');
    await page.getByLabel('Open menu').click();
    await page.getByRole('link', { name: 'Skills' }).click();
    await expect(page.locator('nav')).toBeHidden();
    await page.getByRole('button', { name: 'AI Observability' }).click();
    await expect(page.locator('dt')).toHaveCount(3);
    await page.locator('input[name=name]').fill('Sample Name');
    await page.locator('input[name=email]').fill('test@example.com');
    await page.locator('textarea').fill('Testing contact draft');
    await page.getByText('Create email draft').click();
    await expect(page.getByRole('status')).toContainText('Send the draft');
    for (const width of [320, 375, 430, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        String(width),
      ).toBeLessThanOrEqual(width);
      const bounds = await page.locator('.actions').boundingBox();
      expect(bounds!.y + bounds!.height).toBeLessThan(
        (await page.locator('.hero .socials').boundingBox())!.y,
      );
    }
  });
  test('case studies, architecture and return navigation', async ({ page }) => {
    await page.goto('/');
    await page.getByText('Explore My Work').click();
    await expect(page).toHaveURL(/#projects$/);
    await page.getByText('View case study').click();
    await expect(page).toHaveURL(/book-my-cook\/$/);
    await page.getByRole('button', { name: 'Service provider' }).click();
    await expect(page.locator('ol')).toContainText('Review requests');
    await expect(page.locator('.module')).toHaveCount(7);
    for (const button of await page.locator('.module').all()) {
      await button.click();
      await expect(page.locator('.diagram h3')).toHaveText(await button.innerText());
    }
    await expect(page.locator('.diagram p')).toContainText('future work');
    await page.getByText('View FocusLock').click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('FocusLock');
    await page.getByText('All projects').first().click();
    await expect(page.locator('#projects h2')).toBeInViewport();
  });
  for (const route of ['/', '/projects/book-my-cook/', '/projects/focuslock/']) {
    test('accessibility and narrow layout ' + route, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(route);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(
        violations.map((v) => [v.id, v.nodes.slice(0, 4).map((n) => [n.target, n.failureSummary])]),
      ).toEqual([]);
    });
  }
});
