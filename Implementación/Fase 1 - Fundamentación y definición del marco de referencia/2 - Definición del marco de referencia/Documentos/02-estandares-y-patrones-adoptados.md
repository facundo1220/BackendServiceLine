# Estándares y patrones adoptados

## 1. Los tres adoptados, y qué gobierna cada uno

| Estándar o patrón | Ámbito que gobierna | Instrumentos de gobierno |
| :---- | :---- | :---- |
| BIAN | La delimitación y el nombre del dominio | El Service Landscape, el control record y los términos de acción |
| Domain-Driven Design | La arquitectura común, por dentro del dominio | El bounded context y los patrones tácticos |
| Arquitectura hexagonal | La arquitectura común, en el borde con el exterior | La separación entre núcleo y adaptadores, con la dependencia hacia el núcleo |

## 2. Implementación de BIAN

Se adopta el Service Landscape en su versión 14.0, que es la que fija el contenido de los Business Areas, los Business Domains y los Service Domains que este marco nombra.

**Fuente.** Banking Industry Architecture Network. *Architecture overview Portal v.14.0*. Consultado el 12 de diciembre de 2026 en [https\://bian.org/servicelandscape-14-0-0/index.html](https://bian.org/servicelandscape-14-0-0/index.html)

BIAN gobierna tres aspectos del proyecto generado.

| Aspecto | Qué determina |
| :---- | :---- |
| Identidad | La capacidad de negocio que representa el proyecto, expresada como un Service Domain del Service Landscape |
| Frontera | Hasta dónde llega su responsabilidad, por el criterio de elementalidad y no solapamiento |
| Nomenclatura | El Service Domain nombra el bounded context, su control record nombra el agregado raíz, y el término de acción de cada operación nombra su caso de uso, su evento y su ruta |

**Fuente.** Banking Industry Architecture Network. *BIAN Service Landscape V14.0 Overview Diagrams*. Consultado el 12 de diciembre de 2026 en [https\://bian.org/servicelandscape-14-0-0/views/view_54054.html](https://bian.org/servicelandscape-14-0-0/views/view_54054.html)

**Espacio de selección.** De los 38 Business Domains del Service Landscape, nueve corresponden al tipo de productos que construye el contexto de aplicación, que son Customer Management, Sales, Servicing, Cross Channel, Loans and Deposits, Payments, Account Management, Operational Services y Collateral Administration.

De los Service Domains contenidos en ellos, el mecanismo de derivación sirve **doce capacidades**, que son las que el contexto de aplicación necesita.

| Capacidad | Grupo | Qué gobierna |
| :---- | :---- | :---- |
| Consumer Loan | Loans and Deposits | El crédito de consumo otorgado a una persona, amortizado en cuotas durante un plazo pactado |
| Current Account | Loans and Deposits | La cuenta de uso corriente, con abonos y retiros a disposición del cliente |
| Loan | Loans and Deposits | El crédito en su forma general, amortizado durante un plazo pactado |
| Savings Account | Loans and Deposits | La cuenta de ahorro, que genera rendimientos y admite retiros a voluntad del cliente |
| Standing Order | Loans and Deposits | La instrucción permanente de pagar un importe fijo a un mismo beneficiario con una periodicidad definida |
| Term Deposit | Loans and Deposits | El depósito a término, constituido por un plazo fijo y restituido a su vencimiento |
| Transaction Engine | Account Management | La aplicación de los movimientos sobre una cuenta, con su momento y su orden de afectación |
| Customer Billing | Operational Services | La facturación al cliente de lo provisto, desde su emisión hasta el seguimiento de su pago |
| Party Reference Data Directory | Customer Management | El registro de identificación de un cliente y sus datos de referencia |
| Party Lifecycle Management | Sales | La relación con un cliente a lo largo de su ciclo, desde la vinculación hasta el cierre |
| Underwriting | Sales | La evaluación del riesgo que un cliente presenta y las condiciones bajo las que se asume |
| Payment Order Initiation | Servicing | La orden de pago solicitada por un cliente, desde su recepción y validación hasta su curso |

## 3. Qué abarca un producto

El contexto de aplicación es el de una entidad financiera, y BIAN se adopta como el diccionario de ese negocio. Los nombres del dominio se toman del estándar en lugar de elegirse libremente, de modo que dos productos del equipo nombran lo mismo de la misma manera y quien lee uno reconoce el vocabulario del siguiente.

Cada ejecución del mecanismo de derivación produce un proyecto que aloja **exactamente un bounded context**. Ese contexto es una capacidad de producto, nombrada en el lenguaje de la organización, y **realiza una o más capacidades del estándar**, cada una con su propio agregado.

**Qué declara un producto de su dominio.** El proyecto derivado deja escrito de qué dominio es, con cinco datos por cada capacidad del estándar que realiza.

- **La capacidad de producto.** El nombre del contexto en el lenguaje de la organización.
- **El Service Domain.** La capacidad del estándar que esa parte del producto realiza.
- **El Business Domain y su área.** El grupo del estándar que contiene esa capacidad, y el área a la que el grupo pertenece.
- **La entidad que gobierna.** El control record del que sale el nombre del agregado raíz.
- **El agregado.** La pieza del producto que aloja esa entidad.

Un producto que realiza varias capacidades repite esos datos por cada una, de modo que el área y el grupo del producto son los de la primera y cada capacidad registra los suyos.

**El ejemplo.** Un producto que la organización llama «Depósitos a término» realiza la capacidad `Term Deposit`, que el estándar sitúa en el grupo `Loans and Deposits` del área `Operations and Execution`, con `Term Deposit Facility` como entidad que gobierna y `TermDeposit` como agregado que la aloja.

Esos cinco datos son lo que BIAN aporta al producto. El vocabulario del negocio bancario queda escrito en el proyecto, y leerlo dice qué capacidad realiza y dónde se ubica dentro del estándar.

![][image1]

## 4. Domain-Driven Design

**Nivel estratégico**

Al corresponder cada proyecto a un único bounded context, el nivel estratégico se reduce a tres reglas.

| Regla | Qué exige |
| :---- | :---- |
| Un contexto por producto | El proyecto derivado delimita un solo bounded context, identificado por su Service Domain |
| Lenguaje ubicuo | Los nombres del dominio dentro del proyecto salen del vocabulario de su Service Domain |
| No solapamiento | Cada proyecto modela la información que gobierna, y solo esa |

**Nivel táctico**

Se adoptan seis patrones. Cuatro constituyen el núcleo mínimo del modelado táctico, y dos entran por decisiones ya tomadas en el marco.

| Patrón | Qué aporta | Dónde se materializa |
| :---- | :---- | :---- |
| Entidad | Objeto con identidad propia que persiste a través de cambios de estado | En el esqueleto derivado, como la entidad del agregado con su identidad y su estado |
| Objeto de valor | Objeto sin identidad, definido por sus atributos e inmutable | En la lógica que el equipo escribe, cuando un atributo tiene regla propia |
| Agregado y raíz de agregado | Frontera de consistencia y único punto de entrada a su interior | En el esqueleto derivado, como el agregado raíz nombrado por el control record |
| Repositorio | Única salida del dominio hacia la persistencia, en lenguaje del dominio | En el esqueleto derivado, como el puerto del dominio y el adaptador que lo satisface |
| Servicio de dominio | Lógica de negocio que abarca más de una entidad | En la lógica que el equipo escribe, cuando una regla cruza dos entidades |
| Evento de dominio | Hecho relevante del dominio que otros pueden observar | En el esqueleto derivado, con un evento por operación que cambia estado |

**Qué sostiene el reparto.** Los cuatro que el esqueleto materializa son los que se derivan del vocabulario del estándar, porque la capacidad nombra el agregado, el término de acción de cada operación nombra su caso de uso y su evento, y la salida hacia la persistencia es un puerto del dominio.

Los dos restantes se materializan con la primera regla de negocio que el equipo escribe, que es el mismo reparto que el alcance de la solución fija al asignarle la lógica de negocio. Adoptarlos es declarar el vocabulario con que esa lógica se modela, que es lo que vuelve comparable un producto de la línea con otro.

**Nota terminológica.** En este trabajo el término módulo designa un core asset del catálogo. El patrón táctico de Domain-Driven Design denominado Module conserva su nombre en inglés cuando hace falta nombrarlo, para que un mismo término designe una sola cosa dentro del marco.

## 5. Arquitectura hexagonal

La arquitectura hexagonal aporta la regla que separa el núcleo del producto de todo lo que no es dominio.

| Principio | Qué exige |
| :---- | :---- |
| Separación | El núcleo agrupa el dominio y la capa de aplicación, y el exterior —transporte, persistencia, mensajería, servicios externos y observabilidad— se comunica con él a través de adaptadores |
| Dirección de dependencia | Las dependencias apuntan siempre hacia el núcleo, que opera sin conocer el exterior |
| Independencia tecnológica | El núcleo opera sin conocer el framework de aplicación, el motor de persistencia ni el protocolo de transporte |

De esos tres principios se deriva la regla verificable que el marco adopta como criterio, que es que el núcleo no importa ningún artefacto del exterior.

Al construirse los productos en TypeScript, esa regla se comprueba mediante análisis estático, conforme a RNF-03.

La articulación entre Domain-Driven Design y arquitectura hexagonal es directa. Los patrones tácticos describen qué contiene el núcleo, y la arquitectura hexagonal cómo el núcleo se relaciona con lo que está afuera. El repositorio es el punto donde ambos se encuentran, porque es un patrón táctico cuya realización concreta vive en el exterior.

![][image2]

## 6. Ejemplo de aplicación

Los tres se aplican de forma conjunta en cada derivación. El caso siguiente recorre el camino completo, desde la selección en el Service Landscape hasta el esqueleto generado.

| Etapa | Qué ocurre |
| :---- | :---- |
| Selección | El desarrollador identifica la capacidad del producto en el Service Landscape, como Operations and Execution → Loans and Deposits → Consumer Loan |
| Registro | El mecanismo escribe el metadato de dominio en el proyecto, junto al registro de versiones |
| Base del subdominio | La entrada de la capacidad declara con qué operaciones arranca un producto suyo, que son la que crea el agregado, la que lo lee de vuelta y la que lo mueve cuando hace falta |
| Derivación de nombres | El Service Domain nombra el bounded context, el control record el agregado raíz, y el término de acción de cada operación su caso de uso, su evento y su ruta |
| Generación | Se produce la estructura de capas con los elementos del dominio nombrados y los contratos declarados |

**Qué produce el mecanismo.** La estructura, los nombres y los contratos vacíos.

Las reglas de negocio del producto las construye el equipo que lo recibe, y esa distinción es la que mantiene al artefacto dentro de su alcance, porque lo que genera es el punto de partida de un producto.

## 7. Exclusión de ISO 20022

ISO 20022 es un estándar de mensajería financiera, que define modelos de negocio y esquemas de mensajes para el intercambio de información entre instituciones financieras.

El artefacto de este trabajo produce estructuras de proyecto y componentes técnicos transversales, de modo que la producción, la transformación y el transporte de mensajes financieros quedan fuera de lo que genera.

La relación entre ambos estándares delimita el punto de contacto con precisión. BIAN referencia correspondencias hacia ISO 20022 en la capa de especificación de mensajes, y la versión 14.0 incorporó vínculos adicionales hacia ese estándar. Esa capa es exactamente la que el artefacto deja al equipo.

La adopción de ISO 20022 corresponde a la lógica de negocio que cada equipo implementa sobre el proyecto derivado, que el alcance de la solución asigna al equipo.

El análisis queda documentado y se registra como punto de extensión, porque un módulo de dominio que encapsule mensajería ISO 20022 sería un consumidor legítimo del marco.

[image1]: <../Insumos/Diagramas/MR-02_fig1_service_domain_a_proyecto.svg>
[image2]: <../Insumos/Diagramas/MR-02_fig2_arquitectura_referencia.svg>
