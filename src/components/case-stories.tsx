import Link from "next/link";
import { Arrow } from "./ui";
import "./case-stories.css";

const checks = [
  { delay: 2, elapsed: 2 }, { delay: 4, elapsed: 6 },
  { delay: 8, elapsed: 14 }, { delay: 16, elapsed: 30 },
];

function Payment() {
  return (
    <div className="payment-dial">
      <svg viewBox="0 0 320 320" fill="none">
        <circle cx="160" cy="160" r="145" stroke="#363636" strokeWidth="2" />
        <circle data-sweep cx="160" cy="160" r="145" stroke="currentColor" strokeWidth="3"
          pathLength="1" strokeDasharray="1" transform="rotate(-90 160 160)" />
        {Array.from({ length: 60 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 6} 160 160)`}
            d={i % 5 ? "M160 25v5" : "M160 25v12"} stroke={i % 5 ? "#555" : "white"} />
        ))}
        {checks.map(({ elapsed }) => (
          <g key={elapsed} transform={`rotate(${elapsed * 12} 160 160)`}>
            <circle cx="160" cy="15" r="8" stroke="#0b0b0b" strokeWidth="3" fill="#525252" />
            <circle data-check={elapsed} cx="160" cy="15" r="6" fill="currentColor" />
          </g>
        ))}
      </svg>
      <div className="dial-readout">
        <span><b data-elapsed>30</b>s</span>
        <div>
          <span data-wait>승인 확인 중</span>
          <span data-history>주문내역 안내 ↗</span>
        </div>
      </div>
      <div className="retry-labels mono">
        {checks.map(({ delay }) => <span key={delay}>+{delay}s</span>)}
      </div>
    </div>
  );
}

function Performance() {
  const stroke = "M292 76 A99 99 0 1 0 306 161 H218";
  return (
    <div className="trace-lab">
      <svg viewBox="0 0 420 294" fill="none">
        <defs>
          <pattern id="trace-grid" width="15" height="15" patternUnits="userSpaceOnUse">
            <circle cx="7.5" cy="7.5" r="1" fill="#434343" />
          </pattern>
        </defs>
        <rect width="420" height="294" fill="url(#trace-grid)" />
        <path d="M0 48H420M0 246H420" stroke="#555" strokeDasharray="3 6" />
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d={stroke} stroke="#2c2c2c" strokeWidth="39" />
          <path d={stroke} stroke="#888" strokeDasharray="3 8" />
          <path data-ink d={stroke} stroke="currentColor" pathLength="1" strokeDasharray="1" strokeWidth="30" />
          <path data-pen d={stroke} stroke="white" pathLength="1" strokeDasharray="0.001 2" strokeDashoffset="-0.999" strokeWidth="20" />
        </g>
      </svg>
      {["기존", "펜 분리", "펜 + 획 분리"].map((label, i) => (
        <div className="trace-row" key={label}>
          <span>{label}</span>
          <div><i style={{ width: i === 2 ? "11.111%" : "100%" }} /></div>
          <span>{i === 2 ? 60 : 540}</span>
        </div>
      ))}
    </div>
  );
}

function Masking() {
  return (
    <div className="mask-lab">
      <div className="sample-question">
        <span className="name-mask">이름</span> 학생의<br />
        <span className="service-term">자가진단<span data-mask>이름</span></span>은<br />
        어디서 하나요?
      </div>
      <div className="mask-result">
        <span>오탐 질문</span>
        <div>{Array.from({ length: 33 }, (_, i) => <i key={i} />)}</div>
      </div>
    </div>
  );
}

const stories = [
  {
    label: "Payment",
    question: <>결제했는데,<br />다시 결제하라고요?</>,
    detail: "결제 응답이 끊기면 화면은 재주문을 권했지만 서버는 거절했습니다. 승인 상태를 자동으로 확인하고, 결과가 늦어지면 주문내역으로 안내했습니다.",
    result: "30초간 최대 4회",
    scope: "결제 상태 자동 확인 · 2초, 4초, 8초, 16초 간격",
    href: "/work/purple-english#case-payment",
    link: "결제 복구 과정 보기",
    Figure: Payment,
  },
  {
    label: "Performance",
    question: <>펜을 분리해도<br />왜 여전히 느릴까?</>,
    detail: "태블릿 따라쓰기에서 펜만 따로 그려도 반복 작업은 540회 그대로였습니다. 쓰고 있는 획까지 배경에서 분리하자 같은 동작에 60회만 필요했습니다.",
    result: "540 → 540 → 60",
    scope: "래스터 작업 수 · 데스크톱 Chromium, G 첫 획 60회 이동",
    href: "/work/purple-english-app#case-tracing-performance",
    link: "렌더링 실험 보기",
    Figure: Performance,
  },
  {
    label: "AI Quality",
    question: <>챗봇이 ‘자가진단’을<br />아이 이름으로 가렸습니다.</>,
    detail: "개인정보를 가리는 과정에서 챗봇이 검색할 단서까지 사라졌습니다. 잘못 가린 단어를 분석해 서비스 용어와 이름을 구분하는 규칙을 고쳤습니다.",
    result: "33 → 1건",
    scope: "이름으로 잘못 가린 질문 수 · 같은 2,000문항으로 로컬 평가",
    href: "/work/purple-academy#case-ai-counseling",
    link: "챗봇 검증 과정 보기",
    Figure: Masking,
  },
];

export function CaseStories() {
  return (
    <div id="stories">
      {stories.map(({ label, question, detail, result, scope, href, link, Figure }, i) => (
        <article key={label} className="folio-story">
          <div className="story-spread container">
            <div className="story-copy">
              <p className="story-number mono">0{i + 1} / 03 <span>{label}</span></p>
              <h2>{question}</h2>
              <p>{detail}</p>
            </div>
            <div className="story-figure" aria-hidden="true"><Figure /></div>
            <div className="story-result">
              <strong>{result}</strong>
              <small>{scope}</small>
              <Link className="text-link" href={href}>{link}<Arrow /></Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
