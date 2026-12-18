# Nexa · Resumen de funciones y decisiones

Nexa es un asistente de orientación cotidiana (aprender, organizar estudio y tareas, generar ideas) conectado a un modelo de lenguaje mediante OpenRouter y publicado desde Lovable.

## 1. Funciones

| Función                 | Descripción                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat de varios turnos   | El modelo recibe los últimos 12 mensajes de la conversación como contexto.                                                                                          |
| Sugerencias iniciales   | Cinco tarjetas para empezar (estudio, explicación, ideas, pregunta con fuente y prueba de honestidad).                                                              |
| Respuesta con fuente    | El modelo cierra cada respuesta con `FUENTE: nombre \| URL` o `FUENTE: ninguna`; la interfaz la muestra como «Fuente sugerida por la IA».                           |
| Error honesto           | Si la respuesta empieza con «No lo sé», se muestra en amarillo («Sin información suficiente»), con opciones para reformular o hablar con una persona.               |
| Error técnico           | Límite de uso, tiempo de espera, proveedor caído o falta de configuración, cada uno con su mensaje y con «Reintentar», «Volver al chat» y «Hablar con una persona». |
| Aviso de datos privados | Detecta documentos, tarjetas, correos, teléfonos y contraseñas **antes** de enviar el mensaje.                                                                      |
| Aviso de límites        | Junto al campo de texto y en el diálogo «Privacidad y límites».                                                                                                     |
| Salida a una persona    | Botón en el encabezado, en el panel lateral, en los errores y en las respuestas sin información.                                                                    |
| Nueva conversación      | Borra el historial local; si llega una respuesta pendiente, se descarta.                                                                                            |

## 2. Uso por varios usuarios

Nexa está publicada en un enlace público y varias personas pueden usarla al mismo tiempo. Así se resolvió:

- **Conversaciones aisladas.** Cada conversación vive solo en la memoria de la pestaña de cada persona (`src/hooks/use-nexa-chat.ts`). No hay base de datos ni historial compartido, así que una persona nunca ve los mensajes de otra.
- **Servidor sin estado.** La función del servidor (`src/lib/chat.functions.ts`) recibe el historial de esa persona, llama al modelo y devuelve la respuesta. No guarda nada entre solicitudes, por eso dos solicitudes simultáneas no se mezclan.
- **Sin cuentas.** No hace falta registrarse; tampoco se recopilan datos personales.
- **Límite por visitante.** Máximo 8 mensajes por minuto por dirección IP, para que una sola persona no agote el cupo de todas. Es un límite de mejor esfuerzo: cada instancia del servidor lleva su propia cuenta.
- **Límites de tamaño.** Máximo 1000 caracteres por mensaje, 12 mensajes de contexto y validación de la entrada con `zod`. Así una conversación larga no dispara el consumo.
- **Cupo compartido del modelo gratuito.** Todas las personas comparten la misma clave de OpenRouter. Los modelos `:free` tienen un límite diario de solicitudes por cuenta. Cuando se alcanza, Nexa muestra «Nexa recibió demasiadas consultas» en vez de fallar en silencio.
- **Respaldo automático.** Si el modelo principal está saturado, OpenRouter prueba el modelo de respaldo elegido en la matriz (Nemotron 3.5 Super VL) (parámetro `models`).

## 3. Aviso de que se está usando IA

- Franja permanente bajo el encabezado: **«Estás hablando con una inteligencia artificial.»** Explica que las respuestas las genera un modelo de lenguaje vía OpenRouter y que pueden tener errores.
- Etiqueta **«Asistente con IA»** junto al nombre, e **«IA · OpenRouter»** en la cabecera del chat.
- Cada respuesta lleva la etiqueta **«Respuesta generada por IA»**.
- El mensaje de bienvenida dice «Soy una inteligencia artificial».
- El prompt de sistema prohíbe que el modelo finja ser una persona.

## 4. Medidas para que no presente datos inventados como hechos

| Medida                                  | Cómo funciona                                                                                                                                                                                                                                                   |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reglas de veracidad en el prompt        | Prohíbe inventar datos, cifras, fechas, citas, nombres, libros, leyes y enlaces. Obliga a empezar con «No lo sé» cuando no hay información fiable. Exige aclarar que no tiene datos en tiempo real, marcar opiniones y estimaciones y corregir premisas falsas. |
| «No lo sé» visible                      | La interfaz detecta esa frase y muestra la respuesta como «Sin información suficiente», en otro color. Así el «no sé» se ve como un resultado válido y no como un fallo.                                                                                        |
| Fuentes como sugerencia, no como prueba | Se rotulan «Fuente sugerida por la IA» e incluyen el aviso «La IA puede equivocarse al citar. Abre el enlace y confirma el dato».                                                                                                                               |
| Enlaces filtrados                       | Solo se muestran enlaces `https` bien formados; se descarta cualquier otro esquema (`javascript:`, `http:`).                                                                                                                                                    |
| Temperatura baja                        | 0,3, para respuestas menos especulativas.                                                                                                                                                                                                                       |
| Modelo elegido con pruebas de invención | En la matriz de la Semana 3, los casos C2 (dato futuro) y C3 (libro inexistente) miden si el modelo inventa.                                                                                                                                                    |
| Aviso permanente                        | «Pueden contener errores: verifica la información importante.»                                                                                                                                                                                                  |

**Limitación declarada:** Nexa no consulta internet ni verifica las fuentes automáticamente. Estas medidas reducen las invenciones, pero no las eliminan.

## 5. Arquitectura y seguridad

```
Navegador (React)                        Servidor (función de TanStack Start)         OpenRouter
─────────────────                        ────────────────────────────────────         ──────────
historial en memoria ──POST sendChat──▶  valida (zod) · límite por IP ·
aviso de datos privados                  vuelve a ocultar datos privados ·  ──────▶  modelo principal
análisis de FUENTE / «No lo sé»  ◀────── agrega el prompt de sistema       ◀──────  + 2 de respaldo
                                         OPENROUTER_API_KEY (secreto)
```

- La clave **solo** existe como secreto del servidor (`OPENROUTER_API_KEY` en Lovable). No está en el repositorio, en el .zip ni en el código del navegador.
- El prompt de sistema solo existe en el código del servidor.
- Hay protección CSRF para las funciones del servidor (`src/start.ts`).

## 6. Documentos relacionados

- Maqueta HTML y flujo: [`maqueta-html/index.html`](../maqueta-html/index.html)
- Prueba con otro equipo: [`semana-1-prueba-con-otro-equipo.md`](semana-1-prueba-con-otro-equipo.md)
- Decisiones de uso responsable: [`semana-2-uso-responsable.md`](semana-2-uso-responsable.md)
- Matriz de selección de proveedor: [`semana-3-matriz-seleccion.md`](semana-3-matriz-seleccion.md)
