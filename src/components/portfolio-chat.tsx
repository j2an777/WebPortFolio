"use client";

import { withBasePath } from "@/lib/paths";
import { ChatWorker } from "@/lib/chat-worker";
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

async function summarize(question: string, source: Answer, signal: AbortSignal,
  browser?: { worker: ChatWorker; progress: (percent: number) => void }) {
  // Keep benchmark values and their measurement conditions verbatim.
  const material = source.measurement
    ? source.text.slice(0, -source.measurement.length).trim()
    : source.text;
  // Extract whole sentences so the model can't turn a rejected trade-off into a claim.
  const sentences = material.split(/(?<=[.!?])\s+/);
  const passages = sentences.map((text, i) => ({ id: i + 1, text }));
  async function localIds() {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST", headers: { "Content-Type": "application/json" },
      signal, redirect: "error", credentials: "omit",
      body: JSON.stringify({
        model: "qwen3:4b", stream: false, think: false,
        format: {
          type: "object",
          properties: { ids: { type: "array", items: { type: "integer", enum: passages.map(p => p.id) }, minItems: 1, maxItems: 3 } },
          required: ["ids"],
        },
        system: "질문에 답하는 데 필요한 근거 문장을 최대 세 개까지 고르세요. 문제와 해결 방법, 한계를 함께 보여주는 문장 번호를 ids에 담으세요.",
        prompt: JSON.stringify({ 질문: question, 사례: source.label, 자료: passages }) + "\n/no_think",
        options: { temperature: 0, num_predict: 64 },
      }),
    });
    if (!response.ok) throw new Error("Model unavailable");
    const result = await response.json();
    if (result.done_reason !== "stop") throw new Error("Incomplete summary");
    return JSON.parse(result.response).ids;
  }
  const ids = browser
    ? await browser.worker.run({ mode: "browser", question, passages }, signal, browser.progress)
    : await localIds();
  if (!Array.isArray(ids) || !ids.length || ids.some(id => !Number.isInteger(id) || id < 1 || id > sentences.length))
    throw new Error("Invalid passage selection");
  const selected = passages.filter(p => ids.includes(p.id));
  const excerpt = selected.map(p => p.text).join(" ");
  return [excerpt, source.measurement].filter(Boolean).join("\n\n");
}

export function PortfolioChat() {
  const panel = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const [preview, setPreview] = useState<Answer>();
  const [local, setLocal] = useState(false);
  const [generate, setGenerate] = useState(false);
  const [error, setError] = useState("");

  const [mode, setMode] = useState("fast");
  const [stage, setStage] = useState("");
  const [workers] = useState(() => ({ semantic: new ChatWorker(), browser: new ChatWorker() }));
  useEffect(() => () => {
    request.current?.abort();
    workers.semantic.dispose();
    workers.browser.dispose();
  }, [workers]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [pending, preview, turns, error]);

  function reset() {
    request.current?.abort();
    request.current = null;
    setPending("");
    setPreview(undefined);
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
      const previous = turns.at(-1)?.source;
      const turn: Turn = { question, source: retrieve(question, previous) };
      const { signal } = controller;
      signal.throwIfAborted();
      const timed = (ms: number) => AbortSignal.any([signal, AbortSignal.timeout(ms)]);
      const progress = (label: string) => (n: number) => setStage(label + " · " + n + "%");
      try {
        if (mode !== "fast" && (turn.source.href.startsWith("/work/") || turn.source.href === "/projects")
            && turn.source.text !== previous?.reason) {
          setPreview(turn.source);
          setStage("관련 사례를 찾고 있어요");
          const matches = await workers.semantic.run({ mode: "semantic", question }, timed(180000), progress("검색 모델"));
          signal.throwIfAborted();
          turn.source = retrieve(question, previous, matches);
        }
        const browser = mode === "browser";
        if ((browser || (mode === "fast" && local && generate)) && turn.source.href.startsWith("/work/")) {
          setPreview(turn.source);
          setStage(browser ? "브라우저에서 핵심 문장을 고르고 있어요" : "로컬 AI 요약을 준비 중이에요");
          turn.summary = await summarize(question, turn.source, timed(browser ? 600000 : 90000),
            browser ? { worker: workers.browser, progress: progress("요약 모델") } : undefined);
        }
      } catch {
        turn.fallback = true;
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
        setPreview(undefined);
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
      <dialog className="chat-panel" ref={panel} onClose={() => request.current?.abort()} aria-labelledby="chat-name"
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
                {fallback && <small>모델을 실행할 수 없어 원문으로 답합니다.</small>}
                {summary && <><small>로컬 AI 요약 · 원문 발췌</small><p>{summary}</p></>}
                {summary ? <details><summary>근거 원문</summary><p>{source.text}</p></details> : <p>{source.text}</p>}
                <Link href={source.href} onClick={() => panel.current?.close()}>{source.label} ↗</Link>
              </div>
            ))}
            {pending && <>
              <p className="chat-question">{pending}</p>
              {preview ? <>
                <small>{stage} · 첫 실행은 시간이 걸릴 수 있어요.</small>
                <p>{preview.text}</p>
                <button className="chat-stop" onClick={() => {
                  request.current?.abort();
                  request.current = null;
                  setTurns(old => [...old.slice(-29), { question: pending, source: preview }]);
                  setPreview(undefined);
                  setPending("");
                }}>{mode === "fast" ? "요약 중지" : "중지하고 원문 보기"}</button>
              </> : <p>답변을 준비하고 있어요…</p>}
            </>}
            {error && <p role="alert">{error}</p>}
            {!pending && <div className="chat-prompts">
              {(turns.length ? [
                ...(turns.at(-1)?.source.reason && turns.at(-1)?.source.reason !== turns.at(-1)?.source.text ? ["왜 그렇게 판단했나요?"] : []),
                "경력 알려줘", "연락처는?",
              ] : prompts).map(q => <button key={q} onClick={() => ask(q)}>{q}</button>)}
            </div>}
          </div>
          <label>답변 방식{" "}
            <select value={mode} disabled={!!pending} onChange={event => {
              workers.semantic.dispose();
              workers.browser.dispose();
              setMode(event.target.value);
            }}>
              <option value="fast">빠른 검색</option>
              <option value="semantic">의미 검색 · 약 160 MB</option>
              <option value="browser">의미 검색 + AI 발췌 · 약 800 MB</option>
            </select>
          </label>
          {mode !== "fast" && <small className="chat-notice">
            프로젝트 질문 시 {mode === "browser" ? "E5와 Hugging Face의 Qwen3" : "E5"} 모델을 내려받아요. 질문은 기기 안에서만 처리해요.
          </small>}
          {local && mode === "fast" && <label><input type="checkbox" checked={generate} disabled={!!pending}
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
