# Guía de evidencias — Entregable 1 de Nexa

Esta guía relaciona cada captura real con el requisito que demuestra. Las imágenes indicadas ya están guardadas en `capturas/` y reunidas en `evidencia-entregable-1.pdf`. Para repetir la evidencia, abre la maqueta en una ventana de escritorio de 1280 × 1800 px, salvo en las capturas móviles, y sigue los pasos sin editar el contenido.

## Capturas en orden

| N.º | Archivo                                 | Pasos exactos para tomarla                                                                                                                                                                                                                                      | Requisito que demuestra                                                       |
| --- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 01  | `01-bienvenida-vacio-limites.png`       | Abre Nexa o pulsa «Nueva conversación». Deja el campo vacío. Captura la pantalla visible con bienvenida, tarjetas, advertencia breve, botón de envío deshabilitado y aviso de límites junto al compositor.                                                      | Maqueta navegable; estado vacío; aviso de límites; validación de campo vacío. |
| 02  | `02-estado-cargando.png`                | Pulsa «Planifica una sesión de estudio». Mientras aparece «Nexa está preparando una respuesta de demostración…», toma la captura antes de que llegue la respuesta preescrita.                                                                                   | Estado cargando y transición de la interacción.                               |
| 03  | `03-conversacion-multiturno-manual.png` | Espera la respuesta de estudio. Escribe y envía «¿Qué puedes responder si escribo una consulta propia?». Después envía otro mensaje de dos líneas usando Mayús + Intro y luego Intro. Captura los tres turnos y las respuestas identificadas como demostración. | Flujo multiturno, consulta manual, pregunta y respuesta; uso de teclado.      |
| 04  | `04-respuesta-con-fuente.png`           | Pulsa «Nueva conversación» y luego «Consulta una respuesta con fuente». Captura la pregunta «¿Por qué el cielo es azul?», la respuesta, el título, la organización, el enlace «Consulta la fuente» y la aclaración de muestra estática.                         | Conversación de ejemplo y respuesta con fuente identificable.                 |
| 05  | `05-error-honesto.png`                  | Pulsa «Nueva conversación» y luego «Ver ejemplo de error honesto». Captura la respuesta que declara información insuficiente, no inventa datos ni fuente y ofrece ayuda humana.                                                                                 | Error honesto y estado de respuesta diferenciado.                             |
| 06  | `06-ayuda-humana.png`                   | Desde el error honesto, pulsa «Hablar con una persona». Captura el diálogo que explica que el canal no está conectado, no muestra contactos inventados y no envió solicitudes.                                                                                  | Salida para hablar con una persona y retorno al chat.                         |
| 07  | `07-error-tecnico-recuperable.png`      | Vuelve al chat. En escritorio, pulsa «Ver error técnico de demostración» en el panel lateral. Captura el aviso simulado y los botones «Reintentar» y «Volver al chat».                                                                                          | Estado de error técnico y recuperación.                                       |
| 08  | `08-privacidad-bajo-demanda.png`        | Pulsa «Abrir privacidad» en el panel lateral o «Privacidad» en el encabezado. Espera a que termine la animación y captura el diálogo completo con las secciones de demo, futuro proveedor, datos sensibles y límites.                                           | Privacidad bajo demanda, aviso de límites y corrección asociada a Laura.      |
| 09  | `09-movil-390.png`                      | Abre una sesión nueva con ventana de 390 × 844 px. Captura la bienvenida, el encabezado y el compositor visible, sin desplazamiento horizontal.                                                                                                                 | Adaptación móvil y acceso al flujo principal.                                 |
| 10  | `10-movil-320.png`                      | Repite el estado vacío con ventana de 320 × 700 px. Captura la pantalla sin desplazamiento horizontal.                                                                                                                                                          | Adaptación a pantalla móvil estrecha.                                         |

## Selección mínima para presentar

Si el espacio de entrega es limitado, usa **01, 02, 03, 04, 05, 06, 07 y 08**. Con ellas se evidencian los seis requisitos oficiales. Añade **09 y 10** para respaldar la adaptación móvil.

## Comprobaciones que conviene demostrar en vivo

1. Pulsa «Reintentar» en la captura del error técnico y muestra que vuelve la carga y luego la respuesta preescrita.
2. Abre y cierra privacidad con Escape; el foco regresa al campo de mensaje.
3. Abre «Consulta la fuente»: el enlace institucional se abre en una pestaña nueva. La aplicación no consulta la fuente en vivo.
4. Pulsa «Nueva conversación»: el historial local desaparece y vuelve la bienvenida.
5. Actualiza la página: la conversación desaparece porque no existe persistencia.

## Límites de esta evidencia

- Las respuestas, la carga y el error técnico son simulados; no hay IA, OpenRouter, claves API, backend ni base de datos conectados.
- La fuente es estática y su enlace respondió HTTP 200 durante la comprobación técnica; esto no significa que Laura la haya verificado técnicamente.
- La ayuda humana es un recorrido de maqueta: no hay canal conectado ni solicitud enviada.
- No existe detección automática de datos sensibles.
- Las dos intervenciones documentadas corresponden a Laura. La segunda fue positiva sobre privacidad, fuentes e intuición, pero no acredita un protocolo completo, una auditoría de privacidad ni validación con otro equipo.
