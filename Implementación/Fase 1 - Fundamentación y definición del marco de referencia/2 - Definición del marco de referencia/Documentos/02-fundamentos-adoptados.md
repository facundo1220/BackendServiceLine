# Fundamentos adoptados

Adopta los fundamentos sobre los que se construye la línea, y de cada uno declara qué se toma y qué se deja. Son dos cosas distintas: el **modelo de dominio**, que delimita y nombra lo que cada producto representa, y la **arquitectura común** que todos los productos comparten, cuya contraparte informal ya existe en el contexto.

## 1. Los tres fundamentos, y qué se adopta de cada uno

| Fundamento | Elemento que llena | Qué se adopta | Qué queda fuera |
| :---- | :---- | :---- | :---- |
| BIAN | Delimitación y nomenclatura del dominio | Service Landscape como taxonomía, criterio de elementalidad, no solapamiento, control récord como referencia de nombre, términos de acción como juego de verbos | Functional patterns, behavior qualifiers, Semantic APIs, Business Object Model, catálogo de módulos técnicos |
| Domain-Driven Design | Arquitectura común: organización interna del dominio | Nivel estratégico acotado a un contexto y seis patrones tácticos | Patrones tácticos diferidos, relación entre contextos de proyectos distintos |
| Arquitectura hexagonal | Arquitectura común: relación entre el núcleo y el exterior | Separación núcleo-adaptadores y dirección de dependencia | - |

## 2. Implementación de BIAN

Se adopta la versión 14.0 del Service Landscape. Toda referencia a Business Areas, Business Domains o Service Domains en este marco corresponde a esa versión.

[https\://bian.org/servicelandscape-14-0-0/index.html](https://bian.org/servicelandscape-14-0-0/index.html)

BIAN gobierna tres aspectos del proyecto generado.

| Aspecto | Qué determina |
| :---- | :---- |
| Identidad | Qué capacidad de negocio representa el proyecto, expresada como un Service Domain del Service Landscape [https\://bian.org/servicelandscape-14-0-0/views/view_54054.html](https://bian.org/servicelandscape-14-0-0/views/view_54054.html)  |
| Frontera | Hasta dónde llega la responsabilidad del proyecto, según el criterio de elementalidad y no solapamiento |
| Nomenclatura | El nombre del agregado raíz del esqueleto de dominio, orientado por el control record del Service Domain, y los nombres del caso de uso, del evento y de la ruta de una operación, derivados de su término de acción. El término con que el estándar crea la capacidad nombra además la fábrica del agregado y el momento que registra |

**Qué decide el producto, y por qué es suyo**

Un Service Domain publica además una superficie de servicio: qué operaciones ofrece, con qué mensajes y bajo qué rutas. Esa superficie la describe su Semantic API, y **no entra**: lo que el estándar aporta de una operación es su término de acción, que es vocabulario, y de los diecisiete que normaliza la línea escribe siete. La superficie de un producto la escribe el equipo que lo recibe, sobre la base con que la línea lo hace arrancar.

El reparto se sigue de qué es cada cosa. La identidad, la frontera y la nomenclatura son propiedades de la **capacidad**, y por eso el estándar las fija: dos productos que realicen la misma capacidad la nombran igual y gobiernan la misma información. La superficie es una propiedad del **producto**: qué endpoints necesita atender es una decisión de diseño de quien lo construye, y un producto que exponga una operación menos sigue realizando la capacidad. Fijarla desde el estándar obligaba además a transcribir la Semantic API de cada Service Domain para incorporar una capacidad al espacio de selección, con lo que delimitar un dominio costaba describir una superficie.

Los **behavior qualifiers** quedan del mismo lado por la misma razón. El estándar divide el control record en partes y publica operaciones sobre cada una; eso es superficie, y cómo un producto divide su agregado por dentro es suyo. Lo que la correspondencia con Domain-Driven Design daba de ellos era analógico —entidades y objetos de valor internos del agregado— y es guía de nombre, no regla.

**Lo que BIAN no gobierna**

El catálogo de módulos agrupa capacidades técnicas transversales: registro de eventos, observabilidad, cifrado, identidad, persistencia y consumo de servicios corporativos. BIAN modela capacidades de negocio bancario y no modela infraestructura técnica de aplicaciones, por lo que el catálogo queda fuera de su alcance y su gobierno corresponde al marco de referencia propio.

La existencia del Business Domain llamado IT Management dentro del área Business Support no altera esta delimitación: sus Service Domains modelan la gestión de tecnología del banco como función organizacional, no componentes técnicos reutilizables.

La extensión del catálogo con módulos de dominio alineados a BIAN se registra como punto de extensión y no forma parte de este trabajo.

**Espacio de selección**

De los 38 Business Domains del Service Landscape, nueve corresponden al tipo de productos que construye el contexto de aplicación: Customer Management, Sales, Servicing, Cross Channel, Loans and Deposits, Payments, Account Management, Operational Services y Collateral Administration.

El subconjunto de Service Domains contenidos en ellos constituye el espacio de selección por defecto del mecanismo de derivación.

**La cobertura, medida.** El subconjunto son **46 capacidades**, y el espacio de selección sirve **doce** de ellas, que son las que el contexto de aplicación necesita. De las doce, `Term Deposit` tiene su **definición transcrita de su documento oficial** y las once restantes la conservan redactada a partir de las vistas del landscape. La diferencia entre una y otra forma de entrada es la fuente, y es la que el marco fija: el dato de una capacidad se transcribe del documento oficial de su Service Domain.

**Qué sostiene la alineación con doce de cuarenta y seis.** Lo que el objetivo compromete es alineación con el estándar, y lo que la alineación exige es que la identidad, la frontera y la nomenclatura de un producto salgan del estándar, lo que cumple toda capacidad que el espacio sirve. Llevar una capacidad más al espacio es declarar su área, su grupo, su nombre, su control record y la base con que un producto suyo arranca, que es dato de landscape más una decisión de la línea. Lo que la cobertura declara es cuántas capacidades están servidas hoy, y las once redactadas a partir del landscape lo dicen de sí mismas en el propio espacio de selección.

## 3. Unidad de derivación y criterio de granularidad

Cada ejecución del mecanismo de derivación produce un proyecto que aloja **exactamente un bounded context**. Ese contexto es una capacidad de producto, nombrada en el lenguaje del banco, y **realiza una o más capacidades del estándar**, cada una con su propio agregado. La unidad de derivación es el contexto, y es la que no se multiplica.

El criterio que fundamenta la regla es la cohesión del contexto: un bounded context tiene un lenguaje ubicuo propio y un responsable de negocio, y lo que comparte ese lenguaje pertenece al mismo producto. La elementalidad definida por BIAN gobierna el otro nivel: un Service Domain es una capacidad de negocio discreta cuyo alcance es elemental, de modo que si se descompone más, las partes pierden su contexto de negocio propio y pasan a ser de naturaleza utilitaria. Un Service Domain es por lo tanto una unidad de **capacidad** y no de despliegue, y cómo se empaquetan varias de ellas lo decide la organización.

La propiedad de no solapamiento aporta la contraparte, y opera entre productos: los Service Domains definen capacidades discretas y no solapadas, por lo que la información que gobiernan también lo es. Trasladada al contexto, esa propiedad impide que dos proyectos del laboratorio sean dueños de la misma información, y por eso una capacidad del estándar la realiza un solo producto.

Dentro de un producto la regla es la simétrica: dos capacidades del mismo contexto nombran su agregado de manera propia, porque dos agregados con el mismo nombre escribirían los mismos archivos y el segundo sobrescribiría al primero. El mecanismo lo comprueba antes de construir el plan.

**Registro del dominio como metadato**

Todo proyecto derivado registra, como metadato, la capacidad de producto que nombra su contexto y, por cada capacidad del estándar que realiza, el Service Domain, el Business Domain que lo contiene, el área, la entidad que gobierna y el agregado que la aloja. El mecanismo de derivación solicita esos datos al generar y los escribe en el proyecto junto al registro de versiones.

Un contexto puede realizar capacidades de grupos distintos del estándar, de modo que el área y el grupo del producto son los de la primera que realiza y cada capacidad registra los suyos. Así el registro dice de qué grupo viene cada una en lugar de afirmar que todas comparten uno.

La regla admite un caso de excepción y una prohibición. Si una capacidad no figura en el espacio de selección por defecto, se permite declararla fuera de ese subconjunto, registrando el Business Domain que la contiene. Lo que no se admite es omitir el metadato: sin él, la delimitación de dominio queda sin efecto verificable y la alineación con BIAN se vuelve declarativa.

![][image1]

## 4. Domain-Driven Design

**Nivel estratégico**

Al corresponder cada proyecto a un único bounded context, el nivel estratégico se reduce a tres reglas.

| Regla | Contenido |
| :---- | :---- |
| Un contexto por producto | El proyecto derivado delimita un solo bounded context, identificado por su Service Domain |
| Lenguaje ubicuo | Los nombres del dominio dentro del proyecto corresponden al vocabulario de su Service Domain, no a términos técnicos ni a abreviaturas locales |
| No solapamiento | Ningún proyecto modela información que otro ya gobierna |

La relación entre bounded contexts de proyectos distintos queda fuera del alcance de este marco y se registra en los pendientes.

**Nivel táctico**

Se adoptan seis patrones. Cuatro constituyen el núcleo mínimo sin el cual no hay modelado táctico, y dos entran por decisiones ya tomadas en el marco. Cada uno declara además **dónde se materializa**, porque el mecanismo de derivación produce la estructura, los nombres y los contratos vacíos, y las reglas de negocio las escribe el equipo que recibe el producto.

| Patrón | Qué aporta | Dónde se materializa |
| :---- | :---- | :---- |
| Entidad | Objeto con identidad propia que persiste a través de cambios de estado | El esqueleto derivado: la entidad del agregado, con su identidad y su estado |
| Objeto de valor | Objeto sin identidad, definido por sus atributos e inmutable | La lógica que el equipo escribe: un objeto de valor aparece cuando un atributo tiene regla propia, y cuál es esa regla lo sabe el negocio del producto |
| Agregado y raíz de agregado | Frontera de consistencia y único punto de entrada a su interior | El esqueleto derivado: el agregado raíz, nombrado por el control record de la capacidad |
| Repositorio | Única salida del dominio hacia la persistencia, expresada en lenguaje del dominio | El esqueleto derivado: el puerto de repositorio del dominio y el adaptador que lo satisface |
| Servicio de dominio | Lógica de negocio que no pertenece naturalmente a una sola entidad | La lógica que el equipo escribe: un servicio de dominio aparece cuando una regla abarca más de una entidad, y cuál es esa regla lo sabe el negocio del producto |
| Evento de dominio | Hecho relevante del dominio que otros pueden observar | El esqueleto derivado: un evento por operación que cambia estado, con su puerto y su adaptador en proceso |

**Qué sostiene el reparto.** Los cuatro que el esqueleto materializa son los que se derivan del vocabulario del estándar: la capacidad nombra el agregado, el término de acción de cada operación nombra su caso de uso y su evento, y la salida hacia la persistencia es un puerto del dominio. Los dos restantes se materializan con la primera regla de negocio que el equipo escribe, y es el mismo reparto que el alcance de la solución fija cuando asigna la lógica de negocio al equipo que recibe el producto. Adoptarlos es declarar el vocabulario con que esa lógica se modela, que es lo que vuelve comparable un producto de la línea con otro.

**Nota terminológica.** En este trabajo el término módulo designa un core asset del catálogo. El patrón táctico de Domain-Driven Design denominado Module no se adopta con ese nombre, para evitar que un mismo término designe dos cosas distintas dentro del marco.

## 5. Arquitectura hexagonal

La arquitectura hexagonal aporta la regla que separa el núcleo del producto de todo lo que no es dominio.

| Principio | Contenido |
| :---- | :---- |
| Separación | El núcleo agrupa el dominio y la capa de aplicación. Todo lo demás —transporte, persistencia, mensajería, servicios externos, observabilidad— es exterior y se comunica con el núcleo a través de adaptadores |
| Dirección de dependencia | Las dependencias apuntan siempre hacia el núcleo. Ningún elemento del núcleo conoce un elemento del exterior |
| Independencia tecnológica | El núcleo no conoce el framework de aplicación, el motor de persistencia ni el protocolo de transporte |

De esos tres principios se deriva una regla verificable que el marco adopta como criterio: el núcleo no importa ningún artefacto del exterior. Al construirse los productos en TypeScript, esa regla puede comprobarse mediante análisis estático, conforme a RNF-03, en lugar de depender de revisión manual.

La articulación entre Domain-Driven Design y arquitectura hexagonal es directa: los patrones tácticos describen qué contiene el núcleo, y la arquitectura hexagonal describe cómo el núcleo se relaciona con lo que está afuera. El repositorio es el punto donde ambos se encuentran, porque es un patrón táctico cuya realización concreta vive en el exterior.

![][image2]

## 6. Ejemplo de aplicación

Los tres fundamentos anteriores se aplican de forma conjunta en cada derivación. El siguiente caso ilustra el recorrido completo, desde la selección en el Service Landscape hasta el esqueleto generado.

| Etapa | Qué ocurre |
| :---- | :---- |
| Selección | El desarrollador identifica la capacidad del producto en el Service Landscape: Operations and Execution → Loans and Deposits → Consumer Loan |
| Registro | El mecanismo escribe el metadato de dominio en el proyecto, junto al registro de versiones |
| Base del subdominio | La entrada de la capacidad declara con qué operaciones arranca un producto suyo: la que crea el agregado, la que lo lee de vuelta y la que lo mueve cuando hace falta |
| Derivación de nombres | El Service Domain da nombre al bounded context, el control record al agregado raíz, y el término de acción de cada operación nombra su caso de uso, su evento y su ruta |
| Generación | Se produce la estructura de capas con los elementos del dominio nombrados y los contratos declarados |

**Qué se genera y qué no**

El mecanismo produce la estructura, los nombres y los contratos vacíos. Las reglas de negocio del producto las construye el equipo que lo recibe. Esta distinción es la que mantiene al artefacto dentro de su alcance: genera el punto de partida de un producto, no el producto.

## 7. Exclusión de ISO 20022

ISO 20022 es un estándar de mensajería financiera: define modelos de negocio y esquemas de mensajes para el intercambio de información entre instituciones financieras. El artefacto de este trabajo no produce, transforma y transporta mensajes financieros; produce estructuras de proyecto y componentes técnicos transversales.

La relación entre ambos estándares delimita el punto de contacto con precisión. BIAN referencia correspondencias hacia ISO 20022 en la capa de especificación de mensajes, y la versión 14.0 incorporó vínculos adicionales hacia ese estándar. Esa capa es exactamente la que el artefacto no produce.

La adopción de ISO 20022 corresponde a la lógica de negocio que cada equipo implementa sobre el proyecto derivado, explícitamente fuera del alcance de la solución. Se documenta el análisis y se registra como punto de extensión: un módulo de dominio que encapsule mensajería ISO 20022 sería un consumidor legítimo del marco, no parte de él.

[image1]: <../Insumos/Diagramas/MR-02_fig1_service_domain_a_proyecto.svg>
[image2]: <../Insumos/Diagramas/MR-02_fig2_arquitectura_referencia.svg>
