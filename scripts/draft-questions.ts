import { projects, caseSectionId } from "../src/content/portfolio";
import { mkdir, writeFile } from "node:fs/promises";

async function draft() {
  const questions: Record<string, string> = {};
  await mkdir("output", { recursive: true });
  for (const project of projects) {
    for (const section of project.sections) {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "qwen3:4b", stream: false, think: false,
          format: { type: "object", properties: { question: { type: "string" } }, required: ["question"] },
          system: "채용 면접관이 개발자에게 물어볼 자연스러운 한국어 질문 한 문장을 45자 이내로 작성하세요. 첫 문단에서 답할 수 있는 기술 문제에 집중하세요. 새로운 사실이나 숫자는 추가하지 마세요.",
          prompt: [project.name, section.title, section.paragraphs[0], "/no_think"].join("\n"),
          options: { temperature: 0, num_predict: 180 },
        }),
      });
      if (!response.ok) throw new Error("Ollama qwen3:4b unavailable");
      const key = project.slug + "#" + caseSectionId(section.label);
      const result = await response.json();
      if (result.done_reason !== "stop") {
        console.warn("Skipped incomplete question", key);
        continue;
      }
      questions[key] = JSON.parse(result.response).question;
      console.log(key, questions[key]);
    }
  }
  await writeFile("output/chat-drafts.json", JSON.stringify(questions, null, 2) + "\n");
}
draft().catch(error => { console.error(error); process.exitCode = 1; });
