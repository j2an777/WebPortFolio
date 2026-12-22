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
import { CaseStories } from "./case-stories";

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
            <p>안녕하세요, 하승진입니다.<br />사용자가 막히는 순간을 찾아 해결합니다.</p>
          </div>
          <div className="folio-actions">
            <a href="#stories" className="mono"><Arrow diagonal={false} /> SCROLL TO EXPLORE</a>
            <a href="#projects" className="text-link">프로젝트 살펴보기 <Arrow /></a>
          </div>
        </div>
      </div>
      <CaseStories />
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
