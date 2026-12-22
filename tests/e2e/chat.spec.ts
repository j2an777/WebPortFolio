import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("stopping local generation keeps the retrieved source", async ({ page }) => {
  await page.route("http://localhost:11434/api/generate", () => {});
  await page.goto("/");
  await page.getByRole("button", { name: "하승진에게 질문하기" }).click();
  const chat = page.getByRole("dialog");
  await chat.getByRole("checkbox").check();
  await chat.getByText("가장 어려웠던 트러블슈팅은?").click();
  await expect(chat.getByText(/121.6/)).toBeVisible();
  await chat.getByText("요약 중지").click();
  await expect(chat.getByRole("link")).toHaveAttribute("href", /#case-tracing-performance$/);
  await expect(chat.getByRole("checkbox")).toBeEnabled();
});

for (const width of [360, 1440]) {
  test(`chat links to a decision at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const launch = page.getByRole("button", { name: "하승진에게 질문하기" });
    await expect(launch.locator("img")).toHaveJSProperty("naturalWidth", 6336);
    await launch.click();
    const chat = page.getByRole("dialog");
    await expect(chat.getByRole("textbox")).toBeFocused();
    expect(await chat.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    await chat.getByText("가장 어려웠던 트러블슈팅은?").click();
    await expect(chat.getByRole("log")).toContainText("121.6");
    await chat.getByText("왜 그렇게 판단했나요?").click();
    await expect(chat.getByRole("log")).toContainText("Canvas");
    await page.keyboard.press("Escape");
    await expect(launch).toBeFocused();
    await launch.click();
    await chat.getByRole("link").last().click();
    await expect(chat).toBeHidden();
    await expect(page.locator("#case-tracing-performance h2")).toBeInViewport();
  });
}

test("local inference is optional and failure preserves evidence", async ({ page }) => {
  await page.route("http://localhost:11434/**", route => route.abort());
  await page.goto("/");
  await page.getByRole("button", { name: "하승진에게 질문하기" }).click();
  const chat = page.getByRole("dialog");
  await chat.getByRole("checkbox").check();
  await chat.getByRole("textbox").fill("학습권 화면은?");
  await chat.getByRole("textbox").press("Enter");
  await expect(chat).toContainText("원문으로 답합니다");
  await expect(chat).toContainText("0.7초");
  await chat.getByRole("button", { name: "대화 초기화" }).click();
  await expect(chat).not.toContainText("0.7초");
  const results = await new AxeBuilder({ page }).include(".chat-panel")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations.map(x => x.id)).toEqual([]);
});

test("local AI summary keeps its original source visible on demand", async ({ page }) => {
  await page.route("http://localhost:11434/api/generate", route => {
    const request = route.request().postDataJSON();
    expect(request.prompt).toContain("실기기");
    expect(request.prompt).not.toContain("121.6");
    return route.fulfill({ json: {
      done_reason: "stop", response: JSON.stringify({ ids: [1] }),
    } });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "하승진에게 질문하기" }).click();
  const chat = page.getByRole("dialog");
  await chat.getByRole("checkbox").check();
  await chat.getByText("가장 어려웠던 트러블슈팅은?").click();
  await expect(chat).toContainText("로컬 AI 요약 · 원문 발췌");
  await expect(chat.getByText(/실기기 기록/).first()).toBeVisible();
  await expect(chat.getByText(/121.6/).first()).toBeVisible();
  await chat.getByText("근거 원문").click();
  await expect(chat.locator("details p")).toContainText("121.6");
});

test("the full-body greeting plays once, respects reduced motion and stays clickable", async ({ page }) => {
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "하승진에게 질문하기" });
  const figure = launcher.locator(".chat-figure img");
  await launcher.hover();
  await expect(figure).toHaveCSS("animation-name", "chat-wave");
  await expect(figure).not.toHaveCSS("transform", "none");
  await expect(figure).toHaveCSS("transform", "none");
  await page.mouse.move(0, 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await launcher.hover();
  await expect(figure).toHaveCSS("animation-name", "none");
  await launcher.click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("browser models only load on request and failed downloads preserve the source", async ({ page }) => {
  let requests = 0;
  await page.route("**/chat-worker.js", route => {
    requests++;
    return route.abort();
  });
  await page.goto("/");
  await page.getByRole("button", { name: "하승진에게 질문하기" }).click();
  const chat = page.getByRole("dialog");
  await chat.getByText("가장 어려웠던 트러블슈팅은?").click();
  await expect(chat.getByRole("link")).toBeVisible();
  expect(requests).toBe(0);
  await chat.getByRole("combobox").selectOption("browser");
  await chat.getByRole("textbox").fill("학습권 첫 화면");
  await chat.getByRole("textbox").press("Enter");
  await expect(chat).toContainText("원문으로 답합니다");
  await expect(chat).toContainText("0.7초");
  expect(requests).toBe(1);
});
