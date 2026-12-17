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
bun run build
```

## Alcance actual: solo demostración

- **Funciona en la interfaz:** diseño adaptable, navegación por teclado, tarjetas de sugerencias, conversación local de varios turnos, entrada multilínea, validación de campo vacío, contador de caracteres, indicador de carga, respuesta con fuente estática, error honesto, error técnico simulado con reintento, privacidad bajo demanda, salida de ayuda humana y reinicio de conversación.
- **Es simulado:** las respuestas son preescritas y aparecen después de un temporizador. La respuesta factual es una muestra estática; no se consulta la fuente desde la aplicación. El error técnico tampoco representa una falla real de red.
- **No está conectado:** OpenRouter, modelos de IA, claves API, proveedores externos, autenticación, base de datos, analítica, almacenamiento persistente y canal humano oficial.
- **Persistencia:** los mensajes se conservan únicamente en el estado de React durante la sesión. Desaparecen al actualizar la página o al seleccionar «Nueva conversación».

No ingreses contraseñas, números de documento, datos bancarios ni información personal sensible. Esta versión no detecta ni bloquea automáticamente esos datos. Cuando se conecte un proveedor, los mensajes se procesarán mediante ese proveedor; sus condiciones deberán revisarse antes de habilitar la integración. La demo actual no envía mensajes a ningún proveedor de IA.

## Evidencia del Entregable 1

| Requisito                                        | Evidencia en la maqueta                                                                                                                                                               |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Conversación de ejemplo con pregunta y respuesta | Las tarjetas y el campo de texto permiten recorrer varios turnos sin bloquear el chat.                                                                                                |
| Respuesta con fuente                             | «¿Por qué el cielo es azul?» muestra una respuesta breve, título, organización y enlace a NASA Space Place. La fuente se abre en una pestaña nueva.                                   |
| Error honesto                                    | La tarjeta «Ver ejemplo de error honesto» explica que no hay información suficiente para verificar una afirmación, sin inventar respuesta ni fuente, y ofrece ayuda humana.           |
| Estados vacío, cargando, respuesta y error       | Bienvenida con tarjetas; «Nexa está preparando una respuesta de demostración…»; burbujas de respuesta; error honesto y error técnico recuperable con «Reintentar» o «Volver al chat». |
| Aviso de límites visible                         | Junto al compositor se indica que las respuestas son ejemplos, que no hay una IA conectada ni verificación en tiempo real y que no sustituye asesoría profesional.                    |
| Salida para hablar con una persona               | El acceso abre un diálogo navegable que explica que el canal humano aún no está conectado y que no se envió ninguna solicitud.                                                        |
| Registro de prueba UX                            | El apartado siguiente documenta la prueba con Laura y las decisiones aplicadas. No se afirma una segunda prueba.                                                                      |

## Mejoras tras prueba de usuario

Se realizó una prueba UX con **Laura**. Los cambios siguientes ya están implementados en esta maqueta; su eficacia todavía debe revisarse en una segunda prueba con otro equipo o persona. No se ha realizado ni se registra esa segunda validación.

| Observación de Laura                                                                      | Decisión aplicada                                                                                                                                                        | Validación pendiente                                                               |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Entendió Nexa como asistente de orientación personal y cotidiana.                         | Se conservó la bienvenida clara y el tono de orientación para aprender, organizar ideas y crear.                                                                         | Confirmar que el alcance y los límites se entienden con las nuevas tarjetas.       |
| Encontró rápidamente cómo iniciar y usó la sugerencia de planificar estudio.              | Se mantuvieron las tarjetas existentes y el flujo de selección.                                                                                                          | Confirmar que las cinco opciones siguen siendo fáciles de recorrer.                |
| No pudo continuar después de recibir una respuesta.                                       | Se habilitó la conversación multiturno: después de cada respuesta se puede escribir o seleccionar otra opción.                                                           | Observar varios turnos con otra persona.                                           |
| Al escribir una consulta propia, recibió un mensaje de que no podía responder y abandonó. | Las consultas manuales reciben una respuesta determinista que aclara el modo demostración, la ausencia de IA y las opciones disponibles, sin simular una respuesta real. | Revisar si la explicación orienta sin frustrar.                                    |
| Encontró privacidad fácilmente, pero el detalle le pareció demasiado expuesto.            | Se dejó un aviso breve y discreto; la explicación completa se abre con «Privacidad» en un diálogo.                                                                       | Confirmar que el aviso breve se nota y que el detalle se encuentra al solicitarlo. |
| Le gustó que la interfaz fuera clara y sencilla.                                          | Se conservaron la paleta lavanda/blanco, los componentes, la jerarquía visual y los controles accesibles.                                                                | Mantener esta claridad en la siguiente prueba.                                     |

## Fuente estática de la conversación

- **Pregunta:** ¿Por qué el cielo es azul?
- **Fuente:** [¿Por qué el cielo es azul?](https://spaceplace.nasa.gov/blue-sky/sp/), NASA Space Place · NASA Ciencia.
- La URL institucional y su contenido fueron comprobados durante el desarrollo. La aplicación solo muestra una copia preescrita de la respuesta y el enlace; no realiza una consulta en vivo ni afirma verificar otros datos.

## Archivos principales

| Archivo                                     | Propósito                                                                      |
| ------------------------------------------- | ------------------------------------------------------------------------------ |
| `src/routes/index.tsx`                      | Ruta principal y metadatos en español.                                         |
| `src/components/nexa/nexa-app.tsx`          | Composición de la pantalla, diálogos y acciones de navegación.                 |
| `src/components/nexa/chat-header.tsx`       | Marca, modo demostración, privacidad y nueva conversación.                     |
| `src/components/nexa/welcome-panel.tsx`     | Estado vacío, aviso breve y tarjetas de sugerencias.                           |
| `src/components/nexa/message-list.tsx`      | Historial, scroll, carga y error técnico simulado.                             |
| `src/components/nexa/message-bubble.tsx`    | Mensajes, fuente estática y acciones del error honesto.                        |
| `src/components/nexa/chat-composer.tsx`     | Entrada multilínea, validación, contador y aviso de límites.                   |
| `src/components/nexa/privacy-panel.tsx`     | Resumen lateral y accesos a privacidad, error técnico y ayuda humana.          |
| `src/components/nexa/privacy-dialog.tsx`    | Explicación detallada de privacidad bajo demanda.                              |
| `src/components/nexa/human-help-dialog.tsx` | Flujo demostrativo de salida a una persona, sin contactos ni envíos ficticios. |
| `src/hooks/use-demo-chat.ts`                | Estado local de la conversación y temporizador de respuestas.                  |
| `src/lib/nexa-demo.ts`                      | Tipos, sugerencias, respuestas deterministas, fuente y validación de envío.    |
| `src/styles.css`                            | Tokens de la identidad lavanda y estilos globales.                             |

## Próximos pasos fuera de esta maqueta

1. Comparar tres modelos gratuitos de OpenRouter y documentar la selección, como exige la asignatura.
2. Añadir un endpoint en el servidor que valide y sanitice el mensaje y el historial antes de llamar a OpenRouter.
3. Mantener la clave del proveedor únicamente en configuración del servidor; nunca exponerla al navegador.
4. Sustituir `getDemoResponse` y el temporizador por la solicitud al servidor, conservando los estados de carga y error.
5. Configurar y verificar un canal humano oficial antes de ofrecer contactos o confirmar solicitudes.
6. Revisar la orientación de privacidad y realizar una segunda prueba de usuario antes de afirmar que las mejoras fueron validadas.

La validación y sanitización del servidor pueden reducir riesgos, pero no garantizan detectar todos los datos sensibles. Las personas usuarias deben evitar compartirlos.
