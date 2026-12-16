import { ArrowUp, LockKeyhole } from "lucide-react";
import { type FormEvent, type KeyboardEvent } from "react";

import { canSendMessage, MAX_MESSAGE_LENGTH, type ChatStatus } from "@/lib/nexa-demo";

interface ChatComposerProps {
  draft: string;
  status: ChatStatus;
  onDraftChange: (draft: string) => void;
  onSend: (message: string) => void;
}

export function ChatComposer({ draft, status, onDraftChange, onSend }: ChatComposerProps) {
  const canSend = canSendMessage(draft, status);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSend) onSend(draft);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (canSend) onSend(draft);
    }
  }

  return (
    <div className="border-t border-border bg-card p-3 sm:p-5">
      <form
        onSubmit={handleSubmit}
        className="mx-auto w-full max-w-4xl"
        aria-label="Send Nexa a message"
      >
        <div className="rounded-xl border border-input bg-background p-2 shadow-xs transition-colors focus-within:border-lavender focus-within:ring-3 focus-within:ring-ring/25">
          <label htmlFor="nexa-message" className="sr-only">
            Message Nexa
          </label>
          <textarea
            id="nexa-message"
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={MAX_MESSAGE_LENGTH}
            rows={2}
            // Preview tooling can hide the text caret before React hydrates.
            suppressHydrationWarning
            disabled={status === "typing"}
            placeholder={status === "typing" ? "Nexa is preparing a demo reply…" : "Message Nexa…"}
            className="max-h-36 min-h-14 w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-6 text-foreground outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-70 sm:min-h-16"
          />
          <div className="flex items-end justify-between gap-3 px-1 pb-0.5">
            <p className="hidden text-[11px] text-muted-foreground sm:block">
              Enter to send · Shift + Enter for a new line
            </p>
            <p className="text-[11px] text-muted-foreground sm:hidden">
              Shift + Enter for a new line
            </p>
            <div className="flex shrink-0 items-center gap-3">
              <span
                className="text-[11px] text-muted-foreground tabular-nums"
                aria-label={`${draft.length} of ${MAX_MESSAGE_LENGTH} characters`}
              >
                {draft.length}/{MAX_MESSAGE_LENGTH}
              </span>
              <button
                type="submit"
                disabled={!canSend}
                className="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs transition-all hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none"
                aria-label="Send message"
              >
                <ArrowUp className="size-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] leading-4 text-muted-foreground">
          <LockKeyhole className="size-3 shrink-0" aria-hidden="true" />
          Demo only — messages are not sent to an AI provider or saved.
        </p>
      </form>
    </div>
  );
}
