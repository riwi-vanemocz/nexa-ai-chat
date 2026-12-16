import { ArrowUpRight, BookOpen, BrainCircuit, Lightbulb, ShieldAlert } from "lucide-react";

import { STARTER_PROMPTS, type StarterPrompt } from "@/lib/nexa-demo";
import { NexaLogo } from "./nexa-logo";

const PROMPT_ICONS = {
  study: BookOpen,
  explain: BrainCircuit,
  brainstorm: Lightbulb,
};

interface WelcomePanelProps {
  onSelectPrompt: (prompt: StarterPrompt) => void;
}

export function WelcomePanel({ onSelectPrompt }: WelcomePanelProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-1 py-8 text-center sm:py-12">
      <NexaLogo className="size-14 rounded-2xl" iconClassName="size-7" />
      <p className="mt-5 text-xs font-bold tracking-[0.16em] text-primary uppercase">
        Meet your learning companion
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl">
        Hi, I’m Nexa.
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
        A friendly space to explore ideas, make plans, and learn something new. Choose a starter
        below or write your own message.
      </p>

      <div
        role="note"
        aria-label="Sensitive information warning"
        className="mt-6 flex w-full items-start gap-3 rounded-xl border border-warning-border bg-warning px-4 py-3.5 text-left"
      >
        <ShieldAlert
          className="mt-0.5 size-5 shrink-0 text-warning-foreground"
          aria-hidden="true"
        />
        <div>
          <h2 className="text-sm font-bold text-warning-foreground">
            Keep your personal information private
          </h2>
          <p className="mt-1 text-xs leading-5 text-warning-foreground sm:text-sm sm:leading-6">
            Do not enter passwords, ID numbers, financial details, or other sensitive personal
            information.
          </p>
        </div>
      </div>

      <div className="mt-7 grid w-full gap-3 sm:grid-cols-3">
        {STARTER_PROMPTS.map((starter) => {
          const Icon = PROMPT_ICONS[starter.id];
          return (
            <button
              key={starter.id}
              type="button"
              onClick={() => onSelectPrompt(starter)}
              className="group flex min-h-28 items-start gap-3 rounded-xl border border-border bg-card p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-lavender hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring motion-reduce:hover:translate-y-0 sm:min-h-32 sm:flex-col"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lavender-soft text-primary transition-colors group-hover:bg-card">
                <Icon className="size-4.5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2 text-sm font-semibold text-foreground">
                  {starter.title}
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 block text-xs leading-5 text-muted-foreground">
                  {starter.prompt}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
