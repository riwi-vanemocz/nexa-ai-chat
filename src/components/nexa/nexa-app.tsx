import { MessageCircle, Sparkles } from "lucide-react";
import { useState } from "react";

import { useDemoChat } from "@/hooks/use-demo-chat";
import { ChatComposer } from "./chat-composer";
import { ChatHeader } from "./chat-header";
import { HumanHelpDialog } from "./human-help-dialog";
import { MessageList } from "./message-list";
import { PrivacyDialog } from "./privacy-dialog";
import { PrivacyPanel } from "./privacy-panel";

export function NexaApp() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [humanHelpOpen, setHumanHelpOpen] = useState(false);
  const chat = useDemoChat();

  function openHumanHelp() {
    setPrivacyOpen(false);
    setHumanHelpOpen(true);
  }

  function returnToChat() {
    chat.dismissError();
    document.getElementById("nexa-message")?.focus();
  }

  function previewTechnicalError() {
    setPrivacyOpen(false);
    chat.previewError();
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <ChatHeader
        privacyOpen={privacyOpen}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onNewChat={chat.startNewChat}
      />

      <main className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-3 py-3 sm:px-6 sm:py-5 lg:grid lg:h-[calc(100dvh-76px)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6 lg:py-6">
        <aside className="hidden min-h-0 lg:block" aria-label="Información de la demostración">
          <PrivacyPanel
            onOpenPrivacy={() => setPrivacyOpen(true)}
            onHumanHelp={openHumanHelp}
            onPreviewError={previewTechnicalError}
          />
        </aside>

        <section
          aria-label="Conversación de demostración con Nexa"
          className="flex h-[calc(100dvh-100px)] min-h-[520px] min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft sm:h-[calc(100dvh-116px)] lg:h-auto lg:min-h-0"
        >
          <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-lavender-soft text-primary">
                <MessageCircle className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-foreground">
                  Conversación con Nexa
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  Demostración local de la interfaz
                </p>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-lavender-soft px-2.5 py-1 text-[10px] font-bold text-primary sm:text-[11px]">
              <Sparkles className="size-3" aria-hidden="true" />
              Demostración
            </span>
          </div>

          <MessageList
            messages={chat.messages}
            status={chat.status}
            onSelectPrompt={(prompt) => chat.sendMessage(prompt.prompt)}
            onRetry={chat.retryDemoReply}
            onDismissError={chat.dismissError}
            onOpenPrivacy={() => setPrivacyOpen(true)}
            onHumanHelp={openHumanHelp}
            onReturnToChat={returnToChat}
          />
          <ChatComposer
            draft={chat.draft}
            status={chat.status}
            onDraftChange={chat.setDraft}
            onSend={chat.sendMessage}
          />
        </section>
      </main>

      <PrivacyDialog
        open={privacyOpen}
        onOpenChange={setPrivacyOpen}
        onHumanHelp={openHumanHelp}
        onPreviewError={previewTechnicalError}
      />
      <HumanHelpDialog open={humanHelpOpen} onOpenChange={setHumanHelpOpen} />
    </div>
  );
}
