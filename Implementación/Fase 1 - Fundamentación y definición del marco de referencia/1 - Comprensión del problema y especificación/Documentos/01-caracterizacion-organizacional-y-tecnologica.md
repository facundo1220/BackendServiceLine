# Caracterización organizacional y tecnológica

En una entidad financiera regulada, el equipo que construye software consume un core que no controla y opera dentro de un marco institucional que no define, pero conserva autonomía plena sobre la construcción interna de sus soluciones. Esa asimetría es la que hay que tener presente para leer los hallazgos de la fase: una necesidad expresada en una entrevista significa algo distinto según lo que el equipo puede decidir por sí mismo y lo que debe acatar.

El contexto queda descrito por **propiedades comunes a cualquier equipo en una organización de ese tipo**, no por datos particulares de ésta: sin estructura interna nominal, sin composición exacta, sin stack con proveedor concreto. Son dos razones y cada una alcanza sola: la confidencialidad, y que el análisis solo es trasladable si el contexto está en propiedades y no en detalles irrepetibles. Las entrevistas se hicieron sobre el equipo que construye; a las áreas institucionales no se las entrevistó, así que lo relativo a ellas se enuncia como el marco bajo el cual el equipo opera y no como caracterización propia.

Los puntos 1 a 5 describen el entorno a partir de lo que los entrevistados dijeron. El punto 6 lo contrasta con el artefacto del que nacen los proyectos, inspeccionado en su estructura, y es lo que convierte la afirmación de que existe una familia en algo comprobado y no referido: los productos del equipo se construyen clonando una plantilla interna que existe como repositorio, de modo que la familia tiene un origen identificable y una forma común documentable.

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

**Mecanismo actual de reutilización.** Para el consumo del core existe una librería propia que agiliza la conexión. El arranque de un proyecto nuevo se resuelve **clonando una plantilla interna**, cuya forma describe el punto 6 y de la que descienden los productos del equipo. Para el resto de funcionalidades, el mecanismo es **copiar y pegar**: cuando una funcionalidad es nueva se desarrolla para ese proyecto, y si otro la necesita se copia desde el primero. No existe ninguna librería interna de backend publicada.

**Evidencia del costo de propagación.** El patrón que cuantifica el problema: cuando el core publica un servicio equivalente a uno que el equipo había construido por su cuenta, migrar hacia el servicio central obliga a modificar manualmente todos los proyectos afectados —código, bases de datos y permisos—. Al no existir un mecanismo de propagación, cualquier cambio transversal se paga tantas veces como proyectos lo incorporen.

## 6. Estructura de los proyectos existentes

Lo anterior se sostiene en lo que los entrevistados dijeron. Esta sección lo contrasta con el artefacto del que nacen los proyectos del equipo: la **plantilla interna**, inspeccionada en su estructura el 22 de noviembre de 2026. Su propio documento de presentación la declara punto de partida de un proyecto nuevo, y los productos se construyen clonándola, de modo que su forma es la que todo proyecto del equipo tiene el día que arranca. Caracterizar los proyectos existentes es entonces describir **la forma que esa plantilla impone**. Lo que se registra son propiedades —cómo está organizada, con qué piezas, con qué herramientas— y cada pieza se nombra por su función.

**Su escala**, que es lo que permite leer el resto: 36 archivos de código, 2 módulos de negocio de ejemplo y 2 integraciones externas.

### La forma que la plantilla impone

La plantilla resuelve de una vez el arranque, la organización del código, lo transversal, la salida al exterior, la persistencia, la configuración y el entorno de trabajo. Esas siete zonas son lo que un proyecto nuevo recibe el día que se clona.

**El arranque compone el servicio en un orden fijo.** Un único punto de entrada configura el servidor, publica la documentación de API, instala la validación global, instala el logger, monta la ruta de estado, registra el filtro de errores y escucha. Todo producto que nazca de la plantilla arranca igual.

**El árbol separa tres zonas por la naturaleza de lo que contienen.** El negocio, con una carpeta por funcionalidad; lo transversal, en una carpeta común; y lo que habla con el exterior, con una carpeta por proveedor. A ellas se suman la configuración, la conexión de datos y las utilidades.

**Un módulo de negocio tiene seis piezas con un rol cada una**, y es la unidad que el equipo repite: el módulo que declara y cablea, el controlador que expone la superficie HTTP, el servicio que orquesta, el modelo que declara la tabla con decoradores del ORM, la entidad que traduce lo persistido a la forma de salida, y las interfaces que fijan los contratos de datos. La nomenclatura por rol que los productos del equipo comparten nace aquí.

**Lo transversal está resuelto una vez.** Un guard de autorización que lee el token del encabezado, con un decorador que marca las rutas públicas; un interceptor que envuelve toda respuesta en una forma común; un pipe de validación cuyo detalle depende del entorno de despliegue; un filtro que captura todo fallo y lo traduce a una respuesta estable registrando el detalle en el log; middlewares de conexión y sincronización de datos aplicados a todas las rutas; y un logger propio.

**La superficie de entrada llega configurada**: un prefijo global que nombra el servicio y su versión mayor, orígenes cruzados acotados por lista y por métodos, cabeceras de seguridad, lectura de cookies, documentación OpenAPI generada desde decoradores y habilitada por entorno, y una ruta de estado que reporta servidor y base de datos.

**La persistencia es un ORM sobre motor relacional**, con modelos declarados por decoradores, carga automática y sincronización, y el detalle de consultas visible fuera de producción.

**La configuración vive entera en variables de entorno**, con un archivo de ejemplo versionado que declara las claves sin valores, agrupadas por entorno de despliegue, orígenes permitidos, parámetros de aplicación, conexión de datos, firma y vigencia de tokens, y credenciales del proveedor externo.

**El entorno de trabajo viaja completo**: analizador estático, formateador, hooks que corren antes del commit y sobre su mensaje, convención de mensajes de confirmación, pruebas unitarias y extremo a extremo con reporte de cobertura, compilador rápido, versión de Node fijada en archivo, y pipelines de integración continua con instalación, auditoría de dependencias, análisis, pruebas, publicación de resultados y de cobertura, build, análisis de calidad y una auditoría programada semanal.

### Lo que todo proyecto hereda

Las propiedades que un proyecto nuevo recibe el día que se clona la plantilla, y que por lo tanto son comunes a los productos del equipo.

| Propiedad | Forma concreta |
| :---- | :---- |
| Plataforma y framework | Node con TypeScript, un framework backend de referencia, y la documentación de API generada desde decoradores |
| Organización por funcionalidad | El código se agrupa por funcionalidad de negocio, una carpeta por módulo, que es lo que hace que la estructura exprese el negocio y no la tecnología |
| Carpeta transversal | Una carpeta común con guards, interceptores, pipes, decoradores y middlewares |
| Integraciones agrupadas | Una carpeta por proveedor externo, todas bajo un mismo directorio |
| Persistencia | Un ORM sobre motor relacional, con los modelos declarados por decoradores |
| Registro de eventos | Un logger de aplicación y el registro de cada request |
| Configuración | Variables de entorno, con el juego de claves declarado en un archivo de ejemplo versionado |
| Entorno de trabajo | Analizador estático, formateador, validador de mensajes de confirmación, ejecutor de pruebas, compilador, versión de Node fijada y los pipelines de integración continua con su reporte de cobertura |

A ellas se suma la nomenclatura: los sufijos de rol —servicio, controlador, módulo, objeto de transferencia, modelo, repositorio— y el sufijo de los archivos de prueba.

**Lo que esto confirma.** La familia existe antes de declararla, y existe por descendencia. Los productos del equipo comparten plataforma, organización, herramientas y vocabulario porque todos salieron de la misma plantilla y se llevaron su forma el día que se clonaron. El entorno de trabajo es el caso más nítido, porque viaja entero dentro de ella.

Eso completa lo que el punto 5 describe. El equipo dispone de un punto de partida común y de un acto de derivación —clonar y ajustar—, y lo que queda por construir es el vínculo entre el origen y sus descendientes, que es lo que permitiría que un cambio en la plantilla llegue a los productos que ya salieron de ella.

### El acoplamiento que la forma heredada trae

El hallazgo que la entrevista no podía dar, y que solo aparece mirando el código.

**El servicio recibe el modelo del ORM y opera sobre él.** La pieza que orquesta y la que persiste quedan ligadas desde el primer día del proyecto, porque la ligadura está en la forma que el proyecto hereda. El módulo de negocio declara sus seis piezas y entre ellas no hay ninguna que abstraiga el acceso a datos: la entidad traduce lo persistido a la forma de salida, y la decisión de negocio se escribe sobre el modelo de la tabla.

Es la propiedad que fija el costo del crecimiento. Mientras el proyecto es pequeño la ligadura se paga poco; cuando crece, cada regla de negocio nueva se escribe sobre la tecnología de persistencia, y desligarlas después exige reorganizar el código que ya está escrito.

**Qué significa para el marco de referencia.** Adoptar Domain-Driven Design y arquitectura hexagonal responde a esa condición observada en el punto de partida del equipo, y no a una preferencia. El marco conserva lo que la plantilla ya resuelve bien —organización por funcionalidad, carpeta transversal, integraciones agrupadas, nomenclatura por rol, entorno de trabajo completo— y cambia lo que la forma heredada deja ligado, declarando la dirección de dependencia entre la decisión de negocio y la tecnología que la guarda.

### Alcance de esta inspección

Lo registrado vale para la plantilla interna del equipo, que es el artefacto del que nacen sus proyectos. Lo observado es su estructura: cómo está organizada, con qué piezas, en qué orden las compone y con qué herramientas. Y vale para la fecha de la inspección, de modo que describe la forma que la plantilla tenía ese día y, con ella, la que recibe un proyecto que arranque desde ahí.
