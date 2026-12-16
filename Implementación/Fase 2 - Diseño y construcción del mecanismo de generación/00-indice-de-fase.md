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

| Sección del capítulo | De dónde se destila |
| :-- | :-- |
| Alcance del mecanismo y frontera entre fases | este índice |
| La forma de un producto de la familia: estructura, dependencias verificables y frontera del contrato externo | Doc 1 §1 a §4. La forma se agrupa **por subdominio**, con `src/contexts/<agregado>/` y sus tres capas adentro, `src/shared/` y `src/platform/` para lo transversal, `test/` espejando a `src/` e imports por el alias `@/`, y la capa es un rol que el producto tiene en más de un lugar sin que la regla de dependencia cambie |
| Variabilidad de la línea: qué difiere entre un producto y otro | Doc 1 §5 a §9, con lo que no varía, las dos clases en que se reparte lo que varía, el espacio de selección de dominio, los puntos de variación con sus tres listas y la entrada resuelta. Las dos piezas de activos —la plantilla y los módulos, cuyas opciones el catálogo sirve— y el tiempo de ligado de cada una son lo que hace que el modelo declare la línea entera y no solo su cuestionario |
| Qué hace válida a una configuración | Doc 1 §10, con las cuatro condiciones que una selección cumple, un ejemplo válido y dos inválidos con la regla que los rechaza, y la comprobación contra el árbol antes de derivar, que reparte lo que decide qué se ofrece y lo que decide qué vale |
| Puertos y contratos de integración | Doc 2 §5, con las dos clases de puerto y el contract package |
| La plantilla como validación del marco | Doc 2 §6 a §11, con el argumento de que un activo ejecutable prueba el marco antes de que exista la herramienta. El producto de referencia lo trae solo la plantilla hexagonal, de las dos publicadas |
| El almacén de plantillas: manifiesto, condiciones de validez y forma del producto | Doc 2 §1 a §4, con las dos plantillas publicadas y la condición con que entra una tercera |
| Los core assets, su catálogo y su gobierno | Doc 3, con la vista de contenedores de la línea |
| Arquitectura de la herramienta: núcleo, puertos y punto de extensión | Doc 4 §1 a §8 y §11, con la vista de componentes de la herramienta |
| La operación de derivación y el motor | Doc 4 §9 y §10, con la figura de la derivación de una operación y la gramática del motor. La selección cierra con las capacidades reutilizables que sirven a la forma del producto, de modo que la elección ocurre en el cuadrante que el modelo de referencia le asigna y el ligado sigue ocurriendo en la composición |
| La documentación de API del producto | Doc 2 §10, resumido |
| Verificación y conformidad | Doc 5, citando la evidencia y no reproduciéndola |
| Instalación y uso | `packages/cli/TUTORIAL.md`, resumido: el capítulo no es un manual |
| Cobertura de requerimientos y decisiones | El documento de trazabilidad del cierre |

**Qué no narra el capítulo.** El inventario de archivos de la plantilla y el catálogo de su manifiesto,
que son especificación; las transcripciones de salida de terminal, que son evidencia fechada; las tablas
de exenciones de cobertura; y los números de decisión y de documento.

**Qué de las rondas posteriores no entra al capítulo 4.** Lo del lado de los módulos —que un módulo
declara a qué forma de producto sirve, y que quitar un módulo restaura lo que la derivación escribió— se
narra en el capítulo 5, y lo dice el índice de la Fase 3.

**El capítulo está escrito y alineado contra estos cinco documentos**, en dieciséis secciones planas, con
siete tablas, siete figuras y dos fragmentos de código. Sus cinco figuras conceptuales salen de los SVG
de esta fase —las piezas con su momento de ligado, los contenedores de la línea, los componentes de la
herramienta, las etapas del ensamblaje y la derivación de una operación— y sus dos capturas de evidencia
del almacén de plantillas y del recorrido interactivo. La tesis se narra al cerrar una fase, nunca en
paralelo (`GUIA-DE-TRABAJO.md` Parte VI), y lo que una ronda posterior mueva se anota acá y se cobra en
`PENDIENTES.md`.
