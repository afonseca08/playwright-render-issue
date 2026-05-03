// @ts-check
import { test, expect } from '@playwright/test';

test('full-page screenshot composites a cross-origin YouTube iframe differently', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/youtube-iframe.html');

  const iframe = page.locator('iframe[title="YouTube video player"]');
  await expect(iframe).toBeVisible();

  await expect
    .poll(
      () => page.frames().find((frame) => frame.url().includes('youtube.com/embed/'))?.url(),
      { timeout: 30_000 },
    )
    .toContain('youtube.com/embed/zS1CJCn8mvE');

  await page.waitForLoadState('networkidle').catch(() => {
    // YouTube can keep long-lived requests open; the URL/title checks above are the important readiness gates.
  });

  await page.screenshot({
    path: testInfo.outputPath('full-page.png'),
    fullPage: true,
  });

  await iframe.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1_000);

  await page.screenshot({
    path: testInfo.outputPath('viewport-after-scroll.png'),
    fullPage: false,
  });

  await iframe.screenshot({
    path: testInfo.outputPath('iframe-element.png'),
  });
});
