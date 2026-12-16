import { Bot } from "lucide-react";

import type { ChatMessage } from "@/lib/nexa-demo";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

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
        </div>
      </article>
    );
  }

  return (
    <article className="flex items-start gap-2.5" aria-label="Respuesta de demostración de Nexa">
      <span className="mt-5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-lavender-soft text-primary">
        <Bot className="size-4" aria-hidden="true" />
      </span>
      <div className="max-w-[88%] min-w-0 sm:max-w-[76%]">
        <div className="mb-1.5 flex items-center gap-2 pl-1">
          <p className="text-[11px] font-semibold text-muted-foreground">Nexa</p>
          <span className="rounded-full bg-lavender-soft px-2 py-0.5 text-[10px] font-bold text-primary">
            Demostración
          </span>
        </div>
        <div className="rounded-2xl rounded-tl-md border border-border bg-card px-4 py-3 text-sm leading-6 whitespace-pre-wrap text-foreground shadow-xs">
          {message.content}
        </div>
      </div>
    </article>
  );
}
