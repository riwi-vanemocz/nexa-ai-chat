import { AlertCircle, Bot, RotateCcw, X } from "lucide-react";
import { useEffect, useRef } from "react";

import {
  ERROR_MESSAGES,
  type ChatErrorCode,
  type ChatMessage,
  type ChatStatus,
  type StarterPrompt,
} from "@/lib/nexa-chat";
import { MessageBubble } from "./message-bubble";
import { WelcomePanel } from "./welcome-panel";

interface MessageListProps {
  messages: ChatMessage[];
  status: ChatStatus;
  errorCode: ChatErrorCode | null;
  onSelectPrompt: (prompt: StarterPrompt) => void;
  onRetry: () => void;
  onDismissError: () => void;
  onOpenPrivacy: () => void;
  onHumanHelp: () => void;
  onReturnToChat: () => void;
}

export function MessageList({
  messages,
  status,
  errorCode,
  onSelectPrompt,
  onRetry,
  onDismissError,
  onOpenPrivacy,
  onHumanHelp,
  onReturnToChat,
}: MessageListProps) {
  const scrollArea = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = scrollArea.current;
    if (!area) return;

    if (messages.length === 0) {
      area.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    area.scrollTo({
      top: area.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages.length, status]);

  return (
    <div
      ref={scrollArea}
      className="min-h-0 flex-1 overflow-y-auto bg-background"
      role="log"
      aria-live="polite"
      aria-relevant="additions text"
      aria-label="Conversación con Nexa"
      aria-busy={status === "typing"}
    >
      {messages.length === 0 ? (
        <WelcomePanel onSelectPrompt={onSelectPrompt} onOpenPrivacy={onOpenPrivacy} />
      ) : (
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              onHumanHelp={onHumanHelp}
              onReturnToChat={onReturnToChat}
            />
          ))}

          {status === "typing" && (
            <div
              className="flex items-start gap-2.5"
              role="status"
              aria-label="Nexa está escribiendo una respuesta"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-lavender-soft text-primary">
                <Bot className="size-4" aria-hidden="true" />
              </span>
              <div className="rounded-2xl rounded-tl-md border border-border bg-card px-4 py-3 shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="size-1.5 animate-bounce rounded-full bg-primary motion-reduce:animate-none" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:120ms] motion-reduce:animate-none" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:240ms] motion-reduce:animate-none" />
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Nexa está escribiendo… (los modelos gratuitos pueden tardar unos segundos)
                  </span>
                </div>
              </div>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-destructive/25 bg-destructive-soft p-4 text-destructive-ink"
            >
              <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold tracking-wide uppercase">Error técnico</p>
                <h2 className="mt-1 text-sm font-bold">
                  {ERROR_MESSAGES[errorCode ?? "upstream"].title}
                </h2>
                <p className="mt-1 text-xs leading-5 sm:text-sm">
                  {ERROR_MESSAGES[errorCode ?? "upstream"].detail}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center gap-2 rounded-lg border border-destructive/25 bg-card px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    Reintentar
                  </button>
                  <button
                    type="button"
                    onClick={onReturnToChat}
                    className="inline-flex items-center rounded-lg px-3 py-2 text-xs font-semibold text-destructive-ink underline underline-offset-4 transition-colors hover:bg-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    Volver al chat
                  </button>
                  <button
                    type="button"
                    onClick={onHumanHelp}
                    className="inline-flex items-center rounded-lg px-3 py-2 text-xs font-semibold text-destructive-ink underline underline-offset-4 transition-colors hover:bg-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    Hablar con una persona
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={onDismissError}
                className="flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                aria-label="Cerrar aviso de error"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
