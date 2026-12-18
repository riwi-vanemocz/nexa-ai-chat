import { AlertCircle, Bot, EyeOff, ExternalLink, UserRound } from "lucide-react";

import type { ChatMessage } from "@/lib/nexa-chat";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: ChatMessage;
  onHumanHelp: () => void;
  onReturnToChat: () => void;
}

export function MessageBubble({ message, onHumanHelp, onReturnToChat }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isHonestError = message.isHonestError === true;
  const source = message.source;

  if (isUser) {
    return (
      <article className="flex justify-end" aria-label="Tu mensaje">
        <div className="max-w-[88%] sm:max-w-[76%]">
          <p className="mb-1.5 pr-1 text-right text-[11px] font-semibold text-muted-foreground">
            Tú
          </p>
          <div className="rounded-2xl rounded-tr-md bg-primary px-4 py-3 text-sm leading-6 whitespace-pre-wrap text-primary-foreground shadow-xs">
            {message.content}
          </div>
          {message.redacted && (
            <p className="mt-1.5 flex items-center justify-end gap-1 pr-1 text-[11px] text-muted-foreground">
              <EyeOff className="size-3" aria-hidden="true" />
              Se ocultaron datos privados antes de enviar el mensaje
            </p>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      className="flex items-start gap-2.5"
      aria-label={isHonestError ? "Nexa indica que no tiene la información" : "Respuesta de Nexa"}
    >
      <span
        className={cn(
          "mt-5 flex size-8 shrink-0 items-center justify-center rounded-lg",
          isHonestError ? "bg-warning text-warning-foreground" : "bg-lavender-soft text-primary",
        )}
      >
        {isHonestError ? (
          <AlertCircle className="size-4" aria-hidden="true" />
        ) : (
          <Bot className="size-4" aria-hidden="true" />
        )}
      </span>
      <div className="max-w-[88%] min-w-0 sm:max-w-[76%]">
        <div className="mb-1.5 flex flex-wrap items-center gap-2 pl-1">
          <p className="text-[11px] font-semibold text-muted-foreground">Nexa</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-bold",
              isHonestError
                ? "bg-warning text-warning-foreground"
                : "bg-lavender-soft text-primary",
            )}
          >
            {isHonestError ? "Sin información suficiente" : "Respuesta generada por IA"}
          </span>
        </div>
        <div
          className={cn(
            "rounded-2xl rounded-tl-md border px-4 py-3 text-sm leading-6 shadow-xs",
            isHonestError
              ? "border-warning-border bg-warning text-warning-foreground"
              : "border-border bg-card text-foreground",
          )}
        >
          <div className="whitespace-pre-wrap">{message.content}</div>

          {source && (
            <div className="mt-4 border-t border-border pt-3">
              <p className="text-xs font-bold text-foreground">Fuente sugerida por la IA</p>
              <p className="mt-1 text-xs font-semibold text-foreground">{source.title}</p>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded-md text-xs font-bold break-all text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                aria-label={`Abrir la fuente sugerida: ${source.title} (se abre en una nueva pestaña)`}
              >
                {source.url}
                <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-2 text-[11px] leading-4 text-muted-foreground">
                La IA puede equivocarse al citar. Abre el enlace y confirma el dato antes de usarlo.
              </p>
            </div>
          )}

          {isHonestError && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-warning-border pt-3">
              <button
                type="button"
                onClick={onHumanHelp}
                className="inline-flex items-center gap-1.5 rounded-lg border border-warning-border bg-card px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
              >
                <UserRound className="size-3.5" aria-hidden="true" />
                Hablar con una persona
              </button>
              <button
                type="button"
                onClick={onReturnToChat}
                className="inline-flex items-center rounded-lg px-3 py-2 text-xs font-semibold text-warning-foreground underline underline-offset-4 transition-colors hover:bg-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
              >
                Reformular la pregunta
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
