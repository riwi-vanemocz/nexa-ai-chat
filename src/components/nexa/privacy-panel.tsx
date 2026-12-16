import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Check,
  FlaskConical,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface PrivacyPanelProps {
  onPreviewError: () => void;
}

export function PrivacyPanel({ onPreviewError }: PrivacyPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <section
        aria-labelledby="privacy-title"
        className="rounded-2xl border border-border bg-card p-5 shadow-soft"
      >
        <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-lavender-soft text-primary">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </div>
        <h2 id="privacy-title" className="text-base font-bold text-foreground">
          Privacy, simply put
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          When AI is connected, your messages will be processed by an external AI provider.
          Sensitive personal information should never be shared.
        </p>
        <ul className="mt-4 space-y-3 border-t border-border pt-4 text-sm text-foreground">
          <li className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>This demo does not send messages anywhere.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Your chat disappears when you refresh.</span>
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="demo-title"
        className="rounded-2xl border border-border bg-card p-5 shadow-soft"
      >
        <div className="flex items-center gap-2">
          <FlaskConical className="size-4 text-primary" aria-hidden="true" />
          <h2 id="demo-title" className="text-sm font-bold text-foreground">
            Interface demo
          </h2>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Replies are pre-written. No AI model is selected or connected yet.
        </p>
        <div className="mt-4 space-y-2.5 text-xs leading-5 text-muted-foreground">
          <p className="flex items-center gap-2">
            <Sparkles className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            Try a prompt or write your own
          </p>
          <p className="flex items-center gap-2">
            <ArrowUpRight className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            Watch the demo reply appear
          </p>
        </div>
        <button
          type="button"
          onClick={onPreviewError}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
        >
          <AlertCircle className="size-3.5" aria-hidden="true" />
          Preview error state
        </button>
      </section>

      <div className="mt-auto hidden items-center justify-center gap-2 px-2 text-xs text-muted-foreground lg:flex">
        <BookOpen className="size-3.5" aria-hidden="true" />
        <span>A personal AI learning project</span>
        <Lightbulb className="ml-1 size-3.5" aria-hidden="true" />
      </div>
    </div>
  );
}
