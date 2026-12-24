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

El nivel estratégico de Domain-Driven Design decide dónde termina un modelo y empieza otro, y cómo se relacionan entre sí. En este proyecto esa delimitación la fija el estándar y cada producto aloja un único bounded context, de modo que lo que queda del nivel son tres reglas.

| Regla | Qué exige |
| :---- | :---- |
| Un contexto por producto | Un solo bounded context por proyecto, nombrado por la capacidad de producto que realiza |
| Lenguaje ubicuo | Los nombres del dominio salen del vocabulario de ese Service Domain |
| No solapamiento | Cada proyecto modela la información que gobierna, y solo esa |

**Nivel táctico**

El nivel táctico da el vocabulario con que se modela el interior de un contexto. Se adoptan siete patrones, cuatro que son el núcleo mínimo del modelado, dos que entran por decisiones ya tomadas en el marco y uno que nombra la división del código dentro del contexto.

| Patrón | Qué aporta |
| :---- | :---- |
| Entidad | Un objeto con identidad propia que persiste a través de cambios de estado |
| Objeto de valor | Un objeto sin identidad, definido por sus atributos e inmutable |
| Agregado y raíz de agregado | La frontera de consistencia y el punto único de entrada a su interior |
| Repositorio | La única salida del dominio hacia la persistencia, en lenguaje del dominio |
| Servicio de dominio | La lógica de negocio que abarca más de una entidad |
| Evento de dominio | El hecho relevante del dominio que otros pueden observar |
| Módulo | La división del código dentro del contexto: una carpeta por cada subdominio del negocio que el producto atiende, organizada alrededor de su agregado |

## 5. Arquitectura hexagonal

La arquitectura hexagonal aporta la regla que separa el núcleo del producto de todo lo que no es dominio.

| Principio | Qué exige |
| :---- | :---- |
| Separación | El núcleo agrupa el dominio y la aplicación, y el exterior llega a él por adaptadores |
| Dirección de dependencia | Las dependencias apuntan siempre hacia el núcleo |
| Independencia tecnológica | El núcleo opera sin conocer framework, motor de persistencia ni protocolo |

## 6. Cómo se materializan en el producto

Domain-Driven Design define el modelo del dominio, con los elementos que lo componen y el vocabulario con que se nombran. La arquitectura hexagonal define la disposición de esos elementos, con la frontera entre el núcleo y el exterior y la dirección en que corren las dependencias.

El repositorio es el punto donde los dos se encuentran, porque es un elemento del modelo cuya realización concreta vive en el exterior.

Esa forma reparte el producto en dos planos. El núcleo agrupa el dominio y la capa de aplicación, y el exterior agrupa los adaptadores con que el producto habla con lo que lo rodea.

Por cada capacidad que el producto realiza, su forma lleva cuatro elementos.

- **El agregado raíz**, en el dominio, con su identidad y su estado.
- **El puerto de repositorio**, declarado en el dominio y satisfecho por un adaptador del exterior.
- **Un caso de uso por operación**, en la capa de aplicación.
- **Un evento por cada operación que cambia estado**, con su puerto en el dominio y su adaptador en proceso.

![][image2]

## 7. Exclusión de ISO 20022

ISO 20022 es un estándar de mensajería financiera. Define modelos de negocio y esquemas de mensaje para que dos entidades financieras intercambien información sobre un pago, una transferencia o un reporte, y se entiendan sin acuerdos bilaterales.

Lo que este proyecto produce son servicios backend que realizan una capacidad de negocio de la organización, como abrir un depósito, registrar un cliente o evaluar un riesgo. Su superficie atiende a los consumidores internos de esa capacidad, y su dominio termina en la frontera de la propia organización.

Lo que ISO 20022 normaliza es el mensaje que cruza la frontera entre dos entidades, y lo que este proyecto gobierna es la estructura interna de un producto y su borde con el entorno de la organización.

**Dónde sí aplicaría.** En un producto que intercambie mensajes con otra entidad financiera, el estándar entra en el adaptador que habla con ella, como esquema de los mensajes que envía y recibe, con su modelo de negocio detrás.

Hoy los productos del equipo resuelven capacidades internas, de modo que ninguno necesita ese intercambio y el estándar queda sin caso de uso.

El día que un producto lo necesite, la mensajería se escribe en su adaptador como parte de la lógica de ese negocio, y si el mismo intercambio se repite en varios productos el proyecto lo recoge en un módulo del catálogo.

[image1]: <../Insumos/Diagramas/MR-02_fig1_service_domain_a_proyecto.svg>
[image2]: <../Insumos/Diagramas/MR-02_fig2_arquitectura_referencia.svg>
