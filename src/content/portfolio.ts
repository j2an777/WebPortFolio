export const profile = {
  name: "하승진",
  englishName: "Seungjin Ha",
  handle: "J2AN",
  role: "Frontend Developer",
  email: "ha99104@gmail.com",
  github: "https://github.com/j2an777",
  blog: "https://velog.io/@j2an/posts",
  instagram: "https://www.instagram.com/hs_j2an/",
  notion: "https://j2an.notion.site/J2AN-364a1d26afe648cd899b1415024fd78d",
  intro:
    "사용자 흐름과 운영을 함께 이해하고, 출시 이후의 문제까지 개선하는 프론트엔드 개발자 하승진입니다.",
  description:
    "교육 플랫폼과 글로벌 파트너 서비스에서 인증·결제 복구, 학습 인터랙션 성능, 웹·앱 출시 흐름을 개선했습니다. 반복 운영을 도구로 바꾸고, AI 상담의 근거·개인정보·비용 경계를 검증합니다.",
};

export const navigation = [
  { label: "About Me", href: "/" },
  { label: "Resume", href: "/resume" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Expertise", href: "/expertise" },
  { label: "Contact", href: "/contact" },
] as const;

export interface Evidence {
  label: string;
  url?: string;
  private?: boolean;
}
export interface CaseSection {
  label: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}
export function caseSectionId(label: string) {
  return `case-${label.split("/").pop()!.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
const caseTopicNames: Record<string, string> = {
  "case-context": "문제와 배경", "case-implementation": "구현과 해결", "case-flow": "사용자 흐름",
  "case-quality": "품질과 디자인", "case-operations": "운영과 보안", "case-data": "데이터와 캐시",
  "case-launch": "강좌 출시와 결제", "case-analytics": "행동 분석과 A/B 실험", "case-event": "럭키 캡슐 이벤트",
  "case-documents": "증빙과 리포트 PDF", "case-ai-counseling": "AI 상담 개발과 검증",
  "case-input-states": "조회 상태와 한글 입력", "case-team": "팀의 개발 기준",
  "case-exports": "엑셀 업로드와 다운로드", "case-workflows": "승인·탈퇴·환불",
  "case-ai-drafts": "AI 답변 초안", "case-guidance": "관리자 안내 가이드",
  "case-tracing-performance": "따라쓰기 펜 성능", "case-first-html": "학습권 첫 화면 성능",
  "case-release": "앱 출시 자동화", "case-app-entry": "앱 전환과 업데이트",
};
export function caseTopicName(section: CaseSection) {
  return caseTopicNames[caseSectionId(section.label)] ?? section.title;
}
export interface Project {
  slug: string;
  name: string;
  category: string;
  group: "purple" | "investi" | "independent";
  year: string;
  period: string;
  summary: string;
  headline: string;
  role: string;
  team: string;
  image: string;
  imageAlt: string;
  illustration?: boolean;
  tone: "purple" | "orange" | "blue" | "green" | "cream";
  stack: string[];
  highlights: string[];
  sections: CaseSection[];
  evidence: Evidence[];
}

const pr = (number: number, label: string): Evidence => ({
  label,
  url: `https://github.com/PurpleAcademy-co-kr/purple-mono/pull/${number}`,
  private: true,
});

export const projects: Project[] = [
  {
    "slug": "purple-academy",
    "group": "purple",
    "name": "PurpleAcademyWeb",
    "category": "PURPLE · BRAND WEB",
    "year": "2026",
    "period": "2026.01 — 현재",
    "summary": "브랜드 웹의 입학·결제·강좌·이벤트 개발과 행동 분석, 근거 기반 AI 상담 검증.",
    "headline": "서비스를 알게 되는 순간부터, 신청과 결제까지 연결합니다.",
    "role": "브랜드 웹·API 개발 · 신청·결제·SEO·행동 분석·AI 상담",
    "team": "사내 제품 개발팀 협업",
    "image": "/images/purple-brand.webp",
    "imageAlt": "Purple Academy 브랜드 웹 메인 화면",
    "tone": "purple",
    "stack": [
      "Next.js",
      "TypeScript",
      "React Query",
      "MUI",
      "NestJS",
      "TypeORM",
      "Storybook",
      "Redis",
      "OpenAI API",
      "GA4"
    ],
    "highlights": [
      "11개 화면의 입학 판정 통합·21개 E2E 시나리오",
      "GA4 이벤트 37종·9칸/3칸 상담 신청 A/B 실험 구현",
      "공개 자료 기반 AI 상담·2,000문항 평가 · 운영 비활성"
    ],
    "sections": [
      {
        "label": "01 / CONTEXT",
        "title": "결제 성공뿐 아니라, 기다리고 다시 시도하는 흐름까지",
        "paragraphs": [
          "학부모가 가입하고 자녀를 등록한 뒤 입학을 신청하고 전형료를 결제하는 흐름을 구축했습니다. 일반결제·브랜드페이·무통장입금 3개 수단을 주문 생성, 결과 화면, 마이페이지와 연결했습니다. 신청 도중 자녀를 추가하고 바로 선택할 수 있게 해 등록 화면으로 나갔다 돌아오는 동선을 개선했습니다.",
          "로그인·자녀 등록·모집 상태에 따른 진입 판단을 공통 로직으로 모았습니다. 쿠폰으로 0원이 된 주문은 PG 승인과 분리하고, 만료 주문은 재사용 가능한 조건을 검사한 뒤 복구하도록 개선했습니다.",
          "모집 유형과 자녀 유형에 따라 흩어져 있던 판단을 대상 자녀 순수 함수, 표시 함수, 클릭 훅과 라우트 입구 재검증으로 나눴습니다. 11개 화면에서 같은 규칙을 사용하고, 21개 E2E 시나리오와 모집 조합 테스트로 중복 접수·접근 조건을 확인했습니다."
        ]
      },
      {
        "label": "02 / IMPLEMENTATION",
        "title": "화면에 보이는 본문을 검색엔진과 스크린리더에도",
        "paragraphs": [
          "브라우저 마운트 전에는 로딩 화면만 반환해 프리렌더 HTML에서 커리큘럼 본문이 빠지는 문제를 해결했습니다. 반응형 표시는 CSS로 분리하고 과정 상세·FAQ·커뮤니티 상세에는 서버 데이터 조회와 렌더링을 적용했습니다. FAQ의 접힌 답변도 HTML에 남겨 구조화 데이터와 실제 본문을 일치시켰습니다.",
          "JSON-LD·sitemap·수정일 메타데이터와 크롤러 정책을 정비하고, 당시 공개 페이지 점검에서 이미지 대체 텍스트 누락 33건을 0건으로 줄였습니다. 검색 노출을 위한 HTML과 접근성 결함의 개선이며 검색 유입 증가율은 측정하지 않았습니다."
        ]
      },
      {
        "label": "03 / FLOW",
        "title": "보지 않은 하단 영역의 요청은 스크롤에 맞춰",
        "paragraphs": [
          "긴 메인 화면에서 하단 영역 9개를 dynamic import로 분리하고, 스크롤로 가까워질 때 하위 컴포넌트를 마운트하도록 구성했습니다. 코드뿐 아니라 각 영역의 API 요청 시점도 뒤로 미뤘습니다. 초기 번들 크기나 LCP의 전후 측정값은 남아 있지 않아 성능 개선 비율로 환산하지 않았습니다."
        ]
      },
      {
        "label": "04 / QUALITY",
        "title": "브랜드 화면의 표현과 사용법을 한곳에",
        "paragraphs": [
          "브랜드 공통 UI를 상위 패키지로 분리하고 디자인 토큰·Storybook과 연결했습니다. 화면마다 비슷한 버튼을 만드는 대신 같은 표현과 사용법을 확인할 수 있게 했습니다.",
          "표현 계층은 공유 UI 패키지와 디자인 토큰·Storybook으로 옮기고, 폼과 API 어댑터는 앱에 남겼습니다. 공개 라우트 24개를 같은 1440×900 조건에서 대조해 간격 회귀 2건을 수정했습니다.",
          "11월에는 Figma 변수와 코드 토큰을 대조해 글자 토큰 2건을 수정하고 모서리 둥글기 9종을 테마에 추가했습니다. 앞서 만든 아이콘 동기화 시제품은 적용 대상이 한 앱에 한정되어 도입을 취소했습니다. 자동 생성 범위를 넓히기보다 실제로 쓰는 디자인 기준을 맞추는 데 집중했습니다."
        ]
      },
      {
        "label": "05 / OPERATIONS",
        "title": "세션 복구와 정보 노출을 서로 다른 문제로 다루기",
        "paragraphs": [
          "브랜드 웹·어드민의 토큰 저장과 전달을 HttpOnly JWT 쿠키와 서버 중계(BFF)로 옮겨 브라우저 JavaScript가 토큰을 직접 읽는 경로를 줄였습니다. 회전형 토큰의 동시 갱신은 요청 공유와 DB 조건부 갱신으로 다루고, 개발·운영 환경의 쿠키 충돌과 어드민 Origin 검증도 정비했습니다.",
          "XSS 대응을 정리하며 살펴본 토큰 탈취 위험을 실제 인증 구조와 연결했습니다. HttpOnly와 BFF는 XSS 자체를 막는 장치가 아니므로, 스크립트 실행 방어와 토큰 접근 제한을 구분합니다. GA4 점검에서는 URL에 포함된 로그인 아이디가 분석 도구로 전송되는 경로를 찾아 주소 구조를 변경했습니다."
        ]
      },
      {
        "label": "06 / DATA",
        "title": "게시물 수정과 비공개 전환을 다음 조회에 반영",
        "paragraphs": [
          "관리자에서 게시물을 저장·삭제하거나 게시 여부를 바꾸면 공개 목록·상세·sitemap의 캐시 태그를 함께 무효화하도록 연결했습니다. 목록 60초·상세 5분·sitemap 1시간의 캐시 재검증 간격을 기다리는 대신, 무효화 성공 후 다음 요청부터 갱신하도록 바꿨습니다.",
          "ISR 캐싱을 유지하고 저장 시에만 무효화를 요청해 주기적 폴링을 추가하지 않았습니다. 공유 태그 함수로 관리자와 웹의 규칙을 맞추고 기존 배너 무효화 서비스를 재사용했습니다. 수치는 기존 캐시 설정의 최대 대기이며 운영 지연시간의 실측 개선율이 아닙니다. 무효화 실패 시 저장은 유지하고 기존 ISR 만료로 갱신합니다."
        ]
      },
      {
        "label": "07 / LAUNCH",
        "title": "강좌 오픈 뒤 바뀌는 결제와 접근 정책까지",
        "paragraphs": [
          "퍼플온 강좌의 소개·신청·결제와 관리자 공고·신청 현황 화면을 개발했습니다. 2026년 6월 오픈에서 쿠폰 0원 주문이 멈추자 일반 주문은 무료 확정, 정기결제는 빌링 확정으로 분리했습니다. 수정 화면에서 금액을 다시 나누지 않도록 입력 총액을 원본으로 저장했습니다.",
          "운영 숨김은 배포 주소, 모집 오픈은 시각으로 분리하고 결제 페이지 캐시 금지·배송지 수집·결제 목록 엑셀을 연결했습니다. 이후 퍼플몰 꾸러미·복합과세 결제도 반영했습니다. 11월 기록에서 관리자 환불 개편은 릴리즈에 포함됐지만 학부모 구매 취소 요청은 운영 스위치로 꺼져 있습니다."
        ]
      },
      {
        "label": "08 / ANALYTICS",
        "title": "분석에서 발견한 신청 장벽을 실험으로",
        "paragraphs": [
          "GA4 페이지뷰와 회원가입·입학 신청 등 커스텀 이벤트 37종을 구현했습니다. 단일 URL 안의 단계 진입·이탈·인증 결과를 구분하고, 문자 앱 전환을 이탈로 중복 집계하지 않도록 생명주기를 정리했습니다.",
          "상담 신청을 완료하지 않은 방문자의 94%가 한 칸도 입력하지 않았다는 당시 분석을 바탕으로 기존 9칸 신청서와 3칸 간단 신청서를 비교하는 A/B 실험을 웹·API·DB·어드민에 구현했습니다. 수정 링크의 본인 확인·토큰 중계·재방문 가림을 보완했습니다. 11월 24일 기록상 dev 병합이며 운영 반영과 전환율 효과는 확인되지 않았습니다."
        ]
      },
      {
        "label": "09 / EVENT",
        "title": "초대부터 추첨·배송까지 한 번만 처리하기",
        "paragraphs": [
          "럭키 캡슐 이벤트의 친구 초대·응모권 지급·추첨·배송비 결제와 관리자 운영 화면을 연결했습니다. 멱등 지급과 조건부 UPDATE로 중복 요청·동시 추첨을 다루고, 개인정보 열람 기록 저장이 실패하면 열람도 허용하지 않도록 했습니다.",
          "37개 시나리오를 단위·실제 MySQL 통합·E2E 테스트에 연결해 오픈 전 결함 18건을 발견했습니다. 11월 2일 오픈 기록이며 참여율·보상 수령률 개선은 측정하지 않았습니다."
        ]
      },
      {
        "label": "10 / DOCUMENTS",
        "title": "같은 서류를 브라우저와 앱에서 받도록",
        "paragraphs": [
          "영수증·명세서·교육 납입자 증명서·학습 수료증 4종을 브라우저 인쇄에서 클라이언트 PDF 생성으로 전환했습니다. 한글 폰트와 허용 호스트만 받는 이미지 프록시를 연결하고, 공통 다운로드 함수에서 브라우저 저장과 앱 브리지를 분기했습니다.",
          "트렌드 리포트 PDF는 화면 조회 결과를 재사용하고 없는 항목은 「(예시)」로 구분했습니다. 생성 중 자녀·리포트가 바뀌면 저장을 취소하고 브리지 전송 직전에도 대상을 재확인합니다. 11월 20일 dev 병합 기준이며 앱 웹뷰 실기기 저장은 확인 전입니다."
        ]
      },
      {
        "label": "11 / AI COUNSELING",
        "title": "답변 생성보다 답할 수 있는 범위를 먼저 정하기",
        "paragraphs": [
          "공개 FAQ·공지·화면 자료에서 글자 일치와 의미 검색을 결합해 근거를 찾고, 답을 보내기 전 원문과 대조하는 AI 상담사를 개발했습니다. 개인정보는 외부 전송 전에 가리거나 차단하고, 근거가 부족한 질문은 기존 문의 화면으로 안내합니다. 대화 복구·서버 사용 한도·운영 스위치를 함께 구성했습니다.",
          "초기 실제 상담 질문 평가가 출시 기준에 못 미쳐 공개를 보류하고, 근거 자료를 표시한 2,000문항 평가 도구와 관리자 검토 화면을 만들었습니다. 12월 3일 기록의 자료 질문 정확도는 91.8%입니다. 직접 채점 표본의 95.4%는 평가 범위가 달라 별도로 봅니다. 11월 27일 dev 병합 후 개발서버에서 검증 중이며 운영은 비활성입니다. 실제 사용자 효과는 측정하지 않았습니다."
        ]
      },
      {
        "label": "12 / INPUT & STATES",
        "title": "빈 결과·조회 실패·입력 중 상태를 구분하기",
        "paragraphs": [
          "홈페이지·마이페이지·퍼플잉글리시 목록에서 정상 0건과 조회 실패를 분리하고 재시도 안내를 추가했습니다. 인증 실패는 기존 전역 복구로 보내되 일반 조회 실패는 화면에서 처리하며, 페이지 이동은 전체 건수를 기준으로 판단하도록 맞췄습니다.",
          "한글 조합 중 Enter로 마지막 글자가 빠지는 문제는 Safari의 조합 상태까지 고려해 공통 도우미로 처리했습니다. Semgrep 규칙으로 신규 위반을 push 전에 차단하고, 기존 위반 42곳을 공통화·예외 검토·오탐 수정으로 0곳까지 정리했습니다."
        ]
      }
    ],
    "evidence": [
      pr(7761, "게시물·sitemap 온디맨드 캐시 갱신"),
      pr(7255, "SSR·구조화 데이터 · alt 누락 33건 → 0건"),
      pr(7674, "브랜드 공통 UI · 24개 화면 대조"),
      pr(2471, "입학 신청·전형료 결제 3개 수단"),
      pr(6192, "신청 중 자녀 추가"),
      pr(7816, "공식 결제 SDK·타입 경계"),
      pr(7295, "메인 코드 분할·요청 지연"),
      pr(7293, "메인 lazy mount"),
      pr(7315, "강좌 목록 렌더링"),
      {
        "label": "인증 구조 개편 · 토큰 접근 경계와 세션 복구",
        "url": "https://velog.io/@j2an/auth-security-journey"
      },
      {
        "label": "결제 도입·실패 후 재시도·승인 재확인",
        "url": "https://velog.io/@j2an/tosspayments-nine-month-journey"
      },
      {
        "label": "XSS 공격 대응 프론트엔드 가이드",
        "url": "https://velog.io/@j2an/XSS-공격-대응-프론트엔드-가이드"
      },
      {
        "label": "GA4 · URL을 통한 개인정보 전송 경로 개선",
        "url": "https://velog.io/@j2an/ga4-privacy-measurement-journey"
      },
      pr(11047, "입학 버튼·승급 대상 분기"),
      pr(4863, "퍼플온 오픈"),
      pr(11483, "퍼플몰 결제·환불 개편 · 학부모 취소 요청 비활성"),
      pr(9894, "GA4 커스텀 이벤트 37종"),
      pr(11050, "상담 신청 A/B 실험 · dev 병합"),
      pr(10996, "럭키 캡슐 운영 현황"),
      pr(1727, "증빙 PDF 파일 발급"),
      pr(11980, "트렌드 리포트 PDF · dev 병합"),
      pr(11245, "AI 상담사 · dev 병합·운영 비활성"),
      pr(11762, "빈 목록·조회 실패 분리"),
      pr(11804, "한글 조합 Enter 위반 정리"),
      pr(12244, "Figma·코드 디자인 토큰 대조")
    ]
  },
  {
    slug: "hanwha-vision",
    group: "investi",
    name: "HanwhaVision STEP",
    category: "GLOBAL SERVICE · CLIENT PROJECT",
    year: "2025",
    period: "2025.03 — 2025.09",
    summary: "글로벌 파트너 서비스의 인증·다국어·문서 경험을 안정적으로.",
    headline: "운영 중 발생하는 문제를 끝까지 추적합니다.",
    role: "인베스티 소속 · 클라이언트/일부 관리자 화면 개발 · 1페이즈 후반 참여",
    team: "8명 · FE 2 / BE 2 / 디자인 3 / PM 1",
    image: "/images/hanwha-step.webp",
    imageAlt: "한화비전 STEP 글로벌 파트너 서비스 소개 화면",
    tone: "orange",
    stack: [
      "Next.js",
      "TypeScript",
      "next-intl",
      "React Hook Form",
      "Zod",
      "react-pdf",
    ],
    highlights: [
      "동시 요청과 토큰 재발급 이슈 안정화",
      "다국어 언어팩 설계 보조",
      "OTP 로그인·정형 PDF·공통 입력 컴포넌트 구현",
    ],
    sections: [
      {
        label: "01 / CONTEXT",
        title: "새 기능보다 운영의 경계가 중요했던 시점",
        paragraphs: [
          "한화비전 클라이언트 프로젝트의 1페이즈 후반에 참여해 기능 개발과 유지보수를 수행했습니다. 인증 관리, 다국어, 문서 다운로드, 입력 컴포넌트 등 서비스 여러 곳에 영향을 미치는 영역을 맡았습니다.",
          "한화비전에 직접 고용된 경력이 아니라 클라이언트 프로젝트 참여 경험입니다. 다국어 설계는 보조 역할로 참여했습니다.",
        ],
      },
      {
        label: "02 / AUTHENTICATION",
        title: "토큰 재발급과 페이지 검증의 실행 순서",
        paragraphs: [
          "미들웨어의 재발급과 layout 검증이 경합하면서 쿠키 저장 전에 인증이 실패하거나 재발급이 반복되는 문제가 발생했습니다. 오래 비활성화한 탭에서도 화면의 로그인 상태와 요청의 인증 상태가 어긋났습니다.",
          "API 요청 경로에 검증·재발급 처리를 모으고 Mutex로 실행 순서를 제어했습니다. 쿠키 저장 결과를 Promise로 반환해 이후 헤더 설정과 실패 시 이동을 결정했습니다. 페이지 진입 검증과 API 요청 경로는 각각의 상황에 맞게 분리했습니다.",
          "당시 설계는 안정화와 함께 요청 직렬화의 성능 비용도 남겼습니다. 이 한계를 숨기지 않고, 이후 인증 설계에서 클라이언트와 서버의 책임을 더 명확히 나누는 기준으로 삼았습니다.",
        ],
      },
      {
        label: "03 / REUSABLE INTERFACES",
        title: "입력과 문서를 일관된 구조로",
        paragraphs: [
          "공통 입력 UI를 Basic Input → Label Input → Form Controller 계층으로 나누었습니다. UI 표현과 폼 연동의 책임을 분리하고 React Hook Form·Zod로 유효성 검사 규칙을 선언하도록 정리했습니다.",
          "약관·파트너 등급 확인서·동의서는 문서가 정형화되고 한글·다국어 폰트를 포함해야 했습니다. 이미지 캡처 방식과 비교해 텍스트·폰트·반복 문서 구성을 제어할 수 있는 react-pdf/renderer를 선택했습니다.",
        ],
      },
      {
        label: "04 / DELIVERY",
        title: "배포 이후의 오래 열린 탭까지 고려",
        paragraphs: [
          "배포 버전을 서버에서 캐시 없이 확인하고, 이전 상태가 남은 브라우저를 새 버전으로 전환하는 흐름을 구현했습니다. 여러 탭에는 BroadcastChannel로 상태 변경을 알렸습니다.",
          "케이스별 검증 후 운영에 적용한 경험입니다. 처리 시간 감소나 장애 감소율은 별도 측정 자료가 없어 수치로 표현하지 않습니다.",
        ],
      },
      {
        "label": "05 / GLOBAL OPERATIONS",
        "title": "다국어와 OTP를 실제 운영 흐름에 연결",
        "paragraphs": [
          "Google Authenticator 기반 OTP 로그인 기능과 일부 관리자 화면을 개발했습니다. 인증은 로그인 화면 하나로 끝나지 않아, 토큰 만료·활성/비활성 탭·페이지 이동·API 호출 상황을 구분해 테스트 케이스를 정리했습니다.",
          "next-intl 언어팩 설계에는 보조 역할로 참여했습니다. Google Spreadsheet에서 관리하는 번역을 명령 실행으로 언어별 JSON에 반영하고 locale 경로와 연결하는 흐름을 다뤄, 번역 수정과 화면 개발이 같은 기준으로 진행되도록 도왔습니다."
        ]
      },
    ],
    evidence: [{ label: "2025 입사 포트폴리오 · 3–12페이지" }, { label: "2025 이력서 · 2페이지: OTP·다국어·관리자 화면·인증 검증" }],
  },
  {
    slug: "co-play",
    group: "investi",
    name: "Co-Play Platform",
    category: "PLATFORM · FRONTEND ARCHITECTURE",
    year: "2024–25",
    period: "2024.09 — 2025.02",
    summary: "FE 1명으로 시작한 제품에, 팀이 이어갈 수 있는 기반을.",
    headline: "혼자 만드는 것과, 함께 이어가는 것은 다릅니다.",
    role: "인베스티 소속 · 프론트엔드 아키텍처·기능 개발 주도 · 채팅 개발 보조",
    team: "4명 · 디자인 / FE / BE / PL 각 1명",
    image: "/images/co-play.svg",
    imageAlt: "UI·API·타입 패키지를 여러 앱에서 재사용하는 모노레포 구조 설명",
    illustration: true,
    tone: "blue",
    stack: [
      "Next.js",
      "Turborepo",
      "pnpm",
      "Storybook",
      "OpenAPI",
      "TanStack Virtual",
    ],
    highlights: [
      "모노레포·공통 컴포넌트·개발 규칙 구축",
      "OpenAPI 기반 타입 자동 생성",
      "역방향 채팅 가상화·이미지 로딩 UX",
    ],
    sections: [
      {
        label: "01 / CONTEXT",
        title: "FE 한 명이 맡은 제품의 초기 구조",
        paragraphs: [
          "사용자 간 크레딧 교환을 통한 공동 활동 플랫폼에서 웹 아키텍처와 기능 개발을 주도했습니다. 문서에서 비공개로 유지한 서비스명과 실제 운영 화면은 공개하지 않습니다.",
          "초기 팀이 구현 속도를 내면서도 이후 합류할 개발자가 같은 구조에서 작업할 수 있도록 공통 기반을 먼저 정리했습니다.",
        ],
      },
      {
        label: "02 / FOUNDATION",
        title: "앱이 늘어나도 같은 언어로 개발하기",
        paragraphs: [
          "Turborepo·pnpm 기반으로 공통 UI, 타입, API, 유틸을 상위 패키지에서 재사용하는 구조를 구축했습니다. Volta와 catalog로 실행 환경·의존성 버전의 일관성을 관리했습니다.",
          "네이밍·브랜치·오류 처리 규칙을 문서화하고, Figma 가이드를 공통 컴포넌트와 연결했습니다. JSDoc과 Storybook으로 이후 합류한 개발자도 사용법을 확인할 수 있게 했습니다.",
        ],
      },
      {
        label: "03 / CONTRACTS",
        title: "API와 클라이언트 사이의 계약을 자동으로",
        paragraphs: [
          "Swagger 문서에서 openapi-typescript로 요청·응답 타입을 생성해 공통 패키지로 제공했습니다. 타입을 화면마다 따로 작성하는 비용과 서버 계약과의 불일치 가능성을 줄이는 방향입니다.",
          "API·인증 오류는 상태 코드·메시지 계약으로 연결해 사용자에게 이해 가능한 안내를 제공했습니다.",
        ],
      },
      {
        label: "04 / EXPERIENCE",
        title: "많아지는 데이터와 기다리는 시간을 다루기",
        paragraphs: [
          "채팅 기록을 위로 더 불러오면서 DOM 노드가 계속 늘어나는 문제에 TanStack Virtual을 적용했습니다. 화면에 필요한 노드 수를 제한하고 상단의 로딩 아이템을 기준으로 이전 기록을 조회했습니다.",
          "느린 아이템 이미지에는 BlurHash를 검토·적용해 실제 이미지가 준비되기 전의 시각적 공백을 줄였습니다. 이 사례는 로딩 UX 개선이며 LCP나 FPS의 측정 성과는 아닙니다.",
        ],
      },
      {
        "label": "05 / SERVER RENDERING",
        "title": "초기 데이터와 클라이언트 캐시의 시작점을 맞추기",
        "paragraphs": [
          "초기 데이터가 필요한 화면에서 useQuery의 로딩 상태만 표시하던 흐름에 서버 prefetchQuery와 HydrationBoundary를 적용했습니다. 서버가 조회한 데이터를 클라이언트 캐시로 넘겨 첫 화면과 이후 요청이 같은 데이터를 기준으로 시작하도록 구성했습니다.",
          "역방향 채팅에서는 0번 아이템을 로딩 Skeleton으로 두고 실제 메시지를 뒤에 매핑했습니다. 이전 메시지 추가 시 scrollToIndex로 읽던 위치를 유지하는 방향으로 구현을 보조했습니다. 초기 렌더링과 누적 데이터 처리를 서로 다른 문제로 나누어 다뤘습니다."
        ]
      },
      {
        "label": "06 / PRODUCT OWNERSHIP",
        "title": "디자인 리소스가 부족할 때도 화면의 결정을 이어가기",
        "paragraphs": [
          "SNS 성격의 화면을 개발하는 과정에서 디자인 지원이 부족한 구간은 참고 서비스 조사와 Figma 와이어프레임으로 보완했습니다. 이해관계자에게 흐름을 공유하고 피드백을 반영한 뒤 UI 구현까지 이어갔습니다.",
          "API 오류는 code·status·message 형태로 정리하고 Axios와 인증 오류를 사용자 안내로 연결했습니다. 구조 설계, 화면 기획, 실패 상태 처리까지 FE 한 명이 맡은 책임을 문서와 재사용 컴포넌트로 남겼습니다."
        ]
      },
    ],
    evidence: [{ label: "2025 입사 포트폴리오 · 13–22페이지" }, { label: "2025 이력서 · 3페이지: 서버 prefetch·HydrationBoundary·역방향 가상화" }],
  },
  {
    slug: "dart",
    group: "independent",
    name: "D’art Gallery",
    category: "ART · TEAM PROJECT",
    year: "2024",
    period: "2024.05 — 2024.08",
    summary: "작품을 전시하는 즐거움과, 업로드를 기다리는 경험까지.",
    headline: "사용자가 기다리는 동안에도, 상태는 명확해야 합니다.",
    role: "전시 템플릿·생성 UX·반응형 화면·회원 기능",
    team: "7명 · FE 3 / BE 4",
    image: "/images/dart.webp",
    imageAlt: "Dart 온라인 작품 전시 서비스의 데스크톱·모바일 목업",
    tone: "cream",
    stack: ["React", "TypeScript", "Emotion", "React Query", "Zustand", "MSW"],
    highlights: [
      "문서 기록 기준 업로드 10초 → 6초",
      "압축·업로드·서버 처리의 진행 상태 표시",
      "3D 전시 템플릿·PR 기반 팀 협업",
    ],
    sections: [
      {
        label: "01 / CONTEXT",
        title: "누구나 자신의 작품을 전시하는 웹앱",
        paragraphs: [
          "전시 템플릿, 전시 생성, 반응형 소개·연락·404 화면, 회원정보·공유·리뷰 기능을 개발했습니다. 다량의 이미지를 올리는 전시 생성 과정에서 사용자가 요청 상태를 알기 어려운 문제가 있었습니다.",
        ],
      },
      {
        label: "02 / UPLOAD",
        title: "빠르게 만들고, 남은 기다림을 설명하기",
        paragraphs: [
          "browser-image-compression으로 이미지 요청 크기를 줄였습니다. 당시 Notion에 기록한 요청 시간은 평균 10초에서 6초로 줄었으며, 이는 그 프로젝트 환경의 기록이고 현재 다시 측정한 결과는 아닙니다.",
          "압축 시작, Axios onUploadProgress, 서버의 SSE 이벤트를 연결해 압축·전송·서버 처리의 진행 상태를 표현했습니다. 사용자에게 완료 여부가 불명확했던 기다림을 설명 가능한 단계로 바꾸었습니다.",
        ],
      },
      {
        label: "03 / AUTHENTICATION",
        title: "동시에 실패한 요청이 재발급을 반복하지 않도록",
        paragraphs: [
          "여러 API가 동시에 401을 받으면서 토큰 재발급이 반복되는 문제를 팀 코드 리뷰에서 논의했습니다. 첫 재발급이 완료될 때까지 후속 요청을 큐에 보관하고, 새 토큰이 설정되면 대기 요청을 이어가는 방식으로 정리했습니다.",
        ],
      },
      {
        label: "04 / COLLABORATION",
        title: "기능뿐 아니라 개발 흐름도 함께 설계",
        paragraphs: [
          "GitFlow와 PR 기반으로 협업하고, MSW를 사용해 API 연동 전 화면을 검증했습니다. 스타일 컴포넌트의 재사용, Portal 기반 모달, 공유 가능한 모달 경로를 다뤘습니다.",
        ],
        points: [
          "기술 선택의 이유를 코드 리뷰에서 설명하기",
          "시간 감소와 사용자가 느끼는 기다림을 구분하기",
          "실패·진행·완료 상태를 모두 제품의 일부로 설계하기",
        ],
      },
      {
        "label": "05 / IMMERSIVE GALLERY",
        "title": "작품 데이터 하나를 여러 전시 경험으로",
        "paragraphs": [
          "회전·그리드·슬라이드·스크롤 방식의 전시 템플릿을 구현하고, react-three-fiber 기반 3D 갤러리를 추가했습니다. 예제를 TypeScript와 실제 작품 데이터 구조에 맞게 수정하고, 작품 선택에 따른 카메라 이동과 상세 모달 연결을 다뤘습니다.",
          "3D 효과만 만드는 데서 끝내지 않고 전시 설명 모달에 라우트를 적용해 공유·직접 접근 흐름을 연결했습니다. 소개·연락 화면과 생성 진행 모달도 작은 화면에 맞게 조정했습니다."
        ]
      },
      {
        "label": "06 / ITERATION",
        "title": "PR에 남긴 실험을 다음 사용자 경험으로 연결",
        "paragraphs": [
          "팀 저장소에는 본인이 작성해 병합된 PR 37건이 남아 있습니다. 이미지 최적화 검토에서 압축 구현으로, SSE 연동에서 클릭 직후 진행 모달 표시로 이어지는 변경 기록을 대조했습니다. PR 수는 기여 이력이며 성능이나 생산성 지표로 사용하지 않습니다.",
          "SSE 초기 연동 PR에는 로컬 포워딩과 배포 서버에서 진행 이벤트가 다르게 도착한 문제가 기록되어 있습니다. 전송 구간은 Axios onUploadProgress로 분리해 표시하도록 후속 수정했습니다. 모든 환경에서 서버 진행률이 균등하게 갱신된다는 주장 대신, 구현한 단계와 당시 검증 한계를 구분합니다."
        ]
      },
    ],
    evidence: [
      {
        label: "Dart 프론트엔드 저장소",
        url: "https://github.com/Goorm-Lucky7/Dart_FE",
      },
      { label: "당시 프로젝트 기록" },
      {"label": "이미지 압축 구현 · 본인 PR #96", "url": "https://github.com/Goorm-Lucky7/Dart_FE/pull/96"},
      {"label": "즉시 진행 모달·전송률 · 본인 PR #146", "url": "https://github.com/Goorm-Lucky7/Dart_FE/pull/146"},
      {"label": "3D 전시 템플릿 · 본인 PR #127", "url": "https://github.com/Goorm-Lucky7/Dart_FE/pull/127"},
      {"label": "반응형·전시 설명 모달 경로 · 본인 PR #100", "url": "https://github.com/Goorm-Lucky7/Dart_FE/pull/100"},
    ],
  },
  {
    slug: "reading-lab",
    group: "purple",
    name: "퍼플아카데미 학습앱",
    category: "PURPLE · LEARNING APP",
    year: "2026",
    period: "2026.04 — 2026.06 · 구축 작업 기록 기준",
    summary: "퍼플아카데미 학습앱 내 ReadingLab 콘텐츠 개발. 학생의 독해·어휘 퀴즈와 관리자의 제작·검수 기능을 연결했습니다.",
    headline: "ReadingLab 콘텐츠를 제작·검수부터 학습 결과까지 연결합니다.",
    role: "학습앱 ReadingLab 콘텐츠·퀴즈 UI 및 관리자 연동 개발",
    team: "학생 화면과 운영 도구 공동 개발",
    image: "/images/reading-lab.svg",
    imageAlt: "콘텐츠 제작·검수·학습·결과를 연결한 Reading Lab 흐름 설명",
    illustration: true,
    tone: "green",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Ant Design",
      "MUI"
    ],
    highlights: [
      "ReadingLab 제작·검수·풀이·자동 제출 연결",
      "검수 미리보기와 학생 화면의 diff 판정 일치",
      "설정 enum·시간 단위 변환 경계 정리"
    ],
    sections: [
      {
        label: "01 / CONTEXT",
        title: "퍼플아카데미 학습앱 안의 ReadingLab 콘텐츠",
        paragraphs: [
          "ReadingLab은 독립 서비스가 아니라 퍼플아카데미 학습앱(app)의 독해·어휘 학습 콘텐츠입니다. 학습앱 전체를 신규 구축한 것이 아니라, 이 콘텐츠의 학생 화면과 관리자 기능 개발에 참여했습니다.",
          "학생의 퀴즈 UI와 관리자의 콘텐츠 제작·검수 UI는 같은 데이터 구조를 전제로 움직입니다. 콘텐츠를 넣을 도구와 실제 학습 화면을 함께 구축해 검증할 수 있게 했습니다."
        ]
      },
      {
        label: "02 / IMPLEMENTATION",
        title: "문제 유형과 콘텐츠 변경을 명확하게",
        paragraphs: [
          "독해와 어휘의 등록·검수 화면을 나누고, 학생의 퀴즈 풀이·타이머·자동 제출과 도서 단위 개정 이력을 연결했습니다. 검수자의 첨삭이 학생 화면에서 어떻게 보이는지 diff 함수로 미리 확인하도록 했습니다.",
          "두 앱에 복제된 diff 유틸의 LCS 비교 기준과 대소문자 판정 오류는 양쪽을 함께 수정했습니다. 영어 전용 입력은 태블릿의 둥근 따옴표까지 고려하고, 관리자 설정과 서버 enum·시간/분 변환을 한곳에 모아 데이터 계약을 맞췄습니다."
        ]
      },
      {
        label: "03 / SCOPE",
        title: "127개 파일보다 중요한 것은 연결 범위",
        paragraphs: [
          "초기 구축 PR은 학습앱과 관리자에 걸쳐 127개 파일을 변경했습니다. 파일 수는 작업 범위를 설명하는 기록이며 학습 효과를 입증하는 지표는 아닙니다.",
          "콘텐츠 제작 → 검수 → 학습 → 결과의 흐름을 하나의 기능으로 연결했습니다."
        ]
      }
    ],
    evidence: [
      pr(4345, "학습앱·관리자 구축"),
      pr(4407, "독해·어휘 검수 분리"),
      pr(5020, "리딩 배지·보상 연결"),
      pr(5838, "ReadingLab 입력·정합성 후속 개선")
    ]
  },
  {
    slug: "operations-platform",
    group: "purple",
    name: "Admin",
    category: "PURPLE · ADMIN / CRM",
    year: "2026",
    period: "2026.01 — 현재",
    summary: "관리자 CRM·대시보드·CS·동의·환불 개발과 운영 도구, AI 초안의 권한·비용·개인정보 보호.",
    headline: "보기 좋은 대시보드보다, 판단에 쓸 수 있는 대시보드.",
    role: "관리자 웹·API 개발 · 학생 관리·대시보드·운영 도구",
    team: "행정·CS 업무와 제품 개발팀 협업",
    image: "/images/operations.svg",
    imageAlt: "실시간 지표와 문의·알림을 연결하는 운영 플랫폼 개념도",
    illustration: true,
    tone: "orange",
    stack: [
      "Next.js",
      "GraphQL",
      "NestJS",
      "TypeORM",
      "MySQL",
      "NHN Cloud",
      "Redis",
      "GitHub Actions"
    ],
    highlights: [
      "실시간 대시보드 DB 왕복 20~21회 → 10~11회",
      "CRM·T관리 학생 상세 동일 구현 50개 공통화",
      "CS 답변 템플릿 28종·알림톡 운영 화면"
    ],
    sections: [
      {
        label: "01 / CONTEXT",
        title: "캐시 없이, 실시간 조회 비용을 줄이기",
        paragraphs: [
          "마스터 대시보드의 현황·LMS·매출 상세를 연결하고 GraphQL 조회 기반을 구축했습니다. 상단 영역은 중복 집계를 합쳐 DB 왕복을 20–21회에서 10–11회로 줄였습니다. 매출 카드 조회는 9회에서 2회로 줄였습니다.",
          "상단 전체의 왕복은 47.6~50%, 매출 카드 왕복은 77.8% 감소했습니다. 정규 재원 쿼리의 관계 조인도 10개에서 3개로 줄였습니다. 코드 경로의 횟수 비교이며 API 응답시간 감소율은 아닙니다. 캐시를 추가하지 않고 요청별 실시간 기준 시각을 유지했습니다.",
          "학부모 요약 카드는 반복 상관 집계를 상태 그룹 조회와 최신 동의 조회로 바꿔 60초 후 취소되던 요청에 대응했습니다. 당시 운영 DB의 약 2.6만 명 대상 핵심 그룹 조회는 767ms에 완료됐습니다. 핵심 쿼리 한 번의 측정값으로 전체 API 응답시간이나 p95와 구분합니다."
        ]
      },
      {
        label: "02 / IMPLEMENTATION",
        title: "숫자의 정의를 코드와 문서에 함께 남기기",
        paragraphs: [
          "고정 문구로 표시하던 처리 업무 카드를 실데이터 집계로 바꾸었습니다. 자동결제 실패 카드에는 주문 상태만이 아니라 실제 구독 상태를 반영해 운영자가 처리해야 할 대상을 정확히 보여 주었습니다.",
          "집계 기준과 데이터 한계를 도메인 문서와 화면에 함께 표현했습니다. 필요한 데이터가 없는 SLA나 담당자 부하 지표는 임의로 만들지 않고 구현 가능한 범위를 설명했습니다."
        ]
      },
      {
        label: "03 / FLOW",
        title: "문의와 알림을 운영자의 작업 흐름으로",
        paragraphs: [
          "학부모·퍼플잉글리시·티처 본원 문의의 원천 테이블을 유지하면서 공통 색인으로 통합 문의함을 구성했습니다. 상세·답변은 원천 서비스에 위임하고, 5개 상세 모달에 URL을 부여해 공유·뒤로가기·새로고침을 연결했습니다. TypeORM 정렬 오류는 가짜 쿼리 객체 대신 실제 ORM 메타데이터와 QueryBuilder로 재현해 고정했습니다.",
          "당시 운영 DB 답변 10,953건의 문장 빈도와 전문 중복을 분석하고 최근 1년의 사용 여부를 재확인해 초기 답변 템플릿 28종을 설계했습니다. 퍼플아카데미 CS 14종·퍼플잉글리시 CS 4종·티처 본원 문의 10종을 각 업무 화면에 연결했습니다.",
          "공통 선택기로 학생명·원번·날짜를 자동 치환하고, 채워지지 않은 변수는 경고와 전송 전 확인으로 안내했습니다. 기존 답변의 직접 편집 여부에 따라 교체와 추가를 구분해 통화 기록을 보존했습니다. 운영자는 관리 화면에서 배포 없이 문구·노출·순서를 바꿀 수 있습니다. 분석 건수와 구축 범위이며 응대 시간 단축률은 측정하지 않았습니다.",
          "알림톡은 관리자와 NHN Cloud의 양방향 관리·선택 동기화로 연결했습니다. 수정안이 검수 중이어도 기존 승인본은 계속 발송할 수 있도록 승인 상태와 발송 가능 상태를 분리했습니다."
        ]
      },
      {
        label: "04 / QUALITY",
        title: "동의 결과뿐 아니라 발생한 맥락도 저장",
        paragraphs: [
          "광고성 정보 수신 동의를 확인 불가·동의·미동의로 나누고 동의·철회 시각과 12종 접점을 기록했습니다. 신청과 동의 저장을 같은 트랜잭션으로 묶어 데이터가 따로 성공하지 않게 했습니다.",
          "접점에서 서비스로 이어지는 매핑은 Record 타입으로 완결성을 확인합니다. 기존 이력으로 복원한 시각의 한계도 문서에 남겨 확인되지 않은 사실을 확정하지 않았습니다.",
          "11월에는 학부모 목록·모수 관리·이벤트 등 6개 화면의 동의 판정을 학부모 전역 상태 하나로 통일했습니다. 일괄 이전 전 임시 조치와 이전 후 기준 통일을 나눠 배포하고, 공통 발송 조건에서 내부 테스트 계정을 제외했습니다. 주소 확인 팝업도 기동의자에게 선택 동의를 다시 묻지 않도록 맞췄습니다."
        ]
      },
      {
        label: "05 / OPERATIONS",
        title: "CRM·T관리 학생 상세를 공통 모듈로",
        paragraphs: [
          "CRM과 T관리의 학생 상세에 동일 구현 50개, 10,401줄이 중복되어 있었습니다. 공통 모듈로 통합하면서 화면에 의도된 차이 9개는 라우트 어댑터로 남겼습니다. 재사용과 업무별 차이를 함께 표현한 설계입니다.",
          "공통 기능의 수정 지점을 2곳에서 1곳으로 줄였습니다. 이관 목록·라우트 역참조 구조 검사를 추가하고 관리자 소스 테스트 282건·API 경계 테스트 3건과 빌드로 확인했습니다. 10,401줄은 동일 구현 규모이며 순삭제량이 아닙니다. 이 작업의 실제 학생 화면 픽셀 비교는 진행하지 못했습니다."
        ]
      },
      {
        label: "06 / DATA",
        title: "저장 뒤 어떤 화면이 갱신되는가",
        paragraphs: [
          "관리자의 요청과 캐시 처리 방식을 정비했습니다. 화면별 응답 래퍼와 타입 우회를 공통 ApiResponse 계약으로 줄이고, 변경 성공 후 관련 데이터가 갱신되는 규칙을 명확하게 했습니다.",
          "API 경계 정비 PR에서는 구형 컴포넌트 8개 삭제와 활성 참조 10곳 교체로 코드 4,164줄을 순감했습니다(+1,182 / −5,346). 기존 예외 432건은 감소만 허용하는 자동 검사 기준으로 두어, 신규 위반과 해결 후 남은 예외를 모두 검출하도록 했습니다. 삭제 줄 수를 개발 시간 절감률로 환산하지 않았습니다."
        ]
      },
      {
        label: "07 / TEAM",
        title: "사람과 AI가 같은 규칙을 확인하도록",
        paragraphs: [
          "도메인 규칙을 코드 옆 문서에 정리해 코드 변경과 함께 리뷰하고 버전 관리할 수 있도록 기여했습니다. 145편의 도메인 문서 중 56편을 신규 작성했습니다. 규칙은 한 문서에서 정의하고 결정 이유는 ADR로 분리했습니다. 팀 공용 AI 스킬 저장소에는 규칙 검사·업데이트 훅·CI를 연결해 사람이든 에이전트든 최신 기준을 읽도록 개선했습니다.",
          "공유 스킬의 자동 업데이트를 세션 시작 대기에서 백그라운드 갱신·다음 프롬프트 안내로 바꾸고, 구조·버전·문서 드리프트를 CI로 검사했습니다. 이후 규칙 기반 테스트와 영향·요구사항·UX·반응형 검수, 코드에서 Figma로 작업 결과를 전달하는 규칙을 더했습니다. 기존 팀 기반 위에 추가한 기여이며 팀 전체 생산성 향상률로 환산하지 않았습니다."
        ]
      },
      {
        label: "08 / EXPORTS",
        title: "큰 엑셀을 메모리에 모두 쌓지 않기",
        paragraphs: [
          "공통 업로드 모달과 예시 양식을 30여 개 일괄 등록 화면에 연결하고, 빈 행·헤더 공백·중복 매칭 결과를 행 번호별로 안내했습니다. 전체 원생 엑셀은 ID를 먼저 조회하고 1,000건씩 받아 스트리밍하는 방식으로 바꿨습니다.",
          "같은 출처 BFF가 응답 스트림을 그대로 전달하고 다운로드는 mutation 훅으로 통일했습니다. 업로드 파일의 실제 형식을 검사하고, 엑셀 반영 뒤 열린 편집 화면이 예전 값으로 덮어쓰는 경우는 409 충돌로 안내했습니다. 최대 메모리 사용량의 실측 개선율은 남아 있지 않습니다."
        ]
      },
      {
        label: "09 / WORKFLOWS",
        title: "승인·취소·환불의 경쟁과 실패 순서 다루기",
        paragraphs: [
          "해외 가입 승인·반려에는 처리 이력을 남기면서 개인정보·신분증을 파기하고, DB와 함께 롤백되지 않는 파일 삭제의 실패 방향과 처리 순서를 문서화했습니다. 회원 탈퇴는 즉시 삭제 외에 신청·상담·승인 절차를 만들고 조건부 UPDATE·유일성 제약·잠금으로 동시 신청과 승인을 다뤘습니다. 탈퇴 개편은 11월 24일 dev 병합·운영 반영 전입니다.",
          "퍼플몰 환불은 요청·금액 확정·최종 환불로 나누고, 멱등키·좁은 행 잠금·일관된 잠금 순서로 재고 복구와 중복 환불을 처리했습니다. 결제사 취소 내역을 대조해 외부 취소 성공 뒤 내부 DB 실패도 재확인하도록 했습니다. 11월 기록상 릴리즈 반영됐으며 학부모 구매 취소 요청은 비활성입니다."
        ]
      },
      {
        label: "10 / AI DRAFTS",
        title: "직원이 검토하는 AI 초안에도 비용·권한 경계가 필요합니다",
        paragraphs: [
          "과거 답변·FAQ 기반 AI 문의 답변 초안의 운영 전 보완을 맡았습니다. Redis 예약·정산으로 주간 비용 상한을 두고, 메뉴 권한을 서비스에서 재검사하며, 담당자가 실제 보낸 답을 정답지로 쓰는 평가 명령을 만들었습니다. 초안은 직원이 확인·수정하며 자동 발송하지 않습니다.",
          "12월 3일 기록까지 주소·생년월일·이름 가림과 1년 보관·탈퇴 즉시 삭제를 보완했습니다. 사람 확인이 없는 저장 경로는 이름 검사 서버 장애 시 저장하지 않도록 했습니다. 작업 브랜치 병합 상태이며 본 PR은 열려 있고 운영은 비활성입니다. 실제 AI 호출 품질·비용의 개선 수치는 아직 없습니다."
        ]
      },
      {
        label: "11 / GUIDANCE",
        title: "사용자가 필요할 때 여는 안내만 남기기",
        paragraphs: [
          "복잡한 메인 대문·팝업·배너 설정을 실제 양식에서 따라 하는 공통 안내 엔진으로 구성했습니다. 반응형·조건부 항목·스크롤·ESC 충돌을 공통 처리하고 화면별 단계 정의로 재사용했습니다. dev 병합 기준이며 운영 효과는 확인 전입니다.",
          "영상 도움말은 제공 중단 결정에 따라 제거했고, 자동 안내도 운영 전에 철회했습니다. 완료 기록 API·표·타입과 규칙까지 걷어내고 이미 적용된 Flyway 이력은 새 삭제 마이그레이션으로 이어갔습니다. 학부모용 코치마크 확장도 진행하지 않기로 해 PR을 닫았습니다."
        ]
      }
    ],
    evidence: [
      pr(8437, "DB 왕복 횟수 최적화"),
      pr(8974, "학부모 요약 시간 초과 해결 · 핵심 쿼리 767ms"),
      pr(8664, "통합 문의함"),
      pr(8849, "답변 템플릿"),
      pr(9089, "알림톡 양방향 관리"),
      pr(9277, "동의 접점·트랜잭션"),
      pr(9409, "구독 기준 집계"),
      pr(9226, "학생 상세 중복 통합"),
      pr(7580, "API 경계 검사 · 코드 4,164줄 순감"),
      pr(7151, "관리자 요청·캐시 정비"),
      pr(9320, "API 응답 계약"),
      {
        label: "운영 자립화 · 배너·팝업·알림톡 관리",
        url: "https://velog.io/@j2an/operations-self-service-journey"
      },
      {
        label: "공유 AI 스킬 · 자동 갱신과 드리프트 검사",
        url: "https://velog.io/@j2an/shared-ai-skills-operations-journey"
      },
      pr(11603, "6개 화면 수신 동의 기준 통일"),
      pr(11621, "광고 발송 테스트 계정 제외"),
      pr(11278, "탈퇴 신청·승인 · dev 병합·운영 전"),
      pr(11483, "환불·재고 동시성 처리"),
      pr(11222, "AI 답변 초안 · 본 PR 미병합"),
      pr(12451, "AI 초안 개인정보·보관 정책 보완"),
      pr(11431, "관리자 직접 따라하기 · dev 병합"),
      pr(11571, "자동 안내·완료 기록 제거")
    ]
  },
  {
    slug: "purple-english",
    group: "purple",
    name: "PurpleEnglish",
    category: "PURPLE · ENGLISH WEB / LEARNING APP",
    year: "2026",
    period: "2026.08 — 2026.11 · 이관·후속 개선 기록 기준",
    summary: "이관된 브랜드·학습앱의 운영 안정화와 태블릿 따라쓰기·학습권 첫 화면 성능 개선.",
    headline: "새로운 구조에서도, 익숙한 학습은 이어져야 합니다.",
    role: "브랜드·학습앱·API 이관 안정화 · 학습 성능·조회·결제 개선",
    team: "레거시 서비스와 모노레포 개발팀 협업",
    image: "/images/english-migration.svg",
    imageAlt: "레거시 학습 화면을 브랜드·학습앱·API로 이관하는 개념도",
    illustration: true,
    tone: "green",
    stack: [
      "Next.js",
      "React Query",
      "NestJS",
      "TypeScript",
      "Accessibility"
    ],
    highlights: [
      "따라쓰기 첫 누름 121.6 → 6.0ms · 로컬 동일 조건",
      "학습권 상품 표시 약 0.7초 단축 · 느린 4G 모의 측정",
      "인증 조회 3회 → 1회 · 로컬 검증"
    ],
    sections: [
      {
        label: "01 / PRESERVE",
        title: "어린이가 손으로 만지는 지점부터 검증",
        paragraphs: [
          "동료들이 이관한 브랜드 웹(eng·eng-api)과 학습앱(eng-app·eng-app-api)을 넘겨받아 기능 보완·QA·안정화를 수행했습니다. 브랜드의 가입·결제·자녀별 리포트와 학생 학습 인터랙션을 실제 브라우저에서 레거시와 대조했습니다.",
          "기존 브랜드·학습앱·API를 모노레포로 이관하면서 레거시 소스의 좌표·색상·SVG를 대조했습니다. 따라쓰기, 사이트워드 드래그, 알파벳 보드처럼 학습자가 직접 조작하는 위치와 판정을 보정했습니다.",
          "늦게 도착한 제출 요청이 현재 학습을 덮지 않도록 프론트와 API에서 대상 ID를 확인했습니다. 레슨 복습 진입과 자동재생이 막힌 상황도 함께 처리했습니다."
        ]
      },
      {
        label: "02 / BOUNDARIES",
        title: "같은 요청 함수가 다른 실패를 만들지 않도록",
        paragraphs: [
          "네 갈래로 흩어진 API 요청 함수를 하나의 경계로 정리하고 예외 처리 방식을 통일했습니다. 조회는 React Query로 옮겨 자녀별 쿼리 키와 상태를 분리했습니다.",
          "마이페이지에서는 동시 세션 요청을 공유하고 부모의 로그인 정보를 하위 메뉴에 전달해 인증 조회를 3회에서 1회로 줄였습니다(66.7% 감소). 4개 화면을 300ms 지연 모의 API로 각 3회 비교해 12회 모두 같은 결과를 확인했습니다. 운영 지연시간 측정값으로 확대하지 않았습니다.",
          "보안 검토에서는 인증 대상 검증, 로그의 민감 정보 제거, 반복 요청 제한을 개선했습니다. 결제·인증의 실패 안내와 재시도 경로도 함께 정리했습니다."
        ]
      },
      {
        label: "03 / ACCESSIBILITY",
        title: "키보드와 모바일에서도 끝까지 사용하기",
        paragraphs: [
          "팝업의 ESC 닫기·배경 스크롤 잠금·초점 순환·닫은 뒤 복귀를 공통 훅으로 처리했습니다. 모바일에서는 입력 자판, 터치 가능한 약관 라벨, 모달 여백을 다듬었습니다.",
          "조회 실패를 빈 화면이나 비로그인으로 오인하지 않도록 재시도 상태를 표현했습니다. 사용자가 취소한 결제는 오류와 구분했습니다."
        ]
      },
      {
        label: "04 / CUTOVER",
        title: "병합과 운영 전환을 별개의 단계로",
        paragraphs: [
          "검색용 메타데이터·구조화 데이터·사이트맵을 전환 설정과 연결하고, 이관 이후 학습·결제·인증 흐름을 브라우저로 검증했습니다. 11월에 갱신된 기록은 컷오버 지원까지 다룹니다. 최초 이관은 동료 기여이며, 검색 유입 증가나 운영 색인 완료의 수치로 표현하지 않습니다."
        ]
      },
      {
        label: "05 / PAYMENT",
        title: "결제 성공뿐 아니라, 기다리고 다시 시도하는 흐름까지",
        paragraphs: [
          "퍼플잉글리시 결제 이관에서는 동료가 구현한 서버 상태 전이 위에 실패 후 재시도, 승인 확인 중의 자동 재조회, 연장 결제 중복 확정 방지를 보강했습니다. 승인 여부가 불명확한 상태를 곧바로 실패로 처리하지 않고 사용자가 결과를 확인할 경로를 마련했습니다. 결제 성공률의 전후 변화는 측정하지 않았습니다."
        ]
      },
      {
        label: "06 / TRACING PERFORMANCE",
        title: "펜 지연을 입력·렌더·래스터·합성으로 나누기",
        paragraphs: [
          "태블릿 따라쓰기 지연을 실기기 Trace로 분석했습니다. 이동 중 React 전체 렌더를 제거하고 획 좌표·역행렬을 재사용했으며, SVG 마스크를 글자 영역으로 줄였습니다. 첫 입력 전 좌표 준비를 4ms 예산으로 나누고 펜과 정적 그림을 별도 레이어로 분리했습니다.",
          "로컬 동일 조건에서 이동 스크립트 902 → 158ms, 래스터 약 80% 감소, 첫 누름 처리 121.6 → 6.0ms를 확인했습니다. 기기 입력 지연과 화면 표시 지연은 별도이며, 모든 기기의 체감 지연이 같은 비율로 줄었다는 뜻은 아닙니다. 예상 위치는 표시만 보정하고 진행·완주 판정에는 실제 입력만 사용했습니다."
        ]
      },
      {
        label: "07 / FIRST HTML",
        title: "첫 HTML에 상품을 담고, 판매 시각은 다시 확인하기",
        paragraphs: [
          "학습권 안내·상세의 공개 상품을 서버에서 조회해 첫 HTML로 보내고 클라이언트 캐시의 시작값으로 사용했습니다. 공개 목록은 60초 캐시·2초 요청 취소를 적용하고, 요청 내 공유로 메타데이터와 페이지의 중복 조회를 막았습니다. 구매 자격은 주문 시 서버에서 다시 검사합니다.",
          "390px Chromium·캐시 비활성·각 5회 중앙값 기준 느린 4G에서 상품 표시가 696~741ms(17~18%) 앞당겨졌습니다. 썸네일 지연 로딩으로 첫 그림 시점을 기존 수준으로 유지했습니다. 모의 네트워크 측정이며 운영 효과는 별도 확인 대상입니다."
        ]
      }
    ],
    evidence: [
      pr(7904, "학습 제출 경합 보정"),
      pr(7977, "레거시 실측 대조"),
      pr(9490, "요청 경계 통일"),
      pr(9564, "자녀별 리포트 조회"),
      pr(9626, "인증 조회 3회 → 1회 · 4개 화면 반복 검증"),
      pr(9621, "모달 초점 순환"),
      pr(9530, "검색 전환 설정"),
      pr(10612, "따라쓰기 JS·React 렌더 개선"),
      pr(10673, "첫 누름 121.6 → 6.0ms · 로컬"),
      pr(10692, "펜·SVG 레이어 분리"),
      pr(11659, "학습권 첫 HTML · 느린 4G 측정")
    ]
  },
  {
    slug: "android-webview",
    group: "purple",
    name: "PurpleAcademyApp",
    category: "PURPLE · MOBILE APP",
    year: "2026",
    period: "2026.02 — 2026.10 · 작업 기록 기준",
    summary: "iOS·Android 웹뷰 브리지·다운로드·복구와 앱 전환·강제 업데이트·출시 자동화.",
    headline: "사용자는 웹과 네이티브의 경계를 구분하지 않습니다.",
    role: "PurpleAcademyApp 모바일 앱 개선 · React Native·Android 네이티브 연계",
    team: "퍼플아카데미 학습앱과 모바일 앱 연계",
    image: "/images/android-webview.svg",
    imageAlt: "Android 앱의 공개 다운로드 저장·웹뷰 복구·반응형 스플래시 개념도",
    illustration: true,
    tone: "blue",
    stack: [
      "React Native",
      "Android",
      "MediaStore",
      "WebView",
      "Lottie",
      "iOS",
      "GitHub Actions"
    ],
    highlights: [
      "웹·앱 브리지와 MediaStore 다운로드·복구",
      "웹에서 구버전 앱 판정·스토어 공개 뒤 활성화",
      "iOS·Android 빌드·서명·업로드 자동화 · 기록상 16분"
    ],
    sections: [
      {
        label: "01 / FILES",
        title: "다운로드 완료가 파일을 찾을 수 있다는 뜻은 아니었습니다",
        paragraphs: [
          "앱 내부에 저장된 파일은 파일 관리자에서 보이지 않고 앱 삭제 시 사라졌습니다. Android 네이티브 모듈에서 MediaStore.Downloads에 복사한 뒤 공개하도록 개선했습니다.",
          "이미지·영상·오디오는 MIME과 확장자를 대조해 각각의 공개 폴더로 분기했습니다. 새 네이티브 기능이 없는 구버전 바이너리는 기존 경로로 폴백해 다운로드를 유지합니다."
        ]
      },
      {
        label: "02 / RECOVERY",
        title: "흰 화면 대신, 다시 이어갈 수 있는 상태",
        paragraphs: [
          "웹뷰 프로세스가 종료되면 자동으로 복구하고 재시도 화면을 표시했습니다. 인터넷이 끊겨도 안내가 보여야 하므로 오류 화면의 자산은 앱에 포함했습니다.",
          "알림 권한 안내는 거부 후에도 앱을 계속 사용할 수 있게 했습니다. 서비스 알림과 광고성 정보 수신 안내의 맥락도 구분했습니다."
        ]
      },
      {
        label: "03 / RESPONSIVE",
        title: "휴대폰 한 크기만을 가정하지 않기",
        paragraphs: [
          "Lottie 스플래시를 창의 짧은 변을 기준으로 맞춰 태블릿 가로와 분할 창에서 잘리지 않게 조정하고 테스트했습니다. 브라우저의 반응형 설계가 앱의 시작 화면까지 이어진 사례입니다."
        ]
      },
      {
        label: "04 / WEB & APP",
        title: "웹과 앱이 따로 배포돼도 이어지는 사용자 흐름",
        paragraphs: [
          "React Native 웹뷰 앱과 브랜드 웹 사이의 메시지 브리지를 확장해 결제는 외부 브라우저로 연결하고, 웹 모달이 열렸을 때 앱의 뒤로가기가 먼저 모달을 닫도록 맞췄습니다. Android에서는 Kotlin MediaStore 모듈로 다운로드 파일을 공용 폴더에 저장하고, 렌더러 종료 시 웹뷰를 재생성하도록 개선했습니다.",
          "모르는 메시지는 무시하고 새 네이티브 기능이 없는 버전은 기존 경로로 폴백하도록 설계했습니다. iOS·Android 빌드·서명·스토어 업로드 절차도 가이드로 정리했습니다. 빌드·업로드와 심사 제출·공개 출시는 구분하며, ASO 변경 이후 설치 성과는 아직 측정하지 않았습니다."
        ]
      },
      {
        label: "05 / RELEASE",
        title: "빌드·업로드와 최종 출시를 나누기",
        paragraphs: [
          "React Native 앱의 iOS·Android 빌드·서명 확인과 Play 내부 테스트·TestFlight 업로드를 GitHub Actions로 자동화했습니다. release 브랜치는 프로덕션 초안·App Store 출시 버전 연결까지 진행하고 최종 출시는 사람이 결정하도록 나눴습니다.",
          "빈 캐시 기준 실행 기록에서 약 16분을 확인하고 트리거·점검 결함을 실제 실행으로 수정했습니다. 플랫폼 설정으로 대신할 수 있는 기능은 제거했습니다. 이는 해당 워크플로의 실행 시간이며 앱 심사 시간이나 평균 출시 주기 감소율은 아닙니다."
        ]
      },
      {
        label: "06 / APP ENTRY",
        title: "이미 배포된 앱에도 업데이트 경로 만들기",
        paragraphs: [
          "강제 업데이트 코드가 없는 구버전 앱은 웹에서 전달받은 앱 버전을 검사해 스토어로 안내했습니다. 최소 버전 설정이 비거나 형식이 잘못되면 차단을 끄는 기본값을 두고, 스토어 공개 후 웹 설정을 활성화하는 순서로 운영에 적용했습니다.",
          "웹 → 앱 → 설치 → 리뷰의 흐름에 설치 안내·스토어 캠페인·GA 기기 구분·리뷰 트리거를 연결했습니다. ASO 문구와 빌드 업로드도 진행했으며 설치율·리뷰 증가의 인과 효과는 아직 측정하지 않았습니다."
        ]
      }
    ],
    evidence: [
      {
        label: "Android 앱 개선 #1",
        url: "https://github.com/PurpleAcademy-co-kr/AndroidPurpleAcademyApp/pull/1",
        private: true
      },
      {
        label: "Android 앱 개선 #2",
        url: "https://github.com/PurpleAcademy-co-kr/AndroidPurpleAcademyApp/pull/2",
        private: true
      },
      {
        label: "Android 앱 개선 #4",
        url: "https://github.com/PurpleAcademy-co-kr/AndroidPurpleAcademyApp/pull/4",
        private: true
      },
      {
        label: "Android 앱 개선 #5",
        url: "https://github.com/PurpleAcademy-co-kr/AndroidPurpleAcademyApp/pull/5",
        private: true
      },
      {
        label: "웹뷰 앱 · 브리지·다운로드·복구",
        url: "https://velog.io/@j2an/webview-app-eight-month-journey"
      },
      pr(10324, "스토어 공개 후 웹 강제 업데이트 활성화"),
      pr(10151, "웹·앱 유입 측정"),
      {
        label: "앱 출시 자동화 후속 개선",
        url: "https://github.com/PurpleAcademy-co-kr/AndroidPurpleAcademyApp/pull/20",
        private: true
      }
    ]
  },
  {
    slug: "memolinx",
    group: "independent",
    name: "MemoLinx",
    category: "PERSONAL · SOCIAL WEB APP",
    year: "2024",
    period: "2024.03 — 2024.04",
    summary: "메모를 사람들과 연결하는 개인 프로젝트.",
    headline: "기획부터 데이터 구조까지 직접 다룬 작은 제품.",
    role: "기획·UI·데이터베이스·프론트엔드 개인 개발",
    team: "개인 프로젝트",
    image: "/images/memolinx.webp",
    imageAlt: "MemoLinx 메모장 SNS 웹앱의 데스크톱·모바일 목업",
    tone: "green",
    stack: [
      "React",
      "TypeScript",
      "Firebase",
      "Redux Toolkit",
      "Styled Components",
    ],
    highlights: [
      "Firestore 데이터 모델·소셜 인증",
      "게시물·댓글 조회의 의존성 분리",
      "좋아요 낙관적 UI·실시간 반영",
    ],
    sections: [
      {
        label: "01 / OWNERSHIP",
        title: "메모장과 SNS를 결합한 제품",
        paragraphs: [
          "메모 작성·관리·꾸미기, 댓글·좋아요, 유저 정보, Google·GitHub 소셜 로그인을 구현했습니다. 기획과 UI, Firestore 데이터 모델을 함께 다뤘습니다.",
        ],
      },
      {
        label: "02 / INCIDENT",
        title: "서로를 다시 호출한 게시물과 댓글 조회",
        paragraphs: [
          "배포 전 테스트에서 useEffect 의존성 설계로 요청이 반복되어 1분 안에 Firestore 읽기 약 5만 건이 발생한 이력이 있습니다. 이는 사용자 규모가 아니라 잘못된 조회 흐름의 장애 기록입니다. 게시물 조회와 댓글 조회가 서로의 변화에 영향을 주는 구조를 분리하고, 댓글은 onSnapshot 실시간 구독과 해제로 관리했습니다.",
        ],
      },
      {
        label: "03 / FEEDBACK",
        title: "클릭한 결과를 바로 보여 주기",
        paragraphs: [
          "좋아요를 누른 뒤 새로고침해야 보이던 상태에 낙관적 UI를 도입했습니다. 사용자 반응을 먼저 화면에 표현하고 데이터와 맞춰 가는 방식을 학습했습니다.",
          "후속 커밋에서는 실시간 구독 결과에 좋아요 수뿐 아니라 현재 사용자의 선택 상태도 동기화하고, 누락된 배열은 빈 배열로 처리했습니다. 새로고침 후 선택 상태가 어긋나는 경계를 보완한 변경입니다.",
        ],
      },
      {
        "label": "04 / USER FEEDBACK",
        "title": "두 번의 베타 테스트를 제품 수정으로 연결",
        "paragraphs": [
          "당시 개인 프로젝트 기록에는 사용자 50명을 확보하고 두 차례 베타 테스트를 진행한 이력이 있습니다. 현재 활성 사용자 수가 아니라 2024년 테스트 당시의 기록입니다. Typeform으로 받은 의견을 GitHub 이슈 #12·#13에 나누어 개선 항목으로 관리했습니다.",
          "폴더 생성 결과를 인식하기 어렵다는 의견에는 생성 UX를 보완하고, 다른 사용자의 글을 보고 싶다는 의견에는 타 사용자 마이페이지 조회를 추가했습니다. 업로드한 메모의 수정 제한, 빈 이미지의 기본 이미지 처리, 회원가입 후 내비게이션 상태도 후속 피드백에 따라 수정했습니다."
        ]
      },
    ],
    evidence: [
      {
        label: "MemoLinx 저장소",
        url: "https://github.com/j2an777/MemoLinx-App",
      },
      { label: "프로젝트 기록" },
      {"label": "1차 베타 피드백과 처리 항목 · Issue #12", "url": "https://github.com/j2an777/MemoLinx-App/issues/12"},
      {"label": "2차 베타 피드백과 처리 항목 · Issue #13", "url": "https://github.com/j2an777/MemoLinx-App/issues/13"},
      {"label": "좋아요 실시간 상태 동기화 수정 · 커밋 522f3a8", "url": "https://github.com/j2an777/MemoLinx-App/commit/522f3a81fa"},
    ],
  },
];

export const projectGroups = [
  {
    id: "purple",
    name: "Purple Academy",
    label: "교육 플랫폼 · 개발 활동",
    description: "참여한 서비스 기준으로 브랜드 웹(PurpleAcademyWeb), 퍼플아카데미 학습앱, Admin, PurpleEnglish, 모바일 앱(PurpleAcademyApp)을 소개합니다. ReadingLab은 학습앱 내부 콘텐츠이며, 검색 최적화·공통화·운영 도구는 각 서비스의 작업으로 정리했습니다.",
  },
  {
    id: "investi",
    name: "인베스티",
    label: "2024.09 — 2025.09 · 실무 경험",
    description: "인베스티 소속으로 HanwhaVision STEP 클라이언트 프로젝트와 Co-Play 플랫폼 개발에 참여했습니다. 고객사 서비스의 운영 안정화와 초기 제품의 프론트엔드 기반 구축을 구분해 소개합니다.",
  },
  {
    id: "independent",
    name: "개인·팀 프로젝트",
    label: "2024 · 직접 만들고 검증한 제품",
    description: "D’art는 FE 3명·BE 4명이 함께 만든 온라인 전시 서비스이고, MemoLinx는 기획부터 개발·베타 피드백까지 진행한 개인 프로젝트입니다.",
  },
] as const;

export function getProjectGroups() {
  return projectGroups.map((group) => ({
    ...group,
    projects: projects.filter((project) => project.group === group.id),
  }));
}

export const expertise = [
  {
    number: "01",
    name: "Recovery & Reliability",
    title: "인증·결제의 실패 경로를 추적하고 복구 흐름을 만듭니다.",
    body: "토큰 갱신 경쟁과 결제 재시도·만료·승인 확인 중 상태를 다뤘습니다. 요청이 실패한 경우와 결과를 아직 모르는 경우를 구분하고, 사용자가 결과를 확인하거나 다시 시도할 경로를 연결합니다.",
    tags: ["Next.js", "BFF", "TossPayments", "Session"],
  },
  {
    number: "02",
    name: "Data & Cache",
    title: "중복 조회를 줄이고, 데이터 성격에 맞는 캐시 정책을 설계합니다.",
    body: "대시보드 DB 왕복을 20~21회에서 10~11회로 줄였습니다(코드 경로 비교). 태블릿 따라쓰기는 입력·래스터·합성을 나눠 최적화하고, 학습권 첫 HTML과 ISR 무효화는 데이터 성격에 맞게 설계했습니다. 성능 수치는 측정 조건과 함께 기록합니다.",
    tags: ["React Query", "MySQL", "SSR / ISR", "Cache Invalidation"],
  },
  {
    number: "03",
    name: "Reusable Tools",
    title: "반복되는 개발·운영 작업을 직접 관리하고 재사용할 수 있는 도구로 바꿉니다.",
    body: "배너·팝업·알림톡과 CS 템플릿을 배포 없이 관리하도록 만들었습니다. 공유 AI 스킬에는 자동 갱신과 드리프트 검사를 더하고, 개발 중인 AI 상담·답변 초안에는 근거 평가·개인정보 보호·사용 한도를 연결했습니다.",
    tags: ["Operations", "Shared Modules", "Storybook", "AI Workflow"],
  },
  {
    number: "04",
    name: "Web & Native",
    title: "웹과 앱의 경계를 넘어 사용자 흐름을 연결합니다.",
    body: "React Native 브리지와 Kotlin MediaStore로 다운로드·외부 결제·웹뷰 복구를 연결했습니다. 구버전 폴백과 웹 기반 업데이트 안내를 두고, iOS·Android 빌드·서명·스토어 업로드를 자동화했습니다. 최종 출시는 별도 단계로 둡니다.",
    tags: ["React Native", "Kotlin", "WebView", "Release"],
  },
  {
    number: "05",
    name: "Security & Privacy",
    title: "개인정보와 인증 정보의 노출 경로를 찾아 구조적으로 줄입니다.",
    body: "XSS 대응에서 다룬 토큰 탈취 위험을 실제 서비스의 HttpOnly 쿠키·BFF 전환과 연결했습니다. 어드민 Origin 검증을 정비하고, GA4 점검에서 찾은 로그인 아이디의 외부 전송 경로는 URL 구조를 변경해 제거했습니다.",
    tags: ["XSS", "HttpOnly", "Origin Validation", "Privacy"],
  },
];

export const experience = [
  {
    period: "2026.01 — 현재",
    label: "PROJECT ACTIVITY",
    name: "Purple Academy",
    role: "Frontend Developer · 교육 플랫폼",
    description:
      "브랜드·관리자·학습앱과 API, Android 웹뷰까지 연결. 신규 구축·레거시 이관·운영 품질·팀 공통 기반 개선.",
    slug: "purple-academy",
  },
  {
    period: "2025.03 — 2025.09",
    label: "CLIENT PROJECT",
    name: "HanwhaVision STEP",
    role: "Frontend Developer · 글로벌 파트너 서비스",
    description:
      "운영 인증 문제, 다국어 언어팩, 정형 PDF와 공통 폼 컴포넌트 개발.",
    slug: "hanwha-vision",
  },
  {
    period: "2024.09 — 2025.02",
    label: "PLATFORM DEVELOPMENT",
    name: "Co-Play Platform",
    role: "프론트엔드 아키텍처·개발 주도 · 서비스명 비공개",
    description:
      "모노레포와 디자인 시스템, API 타입 생성, 오류 처리 및 가상화 기반 구축.",
    slug: "co-play",
  },
];

export const updates = [
  {
    date: "2026.12",
    title: "근거를 대조하는 AI 상담",
    description: "2,000문항 평가와 개인정보 보호를 연결했습니다. 개발서버 검증 중이며 운영은 비활성입니다.",
    project: "purple-academy",
    section: "case-ai-counseling",
  },
  {
    date: "2026.11",
    title: "첫 화면부터 보이는 학습권",
    description: "서버 HTML에 상품을 담아 느린 4G 모의 측정에서 표시를 약 0.7초 앞당겼습니다.",
    project: "purple-english",
    section: "case-first-html",
  },
  {
    date: "2026.10",
    title: "태블릿 펜의 지연을 다섯 층으로",
    description: "입력·렌더·래스터·합성을 나눠 개선하고, 로컬 첫 누름 처리를 121.6ms에서 6.0ms로 줄였습니다.",
    project: "purple-english",
    section: "case-tracing-performance",
  },
];

export const projectAliases: Record<string, string> = {
  "search-performance": "purple-academy",
  "shared-systems": "operations-platform",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === (projectAliases[slug] ?? slug));
}

export const portfolioPdf = "/portfolio/seungjin-ha-portfolio.pdf";
