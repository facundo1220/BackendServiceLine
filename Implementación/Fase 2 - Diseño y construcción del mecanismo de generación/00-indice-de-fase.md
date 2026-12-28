# Fase 2 — Diseño y construcción del mecanismo de generación

Convierte el marco en algo ejecutable. Al terminar existe una CLI instalable que, con unos parámetros,
produce un proyecto backend funcional y conforme a la estructura del marco. El orden de los documentos
sigue las dependencias reales: primero existe lo que se deriva, después el mecanismo que lo deriva.

| | |
| :-- | :-- |
| **Capítulo de tesis** | `src/4-generacion-proyectos.tex` |
| **Log de decisiones** | `01-adr-mecanismo-generacion.md` |
| **Código** | `Codigo/bsl-assets` y `Codigo/bsl-catalog` |
| **Estado** | **completa.** Los cinco documentos en `hecho`. Bloque A cerrado el 2026-10-19, B el 2026-10-22, C el 2026-10-31 |

Las versiones de los activos no se declaran acá: cambian con cada ronda y la fuente es el `package.json`
de cada paquete.

Estado posible por documento: `hecho` · `en curso` · `falta`

---

## Bloque A. La forma del producto y los activos de los que se deriva

Lo que la herramienta va a consumir, y las reglas que gobiernan lo que produce. Verificable manualmente,
sin herramienta aún: si el marco tiene un problema, se descubre aquí, barato.
Carpeta: `Documentos/`

| # | Documento | Qué resuelve | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 1 | Variabilidad y forma del producto generado | Dónde vive cada elemento del producto, qué dependencias admite y cómo se nombra; y toda la variabilidad de la línea con su tiempo de ligado —lo que se decide al derivar, lo que se decide antes y lo que se decide al componer—, en los tres archivos declarativos que la herramienta lee | `01-variabilidad-y-forma-del-producto.md` | hecho |
| 2 | Plantillas y contratos de la línea | Qué es una plantilla, qué declara en su manifiesto y qué la hace válida; el contrato de puertos con sus dos clases; y lo que la plantilla escribe en el producto, que son sus puntos de inserción y sus puertos reemplazables, su configuración centralizada, sus adaptadores iniciales, su registro, su API documentada y su entorno de trabajo | `02-plantillas-y-contratos-de-la-linea.md` | hecho |
| 3 | Catálogo y gobierno de los core assets | Qué es un core asset y sus cuatro tipos, dónde viven y cómo se distribuyen, qué declara una entrada del catálogo con sus estados, quién gobierna su incorporación, cómo se publica un activo y hasta dónde puede adaptarlo un equipo | `03-catalogo-y-gobierno-de-los-core-assets.md` | hecho |

## Bloque B. La herramienta de línea de comandos

Un documento: el **núcleo** común a toda operación, con su punto de extensión, y la **operación de
derivación** montada sobre él. Están juntos porque el reparto entre los dos es la decisión, y separados
en dos documentos obligaba a describir dos veces la misma frontera. La Fase 3 añade operaciones sobre
ese mismo núcleo sin modificarlo.
Carpeta: `Documentos/`

| # | Documento | Qué resuelve | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 4 | La herramienta: núcleo y derivación | El reparto entre el núcleo y una operación, lo que una operación declara y la ayuda que genera, los seis puertos, la resolución de la entrada con su evaluador de reglas, la obtención de un activo, el plan de cambios, el motor de plantillas, la derivación con su reporte y los códigos de salida | `04-la-herramienta-nucleo-y-derivacion.md` | hecho |

## Bloque C. Verificación y cierre de la fase

No agrega funcionalidad: produce la evidencia de que lo construido funciona y es conforme. Las pruebas
que falten se escriben aquí. Si algo falta aquí, se corrige en un documento anterior.
Carpeta: `Documentos/`

| # | Documento | Qué resuelve | Archivo | Estado |
| :-- | :-- | :-- | :-- | :-- |
| 5 | Pruebas y conformidad | Los tres niveles de prueba de la herramienta con sus dobles, lo que queda exento, la equivalencia ante la misma entrada, las trece comprobaciones de conformidad del producto, lo que exige ejecutarlo, las puertas del repositorio, la comprobación de que una prueba falla cuando debe, la evidencia fechada y los límites | `05-pruebas-y-conformidad.md` | hecho |

---

## Cierre de la fase

**Condición de llegada, comprobada el 2026-10-31 por `check:push`:** un comando produce un producto que
arranca sin que nadie edite un archivo, supera su análisis estático con la regla de dependencia activa
—comprobada con una prueba negativa— y declara con qué versión del activo fue derivado. La evidencia, con
comando y fecha, está en el doc 5 §9; el estado de cada requerimiento se consolida al cerrar el
proyecto, en un documento propio.

**Requerimiento no satisfecho al cerrar:** RF-04, la documentación OpenAPI del producto, excluido por
decisión de alcance y construido después, en la ronda que lo reasignó. Su decisión y su construcción
viven hoy en el doc 2 §10, porque es una pieza de la plantilla. RNF-02 y RNF-06 quedaron satisfechos a
medias por la misma frontera: su otra mitad necesita las operaciones que la Fase 3 introduce.

---

## Fuera del alcance

| Queda fuera | Razón |
| :---- | :---- |
| Incorporación de módulos a un producto, al derivar o después | El marco trata generar y componer como operaciones distintas sobre el mismo mecanismo. Dividir la composición entre dos fases duplica el trabajo sin completar la operación |
| Construcción de módulos del catálogo | La composición se valida en la Fase 3, que es donde el módulo tiene función |
| Actualización y propagación sobre productos existentes | Requiere más de una versión publicada de un activo consumido |
| Selección entre implementaciones alternativas de una misma capacidad al derivar | El marco asignó las capacidades técnicas a los módulos, no a variantes de la plantilla |
| Despliegue, infraestructura y entrega continua | Excluidos en la especificación de requerimientos |

**Dónde cae la superficie de operación.** Que el despliegue quede fuera no deja fuera lo que el producto
expone para ser operado. Las sondas de salud son del producto: viven en su código, se versionan con él y
responden aunque nadie lo haya desplegado todavía. El orquestador que las consulta, su configuración y su
calendario de reinicios son del despliegue, y ésos sí quedan fuera.

**Una exclusión que se levantó.** La fase excluyó construir más de un activo base, con dos razones: que
un segundo activo no aporta evidencia nueva sobre el mecanismo, y que es crecimiento del catálogo. La
primera resultó falsa —con una sola plantilla, un intérprete genérico y una función escrita para ese caso
se comportan igual— y hoy la línea tiene dos plantillas publicadas más un fixture de otra familia, que
son las dos clases de evidencia que la línea tiene hoy. La segunda sigue en pie: cuántas plantillas tiene el
almacén es una decisión de crecimiento.

Lo diferido se registra como punto de extensión y no como limitación de la solución.

---

## Qué narra el capítulo de la tesis

La fase se destila en `src/4-generacion-proyectos.tex`. Lo fundamental, no el expediente: el capítulo
narra qué se construyó y por qué, y remite a los documentos de implementación para el paso a paso.

El capítulo lleva **una sección por parte de la fase**, precedidas por la sección de enfoque y
cerradas por el resumen, de modo que su índice dice en qué se dividió el trabajo antes de decir qué se
hizo en cada parte. Cada tema agrupa por lo que la fase produjo, y lo que un tema no desarrolla se
remite al documento que lo contiene. **El 22 de diciembre de 2026 el índice pasó a reproducir la forma
de la fase**, porque dieciséis secciones planas eran una por pieza construida y el orden de las seis
actividades del enfoque no se veía en ninguna parte.

| Sección del capítulo | De dónde se destila |
| :---- | :---- |
| 4.1 Enfoque metodológico de la fase | **El único lugar del capítulo donde se cuenta el método.** Cinco actividades en lista con rótulo, una frase cada una, destiladas de este índice y del orden de dependencia entre los cinco documentos. Las cuatro primeras producen los activos y la quinta la herramienta que los consume. Lo que cada actividad produjo se narra en el tema que lo desarrolla, de modo que la condición de llegada y los nombres de los activos publicados viven allá y no acá |
| 4.2 Forma y variabilidad del producto generado | Bloque A. Es la sección que agrupa los dos temas siguientes, y su orden va de lo que todo producto comparte a lo que difiere de uno a otro |
| 4.2.1 Estructura canónica del producto generado | Doc 1 §1 a §4. La forma se agrupa **por módulo del contexto**, con `src/contexts/<agregado>/` y sus tres capas adentro, `src/shared/` y `src/platform/` para lo transversal, `test/` espejando a `src/` e imports por el alias `@/`, y la capa es un rol que el producto tiene en más de un lugar sin que la regla de dependencia cambie |
| 4.2.2 Variabilidad de la línea | Doc 1 §5 a §10, con lo que no varía, las dos clases en que se reparte lo que varía, los elementos de variación con sus tres listas y la entrada resuelta. Las dos piezas de activos —la plantilla y los módulos, cuyas opciones el catálogo sirve— y el tiempo de ligado de cada una son lo que hace que el modelo declare la línea entera y no solo su cuestionario |
| 4.3 Activos de la línea de producto | Bloque A. Es la sección que agrupa los tres temas siguientes, y su orden va del catálogo que describe los activos a cada clase de activo |
| 4.3.1 Catálogo y organización de los activos | Doc 3 §1 a §3, con los tres tipos de activo, el manifiesto que los describe y la vista de contenedores de la línea |
| 4.3.2 Almacén de plantillas de la línea | Doc 2 §1 a §4 y §6 a §11, con qué es una plantilla, las dos publicadas y la condición con que entra una tercera, la anatomía de su paquete con las tres clases de archivo, el manifiesto mostrado y sus condiciones de validez, y el producto de referencia comprobado byte a byte. El contrato de forma del producto y la documentación de API son apartados sin numerar dentro del tema |
| 4.3.3 Contract package y puertos técnicos | Doc 2 §5, con la estructura del paquete, los cinco puertos técnicos y la declaración de uno de ellos mostrada |
| 4.4 Herramienta de derivación | Bloque B. Es la sección que agrupa los cinco temas siguientes, y su orden va del paquete publicado al ensamblaje de un producto |
| 4.4.1 Estructura del paquete de la herramienta | Doc 4 §2 y §4, con el árbol del paquete y la tabla que empareja cada uno de los seis puertos del núcleo con el adaptador que lo realiza y con lo que resuelve. El defecto de portabilidad que resolvió el ejecutor de comandos se queda en el doc 4, por decisión del autor |
| 4.4.2 Operaciones que ofrece la herramienta | Doc 4 §1 y §3, con la captura de los ocho comandos tal como la ayuda los enumera, los cuatro frentes que los agrupan con una frase por comando, el plan de cambios que cada operación produce, lo que el núcleo le ofrece para armarlo y el punto de extensión del registro |
| 4.4.3 Elementos del núcleo | Doc 4 §2 a §8, con los ocho elementos, una frase por cada uno y la vista de la arquitectura que los sitúa entre las operaciones y los adaptadores. La nomenclatura se agota en su item, por decisión del autor: la tabla de nombres que la línea deriva de una capacidad se quedó en el doc 4 |
| Motor de plantillas | **Sin tema propio desde el 27 de diciembre de 2026, por decisión del autor**, que midió que la subsección no agregaba nada sobre el item de la lista de elementos. La gramática del motor y la frontera de lo expresable como dato se quedan en el doc 4 §9 |
| 4.4.4 Recolección de las decisiones de variabilidad | Doc 4 §5, con las seis etapas repartidas entre esta sección y la siguiente, las tres vías de entrada, el espacio de selección del dominio, la captura del recorrido asistido y las cuatro condiciones que hacen válida a una configuración, del doc 1 §14 |
| 4.4.5 Ensamblaje del producto | Doc 4 §10 y §11, con los tres insumos del ensamblaje, la captura de una derivación completa, el intérprete que recorre el manifiesto, el determinismo y los códigos de salida |
| Verificación y conformidad del producto derivado | **Retirada del capítulo el 27 de diciembre de 2026, por decisión del autor, que la va a colocar o a ajustar después.** El doc 5 conserva los tres niveles de prueba, las trece comprobaciones de conformidad y las dos puertas del repositorio. Mientras la sección falte, el capítulo tampoco la anuncia: su apertura declara dos partes y su enfoque metodológico cinco actividades. El capítulo 5 dejó de remitir a ella y declara sus tres niveles por su cuenta |
| 4.5 Resumen del capítulo | El argumento del capítulo en su forma más corta, con lo que queda abierto y la fase que lo resuelve, según la regla 2.4 del estándar |
| Instalación y uso | **No tiene tema propio.** El capítulo no es un manual, y el camino de uso vive en `packages/cli/TUTORIAL.md`, que viaja con la herramienta publicada |
| Cobertura de requerimientos y decisiones | **No tiene tema propio.** Se consolida al cerrar el proyecto, en el documento de trazabilidad |

**Qué narra el capítulo con el artefacto a la vista, desde el 25 de diciembre de 2026.** El autor
midió que la Fase 1 se entiende leyendo la tesis y la Fase 2 no, teniendo las dos su expediente igual
de completo, y la causa era el estándar de redacción, que admitía un fragmento de código de doce
líneas y dos por capítulo para una fase cuyo artefacto son **seis archivos declarativos**. El capítulo
muestra ahora el manifiesto de la plantilla, la forma del producto y la declaración de un puerto, y
gana **dos anexos**: el de la especificación de la variabilidad, con los once elementos campo por
campo y las doce capacidades del espacio de selección, y el de los contratos de la línea, con los
puntos de inserción de las dos formas, el registro del producto y las operaciones de los cinco
puertos.

**Qué no narra el capítulo.** El inventario de archivos de la plantilla y el catálogo de su manifiesto,
que son especificación; las transcripciones de salida de terminal, que son evidencia fechada; las tablas
de exenciones de cobertura; y los números de decisión y de documento. **El gobierno de los activos salió
del capítulo el 25 de diciembre de 2026, por decisión del autor:** la escala de adaptación de un activo
instalado, el procedimiento de incorporación de una entrada y las tres fuentes con que el catálogo se
resuelve en ejecución viven en el doc 3 y el capítulo remite allá.

**Qué de las rondas posteriores no entra al capítulo 4.** Lo del lado de los módulos —que un módulo
declara a qué forma de producto sirve, y que quitar un módulo restaura lo que la derivación escribió— se
narra en el capítulo 5, y lo dice el índice de la Fase 3.

**El capítulo está escrito y alineado contra estos cinco documentos**, en cinco secciones, diez
subsecciones y catorce apartados sin numerar, con seis tablas, once figuras y cuatro fragmentos de
código, más los dos anexos que recogen la declaración completa de lo que el cuerpo muestra recortado.
Su prosa se escribe con la forma del capítulo 3, de modo que lo enumerable va en lista con rótulo y
no dentro de una oración. Sus seis figuras conceptuales salen de los SVG
de esta fase —la estructura canónica del producto, los contenedores
de la línea, la estructura del paquete de una plantilla, la del paquete del contrato, la del paquete
de la herramienta y la vista de su arquitectura— y sus cinco capturas de evidencia
del almacén de plantillas, de la página de API que un producto derivado sirve, de los ocho comandos
que la ayuda enumera, de la primera pregunta del recorrido asistido y de una derivación completa. La
sección de la herramienta de derivación se reorganizó en cinco partes, que van de la estructura de su
paquete al ensamblaje de un producto, con los seis puertos del núcleo nombrados donde vive su
adaptador y la tabla de nombres que la línea deriva de una capacidad. Las capturas de la
herramienta entran por pedido del autor, que midió que la sección afirmaba sin mostrar. Los ocho
comandos se muestran con la ayuda que la herramienta imprime, recortada bajo el listado por decisión
del autor, que midió que un cuadro dibujado hace perder de vista la herramienta. La vista de la arquitectura volvió al capítulo el 27 de diciembre de 2026,
redibujada alrededor de las cuatro partes que la sección explica, y queda a la espera de las dos
figuras que el autor pidió rehacer: las etapas del ensamblaje y la derivación de una operación
salieron del capítulo conservando su SVG en el expediente. El contrato de forma del producto dejó de ser un apartado propio y se narra dentro del
manifiesto, que es el archivo donde esa declaración vive. La figura de las piezas con su momento de ligado
se conserva en el expediente y el capítulo dejó de usarla, porque la tabla de los elementos de
variación ya lleva ese dato en una columna. La tesis se narra al cerrar una fase, nunca en
paralelo (`GUIA-DE-TRABAJO.md` Parte VI), y lo que una ronda posterior mueva se anota acá y se cobra en
`PENDIENTES.md`.
