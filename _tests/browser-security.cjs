"use strict";

const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const { existsSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const site = existsSync(path.join(root, "dist/index.html")) ? path.join(root, "dist") : root;
const base = "https://patch-panel.test/patch-panel/";
const mime = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml"
};

// Intercept the entire context. No listener, DNS lookup or request to the live site.
async function fixture(browser, options) {
  const context = await browser.newContext({ ...options, serviceWorkers: "block" });
  const unexpected = [];
  await context.route("**/*", async route => {
    const url = new URL(route.request().url());
    const name = url.pathname.slice(new URL(base).pathname.length) || "index.html";
    if (url.href.startsWith(base) && /^(?:assets\/)?[\w.-]+$/.test(name) && mime[path.extname(name)]) {
      await route.fulfill({ contentType: mime[path.extname(name)], body: await readFile(path.join(site, name)) });
    } else {
      unexpected.push(url.href);
      await route.abort();
    }
  });
  await context.addInitScript(() => {
    window.policyEvents = [];
    document.addEventListener("securitypolicyviolation", event => window.policyEvents.push(event.effectiveDirective));
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(base);
  return { context, page, errors, unexpected };
}

test("portfolio works under the deployed policy on desktop and phone", async () => {
  const browser = await chromium.launch({ executablePath: process.env.PATCH_PANEL_CHROMIUM_PATH });
  try {
    for (const width of [1280, 390]) {
      const mobile = width === 390;
      const { context, page, errors, unexpected } = await fixture(browser, {
        viewport: { width, height: 844 }, hasTouch: mobile, colorScheme: mobile ? "dark" : "light",
        reducedMotion: mobile ? "reduce" : "no-preference"
      });
      try {
        const initialTheme = await page.locator("html").getAttribute("data-theme");
        await page.locator("#theme-toggle").click();
        assert.notEqual(await page.locator("html").getAttribute("data-theme"), initialTheme);
        await page.locator("#crt-tune").press("Enter");
        assert.equal(await page.locator("#crt-link").getAttribute("href"), "#project/ad");
        await page.locator("#planned").click();
        await page.locator('[data-trace="windows"]').click();
        assert.equal(await page.locator("#graph .node-slot").count(), 5);
        const x = await page.locator("#slot-gateway").evaluate(el => el.style.getPropertyValue("--x"));
        assert.equal(x, "50%");
        const delays = await page.locator(".trace-receipt li").evaluateAll(items =>
          items.map(el => getComputedStyle(el).getPropertyValue("--hop-delay").trim()));
        assert.deepEqual(delays, ["0ms", "600ms", "1200ms"]);
        await page.locator("#project-list").scrollIntoViewIfNeeded();
        await page.locator(".project-row .model-part").first().waitFor();
        const files = new Set();
        for (const shelf of ["core", "cloud", "hardware"]) {
          await page.locator(`#shelf-picker input[value="${shelf}"]`).check();
          const links = await page.locator(".project-row").evaluateAll(items => items.map(el => el.hash));
          for (const hash of links) {
            const entry = page.locator(`.project-row[href="${hash}"]`);
            await entry.press("Enter");
            await page.locator("#case-title").waitFor();
            assert.ok((await page.locator(".case-intro").innerText()).length > 0);
            if (hash === "#project/soc") {
              assert.equal(await page.locator(".static-graph .node-slot").count(), 5);
              assert.equal(await page.locator('.static-graph [data-machine="dc"]').evaluate(el => el.style.getPropertyValue("--x")), "17%");
            }
            await page.locator(".case-end a").click();
            await page.waitForFunction(h => document.activeElement.hash === h, hash);
            files.add(hash);
          }
        }
        assert.equal(files.size, 10);
        assert.ok(await page.locator("#workbench img").evaluate(el => el.complete && el.naturalWidth > 0));
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        assert.deepEqual(await page.evaluate(() => window.policyEvents), []);
        assert.deepEqual(errors, []);
        assert.deepEqual(unexpected, []);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});

test("browser enforces resource and referrer policies and validates editable links", async () => {
  const browser = await chromium.launch({ executablePath: process.env.PATCH_PANEL_CHROMIUM_PATH });
  try {
    const { context, page, errors, unexpected } = await fixture(browser);
    try {
      assert.equal(await page.locator('meta[name="referrer"]').getAttribute("content"), "no-referrer");
      const policy = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content");
      for (const directive of ["default-src", "base-uri", "form-action", "connect-src", "frame-src", "object-src", "worker-src"]) {
        assert.ok(policy.split(";").map(s => s.trim()).includes(directive + " 'none'"));
      }
      assert.deepEqual(await page.evaluate(() => [
        httpsLink("https://github.com/jsaraza"), httpsLink("ftp://example.test/file"), httpsLink("javascript:"),
        localAsset("assets/photo.webp"), localAsset("https://other.test/photo.webp"), localAsset("data:,unused"),
        emailLink("jamie+lab@example.test"), emailLink("jamie@example.test?subject=other")
      ]), [
        "https://github.com/jsaraza", "", "", base + "assets/photo.webp", "", "",
        "mailto:jamie%2Blab@example.test", ""
      ]);
      // Negative checks use an inert script and a reserved test domain in this isolated fixture.
      await page.evaluate(() => {
        const script = document.createElement("script");
        script.textContent = "void 0";
        document.head.append(script);
        const sample = document.createElement("p");
        sample.setAttribute("style", "color: purple");
        document.body.append(sample);
        const img = new Image();
        img.src = "https://unserved.invalid/example.png";
        fetch("https://unserved.invalid/example.json").catch(() => {});
      });
      await page.waitForFunction(() => ["script-src-elem", "style-src-attr", "img-src", "connect-src"].every(d => window.policyEvents.includes(d)));
      // A permitted external navigation should omit the HTTP Referer header.
      let referrer;
      await context.route("https://contact.example.test/", async route => {
        referrer = (await route.request().allHeaders()).referer;
        await route.fulfill({ contentType: "text/html", body: "<title>Contact fixture</title>" });
      });
      await page.evaluate(() => {
        profile.linkedIn = "https://contact.example.test/";
        setupProfile();
      });
      await page.getByRole("link", { name: "LinkedIn", exact: true }).click();
      await page.waitForURL("https://contact.example.test/");
      assert.equal(referrer, undefined);
      assert.deepEqual(unexpected, []);
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  } finally { await browser.close(); }
});
