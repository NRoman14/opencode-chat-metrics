import type { Context } from "@opencode/plugin/tui/context";
import { createEffect, createMemo, createSignal, onCleanup } from "solid-js";
import { elapsed, quickInfo } from "../shared/session-data.ts";
import { createRateEstimate, number, outputSample, sessionMetrics } from "../shared/metrics.ts";

export function PromptFooter(props: { context: Context; sessionID?: string; mode: "normal" | "shell" }) {
  const context = props.context, theme = context.theme;
  const [now, tick] = createSignal(Date.now()), [estimate, setEstimate] = createSignal<number>();
  const metrics = createMemo(() => props.sessionID ? sessionMetrics(context.data, props.sessionID) : undefined);
  const info = createMemo(() => props.sessionID ? quickInfo(context.data, props.sessionID) : undefined);
  const running = createMemo(() => metrics()?.running ?? false);
  createEffect(() => {
    const id = props.sessionID;
    if (!id || !running()) { setEstimate(undefined); return; }
    const sampleRate = createRateEstimate();
    const update = () => {
      const at = Date.now(); tick(at);
      const sample = outputSample(context.data, id);
      setEstimate(sample ? sampleRate(sample.id, sample.chars, at) : undefined);
    };
    update(); const timer = setInterval(update, 500); onCleanup(() => clearInterval(timer));
  });
  const status = () => props.mode === "shell" ? "Modo shell" : info()?.activity ?? "En espera";
  const time = () => running() ? elapsed(metrics()?.since, now()) : metrics()?.elapsed !== undefined ? elapsed(0, metrics()!.elapsed!) : "";
  const rate = () => running() ? estimate() !== undefined ? `≈ ${estimate()!.toFixed(1)} tok/s (estim.)` : "Velocidad: calculando" :
    metrics()?.rate !== undefined ? `Media: ${metrics()!.rate!.toFixed(1)} tok/s` : "";
  return <box id="chat-metrics-footer" flexGrow={1} minWidth={0}>
    <text fg={theme.text.base} wrapMode="none" truncate>{status()}{time() ? ` · ${time()}` : ""}{props.mode === "normal" && rate() ? ` │ ${rate()}` : ""}</text>
    <text fg={theme.text.muted} wrapMode="none" truncate>
      {metrics()?.total !== undefined ? `Contexto confirmado: ${number(metrics()!.total!)}${metrics()?.limit ? ` / ${number(metrics()!.limit!)}` : ""}${metrics()?.percent !== undefined ? ` · ${metrics()!.percent}%` : ""}` : "Contexto: sin datos confirmados"}
      {props.mode === "shell" ? " │ Esc: salir de shell" : running() ? " │ Esc ×2: interrumpir" : ""}
    </text>
  </box>;
}
