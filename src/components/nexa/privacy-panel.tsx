import { ArrowUpRight, BookOpen, Lightbulb, ShieldCheck, Sparkles, UserRound } from "lucide-react";

interface PrivacyPanelProps {
  onOpenPrivacy: () => void;
  onHumanHelp: () => void;
}

const ACTION_CLASS =
  "inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

export function PrivacyPanel({ onOpenPrivacy, onHumanHelp }: PrivacyPanelProps) {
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
          Privacidad y límites
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          No hay cuentas ni base de datos: tu conversación vive solo en esta pestaña. Cada mensaje
          se envía al proveedor de IA para responder.
        </p>
        <button type="button" onClick={onOpenPrivacy} className={`${ACTION_CLASS} mt-4`}>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          Abrir privacidad
        </button>
      </section>

      <section
        aria-labelledby="demo-title"
        className="rounded-2xl border border-border bg-card p-5 shadow-soft"
      >
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" aria-hidden="true" />
          <h2 id="demo-title" className="text-sm font-bold text-foreground">
            Qué puede hacer Nexa
          </h2>
        </div>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-6 text-muted-foreground">
          <li>Explicar temas con palabras sencillas</li>
          <li>Organizar estudio y tareas</li>
          <li>Generar ideas para proyectos</li>
        </ul>
        <p className="mt-3 text-xs font-bold text-foreground">Qué no hace</p>
        <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-5 text-muted-foreground">
          <li>Diagnósticos, recetas, asesoría legal o financiera</li>
          <li>Consultar internet o datos en tiempo real</li>
          <li>Guardar tus conversaciones</li>
        </ul>
      </section>

      <section
        aria-labelledby="human-help-title"
        className="rounded-2xl border border-border bg-card p-5 shadow-soft"
      >
        <div className="flex items-center gap-2">
          <UserRound className="size-4 text-primary" aria-hidden="true" />
          <h2 id="human-help-title" className="text-sm font-bold text-foreground">
            ¿Necesitas ayuda humana?
          </h2>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Si Nexa no te ayudó o el tema es delicado, habla con una persona.
        </p>
        <button type="button" onClick={onHumanHelp} className={`${ACTION_CLASS} mt-4`}>
          <UserRound className="size-3.5" aria-hidden="true" />
          Hablar con una persona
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
