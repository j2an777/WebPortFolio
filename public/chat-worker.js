// Both models run off the UI thread. Only model files are fetched, never questions.
import { env, pipeline } from "./chat-assets/transformers.min.js";

const assets = new URL("./chat-assets/", import.meta.url);
env.backends.onnx.wasm.wasmPaths = assets.href;
env.backends.onnx.wasm.numThreads = 1;
env.allowLocalModels = false;

let lastPercent = -1;
function progress(event) {
  if (event.status === "progress" && event.file.endsWith(".onnx")) {
    const percent = Math.floor(event.progress);
    if (Number.isFinite(percent) && percent !== lastPercent) {
      lastPercent = percent;
      self.postMessage({ percent });
    }
  }
}

let encoder, index, generator;
async function run({ mode, question, passages }) {
  if (mode === "semantic") {
    if (!encoder) {
      const response = await fetch(new URL("index.json", assets));
      if (!response.ok) throw new Error("Missing index");
      index = await response.json();
      env.remoteHost = assets.href;
      env.remotePathTemplate = "{model}/";
      encoder = await pipeline("feature-extraction", "e5", {
        dtype: "q8", progress_callback: progress,
      });
    }
    const vector = await encoder("query: " + question, { pooling: "mean", normalize: true });
    return index.map(({ key, vector: row }) => ({
      key, score: row.reduce((sum, v, i) => sum + v * vector.data[i], 0),
    }));
  }
  generator ??= await pipeline("text-generation", "onnx-community/Qwen3-0.6B-ONNX", {
    revision: "79346d370dfae34801d26993fda9ae2372900fd0",
    dtype: "q8", progress_callback: progress,
  });
  // Constrain decoding to a single existing sentence ID. Never display generated claims.
  const choices = passages.slice(0, 9);
  const prompt = generator.tokenizer.apply_chat_template([
    { role: "system", content: "Choose the sentence most relevant to the question. Output only its number." },
    { role: "user", content: JSON.stringify({ question, passages: choices }) + "\n/no_think" },
  ], { tokenize: false, add_generation_prompt: true, enable_thinking: false });
  const tokens = choices.map(({ id }) => generator.tokenizer.encode(String(id), { add_special_tokens: false })[0]);
  const output = await generator.model.generate({
    ...generator.tokenizer(prompt),
    do_sample: false, max_new_tokens: 1,
    logits_processor: [(_, logits) => {
      const scores = tokens.map(token => logits.data[token]);
      logits.data.fill(-Infinity);
      tokens.forEach((token, i) => { logits.data[token] = scores[i]; });
      return logits;
    }],
  });
  const token = Number(output.data.at(-1));
  return [tokens.indexOf(token) + 1];
}

self.onmessage = async ({ data }) => {
  try {
    self.postMessage({ result: await run(data) });
  } catch (error) {
    self.postMessage({ error: String(error.message) });
  }
};
