"use client";

import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Answer } from "@/lib/portfolio-chat";
import "./portfolio-chat.css";

const prompts = ["가장 어려웠던 트러블슈팅은?", "주로 쓰는 기술 스택은?", "팀과 어떻게 협업하나요?"];
type Turn = { question: string; source: Answer; summary?: string; fallback?: boolean };

function Avatar({ size }: { size: number }) {
  return <Image src={withBasePath("/j2an.png")} width={size} height={size} alt="" unoptimized />;
}

async function summarize(question: string, source: Answer, signal: AbortSignal) {
  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST", headers: { "Content-Type": "application/json" },
    signal, redirect: "error", credentials: "omit",
    body: JSON.stringify({
      model: "qwen3:4b", stream: false, think: false,
      system: "하승진의 포트폴리오 안내자입니다. 제공한 자료에 근거해서만 한국어 존댓말 3문장 이내로 답하세요. 수치와 측정 조건을 함께 적으세요. 자료에 없는 사실은 모른다고 말하세요.",
      prompt: JSON.stringify({ 자료: source.text, 질문: question }),
      options: { temperature: 0, num_predict: 320 },
    }),
  });
  if (!response.ok) throw new Error("Model unavailable");
  const result = await response.json();
  if (typeof result.response !== "string" || !result.response.trim()) throw new Error("Empty response");
  return result.response.trim();
}

export function PortfolioChat() {
  const panel = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const [local, setLocal] = useState(false);
  const [generate, setGenerate] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [pending, turns, error]);

  function reset() {
    request.current?.abort();
    request.current = null;
    setPending("");
    setTurns([]);
    setDraft("");
    setError("");
    input.current?.focus();
  }

  async function ask(value: string) {
    const question = value.trim();
    if (!question || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setDraft("");
    setError("");
    setPending(question);
    input.current?.focus();
    try {
      const { retrieve } = await import("@/lib/portfolio-chat");
      const source = retrieve(question, turns.at(-1)?.source);
      const turn: Turn = { question, source };
      if (local && generate && source.href.startsWith("/work/") && !controller.signal.aborted) {
        try {
          turn.summary = await summarize(question, source,
            AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]));
        } catch {
          turn.fallback = true;
        }
      }
      if (!controller.signal.aborted) setTurns(old => [...old.slice(-29), turn]);
    } catch {
      if (!controller.signal.aborted) {
        setDraft(question);
        setError("자료를 불러오지 못했어요. 다시 시도해 주세요.");
      }
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending("");
      }
    }
  }

  return (
    <>
      <button className="chat-launch" aria-label="하승진에게 질문하기" aria-haspopup="dialog"
        onClick={() => {
          setLocal(["localhost", "127.0.0.1"].includes(location.hostname));
          panel.current?.showModal();
          input.current?.focus();
        }}>
        <span className="chat-figure" aria-hidden="true">
          <Image src={withBasePath("/j2an-wave.webp")} width={6336} height={240} alt="" unoptimized />
        </span>
        <span aria-hidden="true">•••</span>
      </button>
      <dialog className="chat-panel" ref={panel} aria-labelledby="chat-name"
        onClick={event => { if (event.target === panel.current) panel.current.close(); }}>
        <div className="chat-interior">
          <header>
            <Avatar size={44} />
            <div><h2 id="chat-name">하승진에게 질문하기</h2><small>공개 포트폴리오 기반 답변</small></div>
            <button onClick={reset} aria-label="대화 초기화" title="대화 초기화">↺</button>
            <button onClick={() => panel.current?.close()} aria-label="채팅 닫기">×</button>
          </header>
          <div className="chat-log" ref={log} role="log" aria-label="대화 내역" aria-live="polite">
            <p className="chat-welcome">안녕하세요! 👋<br />승진님의 어떤 경험이 궁금하세요?</p>
            {turns.map(({ question, source, summary, fallback }, i) => (
              <div key={i}>
                <p className="chat-question">{question}</p>
                {fallback && <small>로컬 모델에 연결하지 못해 원문으로 답합니다.</small>}
                {summary && <><small>로컬 AI 요약</small><p>{summary}</p></>}
                {summary ? <details><summary>근거 원문</summary><p>{source.text}</p></details> : <p>{source.text}</p>}
                <Link href={source.href} onClick={() => panel.current?.close()}>{source.label} ↗</Link>
              </div>
            ))}
            {pending && <><p className="chat-question">{pending}</p><p>답변을 준비하고 있어요…</p></>}
            {error && <p role="alert">{error}</p>}
            {!pending && <div className="chat-prompts">
              {(turns.length ? [
                ...(turns.at(-1)?.source.reason && turns.at(-1)?.source.reason !== turns.at(-1)?.source.text ? ["왜 그렇게 판단했나요?"] : []),
                "경력 알려줘", "연락처는?",
              ] : prompts).map(q => <button key={q} onClick={() => ask(q)}>{q}</button>)}
            </div>}
          </div>
          {local && <label><input type="checkbox" checked={generate} disabled={!!pending}
            onChange={event => setGenerate(event.target.checked)} /> 내 PC의 Ollama로 프로젝트 답변 요약 · qwen3:4b</label>}
          <form onSubmit={event => { event.preventDefault(); ask(draft); }}>
            <input ref={input} aria-label="질문" placeholder="프로젝트나 경험을 물어보세요" value={draft}
              maxLength={400} autoComplete="off" onChange={event => setDraft(event.target.value)} />
            <button disabled={!draft.trim() || !!pending} aria-label="질문 보내기">↑</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
