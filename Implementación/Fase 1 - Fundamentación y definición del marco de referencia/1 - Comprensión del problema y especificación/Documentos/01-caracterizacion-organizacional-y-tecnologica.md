# Caracterización organizacional y tecnológica

En una entidad financiera regulada, el equipo que construye software consume un core que no controla y opera dentro de un marco institucional que no define, pero conserva autonomía plena sobre la construcción interna de sus soluciones. Esa asimetría es la que hay que tener presente para leer los hallazgos de la fase: una necesidad expresada en una entrevista significa algo distinto según lo que el equipo puede decidir por sí mismo y lo que debe acatar.

El contexto queda descrito por **propiedades comunes a cualquier equipo en una organización de ese tipo**, no por datos particulares de ésta: sin estructura interna nominal, sin composición exacta, sin stack con proveedor concreto. Son dos razones y cada una alcanza sola: la confidencialidad, y que el análisis solo es trasladable si el contexto está en propiedades y no en detalles irrepetibles. Las entrevistas se hicieron sobre el equipo que construye; a las áreas institucionales no se las entrevistó, así que lo relativo a ellas se enuncia como el marco bajo el cual el equipo opera y no como caracterización propia.

Los puntos 1 a 5 describen el entorno a partir de lo que los entrevistados dijeron. El punto 6 lo contrasta con los proyectos mismos, inspeccionados en su estructura, y es lo que convierte la afirmación de que existe una familia en algo comprobado y no referido.

## 1. Cómo opera el entorno

El contexto es el de una entidad financiera regulada. En este tipo de organización el desarrollo de software se rige por una separación característica entre dos planos:

- **Una autoridad institucional de tecnología** que define las reglas bajo las cuales se construye y se despliega: las definiciones arquitectónicas, las políticas de seguridad y manejo de información, la forma de consumir los servicios centrales (el *core* bancario) y la autorización para desplegar en los entornos productivos. Estas reglas vienen impuestas y no son negociables desde el equipo de desarrollo.

- **Una unidad de innovación o laboratorio** que construye soluciones propias consumiendo los servicios ya existentes del *core*, con foco en agilidad y velocidad de salida al mercado. Es el equipo que desarrolla las soluciones sobre las que actúa la herramienta de este trabajo.

La propiedad relevante para el proyecto es que el equipo que construye **consume un core que no controla** y **opera dentro de un marco institucional que no define**, pero **conserva autonomía plena sobre la construcción interna de sus soluciones**.

## 2. Marco impuesto y dominio de control

La distinción entre lo que el equipo decide y lo que acata es lo que da sentido a cada hallazgo posterior. La herramienta solo puede intervenir legítimamente sobre el dominio de control del equipo.

| Definido por la autoridad institucional (impuesto) | Definido por el equipo de desarrollo (dominio de control) |
| :---- | :---- |
| Forma de consumir el core: reglas, protocolos y seguridad | Estructura interna de sus proyectos |
| Servicios del core disponibles y su comportamiento | Convenciones de código, nomenclatura y organización modular |
| Políticas de seguridad y manejo de información | Patrones y principios arquitectónicos aplicados |
| Definiciones arquitectónicas institucionales | Organización de repositorios y ciclo de trabajo |
| Autorización y ejecución de despliegues | Forma de consumir el core a nivel de código, dentro de las reglas de seguridad impuestas |

La herramienta actúa enteramente sobre la columna derecha. Nada de lo que produce puede alterar lo que la organización impone.

## 3. Propiedades del equipo de desarrollo

Las propiedades que condicionan la solución, con independencia de cifras concretas:

- **Equipo reducido y estable.** Cada desarrollador sostiene más de un producto de forma simultánea, lo que hace costoso cualquier esfuerzo repetitivo de configuración o mantenimiento manual.
- **Trabajo ágil con doble vía.** El descubrimiento (experiencia de usuario) y la entrega (desarrollo) avanzan alineados; un proyecto nuevo llega al equipo técnico a través de los roles de producto y técnico.
- **Roles presentes**, como arquetipos transferibles a cualquier equipo de estas características: dirección del laboratorio, un rol técnico transversal, roles de producto por línea, desarrolladores, pruebas (transversal) y experiencia de usuario. Estos arquetipos son la base sobre la que se seleccionan los stakeholders a entrevistar.

## 4. Entorno tecnológico

Descrito por propiedades, sin proveedor concreto:

- **Plataforma cloud corporativa** como entorno de despliegue.
- **Entorno de desarrollo Node.js con TypeScript**, con un **framework backend de referencia** (NestJS) para los servicios con servidor propio.
- **Persistencia relacional**, **análisis estático de código**, **ejecución de pruebas** y **documentación de API**, todo con herramientas estándar del ecosistema.
- **Configuración externalizada** mediante variables de entorno.
- **Repositorios corporativos** y un **registro de paquetes privado de la organización** como canal de distribución de librerías.

El registro de paquetes privado es una propiedad relevante: ya existe un canal de distribución gobernado, lo que permite que la solución se apoye en él sin desplegar infraestructura propia.

## 5. Reutilización actual y su costo

Las funcionalidades que se repiten entre soluciones incluyen: consumo del core bancario, manejo de errores, *logging*, eventos, autenticación y validación de identidad, manejo de tokens y cifrado, integración con almacenamiento, integración con proveedor de identidad, notificaciones y conexión a la base de datos del proyecto.

De todas, la única con incidencia universal conocida es el **consumo del core**, presente en el 100 % de las soluciones, porque toda solución del equipo consume el core por definición.

**Mecanismo actual de reutilización.** Para el consumo del core existe una librería propia que agiliza la conexión. Para el resto de funcionalidades, el mecanismo es **copiar y pegar**: cuando una funcionalidad es nueva se desarrolla para ese proyecto, y si otro la necesita se copia desde el primero. No existe ninguna librería interna de backend publicada.

**Evidencia del costo de propagación.** El patrón que cuantifica el problema: cuando el core publica un servicio equivalente a uno que el equipo había construido por su cuenta, migrar hacia el servicio central obliga a modificar manualmente todos los proyectos afectados —código, bases de datos y permisos—. Al no existir un mecanismo de propagación, cualquier cambio transversal se paga tantas veces como proyectos lo incorporen.

## 6. Estructura de los proyectos existentes

Lo anterior se sostiene en lo que los entrevistados dijeron. Esta sección lo contrasta con los proyectos mismos: **tres productos del equipo, inspeccionados en su estructura el 21 de noviembre de 2026**. Lo que se registra son propiedades —cómo están organizados, con qué herramientas, qué comparten y en qué difieren—, nunca el nombre de un proyecto, el de un proveedor externo ni ninguna ruta. Los tres se nombran por su papel: la **plantilla interna** que el equipo usa como punto de partida, el **producto intermedio** y el **producto mayor**.

**La escala de cada uno**, que es lo que permite leer el resto.

| Producto | Archivos de código | Módulos de negocio | Integraciones externas |
| :---- | :---- | :---- | :---- |
| Plantilla interna | 36 | 2 | 2 |
| Producto intermedio | 322 | 11 | 5 |
| Producto mayor | 663 | 5 | 6 |

### Lo común

Siete propiedades aparecen en los tres, sin excepción.

| Propiedad | Forma concreta |
| :---- | :---- |
| Plataforma y framework | Node con TypeScript, el mismo framework backend de referencia, y la documentación de API generada desde decoradores |
| Organización por funcionalidad | El código se agrupa por funcionalidad de negocio, una carpeta por módulo, que es lo que hace que la estructura exprese el negocio y no la tecnología |
| Carpeta transversal | Una carpeta común con guards, interceptores, pipes, decoradores y middlewares |
| Integraciones agrupadas | Una carpeta por proveedor externo, todas bajo un mismo directorio |
| Persistencia | El mismo ORM sobre el mismo motor relacional |
| Registro de eventos | La misma librería de logging |
| Entorno de trabajo | **Idéntico en los tres**: analizador estático, formateador, validador de mensajes de confirmación, ejecutor de pruebas, compilador, versión de Node fijada y el mismo servicio de integración continua con su reporte de cobertura |

A ellas se suma la nomenclatura: los tres usan los mismos sufijos de rol —servicio, controlador, módulo, objeto de transferencia, modelo, repositorio— y el mismo sufijo para los archivos de prueba.

**Lo que esto confirma.** La familia existe antes de declararla. Tres productos construidos en momentos distintos comparten plataforma, organización, herramientas y vocabulario, sin que ningún activo los obligue: lo hacen por imitación del anterior, que es la práctica que el punto 5 describe.

### Lo que varía

| Dimensión | Rango observado |
| :---- | :---- |
| Tamaño | De 36 a 663 archivos, un factor de dieciocho |
| Cantidad de módulos de negocio | De 2 a 11, sin relación con el tamaño: el producto con más módulos no es el más grande |
| Integraciones externas | De 2 a 6, y ninguna coincide por completo entre dos productos |
| Piezas de ciclo de vida | Solo el mayor lleva migraciones de base de datos, trabajos agendados y análisis de calidad |
| Capas internas | Solo el mayor las tiene, y solo en parte |

### El movimiento hacia capas, a medio hacer

El hallazgo que la entrevista no podía dar, y que solo aparece mirando el código.

**El producto mayor empezó a moverse hacia una separación por capas y hacia puertos, por su cuenta, y quedó a mitad de camino.** Siete de sus unidades de negocio tienen dominio, aplicación e infraestructura separados; el resto no. Trece archivos declaran un puerto o un adaptador, concentrados en tres de esas unidades. Y el proyecto arrastra una segunda jerarquía completa, un intento posterior de reorganización que convive con la primera en el mismo repositorio.

Los otros dos productos no tienen capas, ni puertos, ni agregados, ni objetos de valor.

**Qué significa para el marco de referencia.** Adoptar Domain-Driven Design y arquitectura hexagonal no introduce una preocupación que el equipo no tuviera: la tenía, la empezó a resolver y no pudo hacerlo de forma uniforme. El resultado observable de intentarlo sin un mecanismo son dos arquitecturas conviviendo en un mismo producto y una separación aplicada a una parte de sus módulos. El marco no recicla la estructura existente ni la reemplaza por una ajena: toma lo que los tres ya comparten —organización por funcionalidad, carpeta transversal, integraciones agrupadas, nomenclatura por rol— y resuelve de una vez lo que uno de ellos intentó solo.

### Límites de esta inspección

Son tres productos y no todos los del equipo. Se miró la estructura y no el comportamiento: nada de lo anterior dice si el código funciona bien, cuánto cuesta mantenerlo o qué tan seguido se toca. Y es una instantánea de una fecha: lo que esos proyectos sean después no cambia lo que aquí se registra, pero tampoco queda cubierto por ello.
