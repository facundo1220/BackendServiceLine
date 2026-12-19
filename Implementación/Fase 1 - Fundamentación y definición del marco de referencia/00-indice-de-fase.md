# Fase 1 — Fundamentación y definición del marco de referencia

Demuestra con evidencia que el problema existe y entiende en qué consiste, y define cómo debe
estructurarse la solución antes de escribir código. Al terminar se sabe qué debe hacer la herramienta y
qué forma deben tener los proyectos que produzca.

**Capítulo de tesis:** `src/3-fundamentacion.tex` · **Código:** ninguno, la fase no construye ·
**Estado: completa.**

Estado posible por documento: `hecho` · `en curso` · `falta`

---

## Bloque A. Comprensión del problema y especificación

Reúne la evidencia del problema y la convierte en requerimientos con criterio de aceptación. Ninguna
afirmación del proyecto queda sin respaldo en estas fuentes.
Carpeta: `1 - Comprensión del problema y especificación/Documentos/`

| # | Documento | Qué resuelve | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 1 | Caracterización organizacional y tecnológica | Describe el entorno por propiedades transferibles, separa lo que el equipo decide de lo que acata, y caracteriza los proyectos existentes por la plantilla interna de la que nacen, con la forma que impone y lo que todo proyecto hereda | `01-caracterizacion-organizacional-y-tecnologica.md` | hecho |
| 2 | Identificación de stakeholders | Qué roles entrevistar y qué aporta cada perspectiva, con el modelo de capas de Alexander | `02-identificacion-de-stakeholders.md` | hecho |
| 3 | Protocolo de entrevistas y guiones por rol | Método de las entrevistas y los guiones por rol, con la información que cada uno valida | `03-protocolo-de-entrevistas.md` | hecho |
| 4 | Informe de análisis cualitativo | Convierte las entrevistas en quince temas (T-xx) con su ámbito y los roles que los evidencian, agrupados en cinco grupos temáticos | `04-informe-de-analisis-cualitativo.md` | hecho |
| 5 | Estudio comparativo de soluciones existentes | Evalúa ocho herramientas contra los cinco grupos temáticos y concluye qué queda sin resolver, que es lo que justifica construir | `05-estudio-comparativo-de-soluciones-existentes.md` | hecho |
| 6 | Especificación de requerimientos | Traduce los temas y lo que ninguna solución resuelve en RF/RNF con origen, prioridad MoSCoW y criterio de aceptación. Es la única salida del bloque | `06-especificacion-de-requerimientos.md` | hecho |

## Bloque B. Definición del marco de referencia

Encuadra la solución y adopta los fundamentos sobre los que se modela la **familia de proyectos** que
la herramienta genera. Es el diseño de alto nivel: cómo se modela la línea como línea de producto de
software, con Domain-Driven Design, BIAN y arquitectura hexagonal.
Carpeta: `2 - Definición del marco de referencia/Documentos/`

**Log de decisiones del marco:** las decisiones estructurales viven en
`01-adr-marco-referencia.md` (en la raíz de esta fase). Los dos documentos de abajo las desarrollan;
el ADR es su registro.

| # | Documento | Qué resuelve | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 7 | Caracterización como línea de producto de software | Encuadra la solución como LPS, declara los cuatro elementos que la definen, por qué el enfoque aplica al problema, la organización general de la línea, el alcance de la familia con el límite de su gobierno y hasta dónde llega el modelo de referencia adoptado | `01-caracterizacion-como-linea-de-producto-de-software.md` | hecho |
| 8 | Estándares y patrones adoptados (BIAN, DDD, arquitectura hexagonal) | Qué gobierna cada uno y mediante qué, qué abarca un producto y cómo nombra su dominio, cómo se materializan los dos fundamentos de arquitectura en el producto, y la exclusión razonada de ISO 20022 | `02-estandares-y-patrones-adoptados.md` | hecho |

**Dónde viven las reglas concretas del marco.** Las que gobiernan la forma de lo que la línea produce
—la estructura canónica y las reglas de dependencia, el contract package y las dos clases de puerto, y
el gobierno de los activos con su catálogo— viven en el documento de la fase que las construye y las
verifica: los documentos 1, 2 y 3 de la Fase 2, y el documento 2 de la Fase 3 para lo que hace válido a
un módulo. Una regla escrita en abstracto y vuelta a escribir en concreto son dos fuentes de la misma
verdad.

---

## Cierre de la fase

Está completa cuando los ocho documentos están en `hecho`, cada tema tiene su origen en una fuente
citable, y los veintiséis requerimientos tienen criterio de aceptación.

**Cumplida el 2026-11-06.** Los documentos están en `hecho`, las decisiones del marco tienen su
origen declarado y comprobado por cierre transitivo.

**Dónde quedó la línea base.** Este índice advertía que convenía tomarla durante la fase, «porque el dato
es más creíble si se recoge antes de que exista la herramienta», y no se tomó a tiempo. Quedó constituida
el 2026-11-06 con la ventana cerrada, y **vive en la Fase 4**, que es donde se compara: es evidencia del
problema y la referencia de la medición, no una regla del marco ni materia prima de la especificación.

---

## Qué narra el capítulo 3 de la tesis

Esta sección existe para que el capítulo tenga una regla y no un criterio del momento. Se escribió después de que el capítulo saliera **transpuesto en lugar de destilado** —12.961 palabras y 34 tablas, el 51% de la tesis escrita— y fue la única de las cuatro fases que no la tenía, que es lo que explica aquel resultado. Con ella, y con el traslado de tres de sus secciones a la fase que las construye, el capítulo quedó en siete mil quinientas palabras y nueve tablas. **El 19 de diciembre de 2026 el índice pasó a reproducir la forma de la fase**, con una sección por bloque y sus temas como subsecciones, porque quince secciones planas eran una por documento del expediente.

El capítulo lleva **una sección por bloque de la fase**, precedidas por la sección de enfoque y
cerradas por el resumen, de modo que su índice dice en qué se dividió el trabajo antes de decir qué
se hizo en cada parte. Cada tema agrupa por lo que la fase produjo, y no hay una sección por
documento: lo que un tema no desarrolla se remite al documento que lo contiene, o al anexo de la
tesis que lo recoge, que es la forma que fija `ESTANDAR-DE-REDACCION.md` regla 1.3.

| Sección del capítulo | De dónde se destila |
| :---- | :---- |
| 3.1 Enfoque metodológico de la fase | **El único lugar del capítulo donde se cuenta el método.** Seis actividades en lista con rótulo, una frase cada una, destiladas de los docs 03 a 06 y de MR-01 y MR-02: qué fue la actividad y qué produjo. Las cuatro primeras son del Bloque A y las dos últimas del B, de modo que el enfoque cubre la fase entera. La caracterización del contexto **no entra como actividad**, porque el capítulo 1 ya establece el contexto al plantear el problema. Cierra con el orden de dependencia y la condición de llegada. Es el equivalente de la sección con que abren los capítulos 4 y 5 |
| 3.2 Comprensión del problema y especificación | Bloque A. Es la sección que agrupa los cuatro temas siguientes, y su apertura dice qué demuestra el bloque |
| 3.2.1 Contexto de aplicación y origen de los proyectos | Bloque A, doc 01, por propiedades transferibles, y **reducido a lo que el problema necesita**: los dos planos de decisión, el entorno tecnológico, y que los proyectos nacen clonando una plantilla en la que la pieza que orquesta y la que persiste quedan ligadas. La tabla de lo que un proyecto hereda salió del capítulo el 19 de diciembre de 2026 y vive en el doc 01. **Desde el 22 de noviembre de 2026 su punto 6 se funda únicamente en la plantilla interna del equipo**, que es el artefacto del que nacen sus proyectos: describe la forma que esa plantilla impone, declara lo que todo proyecto hereda el día que se clona, y nombra el acoplamiento entre la pieza que orquesta y la que persiste, que es lo que vuelve la adopción de DDD y hexagonal una respuesta y no una preferencia. Con eso la familia tiene origen identificable y forma documentable |
| 3.2.2 Roles consultados | Bloque A, doc 02. El modelo de capas de Alexander con el criterio de selección, la tabla de los ocho stakeholders con su capa, y la distinción entre los cinco que entraron al protocolo y los tres latentes que condicionan el diseño sin participar |
| 3.2.3 Hallazgos del análisis cualitativo | Bloque A, doc 04, y **solo resultados**: los quince temas nombrados por lo que dicen y conservando su identificador, los cinco grupos como unidad de la que salen los requerimientos, el respaldo medido de cada tema y el contraste entre el entorno interno y el externo. Cómo se consultó y cómo se preguntó vive en 3.1; la ficha de cada tema se remite al anexo |
| 3.2.4 Estudio comparativo de soluciones existentes | Bloque A, doc 05. En el cuerpo, el marco de evaluación en una tabla y las tres capacidades que ninguna solución resuelve; la matriz celda por celda se remite al anexo. Los patrones de referencia salieron del capítulo el 15 de noviembre de 2026 |
| 3.2.5 Especificación de requerimientos | Bloque A, doc 06. En el cuerpo, el conteo de los veintiséis, el criterio de priorización y qué exige cada capacidad; la ficha de cada uno se remite al anexo. El alcance de la solución salió del capítulo el 15 de noviembre de 2026, porque el capítulo 1 ya lo transcribe del anteproyecto |
| 3.3 Marco de referencia de la solución | Bloque B. Es la sección que agrupa los tres temas siguientes, y su apertura dice qué define el bloque |
| 3.3.1 Encuadre como línea de producto de software | Bloque B, MR-01, con los cuatro elementos constitutivos y el modelo de referencia que los articula. **Desde el 11 de diciembre de 2026** el modelo se adopta como marco conceptual que ubica las actividades, que es el uso que sus autores declaran, y el punto 5 declara hasta dónde llega esa adopción. Desde el 15 de noviembre de 2026 la tabla de los cuatro elementos **contrasta tres estados** —lo que el enfoque exige, cómo estaba en el contexto y cómo se materializa en la línea—, porque la pertinencia del encuadre está en que los cuatro ya existían sin declarar |
| 3.3.2 Alcance de la familia de productos | Bloque B, MR-01 §4, con la condición mínima de pertenencia y el límite declarado del gobierno de la línea |
| 3.3.3 Fundamentos adoptados | Bloque B, MR-02, con el alcance de adopción de cada uno. La adopción de BIAN, los dos fundamentos de arquitectura y la exclusión razonada de ISO 20022 son apartados sin numerar dentro del tema, porque el índice nombra la decisión y no cada fundamento |
| 3.4 Resumen del capítulo | El argumento del capítulo en su forma más corta, con lo que queda abierto y la fase que lo resuelve, según la regla 2.4 del estándar |
| El cierre del marco | **No tiene tema propio.** «Qué queda acotado y qué queda abierto» salió del capítulo el 15 de noviembre de 2026 por decisión del autor, porque el `Resumen del capítulo` ya dice qué queda abierto y a qué fase va cada una de las tres reglas concretas. Lo que esa sección declaraba y no estaba en otro lugar —el modelo de características asignado a la Fase 2, y la relación entre bounded contexts como punto de extensión— lo dicen el apartado del modelo de referencia y el de los fundamentos de arquitectura |
| La línea base | **No tiene tema propio.** La subsección que la anunciaba salió del capítulo el 15 de noviembre de 2026; lo que queda es la frase del protocolo que dice que las preguntas cerradas la sostienen, apuntando al capítulo 6, que es donde se narra |

**Tres secciones del capítulo cambian de capítulo.** La organización del código del proyecto generado,
los puertos y contratos de integración, y el gobierno de los core assets dejaron de ser documentos del
marco y se fundieron en la fase que las construye. Lo que el capítulo 3 narraba de ellas se narra en el
capítulo 4 —la forma del producto, el contract package y las dos clases de puerto, el catálogo y su
gobierno— y en el capítulo 5 lo que hace válido a un módulo. Los capítulos no se reescribieron en el
pase que movió los documentos, que es la regla: el mapeo se actualiza y la deuda queda anotada.
**Hecho el 12 de noviembre de 2026**, en el mismo pase que les dio su sección de hitos.

**Qué no narra el capítulo, que es la parte que faltaba.**

| Qué queda fuera | Por qué | Dónde vive |
| :---- | :---- | :---- |
| El catálogo completo de los veintiséis requerimientos | El cuerpo necesita el conteo y el criterio, no la ficha de cada uno | Doc 06 del Bloque A |
| La matriz comparativa de las ocho soluciones, celda por celda | El argumento es lo que ninguna resuelve, no la evaluación de cada eje | Doc 05 del Bloque A |
| Los patrones de referencia que cuatro soluciones aportaron al marco | El argumento del capítulo es lo que ninguna resuelve; de dónde salió cada mecanismo es historia del diseño | Doc 05 §4 del Bloque A |
| Las tablas de reglas del marco: nomenclatura, campos y estados del catálogo, condiciones de validez | Son especificación verificable, no argumento | Los documentos 1, 2 y 3 de la Fase 2 |
| El alcance de la solución, con lo que entra y lo que queda fuera | El capítulo 1 lo transcribe del anteproyecto, y decirlo dos veces es decirlo con dos redacciones | Doc 06 §1 del Bloque A, y el capítulo 1 |
| Los guiones de entrevista por rol, el formato de consentimiento y las reglas de tratamiento del material | Es el instrumento y su protocolo ético, no el hallazgo, y el capítulo 1 ya declara la confidencialidad | Doc 03 del Bloque A |
| Las citas textuales tema por tema | El capítulo cita lo que sostiene un hallazgo, no el corpus | Los registros de entrevista del Bloque A |
| La matriz de cada decisión hacia su origen | Es trazabilidad del expediente sobre sí mismo, y se construye al cerrar el proyecto | El documento de trazabilidad del cierre |
| Las cuarenta y seis capacidades del subconjunto del estándar | Es material de referencia, y once de las doce servidas siguen siendo paráfrasis | El insumo de BIAN |
| La línea base medida, con su banda y su inventario de tareas | Es la referencia contra la que se compara, y se narra donde se compara | Doc 1 de la Fase 4, y el capítulo 6 |
| Los números de decisión y de documento | La tesis nombra lo que se decidió, no el registro que lo guarda | Los logs de cada fase |

**El presupuesto del capítulo.** Siete mil quinientas palabras y nueve tablas en el cuerpo, según
`Estandares/ESTANDAR-DE-REDACCION.md` Parte II.6. Lo que exceda ese techo es material de anexo o de
expediente, y esta sección dice cuál de los dos. El techo bajó de 9.500 cuando las tres reglas
concretas del marco pasaron a la fase que las construye.

**Una precisión sobre el reparto entre los capítulos 2 y 3.** El capítulo 2 **describe** las ocho
soluciones, una por una, y el 3 las **evalúa** contra un marco derivado de los temas. Son dos
actos distintos sobre el mismo objeto y ninguno de los dos repite al otro. El capítulo 3 no vuelve a
describir ninguna herramienta: la nombra y la mide.

**Lo que las rondas posteriores agregaron al capítulo**, todavía no narrado:
**MR-01 §4** quedó refinado, porque la superficie común hace viable una plantilla única sin obligarla, y
cuántas plantillas tiene la línea es del mecanismo de derivación; la tabla de tipos de activo ganó la
plantilla con sus condiciones verificables; y la exclusión de la familia pasó de «aplicaciones
serverless» a «aplicaciones sin API HTTP expuesta». Los tres entran al capítulo cuando se reescriba.

**Las figuras del marco.** La fase conserva tres: el modelo de referencia de cuatro cuadrantes en MR-01,
y en MR-02 la cadena del Service Domain al producto y la arquitectura de referencia. Las de la estructura
canónica, el contract package, las dos clases de puerto y la escala de adaptación viajaron con su
contenido a la Fase 2, y la vista por capas se retiró el 12 de diciembre de 2026.
