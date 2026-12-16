# Nexa

Nexa is a personal AI chatbot learning assignment. This first iteration is a responsive frontend mockup built with React, TypeScript, TanStack Start, Tailwind CSS, and Lucide icons.

## Run locally

Requires [Bun](https://bun.sh/).

```sh
bun install
bun run dev
```

Open the local URL printed in the terminal. Useful checks:

```sh
bun test
bun run build
```

## Current status: interface demo only

- **Real:** responsive layout, keyboard-accessible controls, local chat state, multiline input, empty send state, character counter, starter prompts, typing indicator, error preview, retry, and new-chat reset.
- **Demo:** assistant replies are pre-written and delayed with a timer. Messages stay in React memory and disappear on refresh.
- **Not included:** AI provider calls, API keys, authentication, a database, analytics, or persistent chat storage.

Do not enter passwords, ID numbers, financial details, or other sensitive personal information. A future AI-connected version will send messages to an external AI provider for processing. This demo sends them nowhere.

## Main files

| File                         | Purpose                                                                  |
| ---------------------------- | ------------------------------------------------------------------------ |
| `src/routes/index.tsx`       | Home route and page metadata                                             |
| `src/components/nexa/`       | Reusable header, welcome, message, composer, privacy, and app components |
| `src/hooks/use-demo-chat.ts` | Local-only conversation state and demo timer                             |
| `src/lib/nexa-demo.ts`       | Shared types, starter prompts, canned replies, and send validation       |
| `src/styles.css`             | Lavender design tokens and global styles                                 |

## Planned next steps

1. Compare three free OpenRouter models and document the selection.
2. Add a server-side endpoint that validates and sanitizes the user message and conversation history before calling OpenRouter.
3. Keep the provider key in server-only environment configuration; never expose it to the browser.
4. Replace `getDemoReply` and the timer with the server request, retaining the loading and error UI.
5. Add clear provider error handling and review privacy guidance before launch.

Server-side validation and sanitization can reduce risk, but cannot guarantee detection of every kind of sensitive data. Users should still avoid sharing it.
