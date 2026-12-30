# Fase 4 — Evaluación y validación del artefacto

Establece si el artefacto resuelve el problema que la Fase 1 documentó, midiendo los tres criterios del
objetivo específico 4 contra la línea base, y declara con qué evidencia y con qué límites. **No se
construye nada nuevo:** se mide lo construido, y lo que la medición establezca se reporta como
resultado y como recomendación. El orden de los documentos sigue una dependencia real: primero se declara
quién mide y cómo, después se mide, y al final se interpreta.

| | |
| :-- | :-- |
| **Capítulo de tesis** | `src/6-evaluacion-validacion.tex`, que se narra al cerrar la fase |
| **Log de decisiones** | Ninguno. La fase no lleva log propio: lo que decide sobre el método de la evaluación vive en este índice y en el doc 2, y la corrección de un artefacto va al log de la fase que lo construyó |
| **Código** | Ninguno nuevo. La fase ejerce lo publicado en el feed, no el repositorio de trabajo |
| **Estado** | **abierta el 2026-11-06**, **midiendo desde el 2026-12-10**. Los dos documentos del Bloque A en `hecho`, y las mediciones y el informe `en curso` con **dos de las tres llamadas dentro**: la del desarrollador interno del 2026-12-10, que carga los tres criterios del objetivo 4 y **cuya participación quedó cerrada con esa sesión**, y la del desarrollador externo del 2026-12-17, que dejó once observaciones nuevos y **cuyas preguntas de transferibilidad se responden en escrito**. Espera insumo la llamada del líder técnico |

Estado posible por documento: `hecho` · `en curso` · `falta`

---

## Condición de llegada

Comprobable, parte por parte. La fase está completa cuando:

1. Existe un **informe de evaluación** que, para cada uno de los tres criterios del objetivo específico 4,
   declara su medición con la fecha y el comando o el registro que la produjo, comparada contra la línea base
   del doc 1.
2. Los **veintiséis requerimientos** de la Fase 1 tienen veredicto final, cada uno con su evidencia o con su
   límite declarado.
3. Las **cuarenta y dos propuestas** de la revisión del 2026-10-28, escrita por un desarrollador del equipo,
   tienen su estado en el producto final: cada una hecha, sin hacer o declarada fuera del alcance con su razón.
4. Cada **participante** de la evaluación está caracterizado con su rol, lo que su participación sostiene y lo
   que la sesga, y cada sesión que ejecutó está registrada.
5. Toda **desviación respecto del anteproyecto** está declarada por escrito, y ninguna se presenta como si no
   hubiera ocurrido.
6. El informe declara **oportunidades de mejora y recomendaciones de adopción**, y no solo qué funcionó. Un
   resultado adverso está reportado con el mismo peso que uno favorable.

## Lo que esta fase hereda, y por eso no construye

| Qué hereda | De dónde | Para qué le sirve |
| :-- | :-- | :-- |
| El veredicto de los 26 requerimientos | Los campos `Traza` de los logs, y la bitácora del seguimiento de mejoras | Al 2026-11-06 estaban cerrados veinte con evidencia. Esta fase cierra los que faltan; el veredicto de los veintiséis se levanta una sola vez, al cerrar el proyecto, en el documento de trazabilidad |
| Las cuarenta y dos propuestas de la revisión del equipo, escritas **antes** de que la Fase 3 construyera | `Insumos/Revision externa/revision-externa-2026-10-28-original.md` y `Insumos/Revision externa/seguimiento-de-mejoras.md` | Es el instrumento de medición del juicio externo, y su primera aplicación es el «antes» |
| Los circuitos reproducibles: `verify:generation` y `verify:composition` | Fases 2 y 3 | La evaluación parte de un estado verificado y no de una demostración |
| Los activos publicados en el feed | El registro de paquetes privado | Lo que se evalúa se instala como lo instalaría cualquiera, no se compila del repositorio. La evaluación corre sobre lo que el feed sirve el día de cada llamada, y el doc 3 declara qué versión fue |

## Bloque A. La referencia y el diseño de la evaluación

Contra qué se compara, quién mide, con qué instrumento y qué va a contar como evidencia. Nada se mide antes
de que las tres cosas estén escritas.
Carpeta: `Documentos/`

| # | Documento | Qué resuelve | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 1 | Línea base de proyectos existentes | Cuánto cuesta hoy, sin la herramienta, llevar un proyecto nuevo hasta que corre y queda desplegable; la definición operacional con que se mide el otro lado; el inventario de tareas que ese arranque exige; y sus límites declarados | `01-linea-base-de-proyectos-existentes.md` | hecho |
| 2 | Participantes y diseño de la evaluación | Los cuatro `PE-xx` con su distancia respecto del artefacto, qué sostiene cada participación y qué la sesga; y **el instrumento completo** con el plan de las tres llamadas, **una por participante y a solas con el autor**: qué se le pide a cada uno, qué se cronometra, qué cuenta como evidencia, qué superficie usa la sesión y qué se hace si la llamada del desarrollador interno no ocurre. Es la actividad 1 del anteproyecto, y **está escrito antes de la primera llamada** | `02-participantes-y-diseno-de-la-evaluacion.md` | hecho |

**Por qué la línea base es el documento 1 de esta fase y no de la Fase 1.** Es evidencia del problema, no
materia prima de la especificación ni una regla del marco, y es la referencia contra la que esta fase compara:
vive donde se usa. Quedó constituida el 2026-11-06, con la ventana de medición ya vencida y los sustitutos
descartados por escrito, que es el límite que su §9 declara.

**Por qué los participantes y el instrumento son un solo documento.** El protocolo de una medición depende de
quién la ejecuta: un tiempo que cronometra quien construyó la herramienta y un tiempo observado sobre alguien
que no la conoce no se miden igual ni valen lo mismo. Quién mide y con qué instrumento es una sola decisión, y
separarla en dos documentos obligaba a leer los dos para entender cualquiera de los dos.

## Bloque B. Ejecución

Un documento con los tres criterios y la mirada externa, cada uno contra su referencia y con su veredicto. Lo que
aparezca al ejecutar se registra donde aparece.
Carpeta: `Documentos/`

| # | Documento | Qué mide | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 3 | Las mediciones | El criterio 1 contra la banda de la línea base, sobre las tareas cubiertas y sobre el total; el criterio 2 contra la copia de carpetas sin vínculo, con lo que significa «correcta» fijado antes; el criterio 3 contra el andamio que el producto entrega y lo que el participante esperaba encontrar; y la mirada externa, con el estado de las cuarenta y dos propuestas de la revisión del equipo. Más RNF-03, RF-18, dónde se trabó cada participante y los seis veredictos | `03-las-mediciones.md` | **en curso**: la primera llamada dentro |

**Por qué las cuatro mediciones son un solo documento.** Son una sesión, un instrumento y un mismo conjunto de
participantes, y cada una repetía el mismo esqueleto: su referencia, su procedimiento, lo que no dice y su
veredicto. Lo que cambia entre ellas es qué se mide, y eso son cuatro secciones.

## Bloque C. Cierre

| # | Documento | Qué resuelve | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 4 | Informe de evaluación | Las recomendaciones y la pertinencia del artefacto. Es el resultado esperado 4 del anteproyecto | `04-informe-de-evaluacion.md` | **en curso**: la primera llamada dentro |

## Insumos de la fase

Cuatro carpetas, una por naturaleza, en el mismo orden en que la fase las usa: contra qué se compara, con qué
se conduce una sesión, qué dejó cada sesión registrado y qué juicio externo existía antes de evaluar.

| Carpeta | Insumo | Qué aporta |
| :-- | :-- | :-- |
| `Linea base/` | `01-inventario-de-tareas-de-arranque.md` y `02-datos-autoreportados.md` | Las dos fuentes del doc 1: el inventario de las 31 tareas de arranque con el archivo que resuelve cada una, y el autoreporte recogido en las entrevistas de agosto de 2026, que es la única fuente anterior al artefacto |
| `Instrumentos/` | Un guion por participante: `guion-de-validacion-desarrollador-interno.md`, `guion-de-validacion-lider-tecnico.md` y `guion-de-validacion-evaluador-externo.md` | Una hoja de conducción por participante, con la forma del protocolo de entrevistas de la Fase 1: introducción, preguntas abiertas, el tramo propio de la sesión, preguntas cerradas y lo que el participante reporta después. La del desarrollador interno tiene la herramienta en sus manos y cronometra; la del líder técnico anota qué entiende quien mira y recoge la adopción y el gobierno del catálogo; la del evaluador externo trae la transferibilidad y el estado de sus cuarenta y dos propuestas para leerlo de nuevo |
| `Resultados validación/` | `validacion-desarrollador-interno.md` y `validacion-desarrollador-externo.md` | El registro de cada sesión ejecutada, con la forma de los registros de entrevista de la Fase 1: el uso en vivo con sus marcas de tiempo, las preguntas abiertas, las cerradas y los observaciones que la sesión produjo. Es la fuente de las celdas del doc 3 y de los `HE-xx` del doc 4, y lo que hace que una medición se pueda volver a leer en su contexto |
| `Revision externa/` | `revision-externa-2026-10-28-original.md` | La revisión que un desarrollador del equipo envió por escrito, con sus cinco riesgos principales, sus catorce temas y sus cuarenta y dos propuestas. Es el «antes» |
| `Revision externa/` | `seguimiento-de-mejoras.md` | Una tabla con los catorce temas y sus cuarenta y dos propuestas, cuáles están aplicadas en el producto final y la razón de las que no |

## Decisiones abiertas al abrir la fase

Se enumeran para que su ausencia no se lea como olvido. Ninguna se resuelve en este índice.

| Decisión | Dónde se toma |
| :-- | :-- |
| Cómo se evalúa sin el caso de estudio en el contexto de aplicación, y qué se pierde con ello | este índice |
| Qué sostiene la medición hecha por quien construyó el artefacto, y cómo se acota su sesgo | Doc 2 §2 |
| Si el tiempo se mide cronometrando una ejecución o reconstruyéndolo por tareas, y con qué unidad | Doc 2 §5 |
| **RF-18**: qué cuenta como evidencia de que el procedimiento de incorporación al catálogo es suficiente | Doc 2 §9 y doc 3 §3.4. El custodio natural del catálogo participa en la evaluación |
| **RNF-03**: con qué herramientas se analiza el producto generado | Doc 2 §9 y doc 3 §2.4 |
| La mirada de negocio, que pide un rol no técnico | La sostiene el líder técnico, que no usa la herramienta sino que observa y reacciona. Se mide en el doc 3 §5.4 |
| El hito `1.0.0` de la línea, que retira las tres cláusulas de lectura | este índice, al cerrar |

## Frontera con lo ya cerrado

El paso que más problemas evita, y acá no mira hacia adelante sino hacia atrás: no hay fase siguiente.

- **No se construye.** Si de la evaluación sale algo que cambiar, se reporta como recomendación con su destinatario. Si se
  corrige, la corrección es una ronda de mejora con su propio ADR en el log de la fase cuyo artefacto toca, y
  esta fase registra que la medición se hizo sobre la versión anterior. Lo contrario —corregir y volver a
  medir en silencio— convierte la evaluación en una demostración.
- **No se reabren las fases 2 y 3.** Sus documentos de trazabilidad están cerrados. Esta fase los cita.
- **No se mide lo ya medido.** Que los 26 requerimientos estén construidos es trabajo del insumo de medición,
  anterior a la evaluación. Esta fase mide **uso**, no construcción.
- **Lo que quede sin cerrar no se esconde**: va al índice de la Fase 4 como trabajo futuro, con el motivo.

## Convenciones de la fase

- **Sin diagramas.** La fase mide, y su evidencia son datos ordenados en tablas con su fuente y su fecha. Los tres diagramas `EV-` que llegó a tener los retiró el autor el 2026-12-29, porque dibujaban lo que la tabla de cada medición ya dice con sus cifras.
- **Participantes:** identificador `PE-xx`, estable y citable desde cualquier documento o ADR.
- **Confidencialidad:** la bitácora puede nombrar a la persona; los documentos de la fase la citan por su
  `PE-xx` y su rol; la tesis, solo por su rol. Ningún dato privado de la organización entra al expediente.
- **Evidencia:** toda medición se reporta con su fecha y con el comando o el registro que la produjo. Una
  medición sin forma de repetirla no es evidencia.

---

## Qué queda fuera, y por qué

| Qué | Por qué |
| :---- | :---- |
| **Construir** | La fase evalúa. Si algo debe cambiar, lo reporta como recomendación con su desteridad; corregirlo es otra ronda, con su ADR en el log de la fase cuyo artefacto toca, y esta fase declara que midió la versión anterior. Corregir y volver a medir en silencio convertiría la evaluación en una demostración |
| **Reabrir las fases 2 y 3** | Sus documentos de trazabilidad están cerrados. Esta fase los cita |
| **Medir construcción** | Que los 26 requerimientos estén construidos lo mide el seguimiento de mejoras, que es anterior a la evaluación. Esta fase mide **uso** |
| **Adopción en el tiempo** | Tres llamadas en sesión no la miden. Es lo que el caso de estudio habría dado, y queda declarado como límite |
| **La narración en la tesis** | Se escribe al cerrar la fase, en `src/6-evaluacion-validacion.tex` |
| **Publicar** | Es del autor. La evaluación corre sobre lo que el feed sirve el día de cada llamada, y el doc 3 declara qué versión fue |

---

## Qué narra el capítulo 6 de la tesis

El mapeo con que se narra el capítulo. Destila; no reproduce evidencia, la cita con su fecha y su comando.

**El capítulo se organiza por las tres etapas de la fase**, que son la línea base contra la que se
compara, la revisión intermedia que abrió el ciclo de mejoras y la validación final con las personas
del contexto. Son nueve secciones planas, sin subsecciones y **sin ninguna figura**. La forma la fijó
el autor el 2026-12-29, midiendo que el capítulo anterior gastaba tres subsecciones de diseño antes
del primer resultado, dejaba la etapa de retroalimentación dentro de la sección del juicio externo y
cerraba los requerimientos con una tabla resumida por capacidad.

| Sección del capítulo | De qué documento sale |
| :---- | :---- |
| 6.1 Enfoque metodológico de la fase | este índice y el doc 2 §5 |
| 6.2 Línea base del arranque de un proyecto | Doc 1 §3, §5, §6, §7 y §9 |
| 6.3 Revisión intermedia y ciclo de mejora | Doc 3 §5.1, §5.2 y §5.3, más el seguimiento de mejoras |
| 6.4 Participantes y forma de las sesiones | Doc 2 §1, §2, §3, §4, §6 y §8 |
| 6.5 Resultados de la validación final | Doc 3 §2, §3 y §4, con la condición de evidencia del doc 2 §9 absorbida en la tabla de criterios |
| 6.6 Percepción antes y después de usar la herramienta | Doc 4 §6 |
| 6.7 Recomendaciones | Doc 4 §4 |
| 6.8 Estado final de los requerimientos | La Fase 1 doc 06, con la columna de estado, y los veredictos del doc 3 §7 |
| 6.9 Resumen del capítulo | Doc 4 §2, §7 y §8 |

**Qué no narra el capítulo.** La pertinencia del artefacto y los límites del informe dejan de tener
sección propia y entran al resumen, porque como secciones repetían lo que las tablas de resultado ya
afirman. Las divergencias respecto del anteproyecto del doc 4 §9 viven en el capítulo 1, y el trabajo
futuro del doc 4 §10 en el capítulo de conclusiones. **Los hallazgos salen del capítulo y del
expediente por decisión del autor del 2026-12-29:** lo que la evaluación estableció se reporta como
resultado y como recomendación.

| Destino fuera del capítulo 6 | De qué documento sale |
| :---- | :---- |
| Trabajos futuros, para el capítulo 7 | Doc 4 §5 y §10 |
| Lecciones aprendidas, para el capítulo 7 | La §9 del doc 1 y los límites del doc 4 §8 |
| Instrumento ítem por ítem, con la escala de cada uno | El anexo del instrumento de evaluación |
