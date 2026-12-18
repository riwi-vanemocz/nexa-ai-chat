import { Info, Plus, UserRound } from "lucide-react";

import { NexaLogo } from "./nexa-logo";

interface ChatHeaderProps {
  privacyOpen: boolean;
  onOpenPrivacy: () => void;
  onNewChat: () => void;
  onHumanHelp: () => void;
}

export function ChatHeader({
  privacyOpen,
  onOpenPrivacy,
  onNewChat,
  onHumanHelp,
}: ChatHeaderProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-[76px] w-full max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <NexaLogo />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="text-xl font-bold tracking-tight text-foreground">Nexa</span>
              <span className="rounded-full border border-lavender bg-lavender-soft px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-primary">
                <span className="sm:hidden">IA</span>
                <span className="hidden sm:inline">Asistente con IA</span>
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
              Tu asistente de inteligencia artificial
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
            aria-haspopup="dialog"
            onClick={onHumanHelp}
          >
            <UserRound className="size-4" aria-hidden="true" />
            <span className="hidden md:inline">Hablar con una persona</span>
            <span className="sr-only md:hidden">Hablar con una persona</span>
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
            aria-expanded={privacyOpen}
            aria-controls="nexa-privacy-dialog"
            aria-haspopup="dialog"
            onClick={onOpenPrivacy}
          >
            <Info className="size-4" aria-hidden="true" />
            <span className="hidden min-[430px]:inline">Privacidad</span>
            <span className="sr-only min-[430px]:hidden">Información de privacidad</span>
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring sm:px-4"
            onClick={onNewChat}
          >
            <Plus className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Nueva conversación</span>
            <span className="sr-only sm:hidden">Iniciar una nueva conversación</span>
          </button>
        </div>
      </div>
    </header>
  );
}
