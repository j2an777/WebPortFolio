# J2AN · 하승진 포트폴리오

About Me 중심의 개인 포트폴리오. Next.js App Router, TypeScript, Tailwind CSS, GSAP으로 구현했습니다. Purple Academy의 6개 서비스와 인베스티·개인 및 팀 작업을 포함해 사례 10개를 소개합니다. 메인 About Me(`/`)와 별도 이력서(`/resume`)를 제공하며, 상단에서 동일 테마의 PDF를 다운로드할 수 있습니다.

## 실행

```sh
pnpm install
pnpm dev
```

개발 주소: http://localhost:3100

`dev`, `build`, `build:pages`는 공통 콘텐츠 데이터로 이력서와 포트폴리오 PDF를 먼저 생성합니다. 다운로드 파일은 `public/resume/seungjin-ha-resume.pdf`, `public/portfolio/seungjin-ha-portfolio.pdf`이고 검토용 사본은 `output/pdf/`에 생성되며 Git에는 포함하지 않습니다. Linux에서는 첫 실행 전에 `pnpm exec playwright install --with-deps chromium`으로 브라우저 시스템 의존성을 설치하세요. Pages CI에는 이 단계가 포함되어 있습니다.

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm start
pnpm test:e2e
```

E2E는 설치된 Chrome을 사용합니다. Chrome이 없는 환경은 `pnpm exec playwright install chromium` 후 `playwright.config.ts`의 `channel`을 제거해 실행할 수 있습니다.

## 배포

Next 서버를 지원하는 Vercel 또는 Node.js 호스팅에 배포합니다. 기존 GitHub Pages 정적 배포와 실행 방식이 다릅니다.

`.env.example`을 참고해 운영 환경에 실제 origin과 색인 설정을 지정하고 **다시 빌드**합니다.

```env
SITE_URL=https://실제-운영-도메인
SITE_INDEXABLE=true
```

`SITE_URL`은 경로·쿼리 없는 HTTP(S) origin입니다. HTTPS 운영 origin과 명시적 설정이 있을 때만 색인을 허용합니다. 기본 검토 환경은 noindex이고 사이트맵을 비웁니다. canonical, OG, JSON-LD, robots, sitemap은 이 설정을 공유합니다.

본문은 서버에서 미리 렌더링됩니다. 정적 콘텐츠는 SSG, 프로젝트 OG 이미지는 서버 응답을 사용합니다. GSAP은 클라이언트에서 지연 로딩하며 첫 화면을 숨기지 않습니다.

## 내용 수정

- 프로필·내비게이션·사례·경력: `src/content/portfolio.ts`
- 웹/PDF 공통 이력서: `src/content/resume.ts`
- PDF 템플릿·생성: `src/components/resume-print.tsx`, `src/components/portfolio-print.tsx`, `scripts/generate-pdfs.tsx`
- 화면과 공통 UI: `src/app`, `src/components`
- 색·레이아웃·반응형: `src/app/globals.css`
- 스크롤 모션: `src/hooks/use-scroll-motion.ts`
- 페이지 전환: `src/components/route-transitions.tsx`
- 썸네일·사진: `public/images`

회사 PR 링크는 접근 권한이 필요합니다. 내부 화면 대신 사용하는 SVG는 구조 설명 이미지로 표시합니다. 원본 입사 PDF와 인증 캡처는 공개 자산에 포함하지 않았습니다. 이전 사이트는 `legacy/`에 보존했습니다.

[설계](docs/portfolio/design.md) · [콘텐츠 조사](docs/portfolio/research.md) · [디자인 시스템](docs/portfolio/design-system.md) · [검증 결과](docs/portfolio/verification.md)

## GitHub Pages

`main` 머지 후 GitHub Actions로 정적 배포합니다. 최초 Pages 설정, 원하는 도메인 연결, 로컬 빌드 방법은 [배포 안내](docs/portfolio/github-pages.md)를 참고하세요.

## 포트폴리오 PDF 갱신

홈과 Projects 페이지에서 포트폴리오 PDF를 다운로드합니다. `src/content/portfolio.ts`의 프로젝트 목록·본문·역할·기술·근거와 프로필·역량 데이터를 웹/PDF가 공유합니다. `getProjectGroups()`가 같은 사례 데이터를 Purple Academy·인베스티·개인/팀 프로젝트로 묶습니다. 별도의 PDF 콘텐츠 목록이나 프로젝트 개수 제한을 두지 않습니다.

콘텐츠 수정 → `main` 머지 → 기존 Pages 워크플로의 빌드에서 두 PDF 생성 → 사이트와 함께 배포됩니다. 배포 전 콘텐츠 변경은 공개 다운로드에 반영되지 않습니다. 로컬에서 재생성하려면 `pnpm generate:pdf`, 개발·일반 빌드·Pages 빌드에는 `pnpm prepare:pdf`가 자동 포함됩니다. PDF는 A4 인쇄 레이아웃이며 본문 증가 시 자동으로 다음 페이지에 이어집니다. 사이트의 반응형·모션은 유지됩니다.

2026-12-12 develop-note cases 반영 범위와 상태·수치 해석은 [갱신 기록](docs/portfolio/cases-update-2026-12-12.md)을 참고하세요.

## 캐릭터와 포트폴리오 채팅

화면 오른쪽 아래의 캐릭터를 선택하면 질문창이 열립니다. 기본 모드는 브라우저에서 공개 포트폴리오의 제목, 주제, 본문을 검색합니다. 프로젝트 답변 아래 링크는 관련 섹션으로 이동합니다. 판단 근거가 있는 사례에는 후속 질문을 제공합니다. 대화는 현재 탭의 메모리에 최대 30개까지 남고 초기화하거나 새로고침하면 지워집니다.

GitHub Pages에서도 답변 방식을 선택할 수 있습니다. 기본 검색은 모델을 내려받지 않습니다.

- 의미 검색은 첫 프로젝트 질문 때 사이트에서 multilingual-e5-small과 실행 파일을 받습니다(약 160 MB). Web Worker에서 질문과 사례의 유사도를 계산해 단어 검색에 반영합니다.
- AI 발췌는 Hugging Face에서 Qwen3-0.6B ONNX를 추가로 받습니다(합계 약 800 MB). 브라우저가 원문 중 관련 문장 하나를 선택합니다. 질문과 본문은 모델 서버에 전송하지 않습니다. 다운로드와 메모리 부담이 크고 브라우저의 캐시 한도에 따라 다시 받을 수 있습니다. 중지하거나 실패하면 검색한 원문이 남습니다.

`pnpm prepare:chat`은 공개 섹션과 검토한 질문을 색인하고 모델과 런타임을 `public/chat-assets`에 준비합니다. 최초 빌드는 Hugging Face 연결이 필요합니다. 선택 사항인 `pnpm draft:chat`은 로컬 Ollama로 질문 초안을 `output/chat-drafts.json`에 만듭니다. 검토 후 사용할 질문만 `src/content/chat-questions.json`에 반영하세요.

로컬에서 프로젝트 답변을 요약하려면 Ollama에서 `qwen3:4b` 모델을 준비하고 `http://localhost:3100`에서 채팅창의 요약 옵션을 켭니다. 선택한 경우에만 현재 질문과 검색한 답변을 `http://localhost:11434/api/generate`로 보냅니다. 모델이 원문에서 관련 문장을 고르면 원래 순서대로 표시하고 주요 성능 측정값과 조건을 그대로 붙입니다. 요약을 기다리는 동안에도 원문을 읽을 수 있습니다. 요약 중지, 연결 오류 또는 90초 시간 초과 시 원문을 유지합니다. GitHub Pages에는 Ollama 옵션이 나타나지 않습니다.

Blender 5.3에서 캐릭터를 다시 만들려면 저장소 루트에서 아래 명령을 실행합니다. 기존 렌더링 파일을 덮어쓰므로 직접 편집한 모델은 다른 이름으로 보관하세요.

```sh
blender --background --factory-startup --python scripts/character.py
node scripts/pack-character.mjs
```

편집 가능한 모델은 `output/j2an.blend`, 전신 인사 동작 33프레임은 `public/j2an-wave.webp`에 생성됩니다. 마우스를 올리거나 키보드로 포커스하면 한 번 인사합니다. 모션 감소 설정에서는 첫 자세로 유지합니다. 채팅창 상단에는 기존 얼굴 이미지 `public/j2an.png`를 사용합니다.
