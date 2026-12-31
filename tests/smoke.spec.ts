import { test, expect } from '@playwright/test';
for (const p of ['/', '/game/2d.html', '/game/3d.html', '/motion/index.html'])
  test(`loads ${p}`, async ({ page }) => {
    const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(p); await page.waitForTimeout(1500);
    await expect(page.locator('body')).toBeVisible(); expect(errors).toEqual([]);
  });
