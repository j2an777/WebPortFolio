import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, projectAliases, projectGroups, getProjectGroups, caseSectionId, caseTopicName } from "@/content/portfolio";
import { JsonLd } from "@/components/json-ld";
import { Arrow, Tags, TextLink } from "@/components/ui";
import { withBasePath } from "@/lib/paths";
import { getSiteConfig, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...projects.map(({ slug }) => slug), ...Object.keys(projectAliases)].map((slug) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project)
    return {
      title: "프로젝트를 찾을 수 없습니다",
      robots: { index: false, follow: false },
    };
  return pageMetadata(
    project.name,
    project.summary,
    `/work/${project.slug}`,
    `/work/${project.slug}/opengraph-image`,
  );
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const { siteUrl: origin } = getSiteConfig();
  const ordered = getProjectGroups().flatMap((group) => group.projects);
  const next = ordered[(ordered.indexOf(project) + 1) % ordered.length];
  const englishWeb = project.slug === "purple-english";
  const englishApp = project.slug === "purple-english-app";
  const overview = project.caseOverview;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              name: project.name,
              description: project.summary,
              url: `${origin}/work/${project.slug}`,
              image: `${origin}${project.image}`,
              creator: { "@id": `${origin}/#person` },
              inLanguage: "ko-KR",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "About Me",
                  item: origin,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Projects",
                  item: `${origin}/projects`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: project.name,
                  item: `${origin}/work/${project.slug}`,
                },
              ],
            },
          ],
        }}
      />
      <article className="container">
        <header className="case-hero">
          <TextLink href={`/projects#${project.group}`} className="case-back">
            프로젝트 목록으로
          </TextLink>
          <p className="case-affiliation">{projectGroups.find((group) => group.id === project.group)?.name} / {project.group === "investi" ? (project.slug === "hanwha-vision" ? "클라이언트 프로젝트" : "플랫폼 개발") : project.group === "purple" ? "교육 플랫폼 내 세부 사례" : (project.slug === "dart" ? "팀 프로젝트" : "개인 프로젝트")}</p>
          <p className="eyebrow">
            <span className="status-dot" />
            {project.category}
          </p>
          <h1>
            {project.name}
            <span className="accent">.</span>
          </h1>
          <p className="case-headline">{project.headline}</p>
          {overview && (
            <div className="case-overview-panel">
              <div className="case-outcome">
                <p>{overview.label}</p>
                <strong>{overview.result}</strong>
                <p>{overview.scope}</p>
              </div>
              <dl className="case-decisions">
                <div><dt>문제</dt><dd>{overview.problem}</dd></div>
                <div><dt>선택</dt><dd>{overview.decision}</dd></div>
              </dl>
            </div>
          )}
          <dl className="case-facts">
            <div>
              <dt>MY ROLE</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>PERIOD / TEAM</dt>
              <dd>
                {project.period}
                <br />
                {project.team}
              </dd>
            </div>
            <div>
              <dt>TECHNOLOGIES</dt>
              <dd>
                <Tags items={project.stack} />
              </dd>
            </div>
          </dl>
        </header>
        {!overview && <figure className="case-figure">
          <div className={`case-image tone-${project.tone}`} data-image-motion>
            <div className="project-motion-layer" data-parallax-layer>
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1440}
                height={890}
                sizes="(max-width: 700px) 90vw, 1100px"
                preload
              />
            </div>
          </div>
          <figcaption>
            {project.illustration
              ? "사례의 설계와 흐름을 설명하기 위한 일러스트레이션"
              : project.imageAlt}
          </figcaption>
        </figure>}
        {!overview && <div className="case-highlights">
          {project.highlights.map((highlight, i) => (
            <p key={highlight} data-reveal>
              <span className="mono">0{i + 1} / HIGHLIGHT</span>
              {highlight}
            </p>
          ))}
        </div>}
        {englishWeb && (
          <aside id="case-preserve" className="related-service">
            <div id="case-tracing-performance">
              <TextLink href="/work/purple-english-app#case-tracing-performance">퍼플잉글리쉬 앱의 따라쓰기 성능 개선 보기</TextLink>
            </div>
          </aside>
        )}
        {englishApp && (
          <aside className="related-service">
            <TextLink href="/work/purple-english#case-first-html">퍼플잉글리쉬 웹의 학습권 사례 보기</TextLink>
          </aside>
        )}
        <nav className="case-contents" aria-label="프로젝트 사례 목차">
          <div>
            <p className="mono">ON THIS PAGE</p>
            <h2>관심 있는 작업부터<br />살펴보세요<span className="accent">.</span></h2>
            <p>주제를 선택하면 해당 내용으로 바로 이동합니다.</p>
          </div>
          <ol>
            {project.sections.map((section, index) => (
              <li key={section.label}>
                <a href={`#${caseSectionId(section.label)}`}>
                  <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                  <span>{caseTopicName(section)}</span><span aria-hidden="true">↘</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {project.sections.map((section) => (
          <section id={caseSectionId(section.label)} key={section.label} className="case-section" data-reveal>
            <div className="mono">{section.label}</div>
            <div>
              <h2>{section.title}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.points && (
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {section.rationale && (
                <div className="case-rationale">
                  <h3>판단 근거</h3>
                  <p>{section.rationale.reason}</p>
                  <div className="case-rationale-sources">
                    {section.rationale.sources.map((source) => (
                      source.url ? (
                        <TextLink key={source.label} href={source.url} external>{source.label}</TextLink>
                      ) : <span key={source.label}>{source.label}</span>
                    ))}
                    {section.rationale.sources.some((source) => source.private) && (
                      <span>회사 PR은 접근 권한이 필요합니다.</span>
                    )}
                  </div>
                </div>
              )}
              {section.visuals && (
                <div className="case-visuals">
                  <div className={section.visuals.images.length > 1 ? "case-visuals-pair" : undefined}>
                    {section.visuals.images.map(({ src, width, height, alt, label }) => (
                      <figure key={src}>
                        <Image src={withBasePath(src)} unoptimized width={width} height={height} alt={alt} />
                        <figcaption>{label}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <p>{section.visuals.note}</p>
                </div>
              )}
            </div>
          </section>
        ))}
        <aside className="case-evidence">
          <p className="mono">SOURCE / WORK LOG</p>
          <details className="evidence-details">
            <summary>관련 기록과 근거 보기 <span aria-hidden="true">＋</span></summary>
          <div className="evidence-links">
            {project.evidence.map((item) =>
              item.url ? (
                <TextLink key={item.label} href={item.url} external>
                  {item.label}
                </TextLink>
              ) : (
                <p key={item.label} className="evidence-note">
                  {item.label}
                </p>
              ),
            )}
            {project.evidence.some((item) => item.private) && (
              <p className="evidence-note">
                회사 작업 기록은 저장소 접근 권한이 있어야 열 수 있습니다.
              </p>
            )}
          </div>
          </details>
        </aside>
        <Link
          href={`/work/${next.slug}`}
          data-transition
          className="next-project"
        >
          <span className="mono">NEXT CASE STUDY</span>
          <div>
            <h2>{next.name}</h2>
            <Arrow />
          </div>
        </Link>
      </article>
    </>
  );
}
