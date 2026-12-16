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
          Privacidad, sin complicaciones
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Tus mensajes se procesarán mediante un proveedor de inteligencia artificial cuando
          conectemos el modelo. Evita incluir información confidencial.
        </p>
        <ul className="mt-4 space-y-3 border-t border-border pt-4 text-sm text-foreground">
          <li className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Esta demostración no envía mensajes a ningún servicio.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Tu conversación desaparece al actualizar la página.</span>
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
            Demostración de la interfaz
          </h2>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Esta versión todavía no está conectada a un modelo de IA real. Las respuestas son ejemplos
          preescritos.
        </p>
        <div className="mt-4 space-y-2.5 text-xs leading-5 text-muted-foreground">
          <p className="flex items-center gap-2">
            <Sparkles className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            Prueba una sugerencia o escribe un mensaje
          </p>
          <p className="flex items-center gap-2">
            <ArrowUpRight className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            Observa cómo aparece la respuesta de demostración
          </p>
        </div>
        <button
          type="button"
          onClick={onPreviewError}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
        >
          <AlertCircle className="size-3.5" aria-hidden="true" />
          Ver estado de error
        </button>
      </section>

      <div className="mt-auto hidden items-center justify-center gap-2 px-2 text-xs text-muted-foreground lg:flex">
        <BookOpen className="size-3.5" aria-hidden="true" />
        <span>Un proyecto personal para aprender sobre IA</span>
        <Lightbulb className="ml-1 size-3.5" aria-hidden="true" />
      </div>
    </div>
  );
}
