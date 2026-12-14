import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../../src/content/portfolio";

test("recent work and contents links reach the matching section", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator(".recent-grid article").first().getByRole("link", { name: "이 작업 자세히 보기" }).click();
  await expect(page).toHaveURL(/\/work\/purple-academy#case-ai-counseling$/);
  const target = page.locator("#case-ai-counseling");
  await expect(target.getByRole("heading", { name: /답변 생성보다/ })).toBeInViewport();
  await expect(page.getByRole("navigation", { name: "주 메뉴" }).getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("navigation", { name: "프로젝트 사례 목차" }).getByRole("link", { name: /행동 분석과 A\/B 실험/ }).click();
  await expect(page).toHaveURL(/#case-analytics$/);
  await expect(page.locator("#case-analytics h2")).toBeInViewport();
  const rationale = page.locator("#case-analytics .case-rationale");
  await expect(rationale.getByRole("heading", { name: "판단 근거" })).toBeVisible();
  await expect(rationale.getByRole("link", { name: /신청 단계와 A\/B 실험의 설계 근거/ })).toHaveAttribute("href", /\/pull\/11050$/);
  await expect(rationale.getByText(/접근 권한/)).toBeVisible();
  await page.getByText("관련 기록과 근거 보기").click();
  await expect(page.getByText("회사 작업 기록은 저장소 접근 권한이 있어야 열 수 있습니다.")).toBeVisible();
});

test("the home groups six services and preserves the moved English app anchor", async ({ page }) => {
  await page.goto("/");
  const purple = page.getByRole("region", { name: "Purple Academy" });
  await expect(purple.getByRole("link")).toHaveCount(6);
  await purple.getByRole("link", { name: /^퍼플잉글리쉬 앱/ }).click();
  await expect(page).toHaveURL("/work/purple-english-app");
  await expect(page.locator("#case-tracing-performance")).toBeVisible();
  await expect(page.locator(".case-outcome")).toContainText("121.6 → 6.0ms");
  await expect(page.locator("#case-tracing-performance .case-visuals img")).toHaveCount(2);
  await expect(page.locator("#case-first-html")).toHaveCount(0);

  await page.goto("/work/purple-english#case-tracing-performance");
  const moved = page.getByRole("link", { name: /따라쓰기 성능 개선 보기/ });
  await expect(moved).toBeInViewport();
  await moved.click();
  await expect(page).toHaveURL("/work/purple-english-app#case-tracing-performance");

  await page.goto("/work/reading-lab");
  await expect(page.getByText(/퍼플아카데미 학습앱의 독해·어휘 콘텐츠 ReadingLab/)).toBeVisible();
  for (const [slug, name] of [["search-performance", "퍼플아카데미 웹."], ["shared-systems", "어드민."]]) {
    await page.goto(`/work/${slug}`);
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  }
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`responsive navigation and all project cards at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Frontend/ })).toBeVisible();
    await expect(
      page.getByRole("img", { name: "하승진 프로필 사진" }),
    ).toBeVisible();
    await expect(page.locator(".site-header nav a")).toHaveCount(4);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page
      .locator(".site-header nav")
      .getByRole("link", { name: "Projects", exact: true })
      .click();
    await expect(page).toHaveURL("/projects");
    await expect(page.locator(".project-card, .purple-service-link")).toHaveCount(projects.length);
    await expect(page.locator(".project-group")).toHaveCount(3);
    await expect(page.locator("#purple .purple-service-link")).toHaveCount(6);
    await expect(page.locator("#investi .project-card")).toHaveCount(2);
    await expect(page.locator("#independent .project-card")).toHaveCount(2);
    await expect(page.locator(".route-curtain")).toBeHidden();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page
      .getByRole("link", { name: /^퍼플아카데미 웹/ })
      .first()
      .click();
    await expect(page).toHaveURL("/work/purple-academy");
    await expect(
      page.getByRole("heading", { name: "퍼플아카데미 웹.", exact: true }),
    ).toBeVisible();
    await expect(page.locator(".route-curtain")).toBeHidden();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  });
}

test("routing transitions recover on history and repeated navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".site-header nav").getByRole("link", { name: "Resume" }).click();
  await expect(page).toHaveURL("/resume");
  await expect(page.locator(".route-curtain")).toBeHidden();
  await expect(page.locator("#main")).toBeFocused();
  await page.locator(".site-header nav").getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL("/contact");
  await page.goBack();
  await expect(page).toHaveURL("/resume");
  await expect(page.locator(".route-curtain")).toBeHidden();
  await page.locator(".site-header nav").getByRole("link", { name: "About Me" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.locator(".route-curtain")).toBeHidden();
  await page.getByRole("link", { name: "프로젝트 살펴보기" }).click();
  await expect(page).toHaveURL("/#projects");
});

test("reduced motion keeps content visible and bypasses route curtains", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator(".site-header nav").getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL("/contact");
  await expect(page.locator(".route-curtain")).toBeHidden();
  await expect(
    page.getByRole("link", { name: /ha99104@gmail.com/ }),
  ).toBeVisible();
  await page.goto("/work/android-webview");
  await expect(page.getByRole("heading", { name: /흰 화면/ })).toHaveCSS(
    "opacity",
    "1",
  );
});

test("server content, navigation and case studies work without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("http://localhost:3100");
  await expect(page.getByRole("heading", { name: /Frontend/ })).toBeVisible();
  await page
    .locator(".site-header nav")
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await expect(page).toHaveURL(/\/projects$/);
  await page
    .getByRole("link", { name: /HanwhaVision STEP/ })
    .first()
    .click();
  await expect(
    page.getByRole("heading", { name: /토큰 재발급과 페이지/ }),
  ).toBeVisible();
  await context.close();
});

test("all direct case routes, 404, metadata and discovery endpoints are valid", async ({
  request,
}) => {
  for (const project of projects) {
    const response = await request.get(`/work/${project.slug}`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(project.name.replaceAll("&", "&amp;"));
    expect(html).toContain("application/ld+json");
  }
  const invalid = await request.get("/work/not-a-real-project");
  expect(invalid.status()).toBe(404);
  expect(await invalid.text()).toContain("noindex");
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("<url>");
  expect(await (await request.get("/llms.txt")).text()).toContain(
    "퍼플아카데미 앱",
  );
  const og = await request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");
  const caseOg = await request.get("/work/purple-academy/opengraph-image");
  expect(caseOg.status()).toBe(200);
});

for (const path of ["/", "/contact", "/work/operations-platform"]) {
  test(`WCAG A/AA automated scan ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map((v) => ({
        id: v.id,
        description: v.description,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  });
}

test("long project names fit a 320px screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects");
  await page
    .locator(".project-title-row h3 a, .purple-service-link h4")
    .evaluateAll((elements) => {
      for (const element of elements) {
        element.textContent = "ExtremelyLongUnbrokenProjectNameForResponsiveValidation";
      }
    });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.goto("/work/operations-platform");
  await page.locator(".next-project h2").evaluate((element) => {
    element.textContent =
      "ExtremelyLongUnbrokenNextProjectNameForResponsiveValidation";
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
});

test("the cover responds to scrolling and resets for reduced motion", async ({ page }) => {
  await page.goto("/");
  const ring = page.locator(".folio-art ellipse").first();
  await page.getByRole("link", { name: "SCROLL TO EXPLORE" }).click();
  await expect(page.locator(".folio-story h2").first()).toBeInViewport();
  await expect(ring).not.toHaveAttribute("transform", "rotate(0 147 0)");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ring).toHaveAttribute("transform", "rotate(0 147 0)");
  await page.getByRole("link", { name: "앱 빌드 자동화" }).click();
  await expect(page.locator("#case-release h2")).toBeInViewport();
});
