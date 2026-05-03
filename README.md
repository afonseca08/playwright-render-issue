# Playwright YouTube iframe full-page screenshot repro

Minimal repro for a Playwright/Chromium full-page screenshot compositing issue with a cross-origin YouTube iframe.

## Environment

- Playwright: 1.59.1
- Browser: bundled Chromium
- Page under test: local HTTP page served from this repo
- Embedded iframe: `https://www.youtube.com/embed/zS1CJCn8mvE`

## Reproduce

```sh
npm ci
npx playwright install chromium
npm run repro
```

The test serves `public/youtube-iframe.html` at `http://127.0.0.1:4173/youtube-iframe.html`.

It writes three screenshots under `test-results/youtube-fullpage-iframe-*/`:

- `full-page.png`: captured with `page.screenshot({ fullPage: true })`
- `viewport-after-scroll.png`: captured with `page.screenshot()` after scrolling the iframe into view
- `iframe-element.png`: captured with `locator('iframe').screenshot()`

## Expected

`full-page.png` should show the same loaded YouTube player content that appears in `viewport-after-scroll.png` and `iframe-element.png`.

## Observed Behavior

In Chromium with Playwright 1.59.1, `full-page.png` captures the YouTube iframe rectangle as blank white. The viewport screenshot and iframe element screenshot both capture the loaded YouTube player thumbnail correctly.

This suggests the iframe is loaded and paintable, but the full-page screenshot path does not composite the cross-origin iframe content.
