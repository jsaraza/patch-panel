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
        const drawings = [];
        page.on("response", response => {
          if (new URL(response.url()).pathname.includes("/assets/case-")) drawings.push(response);
        });
        assert.equal(await page.locator(".plate-art image").count(), 0);
        assert.equal(await page.locator("#byline-name").textContent(), "Jim Saraza");
        assert.equal(await page.locator("#about-title").textContent(), "Jaime Saraza");
        assert.match(await page.locator("#about-copy").textContent(), /I go by Jim\./);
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
        assert.deepEqual(await page.locator(".project-row").evaluateAll(items => items.map(el => el.hash)), ["#project/ad","#project/tickets","#project/soc"]);
        assert.equal(await page.locator("#next-up").evaluate(el => el.open), false);
        assert.equal(await page.locator("#next-up").isHidden(), true);
        assert.equal(await page.locator(".next-link").count(), 0);
        for (const selector of [".project-row", ".next-link"]) {
          if (selector === ".next-link") await page.locator("#status-filter").selectOption("Planned");
          const links = await page.locator(selector).evaluateAll(items => items.map(el => el.hash));
          for (const hash of links) {
            const entry = page.locator(`${selector}[href="${hash}"]`);
            await entry.press("Enter");
            await page.locator("#case-title").waitFor();
            assert.ok((await page.locator(".case-intro").innerText()).length > 0);
            const expectedEvidence = {"#project/ad":2, "#project/tickets":2, "#project/soc":1};
            const images = page.locator(".lab-evidence img");
            assert.equal(await images.count(), expectedEvidence[hash] || 0);
            for (const image of await images.all()) {
              await image.scrollIntoViewIfNeeded();
              await image.evaluate(el => el.decode());
            }
            if (hash === "#project/soc") {
              assert.equal(await page.locator(".built-graph .node-slot").count(), 3);
              assert.equal(await page.locator(".future-notes").evaluate(el => el.open), false);
              assert.equal(await page.locator(".chips").getByText("Splunk / SPL").count(), 0);
              await page.locator(".future-notes > summary").press("Enter");
              assert.deepEqual(await page.locator(".phases .code").allTextContents(),
                ["0","1","2","3","4","5","5b","5c","6","7"].map(n => "Phase " + n));
              assert.equal(await page.locator(".static-graph .node-slot").count(), 5);
              assert.equal(await page.locator('.static-graph [data-machine="dc"]').evaluate(el => el.style.getPropertyValue("--x")), "17%");
            } else {
              const project = hash.split("/")[1];
              const image = page.locator(".plate-art image");
              assert.equal(await image.getAttribute("href"), `assets/case-${project}.svg`);
              const labelsFit = await page.locator(".plate-art text").evaluateAll(labels =>
                labels.length >= 3 && labels.every(el => {
                  const box = el.getBBox();
                  return box.width > 0 && box.x >= 0 && box.x + box.width <= 480;
                }));
              assert.ok(labelsFit, `Diagram labels must fit on ${project}`);
              assert.ok(await page.locator(".case-plate figcaption p").innerText());
              assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            }
            await page.locator(".case-end a").click();
            await page.waitForFunction(h => document.activeElement.hash === h, hash);
            files.add(hash);
          }
        }
        assert.equal(files.size, 10);
        await page.locator("#status-filter").selectOption("Planned");
        assert.equal(await page.locator("#project-list").isHidden(), true);
        assert.equal(await page.locator("#next-up").evaluate(el => el.open), true);
        await page.locator("#status-filter").selectOption("Done");
        assert.equal(await page.locator("#next-up").isHidden(), true);
        assert.equal(await page.locator(".project-row").count(), 1);
        assert.equal(await page.title(), "Jim Saraza — IT Support & Security Home Lab");
        assert.equal(await page.locator(".resume").getAttribute("href"), base + "assets/jaime-saraza-resume.pdf");
        assert.equal(await page.locator("#contact-links a", {hasText:"jms40@sfu.ca"}).getAttribute("href"), "mailto:jms40@sfu.ca");
        assert.equal(new Set(drawings.map(r => r.url())).size, 9);
        assert.ok(drawings.every(r => r.ok()));
        assert.ok(await page.locator("#workbench img").evaluate(el => el.complete && el.naturalWidth > 0));
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        assert.deepEqual(await page.evaluate(() => window.policyEvents), []);
        assert.deepEqual(errors, []);
        assert.deepEqual(unexpected, []);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});

test("the skills index links only to demonstrated lab work", async () => {
  const browser = await chromium.launch({ executablePath: process.env.PATCH_PANEL_CHROMIUM_PATH });
  try {
    const { context, page } = await fixture(browser, { viewport: { width: 390, height: 844 }, reducedMotion:"reduce" });
    try {
      const index = page.locator("#skills");
      assert.match(await index.innerText(), /Wireshark/);
      assert.match(await index.innerText(), /Spring Boot/);
      assert.doesNotMatch(await index.innerText(), /Splunk|AWS|CloudTrail|LimaCharlie|ESP32|Proxmox|PowerShell/);
      assert.equal(await index.getByRole("link", {name:"Wireshark"}).count(), 0);
      assert.equal(await index.locator(".skill-source").count(), 5);
      for (const name of await index.locator(".skill-terms a").allTextContents()) {
        await index.getByRole("link", {name, exact:true}).click();
        await page.waitForFunction(label => document.getElementById("active-skill").textContent.includes(label), name);
        assert.ok(await page.locator(".project-row").count() > 0, name);
        assert.equal(await page.locator("#next-up").isHidden(), true);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    } finally { await context.close(); }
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
        emailLink("jim+lab@example.test"), emailLink("jim@example.test?subject=other")
      ]), [
        "https://github.com/jsaraza", "", "", base + "assets/photo.webp", "", "",
        "mailto:jim%2Blab@example.test", ""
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

test("roadmap views share current milestones and preserve navigation at desktop and phone widths", async () => {
  const browser = await chromium.launch({ executablePath: process.env.PATCH_PANEL_CHROMIUM_PATH });
  try {
    for (const width of [1280, 390, 320]) {
      const { context, page, errors, unexpected } = await fixture(browser, {
        viewport: { width, height: 844 }, reducedMotion: width < 700 ? "reduce" : "no-preference"
      });
      try {
        assert.equal(await page.locator('script[src^="roadmap.js"]').count(), 0);
        await page.locator("#roadmap").scrollIntoViewIfNeeded();
        const stops = page.locator(".route-stop");
        await stops.first().waitFor();
        assert.equal(await stops.count(), 4);
        assert.equal(await page.locator("#road-list li").count(), 4);
        const statuses = await page.locator("#road-list li > .badge").allTextContents();
        for (let i = 0; i < 4; i++) {
          await stops.nth(i).press("Enter");
          assert.equal(await stops.nth(i).getAttribute("aria-pressed"), "true");
          assert.equal(await page.locator("#road-note .badge").textContent(), statuses[i]);
        }
        assert.equal(await page.locator(".route-stop[aria-pressed=true]").count(), 1);
        if (width < 700) assert.equal(await page.locator("#road-diagram").evaluate(el => el.getAnimations({ subtree:true }).length), 0);
        const board = await page.locator("#route-field").boundingBox();
        for (const stop of await stops.all()) {
          const box = await stop.boundingBox();
          assert.ok(box.width >= 44 && box.height >= 44);
          assert.ok(box.x >= board.x - 1 && box.x + box.width <= board.x + board.width + 1);
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        assert.ok(!statuses.includes("Planned"));
        await stops.nth(0).press("Enter");
        await page.locator('#road-note a[href="#project/ad"]').press("Enter");
        await page.getByRole("heading", {name:"Active Directory Help Desk Lab", exact:true}).waitFor();
        await page.locator(".case-end a").press("Enter");
        await page.waitForFunction(() => document.activeElement.closest("#road-note") !== null);
        await page.locator("#road-show-list").press("Space");
        assert.equal(await page.locator("#road-diagram").isHidden(), true);
        const ticket = page.locator('#road-list a[href="#project/tickets"]');
        await ticket.press("Enter");
        await page.getByRole("heading", {name:"IT Support Ticket Portfolio", exact:true}).waitFor();
        await page.locator(".case-end a").press("Enter");
        await page.waitForFunction(() => document.activeElement.closest("#road-list") !== null);
        await page.reload();
        await page.locator('#road-show-list[aria-pressed="true"]').waitFor();
        await page.locator("#road-show-map").press("Enter");
        await page.locator('.route-stop[aria-pressed="true"]').waitFor();
        assert.deepEqual(await page.evaluate(() => window.policyEvents), []);
        assert.deepEqual(errors, []);
        assert.deepEqual(unexpected, []);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});

test("the list and its project links work if a diagram asset is unavailable", async () => {
  const browser = await chromium.launch({ executablePath: process.env.PATCH_PANEL_CHROMIUM_PATH });
  try {
    for (const name of ["roadmap.css", "roadmap.js"]) {
      const { context, page } = await fixture(browser);
      try {
        await page.route(url => url.pathname.endsWith("/" + name), route => route.abort());
        const failed = page.waitForEvent("requestfailed", r => new URL(r.url()).pathname.endsWith("/" + name));
        await page.locator("#roadmap").scrollIntoViewIfNeeded();
        await failed;
        assert.ok(await page.locator("#road-log").isVisible());
        assert.ok(await page.locator("#road-switch").isHidden());
        await page.locator('#road-list a[href="#project/tickets"]').press("Enter");
        await page.getByRole("heading", {name:"IT Support Ticket Portfolio", exact:true}).waitFor();
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});
