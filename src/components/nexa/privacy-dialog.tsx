import { AlertCircle, ShieldCheck, UserRound } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PrivacyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onHumanHelp: () => void;
  onPreviewError: () => void;
}

export function PrivacyDialog({
  open,
  onOpenChange,
  onHumanHelp,
  onPreviewError,
}: PrivacyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        id="nexa-privacy-dialog"
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border-border bg-card p-5 sm:p-6"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.getElementById("nexa-message")?.focus();
        }}
      >
        <DialogHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-lavender-soft text-primary">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>
          <DialogTitle className="text-xl text-foreground">
            Privacidad y límites de Nexa
          </DialogTitle>
          <DialogDescription className="leading-6">
            Consulta esta información cuando quieras. El aviso breve permanece junto al chat.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 text-sm leading-6 text-muted-foreground">
          <section aria-labelledby="privacy-demo-heading">
            <h3 id="privacy-demo-heading" className="font-bold text-foreground">
              En esta demostración
            </h3>
            <p className="mt-1">
              Actualmente, la demo no envía mensajes a un proveedor de IA ni guarda el historial. La
              conversación solo vive en esta sesión y desaparece al actualizar la página.
            </p>
          </section>

          <section aria-labelledby="privacy-future-heading">
            <h3 id="privacy-future-heading" className="font-bold text-foreground">
              Cuando se conecte un modelo
            </h3>
            <p className="mt-1">
              Tus mensajes se procesarán mediante un proveedor de inteligencia artificial cuando
              conectemos el modelo. Antes de habilitarlo se revisará la configuración del servicio;
              esta maqueta no asegura políticas de retención de servicios externos.
            </p>
          </section>

          <section aria-labelledby="privacy-sensitive-heading">
            <h3 id="privacy-sensitive-heading" className="font-bold text-foreground">
              Protege tus datos
            </h3>
            <p className="mt-1">
              No ingreses cédula, contraseñas, datos bancarios ni información personal sensible.
              Esta versión no detecta ni bloquea automáticamente esos datos. Una futura validación
              en el servidor puede reducir riesgos, pero no garantiza detectar todo dato sensible.
            </p>
          </section>

          <section aria-labelledby="privacy-limits-heading">
            <h3 id="privacy-limits-heading" className="font-bold text-foreground">
              Límites de la maqueta
            </h3>
            <p className="mt-1">
              Las respuestas son ejemplos preescritos, no verifican información en tiempo real y no
              sustituyen asesoría profesional. La fuente de la tarjeta de cultura general es un
              enlace estático para explorar el flujo.
            </p>
          </section>
        </div>

        <div className="grid gap-2 border-t border-border pt-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onHumanHelp();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <UserRound className="size-3.5" aria-hidden="true" />
            Hablar con una persona
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onPreviewError();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <AlertCircle className="size-3.5" aria-hidden="true" />
            Ver error técnico de demostración
          </button>
        </div>

        <DialogClose asChild>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            Volver al chat
          </button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
