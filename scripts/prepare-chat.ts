import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { env, pipeline } from "@huggingface/transformers";
import { projects, caseSectionId } from "../src/content/portfolio";
import questions from "../src/content/chat-questions.json";

async function buildIndex() {
  const assets = "public/chat-assets";
  const runtime = "node_modules/@huggingface/transformers";
  await mkdir(assets, { recursive: true });
  for (const file of ["transformers.min.js", "ort-wasm-simd-threaded.jsep.mjs", "ort-wasm-simd-threaded.jsep.wasm"]) {
    await copyFile(runtime + "/dist/" + file, assets + "/" + file);
  }
  await copyFile(runtime + "/LICENSE", assets + "/transformers-LICENSE.txt");
  const model = "Xenova/multilingual-e5-small";
  const revision = "761b726dd34fb83930e26aab4e9ac3899aa1fa78";
  env.cacheDir = "output/hf";
  const encode = await pipeline("feature-extraction", model, { revision, dtype: "q8" });
  await mkdir(assets + "/e5/onnx", { recursive: true });
  for (const file of ["config.json", "tokenizer_config.json", "tokenizer.json", "onnx/model_quantized.onnx"]) {
    await copyFile([env.cacheDir, model, revision, file].join("/"), assets + "/e5/" + file);
  }

  const index = [];
  const reviewed: Record<string, string> = questions;
  for (const project of projects) {
    for (const section of project.sections) {
      const key = project.slug + "#" + caseSectionId(section.label);
      const passage = [project.name, section.title, reviewed[key], section.paragraphs[0].slice(0, 150)].filter(Boolean).join(" ");
      const rows = ["passage: " + passage];
      if (reviewed[key]) rows.push("query: " + reviewed[key]);
      for (const row of rows) {
        const result = await encode(row, { pooling: "mean", normalize: true });
        index.push({ key, vector: Array.from(result.data, n => Number(n.toFixed(6))) });
      }
    }
  }
  await writeFile(assets + "/index.json", JSON.stringify(index));
  console.log("Indexed", index.length, "portfolio passages and questions");
}
buildIndex().catch(error => { console.error(error); process.exitCode = 1; });
