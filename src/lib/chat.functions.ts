import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";

import {
  FALLBACK_MODELS,
  MAX_HISTORY_MESSAGES,
  MAX_MESSAGE_LENGTH,
  PRIMARY_MODEL,
  redactSensitiveData,
  type ChatErrorCode,
} from "./nexa-chat";
import SYSTEM_PROMPT from "./system-prompt.txt?raw";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const REQUEST_TIMEOUT_MS = 45_000;

/* Límite por visitante (mejor esfuerzo): cada instancia del servidor lleva su propia cuenta. */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 8;
const hits = new Map<string, number[]>();

function isRateLimited(visitor: string) {
  const now = Date.now();
  const recent = (hits.get(visitor) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(visitor, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX_REQUESTS;
}

const chatInput = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(60)
    .refine((list) => list.at(-1)?.role === "user", "El último mensaje debe ser de la persona")
    .refine(
      (list) => (list.at(-1)?.content.length ?? 0) <= MAX_MESSAGE_LENGTH,
      "Mensaje demasiado largo",
    ),
});

export type ChatResult =
  { ok: true; content: string; model: string } | { ok: false; error: ChatErrorCode };

export const sendChat = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => chatInput.parse(data))
  .handler(async ({ data }): Promise<ChatResult> => {
    const apiKey = process.env["OPENROUTER_API_KEY"];
    if (!apiKey) {
      console.error("OPENROUTER_API_KEY no está configurada");
      return { ok: false, error: "config" };
    }

    const visitor =
      getRequestHeader("cf-connecting-ip") ??
      getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ??
      "anon";
    if (isRateLimited(visitor)) return { ok: false, error: "rate_limit" };

    // Sin estado en el servidor: el historial llega del navegador de cada persona y no se guarda.
    // Se vuelve a ocultar cualquier dato privado por si el navegador no lo hizo.
    const history = data.messages.slice(-MAX_HISTORY_MESSAGES).map((m) => ({
      role: m.role,
      content: m.role === "user" ? redactSensitiveData(m.content) : m.content,
    }));

    try {
      const response = await fetch(OPENROUTER_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "Nexa",
        },
        body: JSON.stringify({
          models: [PRIMARY_MODEL, ...FALLBACK_MODELS],
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
          temperature: 0.3,
          max_tokens: 1200,
          reasoning: { effort: "low", exclude: true },
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      const body = (await response.json().catch(() => null)) as {
        model?: string;
        error?: { code?: number; message?: string };
        choices?: { message?: { content?: string | null } }[];
      } | null;

      if (response.status === 429 || body?.error?.code === 429) {
        return { ok: false, error: "rate_limit" };
      }
      const content = body?.choices?.[0]?.message?.content?.trim();
      if (!response.ok || body?.error || !content) {
        console.error("OpenRouter", response.status, body?.error?.message);
        return { ok: false, error: "upstream" };
      }
      return { ok: true, content, model: body?.model ?? PRIMARY_MODEL };
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === "TimeoutError";
      console.error("OpenRouter fetch", error);
      return { ok: false, error: isTimeout ? "timeout" : "upstream" };
    }
  });
