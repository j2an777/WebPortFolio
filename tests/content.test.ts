import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import { projects, getProjectGroups, getProject, projectAliases, caseSectionId, updates } from "../src/content/portfolio";

test("case section links identify a unique section and recent work reaches it", () => {
  for (const project of projects) {
    const ids = project.sections.map((section) => caseSectionId(section.label));
    assert.equal(new Set(ids).size, ids.length, project.slug);
  }
  for (const update of updates) {
    assert.ok(getProject(update.project)?.sections.some((section) => caseSectionId(section.label) === update.section), update.title);
  }
});

test("every routed case has a unique safe slug and a real local thumbnail", () => {
  assert.equal(
    new Set(projects.map((project) => project.slug)).size,
    projects.length,
  );
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(existsSync(`public${project.image}`), project.image);
    assert.ok(project.imageAlt.length > 10);
    for (const section of project.sections) {
      for (const { src } of section.visuals?.images ?? []) {
        assert.ok(existsSync(`public${src}`), src);
      }
    }
    for (const evidence of project.evidence) {
      if (evidence.url) assert.equal(new URL(evidence.url).protocol, "https:");
      if (evidence.label.includes("입사 포트폴리오"))
        assert.equal(
          evidence.url,
          undefined,
          "private PDF must not link to unrelated evidence",
        );
    }
  }
});


test("company groups include every case once and distinguish employment from client work", () => {
  const groups = getProjectGroups();
  assert.deepEqual(groups.map((group) => group.projects.length), [6, 2, 2]);
  assert.equal(new Set(groups.flatMap((group) => group.projects.map((project) => project.slug))).size, projects.length);
  assert.deepEqual(groups.find((group) => group.id === "investi")?.projects.map((project) => project.slug), ["hanwha-vision", "co-play"]);
});

test("Purple work is grouped by service and ReadingLab belongs to the learning app", () => {
  const purple = getProjectGroups().find((group) => group.id === "purple")!;
  assert.deepEqual(purple.projects.map((project) => project.name), [
    "어드민", "퍼플아카데미 웹", "퍼플잉글리쉬 웹", "퍼플아카데미 앱", "퍼플잉글리쉬 앱", "퍼플아카데미 학습앱",
  ]);
  assert.match(getProject("reading-lab")!.summary, /학습앱 내 ReadingLab 콘텐츠/);
  for (const [alias, canonical] of Object.entries(projectAliases)) {
    assert.equal(getProject(alias), getProject(canonical));
    assert(!projects.some((project) => project.slug === alias));
  }
  assert.equal(getProject("missing-project"), undefined);
});
