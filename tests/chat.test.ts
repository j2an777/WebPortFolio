import questions from "../src/content/chat-questions.json";
import test from "node:test";
import assert from "node:assert/strict";
import { retrieve } from "../src/lib/portfolio-chat";
import { caseSectionId, projects } from "../src/content/portfolio";

test("questions retrieve real portfolio sections with a follow-up rationale", () => {
  for (const [question, id] of [
    ["가장 어려웠던 트러블슈팅은?", "tracing-performance"],
    ["AI 상담", "ai-counseling"],
    ["팀과 어떻게 협업하나요?", "team"],
    ["앱 빌드 자동화", "release"],
    ["학습권", "first-html"],
    ["대시보드 조회", "context"],
    ["이탈과 전환율", "analytics"],
  ]) {
    const answer = retrieve(question);
    const [path, anchor] = answer.href.split("#");
    assert.equal(anchor, "case-" + id);
    const project = projects.find(p => "/work/" + p.slug === path);
    assert.ok(project?.sections.some(s => caseSectionId(s.label) === anchor));
  }
  const result = retrieve("성능 개선");
  assert.match(result.text, /Chromium/);
  assert.match(retrieve("왜 그렇게 판단했나요?", result).text, /Canvas/);
});

test("profile, contact and unsupported questions stay grounded", () => {
  assert.match(retrieve("사용하는 기술은?").text, /Next.js/);
  assert.match(retrieve("연락처").text, /@/);
  assert.match(retrieve("내일 날씨는?").text, /찾지 못했어요/);
});

test("reviewed questions and high-confidence semantic hits point to real sources", () => {
  for (const [key, question] of Object.entries(questions)) {
    assert.equal(retrieve(question).href, "/work/" + key);
  }
  const key = "purple-english-app#case-tracing-performance";
  assert.equal(retrieve("xyz", undefined, [{ key, score: 0.91 }]).href, "/work/" + key);
  assert.equal(retrieve("xyz", undefined, [{ key, score: 0.80 }]).href, "/projects");
});
