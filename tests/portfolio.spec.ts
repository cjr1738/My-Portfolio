import { expect, test } from "@playwright/test";

const navigation = [
  { name: /about/i, hash: "#about", heading: /curious mind/i },
  { name: /work/i, hash: "#work", heading: /selected work/i },
  { name: /experience/i, hash: "#experience", heading: /the path/i },
];

// Smoke test: protects against a blank page or a missing, meaningful introduction.
test("the home page has a title and main heading", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle("Full-Stack Developer Portfolio");
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).not.toBeEmpty();
});

// Navigation test: protects against menu links taking visitors to the wrong section.
test("each navigation link reaches its section", async ({ page }, testInfo) => {
  for (const item of navigation) {
    await page.goto("/");
    if (testInfo.project.name === "mobile") {
      await page.getByRole("button", { name: /menu|navigation/i }).click();
    }
    await page.getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: item.name }).click();
    await expect(page).toHaveURL(new RegExp(`${item.hash}$`));
    await expect(page.getByRole("heading", { name: item.heading })).toBeVisible();
    await expect.poll(() => page.evaluate((hash) => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return false;
      const bounds = target.getBoundingClientRect();
      return bounds.top < window.innerHeight && bounds.bottom > 0;
    }, item.hash)).toBe(true);
  }
});

// Link test: protects against section links pointing to missing destinations.
test("section links point to existing sections", async ({ page }) => {
  await page.goto("/");
  const links = await page.getByRole("link").all();
  const fragments: string[] = [];
  for (const link of links) {
    const href = await link.getAttribute("href");
    if (href?.startsWith("#")) fragments.push(href);
  }
  expect(fragments.length).toBeGreaterThan(0);
  for (const fragment of fragments) {
    expect(await page.evaluate(
      (id) => document.getElementById(id) !== null,
      decodeURIComponent(fragment.slice(1)),
    ), `${fragment} should have a destination`).toBe(true);
  }
});

// Action test: protects against the main call-to-action links going to the wrong place.
test("the main calls to action reach their sections", async ({ page }) => {
  for (const action of [
    { name: /explore my work/i, hash: /#work$/ },
    { name: /a little about me/i, hash: /#about$/ },
    { name: /more about working together/i, hash: /#contact$/ },
    { name: /back to top/i, hash: /#top$/ },
  ]) {
    await page.goto("/");
    await page.getByRole("link", { name: action.name }).click();
    await expect(page).toHaveURL(action.hash);
  }
});

// File test: protects against a resume or other local download returning an error page.
test("local file links return real files", async ({ page, request }) => {
  await page.goto("/");
  const links = await page.getByRole("link").all();
  const files: string[] = [];
  for (const link of links) {
    const href = await link.getAttribute("href");
    if (!href) continue;
    const url = new URL(href, page.url());
    if (url.origin === new URL(page.url()).origin &&
        (/\.(pdf|docx?|xlsx?|zip)(?:$)/i.test(url.pathname) ||
          /resume|résumé|download|\bcv\b/i.test(await link.innerText()))) {
      files.push(url.href);
    }
  }
  test.skip(files.length === 0, "There are no local file or resume links yet.");
  for (const file of files) {
    const response = await request.get(file);
    expect(response.ok(), `${file} should return successfully`).toBeTruthy();
    expect(response.headers()["content-type"] ?? "").not.toMatch(/text\/html/i);
    const body = await response.body();
    expect(body.length).toBeGreaterThan(0);
    if (new URL(file).pathname.toLowerCase().endsWith(".pdf")) {
      expect(body.subarray(0, 5).toString()).toBe("%PDF-");
    }
  }
});

// Responsive layout test: protects phone visitors from unwanted sideways scrolling.
test("the phone page does not scroll sideways", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "This check is for the phone viewport.");
  await page.goto("/");
  for (const item of navigation) {
    await page.getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: item.name }).click();
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width);
  }
});

// Console test: protects against browser errors while loading and using the page.
test("the browser reports no errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  for (const action of [/explore my work/i, /a little about me/i, /more about working together/i]) {
    await page.getByRole("link", { name: action }).click();
  }
  expect(errors).toEqual([]);
});

// Keyboard test: protects visitors who use Tab and Enter instead of a mouse.
test("keyboard users can reach navigation and open the phone menu", async ({ page }, testInfo) => {
  await page.goto("/");
  const target = testInfo.project.name === "mobile"
    ? page.getByRole("button", { name: /menu|navigation/i })
    : page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: /about/i });
  await expect(target).toBeVisible();
  let focused = false;
  for (let i = 0; i < 30 && !focused; i++) {
    await page.keyboard.press("Tab");
    focused = await target.evaluate((element) => element === document.activeElement);
  }
  expect(focused, "Tab should reach the navigation control").toBe(true);
  if (testInfo.project.name === "mobile") {
    await page.keyboard.press("Enter");
    await expect(page.getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: /about/i })).toBeVisible();
  }
});
