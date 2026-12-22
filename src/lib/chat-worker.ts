import { withBasePath } from "./paths";

export type Match = { key: string; score: number };
type Task = { mode: "semantic"; question: string } |
  { mode: "browser"; question: string; passages: { id: number; text: string }[] };

export class ChatWorker {
  private worker?: Worker;

  dispose() {
    this.worker?.terminate();
    this.worker = undefined;
  }

  // The chat serializes requests. A cancelled download also releases its model.
  run<T extends Task>(task: T, signal: AbortSignal, progress: (percent: number) => void) {
    signal.throwIfAborted();
    const worker = this.worker ??= new Worker(withBasePath("/chat-worker.js"), { type: "module" });
    return new Promise<T["mode"] extends "semantic" ? Match[] : number[]>((resolve, reject) => {
      const cleanup = () => {
        signal.removeEventListener("abort", fail);
        worker.onerror = worker.onmessage = worker.onmessageerror = null;
      };
      const fail = () => {
        cleanup();
        this.dispose();
        reject(new Error("Browser inference unavailable"));
      };
      signal.addEventListener("abort", fail, { once: true });
      worker.onerror = worker.onmessageerror = fail;
      worker.onmessage = ({ data }) => {
        if (!data || data.error) return fail();
        if ("percent" in data) return progress(data.percent);
        cleanup();
        resolve(data.result);
      };
      worker.postMessage(task);
    });
  }
}
