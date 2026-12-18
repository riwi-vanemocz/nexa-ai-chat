# Nexa · Asistente de orientación con IA

Nexa es un asistente de orientación cotidiana en español: ayuda a aprender, organizar el estudio y generar ideas. Este repositorio es la **entrega de IA del Trayecto 2**.

**Chatbot publicado:** https://nexa-personal-chat-companion.lovable.app/

| Entregable                                  | Dónde está                                                                                                                                                 |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Maquetado en HTML** (Semana 1)            | [`maqueta-html/`](maqueta-html/): HTML y CSS puro, 9 pantallas y [mapa del flujo](maqueta-html/index.html)                                                 |
| Prueba con otro equipo (Semana 1)           | [`docs/semana-1-prueba-con-otro-equipo.md`](docs/semana-1-prueba-con-otro-equipo.md)                                                                       |
| Decisiones de uso responsable (Semana 2)    | [`docs/semana-2-uso-responsable.md`](docs/semana-2-uso-responsable.md)                                                                                     |
| Matriz de selección de proveedor (Semana 3) | [`docs/semana-3-matriz-seleccion.md`](docs/semana-3-matriz-seleccion.md) y [`scripts/comparar-modelos.mjs`](scripts/comparar-modelos.mjs)                  |
| **Resumen de funciones y decisiones**       | [`docs/resumen-funciones-y-decisiones.md`](docs/resumen-funciones-y-decisiones.md): uso por varios usuarios, aviso de IA y medidas contra datos inventados |
| **Conexión con OpenRouter**                 | [`src/lib/chat.functions.ts`](src/lib/chat.functions.ts) (servidor) y [`src/lib/system-prompt.txt`](src/lib/system-prompt.txt)                             |
| **Chatbot publicado**                       | https://nexa-personal-chat-companion.lovable.app/                                                                                                          |

## Cómo ver la maqueta HTML

Abre `maqueta-html/index.html` en el navegador. No requiere instalación. Las pantallas se recorren con los botones o con la barra inferior (1–9).

## Cómo ejecutar la app

Requiere [Bun](https://bun.sh/) o Node 20+.

```sh
bun install
OPENROUTER_API_KEY=tu_clave bun run dev
```

Sin clave, la app funciona y muestra el error «Nexa no está conectada a un modelo en este momento».

Comprobaciones: `bun run test`, `bun run lint`, `bun run build`.

### Repetir la comparación de modelos

```sh
OPENROUTER_API_KEY=tu_clave node scripts/comparar-modelos.mjs
```

El script escribe `docs/semana-3/resultados.json` y `docs/semana-3/respuestas.md`.

## Tecnología

React 19, TypeScript, Tailwind CSS 4, TanStack Start (con funciones de servidor) y Vite. Se publica con Lovable. El modelo se consume vía [OpenRouter](https://openrouter.ai).

## Secretos

**No hay claves en este repositorio.** `OPENROUTER_API_KEY` se configura como secreto en Lovable (Cloud → Secrets) y solo se lee en el servidor. Tampoco hay contraseñas ni otros secretos en el .zip de entrega.

## Archivos principales

| Archivo                      | Propósito                                                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/chat.functions.ts`  | Función del servidor: valida, limita, oculta datos privados y llama a OpenRouter.                                                   |
| `src/lib/system-prompt.txt`  | Prompt de sistema: veracidad, fuentes, privacidad, sesgos y alto impacto.                                                           |
| `src/lib/nexa-chat.ts`       | Reglas compartidas: detección y ocultamiento de datos privados, lectura de la fuente y del «No lo sé», mensajes de error y modelos. |
| `src/hooks/use-nexa-chat.ts` | Estado de la conversación (solo en memoria de la pestaña).                                                                          |
| `src/components/nexa/`       | Interfaz: aviso de IA, mensajes, compositor, diálogos de privacidad y de ayuda humana.                                              |
| `src/test/nexa-chat.test.ts` | Pruebas de datos privados, fuentes y error honesto.                                                                                 |
