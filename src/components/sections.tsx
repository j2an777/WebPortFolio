import Image from "next/image";
import Link from "next/link";
import {
  experience,
  getProjectGroups,
  expertise,
  profile,
  portfolioPdf,
  updates,
} from "@/content/portfolio";
import { withBasePath } from "@/lib/paths";
import { ProjectCard } from "./project-card";
import { Arrow, SectionHeading, Tags, TextLink } from "./ui";

const stories = [
  {
    label: "Interaction",
    question: "첫 획은 왜 늦게 그려질까?",
    detail: "구형 갤럭시에서 첫 누름 처리 199ms 중 195ms가 획 좌표 계산에 쓰였습니다. 따라쓰기 판정의 정확도를 지키기 위해 좌표 간격은 그대로 두고, 지금 쓸 획을 누르기 전에 미리 계산했습니다.",
    result: "121.6 → 6.0 ms",
    scope: "첫 누름 처리 시간 · 데스크톱 Chromium CPU 4배 감속, 전후 각 1회",
    href: "/work/purple-english-app#case-tracing-performance",
    link: "따라쓰기 성능 분석",
  },
  {
    label: "Rendering",
    question: "상품이 보이기까지 무엇을 기다릴까?",
    detail: "학습권을 고르려면 브라우저가 실행되고 상품 요청이 끝나야 했습니다. 공통 상품은 첫 HTML에 담고, 판매 시작과 종료 시각은 브라우저에서 다시 확인했습니다.",
    result: "약 0.7초 단축",
    scope: "학습권 표시 시간 · 느린 4G 모의 환경, 5회 중앙값",
    href: "/work/purple-english#case-first-html",
    link: "학습권 첫 화면 개선",
  },
  {
    label: "Delivery",
    question: "두 앱을 왜 차례로 빌드할까?",
    detail: "Android와 iOS는 서로의 결과를 기다릴 필요가 없었습니다. 두 빌드를 동시에 실행하고, 업로드 인증이 없어도 팀이 설치 파일을 받아볼 수 있게 했습니다.",
    result: "30분 1초 → 16분 20초",
    scope: "빌드 결과 생성 시간 · GitHub Actions 순차·병렬 각 1회",
    href: "/work/android-webview#case-release",
    link: "앱 빌드 자동화",
  },
];

export function AboutHero() {
  return (
    <section id="about" className="folio">
      <div className="folio-cover container">
        <div className="folio-meta">
          <span>© 2026</span>
          <span>Seungjin Ha</span>
          <span>Frontend Developer</span>
        </div>
        <h1 aria-label="Frontend Developer Portfolio · 하승진">
          <span>port</span><span>folio</span>
        </h1>
        <div className="folio-bottom">
          <div className="folio-bio">
            <Image src="/images/profile.webp" alt="하승진 프로필 사진"
              width={960} height={1163} sizes="84px" preload />
            <p>안녕하세요, 하승진입니다.<br />사용자와 팀이 기다리는 시간을 줄입니다.</p>
          </div>
          <div className="folio-actions">
            <a href="#stories" className="mono"><Arrow diagonal={false} /> SCROLL TO EXPLORE</a>
            <a href="#projects" className="text-link">프로젝트 살펴보기 <Arrow /></a>
          </div>
        </div>
      </div>
      <div id="stories">
        <div className="folio-spread container">
          <div className="folio-index" aria-hidden="true">
            {stories.map((story, i) => (
              <div key={story.label}>
                <span className="mono">0{i + 1}</span> {story.label}
              </div>
            ))}
          </div>
          <div>
            {stories.map((story, i) => (
              <article className="folio-story" key={story.href}>
                <p className="mono">0{i + 1} / 03 &nbsp; — &nbsp; {story.label}</p>
                <h2>{story.question}</h2>
                <p>{story.detail}</p>
                <strong>{story.result}</strong>
                <small>{story.scope}</small>
                <Link className="text-link" href={story.href}>{story.link}<Arrow /></Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SelectedProjects({ all = false }: { all?: boolean }) {
  const [purple, ...otherGroups] = getProjectGroups();

  return (
    <section id="projects" className="section container">
      <SectionHeading
        number="01"
        eyebrow="SELECTED WORK"
        title={all ? "프로젝트 사례" : "대표 프로젝트"}
      />
      <a
        className="portfolio-download text-link"
        href={withBasePath(portfolioPdf)}
        download="하승진_프론트엔드_포트폴리오.pdf"
      >
        포트폴리오 PDF 다운로드 <Arrow diagonal={false} />
      </a>
      {all && <nav className="project-jump" aria-label="프로젝트 그룹 바로가기">
        <span>빠르게 찾기</span>
        {[purple, ...otherGroups].map((group) => <a key={group.id} href={`#${group.id}`}>{group.name} <span>{group.projects.length}</span></a>)}
      </nav>}
      <section className="project-group purple-services" id="purple" aria-labelledby="group-purple">
        <header className="purple-services-intro">
          <p>{purple.label}</p>
          <h3 id="group-purple">{purple.name}</h3>
          <p>{purple.description}</p>
        </header>
        <ul className="purple-services-list">
          {purple.projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`} className="purple-service-link">
                <div>
                  <h4>{project.name}</h4>
                  <p>{project.summary}</p>
                </div>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {all ? otherGroups.map((group) => (
        <section className="project-group" id={group.id} key={group.id} aria-labelledby={`group-${group.id}`}>
          <header className="project-group-heading" data-reveal>
            <p className="eyebrow">{group.label} / {group.projects.length} CASES</p>
            <h2 id={`group-${group.id}`}>{group.name}<span className="accent">.</span></h2>
            <p className="muted">{group.description}</p>
          </header>
          <div className="project-grid">
            {group.projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>
      )) : (
        <div className="other-work-links">
          {otherGroups.map((group) => (
            <Link href={`/projects#${group.id}`} key={group.id}>
              <span><strong>{group.name}</strong><span>{group.projects.map(({ name }) => name).join(" · ")}</span></span>
              <Arrow />
            </Link>
          ))}
        </div>
      )}
      {!all && (
        <div className="section-end">
          <TextLink href="/projects">전체 프로젝트 보기</TextLink>
        </div>
      )}
    </section>
  );
}

export function ExpertiseSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  return (
    <section
      id="expertise"
      className={`expertise-section ${standalone ? "standalone" : ""}`}
    >
      <div className="container">
        <SectionHeading
          number="02"
          eyebrow="HOW I WORK"
          title="Beyond the interface."
          description="좋은 화면은 좋은 구조에서 시작된다고 믿습니다."
        />
        <div className="expertise-list">
          {expertise.map((item) => (
            <article key={item.number} className="expertise-row" data-reveal>
              <span className="mono expertise-number">{item.number}</span>
              <div className="expertise-name">{item.name}</div>
              <div className="expertise-detail">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <Tags items={item.tags} />
              </div>
            </article>
          ))}
        </div>
        <div className="principles" data-reveal>
          <p className="mono">MY APPROACH</p>
          <p>
            먼저 문제를 이해하고,
            <br />
            <span>필요한 만큼 만들고,</span>
            <br />
            끝까지 검증합니다.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section container">
      <SectionHeading
        number="03"
        eyebrow="EXPERIENCE"
        title="A growing perspective."
        description="초기 제품의 기반부터 글로벌 서비스, 교육 플랫폼의 운영 개선까지."
      />
      <div className="experience-list">
        {experience.map((item) => (
          <article key={item.name} className="experience-row" data-reveal>
            <div className="experience-time">
              <span>{item.period}</span>
              <span className="mono">{item.label}</span>
            </div>
            <div className="experience-body">
              <h3>{item.name}</h3>
              <p className="experience-role">{item.role}</p>
              <p>{item.description}</p>
            </div>
            <TextLink href={`/work/${item.slug}`}>Case study</TextLink>
          </article>
        ))}
      </div>
      <p className="source-note">
        프로젝트 참여·활동 기간을 기준으로 작성했습니다. 클라이언트 프로젝트는
        해당 기업의 직접 고용 경력과 구분합니다.
      </p>
      <div className="education-grid">
        <div data-reveal>
          <p className="mono">EDUCATION</p>
          <h3>한림대학교</h3>
          <p>컴퓨터공학 학사 · 콘텐츠 IT 복수전공</p>
          <span className="muted">2018.03 — 2024.02</span>
        </div>
        <div data-reveal>
          <p className="mono">CONTINUOUS LEARNING</p>
          <h3>배움은 제품으로 이어집니다.</h3>
          <p>
            구름 × 인프런 풀스택 과정 · 메타버스 아카데미 2기
            <br />
            교내 UX 나노 디그리 · 기술 블로그 기록
          </p>
          <TextLink href={profile.blog} external>
            Read my notes
          </TextLink>
        </div>
      </div>
    </section>
  );
}

export function RecentWork() {
  return (
    <section className="recent-section container">
      <SectionHeading
        number="04"
        eyebrow="RECENT IMPROVEMENTS"
        title="Still making it better."
          description="최근에 해결한 문제와 그 과정을 살펴보세요."
      />
      <div className="recent-grid">
        {updates.map((item) => (
          <article key={item.title} data-reveal>
            <span className="mono">{item.date} / ENGINEERING NOTE</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <TextLink href={`/work/${item.project}#${item.section}`}>이 작업 자세히 보기</TextLink>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ full = false }: { full?: boolean }) {
  return (
    <section
      id="contact"
      className={`contact-section ${full ? "contact-full" : ""}`}
    >
      <div className="container">
        <div className="contact-top">
          <p className="mono">05 / LET’S CONNECT</p>
          <span className="contact-asterisk" aria-hidden="true">
            ✳
          </span>
        </div>
        <h2 data-reveal>
          Good things
          <br />
          start with a <span>hello.</span>
        </h2>
        <div className="contact-bottom">
          <div>
            <p>함께 만들 제품과 풀어갈 문제를 이야기해요.</p>
            <a href={`mailto:${profile.email}`} className="contact-email">
              {profile.email}
              <Arrow />
            </a>
          </div>
          <div className="social-links">
            <TextLink href={profile.github} external>
              GitHub
            </TextLink>
            <TextLink href={profile.blog} external>
              Velog
            </TextLink>
            <TextLink href={profile.instagram} external>
              Instagram
            </TextLink>
            <TextLink href={profile.notion} external>
              Notion
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer container">
      <Link href="/" className="wordmark" data-transition>
        J2AN<span className="wordmark-dot">.</span>
      </Link>
      <p>© {new Date().getFullYear()} Seungjin Ha</p>
      <span className="mono">DESIGNED & BUILT WITH INTENTION</span>
      <a href="#top" aria-label="Back to top · 페이지 맨 위로">
        Back to top <Arrow />
      </a>
    </footer>
  );
}
