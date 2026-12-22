import { caseSectionId, caseTopicName, experience, profile, projects } from "../content/portfolio";

import questions from "../content/chat-questions.json";
import type { Match } from "./chat-worker";

export type Answer = { text: string; href: string; label: string; reason?: string; measurement?: string };

const topics: Record<string, RegExp> = {
  "tracing-performance": /따라쓰기|펜입력|첫획|터치|태블릿|래스터|tracing/,
  "ai-counseling": /ai상담|챗봇|rag|llm|인공지능|생성형|ai경험|ai개발/,
  "ai-drafts": /초안/,
  analytics: /전환율|신청서|ga4|a\/b|이탈|사업|비즈니스/,
  team: /협업|팀워크|문서화|코드리뷰|개발문화/,
  release: /빌드|배포자동화|출시자동화|ci\/cd|스토어/,
  "first-html": /학습권|첫화면|로딩|4g/,
  payment: /결제|승인실패/,
  authentication: /로그인|인증|토큰/,
  exports: /엑셀/,
  recovery: /웹뷰|webview/,
  upload: /업로드/,
  incident: /장애/,
};

const names: Record<string, RegExp> = {
  "purple-academy": /퍼플아카데미웹|브랜드웹/,
  "operations-platform": /어드민|관리자|대시보드|admin|db조회/,
  "android-webview": /퍼플아카데미앱|안드로이드|android/,
  "purple-english": /퍼플잉글리[시쉬]웹/,
  "purple-english-app": /퍼플잉글리[시쉬]앱/,
  "reading-lab": /학습앱|독해|리딩랩|readinglab/,
  "hanwha-vision": /한화(?!면)|hanwha|step/,
  "co-play": /코플레이|co-?play/,
  memolinx: /메모링크|memolinx/,
  dart: /다트|d[’']?art|갤러리/,
};

const normalize = (text: string) => text.toLowerCase().replace(/\s+/g, "");
const reviewed: Record<string, string> = questions;
const entries = projects.flatMap(project => project.sections.map(section => ({
  project, section,
  key: project.slug + "#" + caseSectionId(section.label),
  id: caseSectionId(section.label),
  title: normalize(section.title + caseTopicName(section)),
  content: normalize(section.paragraphs.join(" ")),
})));

export function retrieve(question: string, previous?: Answer, matches: Match[] = []): Answer {
  const q = normalize(question);
  const resume = { href: "/resume", label: "이력서" };
  const index = { href: "/projects", label: "전체 프로젝트" };
  if (/이메일|연락|메일주소|github|깃허브|contact/.test(q))
    return { text: `이메일은 ${profile.email}입니다. GitHub와 기술 블로그도 연락처 페이지에서 확인할 수 있어요.`, href: "/contact", label: "연락처" };
  if (/자기소개|누구|어떤개발자|^안녕[하세요!?.]*$|반가워|강점|장점|^소개해줘$/.test(q) && !/프로젝트|퍼플|앱/.test(q))
    return { ...resume, text: profile.intro + " " + profile.description };
  if (/경력|이력|어디서일|어떤회사/.test(q))
    return { ...resume, text: experience.map(x => x.name + " · " + x.period + "\n" + x.role).join("\n\n") };

  if (/학교|전공|학력|대학교/.test(q))
    return { ...resume, text: "한림대학교에서 컴퓨터공학을 전공하고 콘텐츠 IT를 복수전공했습니다." };
  const named = projects.find(p => names[p.slug]?.test(q));
  if (/기술스택|사용기술|주력기술|어떤기술|쓰는기술|사용하는기술|기술은|프레임워크|언어|스택/.test(q)) {
    const selected = named || projects.find(p => previous?.href.startsWith("/work/" + p.slug + "#"));
    if (selected) return { text: selected.name + "에서 사용한 기술은 " + selected.stack.join(", ") + "입니다.", href: "/work/" + selected.slug, label: selected.name };
    return { ...resume, text: projects.slice(0, 3).map(p => p.name + "\n" + p.stack.slice(0, 5).join(" · ")).join("\n\n") };
  }
  const why = /왜|이유|판단|근거/.test(q);
  const topic = Object.keys(topics).find(key => topics[key].test(q));
  if (!named && !topic && previous?.reason && why && !/캐시|대시보드|쿼리/.test(q))
    return { ...previous, text: previous.reason, measurement: undefined };
  if (!named && !topic && /프로젝트|퍼플|purple|대표작/.test(q) && !/성과|성능|문제/.test(q))
    return { ...index, text: "퍼플아카데미에서는 어드민과 웹 2개, 앱 3개를 맡았습니다. 입학 신청부터 결제 복구, 태블릿 학습까지 개선했어요. 한화비전 STEP과 Co-Play, 개인·팀 프로젝트도 살펴볼 수 있습니다." };

  const words = question.toLowerCase().split(/[^a-z0-9가-힣]+/)
    .map(w => w.replace(/(에서|으로|대한|했어|인가요|은|는|을|를|이|가|도|에)$/, ""))
    .filter(w => w.length >= 2 && !/^(하승진|경험|관련|어떻게|무엇|있는|어떤|가장|개발|프로젝트|있어|있나요|알려줘|해주세요|했나요|궁금해요|대한)$/.test(w));
  const similarity = new Map<string, number>();
  for (const { key, score } of matches) {
    similarity.set(key, Math.max(similarity.get(key) ?? 0, score));
  }
  const ranked = entries.filter(e => !named || e.project === named).map(e => {
    const example = normalize(reviewed[e.key] || "");
    let score = topic && e.id === "case-" + topic ? 40 : 0;
    if (e.id === "case-tracing-performance" && /성능|최적화|트러블슈팅|어려|해결한문제|성과|임팩트/.test(q)) score += 18;
    if (e.project.slug === "operations-platform" && e.id === "case-context" && /대시보드|db|쿼리|캐시/.test(q)) score += 25;
    for (const word of words) {
      score += e.title.includes(word) ? 6 : example.includes(word) ? 4 : e.content.includes(word) ? 2 : 0;
    }
    if (example && example === q) score += 100;
    // Short unrelated Korean prompts also score around .80 on this E5 corpus.
    const cosine = similarity.get(e.key) ?? 0;
    if (cosine >= 0.845) score += Math.min(32, (cosine - 0.83) * 350);
    return { ...e, score };
  }).sort((a, b) => b.score - a.score);
  const best = ranked[0];
  if (named && (!best?.score || (!topic && best.score < 6)))
    return { text: named.summary + " " + named.role, href: "/work/" + named.slug, label: named.name };
  if (!best?.score)
    return { ...index, text: "공개된 포트폴리오에서 근거를 찾지 못했어요. ‘따라쓰기 성능’, ‘결제 복구’, ‘협업 방식’처럼 주제를 넣어 물어보세요." };

  const { project, section, id } = best;
  const reason = section.rationale?.reason;
  const overview = project.caseOverview;
  let text = section.paragraphs[0];
  let measurement: string | undefined;
  if (overview && ["case-release", "case-tracing-performance", "case-first-html"].includes(id)) {
    measurement = overview.label + " · " + overview.result + "\n" + overview.scope;
    text = overview.decision + "\n\n" + measurement;
  }
  if (id === "case-analytics") text = section.paragraphs[1];
  if (id === "case-ai-counseling") text = section.paragraphs.join("\n\n");
  return { text: why && reason ? reason : text, measurement: why && reason ? undefined : measurement, reason, href: "/work/" + project.slug + "#" + id, label: project.name + " · " + caseTopicName(section) };
}
