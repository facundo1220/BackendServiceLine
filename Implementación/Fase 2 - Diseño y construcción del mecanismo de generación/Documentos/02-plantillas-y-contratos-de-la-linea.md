# Plantillas y contratos de la línea

## 1. Qué es una plantilla

Una plantilla es el activo que lleva los archivos de los que se hace un producto entero, y que decide su modelo de ejecución.

Es un paquete publicado en el catálogo, del mismo rango que una capacidad reutilizable, y se describe a sí misma en un manifiesto que viaja dentro del paquete.

**Las dos plantillas publicadas.** El almacén sirve hoy dos, y las dos derivan un API HTTP de una capacidad del estándar con las mismas capas y el mismo contrato.

| Plantilla | Qué deriva | Forma del producto |
| :-- | :-- | :-- |
| `nestjs-hexagonal-api` | Un servicio con su propio servidor, sobre NestJS | `nestjs-hexagonal@4` |
| `azure-functions-api` | Una función con disparador HTTP en un host de funciones, sin servidor propio | `azure-functions@4` |

Una plantilla nueva entra al almacén cuando su producto cumple la condición de pertenencia de la familia, que es exponer un API HTTP documentada bajo OpenAPI, y cuando se describe a sí misma con las ocho condiciones de validez. El modelo de ejecución lo elige ella.

**Qué declara de sí misma.** 

| Declaración | Qué dice |
| :-- | :-- |
| Qué deriva | Su identificador y una descripción de lo que produce |
| Qué características realiza | Los nombres del modelo de características que su producto cumple |
| Qué contrato necesita | El paquete de contratos, con su versión exacta |
| La forma del producto que produce | Su identificador y su versión, con puntos de inserción, puertos y ranuras |
| El catálogo de sus archivos | Cada archivo del producto, con su clase |

**Cómo está estructurado su paquete.** Toda plantilla vive bajo `packages/templates/`, una carpeta cada una, y dentro lleva su manifiesto con el esquema que lo hace exigible, las dos carpetas de archivos, la verificación del propio paquete y su identidad.

![][image1]

En la plantilla hay tres clases de archivo, según lo que cada uno hace al escribirse en el producto.

| Clase | Qué hace |
| :-- | :-- |
| `copy` | Se copia sin modificación, igual en todo producto |
| `render` | Se completa con las respuestas, que deciden su contenido, su nombre y cuántas veces se escribe |
| `json` | Modifica campos de un archivo JSON ya copiado |

## 2. El manifiesto de una plantilla

Cada plantilla trae un archivo `bsl-template.json`, que es su manifiesto, y en él declara todo lo que la herramienta necesita para derivar un producto suyo sin conocerla.

El paquete trae junto al manifiesto un segundo archivo, `bsl-template.schema.json`, que es el esquema contra el que ese manifiesto se comprueba, y al que el manifiesto apunta en su primer campo.

El esquema declara qué secciones son obligatorias, de qué tipo es cada una y qué valores admite, y rechaza un campo escrito con un nombre que no declara.

| Sección | Qué declara | Qué permite |
| :-- | :-- | :-- |
| `schemaVersion`, `id`, `package`, `description` | Su identidad | Que el catálogo la publique y se la nombre al derivar |
| `realises` | Las características del modelo que realiza | Que su producto nazca con esas características cumplidas |
| `contract` | El paquete de contratos y su versión | Que su producto se construya contra un contrato conocido |
| `productShape` | La forma del producto que deriva | Que una capacidad reutilizable decida si cabe en ese producto |
| `files` | Dónde están sus archivos en el paquete | Que la herramienta los encuentre |
| `vocabulary` | Las primitivas que arman el scope del render | Que sus archivos nombren listas y elecciones propias |
| `catalog` | Cada archivo del producto, con su clase | Que cada archivo se escriba como su clase declara |

*Archivo: `packages/templates/nestjs-hexagonal-api/bsl-template.json` - sus ocho secciones, con el contenido de las largas recortado*

```json
{
  "$schema": "./bsl-template.schema.json",
  "schemaVersion": "1.0",
  // Identidad, con el id que el catálogo usa
  "id": "nestjs-hexagonal-api",
  "package": "@bsl/nestjs-hexagonal-api",
  "description": "Synchronous HTTP API of a BIAN service domain, on NestJS and a hexagonal layout.",
  // Las características del modelo que su producto cumple
  "realises": ["template", "common-architecture", "http-api", "domain-events", "sample-tests"],
  // El contrato contra el que se construyó, con su versión exacta
  "contract": {
    "package": "@bsl/contracts",
    "version": "0.4.0"
  },
  // La forma del producto que deriva, con sus puntos de inserción y sus puertos
  "productShape": {
    "id": "nestjs-hexagonal",
    "version": 4,
    // ...
  },
  // Dónde viven sus archivos dentro del paquete
  "files": {
    "assetRoot": "template",
    "templates": "templates"
  },
  // Las primitivas con que arma el scope del render
  "vocabulary": {
    "picks": [
      {
        "id": "sampleCreate",
        "from": "operations",
        "where": "creates"
      }
    ]
  },
  // De qué está hecho el producto, entrada por entrada
  "catalog": {
    "copy": [
      {
        "from": "src/config/config.schema.ts"
      },
      // ...
    ],
    "render": [
      {
        "from": "entity.ts.tpl",
        "to": "src/contexts/{{aggregateKebab}}/domain/model/{{aggregateKebab}}.entity.ts",
        "forEach": "capabilities"
      },
      // ...
    ],
    "json": [
      // ...
    ]
  }
}
```

*Archivo: `packages/templates/nestjs-hexagonal-api/bsl-template.schema.json` - las secciones que exige y la forma de una de ellas*

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "What a template of the line declares about itself",
  "type": "object",
  "additionalProperties": false,
  // Las ocho secciones sin las que un manifiesto no es válido
  "required": [
    "schemaVersion",
    "id",
    "package",
    "description",
    "contract",
    "productShape",
    "files",
    "catalog"
  ],
  // La forma de cada sección, una por una
  "properties": {
    "id": {
      "description": "Identifier of the template in the catalog of the line, in kebab-case.",
      "type": "string",
      "pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$"
    },
    // ...
  }
}
```

**Lo que una entrada del catálogo puede pedir.** Cada clase admite sus propios campos, y no hay archivo del producto que salga de otra parte.

| Clase | Campos | Qué hace |
| :-- | :-- | :-- |
| `copy` | `from`, `to`, `when` | Copia el archivo sin leer su contenido |
| `render` | `from`, `to`, `when`, `forEach`, `forItem`, `collapseBlankLines` | Rinde el contenido desde una plantilla. `forEach` escribe un archivo por ítem de una lista, y `forItem` lo escribe una vez para el ítem que un `pick` eligió; los dos a la vez están prohibidos por el esquema |
| `json` | `from`, `to`, `when`, `set`, `unset` | Lee un JSON ya copiado y cambia los campos que nombra |

## 3. Qué hace válida a una plantilla

Declarar las secciones del manifiesto es la primera condición, y el esquema la hace exigible. Lo que sigue son las condiciones que ningún esquema puede ver, porque relacionan el manifiesto con otros artefactos.

**El `id` es el de su entrada del catálogo.** Es el nombre con que se la pide al derivar, y si los dos se separan la entrada queda publicando una plantilla que nadie puede nombrar.

**El paquete publicado lleva todo lo que la plantilla necesita.** El `files` del `package.json` nombra el manifiesto, su esquema y las dos carpetas de archivos, y `npm pack --dry-run` muestra lo que de verdad viaja. Está escrito acá porque falló una vez: el manifiesto quedó fuera del tarball y ninguna prueba lo habría encontrado, porque todas corren contra el directorio del repositorio.

**El catálogo coincide con los archivos que el paquete tiene.** Todo archivo que copia o reescribe existe en el activo, toda plantilla que rinde existe en el paquete, y ninguna plantilla del paquete queda sin usar.

## 4. Los puntos de inserción y los puertos reemplazables del producto

Toda plantilla deja en el producto que deriva puntos de inserción en sus archivos y puertos cuyo adaptador admite ser reemplazado. Eso es lo que después ocupan las capacidades reutilizables, que construye la fase del gestor de módulos reutilizables.

Un punto de inserción es un lugar declarado de un archivo donde la herramienta escribe, y lo hay de dos clases. Una marca es una línea de comentario bajo la cual se agregan líneas, y una región es un bloque delimitado que se reemplaza entero. Un puerto reemplazable es aquel cuyo adaptador mínimo puede ser ocupado por otro.

Cada plantilla declara la suya, y las dos publicadas difieren en lo que ofrecen. `nestjs-hexagonal@4` tiene ocho puntos de inserción y dos puertos reemplazables, mientras que `azure-functions@4` tiene cinco y los mismos dos puertos, porque su producto no lleva contenedor de inyección y su archivo de configuración es JSON estricto, donde un marcador sería un comentario que el formato no admite.

La materialización de la hexagonal es ésta.

**Sus puntos de inserción**

| Punto | Archivo |
| :-- | :-- |
| `bsl:module-imports` | `src/app.module.ts` |
| `bsl:modules` | `src/app.module.ts` |
| `bsl:module-config` | `src/config/config.schema.ts` |
| `bsl:module-env` | `.env.example` |
| `bsl:repository-import` | `src/app.module.ts` |
| `bsl:repository-binding` | `src/app.module.ts` |
| `bsl:persistence` | `README.md` |
| `bsl:telemetry` | `README.md` |

*Archivo: `template/src/app.module.ts` del producto derivado - una marca y una región, entre el código que el equipo escribe*

```ts
// bsl:repository-import:start
import { InMemoryPartyReferenceRepository } from '@/contexts/party-reference/infrastructure/persistence/in-memory-party-reference.repository';
// bsl:repository-import:end
// ...
// bsl:module-imports

@Module({
  imports: [
    // bsl:modules
    PlatformModule
  ],
  providers: [
    // bsl:repository-binding:start
    { provide: PARTY_REFERENCE_REPOSITORY, useClass: InMemoryPartyReferenceRepository },
    // bsl:repository-binding:end
    // ...
  ]
})
```

La marca `bsl:modules` es una línea sola bajo la cual se agregan líneas, y la región `bsl:repository-binding` tiene apertura y cierre porque lo que hay entre las dos se reemplaza entero.

**Sus puertos reemplazables**

| Puerto | Cómo lo liga el producto |
| :-- | :-- |
| `DATABASE_PORT` | Por la región `bsl:repository-binding`, donde queda su adaptador en memoria |
| `TELEMETRY_PORT` | Inyectado opcional donde el producto reporta, sin adaptador propio |

*Archivo: `packages/templates/nestjs-hexagonal-api/bsl-template.json` - los dos puertos, dentro de `productShape`*

```json
    "ports": [
      {
        "token": "DATABASE_PORT",
        "boundBy": "bsl:repository-binding",
        "replaceable": true
      },
      {
        "token": "TELEMETRY_PORT",
        "replaceable": true
      }
    ],
```

El `boundBy` es lo que ata un puerto a su punto de inserción, y su ausencia dice que el producto no liga ningún adaptador para ese puerto.

## 5. El contrato de puertos

El puerto que una capacidad reutilizable implementa está declarado en un artefacto compartido, porque esa capacidad sirve a más de un producto. Declararlo dentro de la capacidad haría que el producto dependiera de ella, e invertiría la dirección de dependencia que el marco fija.

Ese artefacto es el **contract package**, y contiene las declaraciones de los puertos técnicos de la línea. De él dependen los productos y las capacidades reutilizables, y ninguno de los dos depende del otro.


**Las dos clases de puerto.**

| Clase | Qué es | Dónde se declara | Quién lo implementa | Ejemplos |
| :---- | :---- | :---- | :---- | :---- |
| De dominio | Un puerto cuya firma menciona conceptos del dominio del producto | En la capa de dominio del producto | El producto | Repositorio de un agregado |
| Técnico | Un puerto cuya firma se expresa sin conocer ningún dominio | En el contract package | Una capacidad reutilizable, o el producto | Registro, configuración, persistencia, telemetría |

**Los nueve puertos técnicos del contrato.**

| Puerto | Qué operación declara | Quién lo implementa |
| :---- | :---- | :---- |
| `LoggerPort` | Escribir una entrada de log | El producto, desde su arranque |
| `ConfigPort<TConfig>` | Leer la configuración externalizada | El producto |
| `EventPublisherPort` | Publicar un evento de dominio | El producto, en proceso |
| `DatabasePort` | Conectar y ejecutar sentencias en una transacción | La capacidad de persistencia |
| `TelemetryPort` | Entregar entradas, spans y mediciones a un colector | La capacidad de observabilidad |
| `CryptoPort` | Proteger un valor con una clave y leerlo de vuelta | La capacidad de cifrado |
| `TokenVerifierPort` | Verificar el token que presenta quien llama | La capacidad de autenticación |
| `MessageBrokerPort` | Entregar un mensaje a otro servicio de la organización | La capacidad de mensajería |
| `NotificationPort` | Entregar un aviso a una persona | La capacidad de notificaciones |

**Los dos lados que se apoyan en él.** Los adaptadores del producto realizan los tres primeros, cada módulo del catálogo realiza el puerto técnico que aporta, y el caso de uso pide por su símbolo el puerto que necesita sin conocer quién lo realiza.

![][image3]

**La estructura del paquete.** Un archivo por puerto, agrupado por la capacidad a la que sirve.

![][image2]

Un puerto son dos cosas, una interfaz y un símbolo. La interfaz dice qué se puede pedir, y el símbolo es el nombre con el que se pide. El símbolo existe porque la interfaz desaparece al compilar y el contenedor de dependencias necesita un identificador que sobreviva.

*Archivo: `packages/contracts/src/logging/logger.port.ts`*

```ts
export type LogContext = Record<string, unknown>;

export interface LoggerPort {
  debug(message: string, context?: LogContext): void;
  info(message: string, context?: LogContext): void;
  warn(message: string, context?: LogContext): void;
  error(message: string, error?: Error, context?: LogContext): void;
}

export const LOGGER_PORT = Symbol('LoggerPort');
```

## 6. El agregado de referencia

Una plantilla que trae producto de referencia necesita un agregado, porque sin él ese producto no compila ni arranca. De las dos publicadas lo trae solo la hexagonal, que adopta la capacidad **Party Reference Data Directory**, con el agregado `PartyReference` y las tres operaciones de su base, que son `register`, `retrieve` y `update`.

**Por qué una capacidad real del estándar.** El producto de referencia es también la demostración de que la cadena del estándar se materializa, con el metadato de dominio registrado, el agregado tomado del control record y cada operación convertida en caso de uso y ruta. Una capacidad inventada rompería esa demostración en el artefacto que debe darla.

**Por qué esta capacidad.** Gestiona los datos de referencia de una parte, que es lo más genérico del espacio de selección, y sus tres operaciones son las que toda capacidad declara. Con eso nadie toma el producto de referencia por una plantilla de depósitos o de préstamos.

**Qué ocurre con el agregado al derivar.** No llega al producto, porque la derivación escribe el agregado que la entrada resuelta declara en lugar del de referencia. Un producto de `TermDeposit` contiene `term-deposit.entity.ts` con sus casos de uso, y ningún archivo que nombre `PartyReference`.

## 7. Configuración centralizada

Todo proyecto tiene valores que cambian según dónde corra, como el puerto en que escucha, el entorno o el nivel de detalle de su log. La plantilla los reúne en un punto central, de modo que un producto derivado se configura por variables de entorno y en un solo lugar.

Son tres archivos, y la plantilla los escribe en todo producto que deriva.

| Archivo | Qué hace |
| :-- | :-- |
| `src/config/config.schema.ts` | Declara cada variable, con su tipo y su valor por defecto |
| `src/config/config.ts` | Lee el entorno y lo valida contra ese esquema al arrancar |
| `env.example` | Lista los nombres de las variables sin sus valores, para copiarlo a `.env` |

*Archivo: `template/env.example` del producto derivado*

```
# bsl:module-env
# Execution environment: development, test or production.
NODE_ENV=development
# Port the HTTP server listens on.
PORT=3000
# Name that identifies the service in its log entries. Defaults to the package name when run through npm.
SERVICE_NAME=
# Version published in the OpenAPI document. Defaults to the package version when run through npm.
SERVICE_VERSION=
# Minimum severity written to the log: debug, info, warn or error.
LOG_LEVEL=info
# Shape of each log entry: json for a collector, pretty to read it, auto to decide by environment.
LOG_FORMAT=auto
# Streams the log is written to: split sends warnings and errors to stderr, stdout sends them all together.
LOG_DESTINATION=split
# Whether the service serves its API documentation as a page: on, off, or auto to decide by environment.
API_DOCS=auto
```

La primera línea es el punto de inserción `bsl:module-env`, y es donde una capacidad reutilizable agrega las variables que necesita.

**Qué gana el producto con esto.**

- **Un solo lugar donde mirar.** Quien quiere saber qué se configura abre el esquema, y quien va a desplegar copia el archivo de ejemplo.
- **El proceso no arranca mal configurado.** Si falta una variable o llega con un valor que no corresponde, el arranque se detiene nombrándola, en lugar de fallar más tarde en la primera operación que la necesite.
- **Los valores llegan con su tipo.** Las variables de entorno son texto, y el esquema las convierte, así que el puerto entrega el puerto de escucha como número.

## 8. Adaptadores iniciales

Un producto se comunica con su entorno a través de puertos, según la arquitectura hexagonal que la línea adopta, y un puerto sin adaptador impide que el proyecto se ejecute. Como la fase exige que un producto derivado se ejecute sin edición previa, la plantilla provee un adaptador inicial para cada puerto que el producto necesita desde el primer día.

Un adaptador inicial realiza el puerto con los recursos del propio proceso, sin depender de nada instalado fuera. Cubre el desarrollo y la prueba, y su reemplazo está previsto para cuando el producto opere fuera de ese entorno.

| Puerto | Qué resuelve | Adaptador inicial | Quién lo reemplaza |
| :---- | :---- | :---- | :---- |
| `LoggerPort` | Escribir una entrada de log | Escritura por la salida estándar del proceso | Nadie, porque el formato del asiento lo fija el producto |
| `ConfigPort` | Leer la configuración | Lectura de las variables de entorno | Nadie, porque la configuración es del producto |
| `EventPublisherPort` | Publicar un evento de dominio | Entrega en el mismo proceso, a quien esté suscrito | Una capacidad de mensajería del catálogo |
| `DatabasePort` | Conectar con la base de datos | Sin adaptador, porque el producto no persiste fuera del proceso | La capacidad de persistencia del catálogo |
| `TelemetryPort` | Enviar log, traza y medición a un colector | Sin adaptador, porque el producto no envía nada fuera | La capacidad de observabilidad del catálogo |
| Repositorio del agregado | Guardar y recuperar el agregado | Almacenamiento en memoria | El adaptador que el equipo escribe sobre `DatabasePort` |

**Los dos endpoints de salud.** La plantilla escribe además un adaptador de entrada que no realiza ningún puerto, que es el controlador montado en `health`. Es lo que la plataforma donde el producto corre consulta para saber si el proceso sirve.

| Endpoint | Qué responde |
| :---- | :---- |
| `GET /health/live` | Que el proceso está vivo |
| `GET /health/ready` | Que el producto puede atender, y `503` en cuanto una comprobación falla |

## 9. El registro del producto

Todo producto lleva en su raíz un archivo `project.json`, que es su registro. Ahí queda escrito qué es el producto, qué dominio realiza, de qué plantilla nació y qué activos incorpora con su versión, que es lo que RF-12 exige.

| Campo | Qué guarda |
| :---- | :---- |
| `schemaVersion` | La versión del formato del archivo |
| `kind` | Si es una plantilla o un producto, para que el activo no se tome por uno |
| `project` | El nombre del producto, su descripción, su equipo responsable y su contacto |
| `domain` | El bounded context que el producto aloja y una entrada por cada capacidad que realiza |
| `shape` | La forma del producto, copiada del manifiesto de la plantilla |
| `derivation` | Las operaciones con que se derivó y lo que cada una dejó escrito |
| `assets` | La plantilla y el contrato con que se derivó, con su versión y la fecha |
| `modules` | Cada capacidad reutilizable incorporada, con su versión y su cableado |

*Archivo: `project.json` del activo de la plantilla*

```json
{
  "schemaVersion": "1.0",
  "kind": "template",
  "project": {
    "name": "@bsl/nestjs-hexagonal-api",
    "description": "Reference product of the hexagonal template of the line. The aggregate it contains is a reference.",
    "owner": "",
    "author": ""
  },
  "domain": {
    "productCapability": "Party Reference Data Directory",
    "businessArea": "Sales and Service",
    "businessDomain": "Customer Management",
    "realises": [
      {
        "serviceDomain": "Party Reference Data Directory",
        "businessArea": "Sales and Service",
        "businessDomain": "Customer Management",
        "controlRecord": "Party Reference Data Directory Entry",
        "aggregate": "PartyReference",
        "declaredOutsideCatalog": false,
        "operations": ["register", "retrieve", "update"]
      }
    ]
  },
  "assets": [],
  "modules": []
}
```

## 10. La API documentada del producto

Publicar la API documentada es una de las capacidades que la plantilla trae fijas, de modo que todo producto derivado la sirve desde su primer commit sin que nadie escriba el documento ni instale nada.

El producto expone dos rutas. `GET /openapi.json` sirve el documento bajo el estándar OpenAPI, que es lo que consume un generador de clientes o una colección de pruebas, y `GET /docs` lo muestra como página navegable, donde se leen las operaciones, sus cuerpos y sus respuestas. RF-04 pide exactamente eso, disponible sin configuración adicional.

**Dónde vive en el producto.**

| Archivo | Qué hace |
| :-- | :-- |
| `src/infrastructure/http/openapi.ts` | El documento, escrito al derivar con las operaciones del producto |
| `src/platform/http/openapi.port.ts` | El puerto por el que el controlador recibe ese documento |
| `src/platform/http/endpoints/openapi.controller.ts` | Responde `GET /openapi.json`, con el nombre y la versión que el puerto de configuración entrega |
| `src/platform/http/endpoints/api-docs.controller.ts` | Responde `GET /docs` con el visor y sus dos archivos |

![][cap1]

*Captura: `GET /docs` de un producto de crédito al consumo que realiza tres capacidades del estándar, con sus operaciones agrupadas por el control record de cada una.*

**Cómo se construye el documento.** El riesgo de toda documentación de API es que diga una cosa y el código haga otra. Para evitarlo, cada parte del documento se arma leyendo la pieza del producto que de verdad la decide, en lugar de escribirse aparte.

| Parte del documento | De qué pieza del producto sale | Qué se evita |
| :-- | :-- | :-- |
| El cuerpo de cada operación | El esquema con que el servicio valida lo que recibe | Que el documento ofrezca un campo que el servicio rechaza |
| La respuesta de cada operación | El esquema con que el servicio arma lo que devuelve | Escribir la respuesta dos veces y que las dos versiones se separen |
| Las rutas, los métodos y los códigos de estado | Las operaciones con que el producto se derivó, las mismas que escribieron el controlador | Que una ruta exista en el controlador y falte en el documento |
| El título y la versión | La configuración del producto | Que dos despliegues del mismo producto se vean iguales |
| Los endpoints de salud | La plantilla, que los escribe en todo producto | Que quien lee el documento no sepa cómo comprobar el servicio |

**Qué pasa cuando el producto crece.** Un producto nace con las operaciones de su base y el equipo le agrega las suyas.

Los campos se actualizan solos. Agregar o cambiar un campo de un esquema de entrada o de salida aparece en el documento sin tocar nada más, porque el documento convierte ese esquema cada vez que se sirve. Lo mismo vale para el nombre y la versión del producto, que los lee de la configuración.

Un endpoint nuevo se agrega a mano. Cuando el equipo escribe una operación propia en el controlador, su ruta se declara también en `src/infrastructure/http/openapi.ts`, con su método y sus respuestas, y recién ahí aparece en la página.

La diferencia tiene una razón. Los esquemas los edita el equipo todos los días, así que el documento los lee en ejecución; las rutas las fijó la selección de operaciones al derivar y quedaron escritas como literal, que es lo que permite saber qué expone el producto leyendo el archivo sin ejecutarlo.

## 11. El entorno de trabajo que el producto hereda

Un producto derivado no son archivos sueltos con una forma acordada. Llega con el entorno de trabajo armado, de modo que el equipo clona, instala y ya puede escribir código, correr sus pruebas y comprobar que el proyecto está sano.

**Las herramientas, elegidas una sola vez para toda la familia.**

| Herramienta | Qué resuelve en el producto |
| :---- | :---- |
| Jest con `ts-jest` | Corre las pruebas sobre TypeScript, sin compilar aparte |
| TypeScript | El lenguaje y la comprobación de tipos del proyecto entero |
| ESLint con `eslint-plugin-boundaries` | El análisis estático, con la regla de dependencia entre capas |
| Prettier | El formato, con su configuración incluida en el producto |
| Zod | El esquema con que se valida la configuración y lo que entra y sale por HTTP |
| NestJS | El framework del adaptador de entrada, en la versión estable vigente |

**Los comandos que el producto trae.** El equipo no los escribe, los ejecuta.

| Comando | Qué hace |
| :---- | :---- |
| `npm start` · `npm run start:dev` | Arranca el servicio, en el segundo caso recargando al guardar |
| `npm test` · `npm run test:cov` | Corre las pruebas, en el segundo caso con cobertura |
| `npm run lint` | Analiza `src` sin admitir advertencias |
| `npm run typecheck` | Comprueba los tipos del proyecto entero, pruebas incluidas |
| `npm run build` | Compila a `dist` |
| `npm run format` | Aplica el formato a `src` |
| `npm run verify` | Encadena lint, tipos, pruebas y compilación |

**`verify` es el comando que dice si el producto está sano**, y es el mismo que la línea usa en sus propias puertas. Los tipos son un paso aparte de la compilación porque se comprueban sobre el proyecto entero, mientras que la compilación corre con una configuración que deja `test/` fuera; sin ese paso, un error de tipos en una prueba pasaba sin que nadie lo viera.

**Las pruebas vienen escritas.** El producto nace con **diecisiete** archivos de prueba que espejan a `src/`, entre ellos el ida y vuelta por HTTP de una operación de la base, de modo que el equipo tiene un ejemplo de cada clase de prueba antes de escribir la primera suya.

**El rango de Node del producto es `>=24.9.0`**, y lo pide un solo script suyo, que es el de las pruebas, porque el ejecutor alcanza los paquetes del framework por el `require(esm)` nativo. La herramienta que deriva el producto corre desde Node 22, y el producto de la plantilla de funciones declara 22 porque sus dependencias se resuelven como CommonJS.

[cap1]: <../Insumos/Evidencias/MG-02_cap1_api_documentada.png>

[image1]: <../Insumos/Diagramas/MG-02_fig1_estructura_de_una_plantilla.svg>
[image2]: <../Insumos/Diagramas/MG-02_fig2_estructura_del_contrato.svg>
[image3]: <../Insumos/Diagramas/MG-02_fig3_el_contrato_en_el_centro.svg>
