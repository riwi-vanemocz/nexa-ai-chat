# Nexa

Nexa es un proyecto personal de aprendizaje sobre chatbots e inteligencia artificial. Esta versión corresponde al **Entregable 1 (Semana 1): maqueta navegable y flujo de interacción**. La interfaz está en español latinoamericano y mantiene la identidad visual lavanda y blanco.

## Ejecutar el proyecto

Requiere [Bun](https://bun.sh/).

```sh
bun install
bun run dev
```

Abre la URL local que aparece en la terminal. Comprobaciones disponibles:

```sh
bun test
bun run lint
bun run build
```

## Tecnología y estructura

La maqueta usa **React 19, TypeScript, Tailwind CSS 4, TanStack Start, Vite y Bun**. Se conserva esta implementación: el entregable no exige rehacerla en HTML/CSS puro. No hay backend, base de datos, autenticación, analítica ni almacenamiento persistente.

## Alcance actual: solo demostración

- **Funciona en la interfaz:** diseño adaptable, navegación por teclado, tarjetas de sugerencias, conversación local de varios turnos, entrada multilínea, validación de campo vacío, contador de caracteres, indicador de carga, respuesta con fuente estática, error honesto, error técnico simulado con reintento, privacidad bajo demanda, salida de ayuda humana y reinicio de conversación.
- **Es simulado:** las respuestas son preescritas y aparecen después de un temporizador. La respuesta factual es una muestra estática; no se consulta la fuente desde la aplicación. El error técnico tampoco representa una falla real de red.
- **No está conectado:** OpenRouter, modelos de IA, claves API, proveedores externos, autenticación, base de datos, analítica, almacenamiento persistente y canal humano oficial.
- **Persistencia:** los mensajes se conservan únicamente en el estado de React durante la sesión. Desaparecen al actualizar la página o al seleccionar «Nueva conversación».

No ingreses contraseñas, números de documento, datos bancarios ni información personal sensible. **Esta versión no detecta ni bloquea automáticamente esos datos.** Cuando se conecte un proveedor, los mensajes se procesarán mediante ese proveedor; sus condiciones deberán revisarse antes de habilitar la integración. La demo actual no envía mensajes a ningún proveedor de IA.

## Requisitos oficiales y ubicación de su evidencia

| Requisito oficial | Estado y evidencia en la maqueta |
| --- | --- |
| 1. Maqueta navegable y flujo de interacción | **Implementado.** Bienvenida, tarjetas, campo multilínea, varios turnos, consultas manuales, diálogos y «Nueva conversación». Ver capturas 01–04 y 09–10. |
| 2. Conversación de ejemplo: pregunta, respuesta con fuente y error honesto | **Implementado.** «¿Por qué el cielo es azul?» muestra respuesta, título, organización y enlace a NASA Space Place; «Ver ejemplo de error honesto» no inventa respuesta ni fuente. Ver capturas 03–05. |
| 3. Estados vacío, cargando, respuesta y error | **Implementado.** Bienvenida; «Nexa está preparando una respuesta de demostración…»; burbujas; error honesto y error técnico recuperable con «Reintentar» o «Volver al chat». Ver capturas 01–05 y 07. |
| 4. Aviso de límites en un lugar visible | **Implementado.** Junto al compositor se aclara que son respuestas de ejemplo, sin IA conectada ni verificación en tiempo real, y que no sustituyen asesoría profesional. Ver captura 01; el detalle de privacidad está en la captura 08. |
| 5. Salida para hablar con una persona | **Implementado como flujo navegable.** El diálogo explica que el canal humano no está conectado y que no se envió ninguna solicitud. Ver captura 06. |
| 6. Documentación de correcciones tras probar con otras personas | **Documentado para Laura.** Las dos intervenciones están diferenciadas abajo. Si se exige específicamente una validación con otro equipo, esa evidencia sigue pendiente y no se simula. |

## Pruebas de usuario y mejoras

### Primera sesión — Laura

La primera prueba UX fue realizada con **Laura**. Sus observaciones motivaron los cambios siguientes, ya implementados en la maqueta:

| Observación de Laura | Cambio realizado y comentario que lo respalda | Validación adicional |
| --- | --- | --- |
| Entendió Nexa como asistente de orientación personal y cotidiana. | Se conservaron la bienvenida clara y el tono de orientación para aprender, organizar ideas y crear. | No hubo un comentario específico sobre el alcance en la segunda retroalimentación. |
| Encontró rápidamente cómo iniciar y usó la sugerencia de planificar estudio. | Se mantuvieron las tarjetas y el flujo de selección porque encontró el inicio con facilidad. | Su comentario posterior sobre intuición es general; no acredita que recorriera todas las tarjetas. |
| No pudo continuar después de recibir una respuesta. | Se habilitó la conversación multiturno para escribir después de cada respuesta sin quedar bloqueado. | La continuidad multiturno no fue mencionada en la segunda retroalimentación. |
| Su consulta propia no obtuvo una respuesta útil y abandonó. | Las consultas manuales reciben una respuesta determinista que aclara el modo demostración, la ausencia de IA y las opciones disponibles, sin simular una respuesta real. | La consulta manual no fue mencionada en la segunda retroalimentación. |
| Encontró privacidad fácilmente, pero el detalle le pareció demasiado expuesto. | Se dejó un aviso breve y discreto; la explicación completa se abre con «Privacidad» en un diálogo bajo demanda. | La segunda retroalimentación valora la presentación, pero no constituye una auditoría de privacidad. |
| Le gustó que la interfaz fuera clara y sencilla. | Se conservaron la paleta lavanda/blanco, la jerarquía visual y los controles accesibles. También se añadieron fuente visible, límites, error honesto y ayuda humana para el entregable. | La segunda retroalimentación vuelve a valorar positivamente la intuición general. |

### Segunda retroalimentación — Laura

Después de los cambios, Laura comunicó:

1. La privacidad y el manejo de datos personales ahora se ven **mucho más profesionales**.
2. Considera **muy importante que las respuestas incluyan una fuente** para poder verificar la información.
3. Encontró la página **muy intuitiva**.

**Resultado registrado:** retroalimentación positiva respecto a los cambios implementados. Esta sección documenta únicamente lo que Laura comunicó. No afirma que completara todos los escenarios del protocolo, que realizara una auditoría de privacidad ni que verificara técnicamente la fuente. Tampoco acredita una prueba con otro equipo.

### Evidencia que permanece pendiente

- Si la consigna exige específicamente validación con **otro equipo**, realizarla y registrarla; actualmente no hay evidencia de esa validación.
- Recoger retroalimentación adicional sobre los escenarios no mencionados por Laura en su segunda intervención: varios turnos, consulta manual, carga, error técnico y recuperación, ayuda humana y nueva conversación.
- No se presentan las pruebas técnicas ejecutadas por el desarrollo como si fueran validación de usuarios.

## Comprobaciones ejecutadas en este cierre

| Comprobación | Resultado real |
| --- | --- |
| `bun test` | **9 pruebas aprobadas, 0 fallidas**, en 2 archivos. |
| `bun run lint` | **0 errores y 6 avisos** preexistentes de `react-refresh/only-export-components` en componentes base de `src/components/ui/` no modificados. |
| `bun run build` | **Compilación correcta.** Se mantienen los avisos de la configuración existente sobre `vite-tsconfig-paths` e `inlineDynamicImports`; no impiden generar la compilación. |
| Recorrido con Chromium mediante Playwright | **10 grupos de comprobaciones aprobados:** bienvenida y envío vacío; sugerencia y carga; varios turnos y consulta manual; fuente; error honesto; ayuda humana; error técnico y reintento; privacidad; reinicio; móvil de 390 y 320 px. |
| Errores del navegador | **0 errores de página, 0 errores de consola y 0 desbordamientos horizontales** en los recorridos ejecutados. |
| Fuente institucional | El enlace de NASA Space Place respondió **HTTP 200** durante la comprobación. |

La inspección detectó y corrigió un problema de teclado: al cerrar los diálogos de privacidad o ayuda humana, el foco ahora regresa al campo de mensaje. Estas comprobaciones son funcionales y de accesibilidad básica; no constituyen una auditoría WCAG completa.

## Guía de evidencias para el instructor

- [Guía ordenada de capturas](docs/entregable-1/guia-evidencias.md): pasos exactos, nombre de cada archivo y requisito demostrado.
- [PDF de evidencia](docs/entregable-1/evidencia-entregable-1.pdf): requisitos, retroalimentación, limitaciones y capturas reales de la aplicación.
- Las imágenes originales están en `docs/entregable-1/capturas/`. No son imágenes inventadas ni sustituyen la evidencia de usuario pendiente.

## Fuente estática de la conversación

- **Pregunta:** ¿Por qué el cielo es azul?
- **Fuente:** [¿Por qué el cielo es azul?](https://spaceplace.nasa.gov/blue-sky/sp/), NASA Space Place · NASA Ciencia.
- La URL institucional y su contenido fueron comprobados durante el desarrollo y nuevamente en este cierre. La aplicación solo muestra una copia preescrita de la respuesta y el enlace; no realiza una consulta en vivo ni afirma verificar otros datos.

## Archivos principales

| Archivo | Propósito |
| --- | --- |
| `src/routes/index.tsx` | Ruta principal y metadatos en español. |
| `src/components/nexa/nexa-app.tsx` | Composición de la pantalla, diálogos y acciones de navegación. |
| `src/components/nexa/chat-header.tsx` | Marca, modo demostración, privacidad y nueva conversación. |
| `src/components/nexa/welcome-panel.tsx` | Estado vacío, aviso breve y tarjetas de sugerencias. |
| `src/components/nexa/message-list.tsx` | Historial, scroll, carga y error técnico simulado. |
| `src/components/nexa/message-bubble.tsx` | Mensajes, fuente estática y acciones del error honesto. |
| `src/components/nexa/chat-composer.tsx` | Entrada multilínea, validación, contador y aviso de límites. |
| `src/components/nexa/privacy-panel.tsx` | Resumen lateral y accesos a privacidad, error técnico y ayuda humana. |
| `src/components/nexa/privacy-dialog.tsx` | Explicación detallada de privacidad bajo demanda y retorno de foco. |
| `src/components/nexa/human-help-dialog.tsx` | Flujo demostrativo de ayuda humana, sin contactos ni envíos ficticios. |
| `src/hooks/use-demo-chat.ts` | Estado local de la conversación y temporizador de respuestas. |
| `src/lib/nexa-demo.ts` | Tipos, sugerencias, respuestas deterministas, fuente y validación de envío. |
| `src/styles.css` | Tokens de la identidad lavanda y estilos globales. |

## Próximos pasos: fuera del Entregable 1

1. Comparar tres modelos gratuitos de OpenRouter y documentar la selección, como exige la siguiente etapa de la asignatura.
2. Después de esa comparación, añadir un endpoint en el servidor que valide y sanitice el mensaje y el historial antes de llamar a OpenRouter.
3. Mantener la clave del proveedor únicamente en configuración del servidor; nunca exponerla al navegador.
4. Sustituir `getDemoResponse` y el temporizador por la solicitud al servidor, conservando los estados de carga y error.
5. Configurar y verificar un canal humano oficial antes de ofrecer contactos o confirmar solicitudes.
6. Revisar la orientación de privacidad con el proveedor elegido y recoger la evidencia de usuario pendiente.

La validación y sanitización del servidor pueden reducir riesgos, pero no garantizan detectar todos los datos sensibles. Las personas usuarias deben evitar compartirlos.
