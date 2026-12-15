# Plantillas y contratos de la línea

## 1. Qué es una plantilla

Una plantilla es el activo que lleva los archivos de los que se hace un producto entero, y que decide su modelo de ejecución.

Es un paquete publicado en el catálogo, del mismo rango que una capacidad reutilizable, y se describe a sí misma en un manifiesto que viaja dentro del paquete.

**Qué declara de sí misma.** 

| Declaración | Qué dice |
| :-- | :-- |
| Qué deriva | Su identificador y una descripción de lo que produce |
| Qué características realiza | Los nombres del modelo de características que su producto cumple |
| Qué contrato necesita | El paquete de contratos, con su versión exacta |
| La forma del producto que produce | Su identificador y su versión, con puntos de inserción, puertos y ranuras |
| El catálogo de sus archivos | Cada archivo del producto, con su clase |

**Cómo está estructurado su paquete.** Toda plantilla vive bajo `packages/templates/`, una carpeta cada una.

```
packages/templates/<plantilla>/
  bsl-template.json            el manifiesto de la plantilla
  bsl-template.schema.json     el esquema que lo hace exigible
  template/                    los archivos que se copian sin modificación
  templates/                   los archivos con marcadores, que se completan al derivar
  scripts/                     la verificación del paquete
  package.json · README.md     identidad y documentación del paquete
```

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
    "version": "0.3.0"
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

La plantilla hexagonal lo materializa en `nestjs-hexagonal@4`, con ocho puntos de inserción y dos puertos reemplazables.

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

Un puerto que opera sobre datos del dominio de un producto se declara genérico, y el producto aporta el tipo. Así el contrato declara la forma de la operación sin conocer el dominio de ningún producto.

El contrato permanece instalado mientras el producto corre, porque cada puerto exporta un símbolo con el que el contenedor de dependencias lo identifica, y un símbolo existe en ejecución. Aun así no agrega nada al producto, porque lo que contiene son declaraciones de tipo y esos símbolos, sin código que ejecutar y sin dependencias propias.

![][image2]

**Las dos clases de puerto.** El criterio que las separa es la firma y no el uso. Un puerto es de dominio si su firma menciona conceptos del dominio del producto, y técnico si es expresable sin conocerlo.

| Clase | Ejemplos | Quién lo declara | Quién lo implementa |
| :---- | :---- | :---- | :---- |
| Puerto de dominio | Repositorio de un agregado, publicador de eventos de dominio | El producto, en su capa de dominio | El producto |
| Puerto técnico | Registro de eventos, configuración, cifrado, persistencia, telemetría | El contract package | Una capacidad reutilizable, o el propio producto |

De ahí se sigue que ninguna capacidad reutilizable puede declarar un puerto de dominio, porque un repositorio expresa intención de negocio en el lenguaje del producto. Sí puede proponer un puerto técnico nuevo en el contrato, para que el contrato no sea un cuello de botella del catálogo.

**Los cinco puertos de la versión inicial.** Entran los que permiten que la plantilla opere y que el mecanismo quede ejercitado de extremo a extremo, porque anticipar puertos que nadie implementa produciría declaraciones sin realización.

| Puerto | Qué declara | Por qué entra |
| :---- | :---- | :---- |
| `LoggerPort` | Registro de eventos de aplicación | Todo producto lo usa desde su arranque |
| `ConfigPort<TConfig>` | Acceso a la configuración externalizada | RNF-05 exige que los valores residan fuera del código |
| `EventPublisherPort` | Publicación de eventos de dominio | Lo realizan las dos plantillas, en todo producto que derivan |
| `DatabasePort` | Conexión y ejecución de sentencias en una transacción | Lo implementa la capacidad de persistencia |
| `TelemetryPort` | Entrega de entradas, spans y mediciones a un colector | Lo implementa la capacidad de observabilidad |

*Archivo: `src/logging/logger.port.ts`*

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

Cada puerto exporta un símbolo junto a su interfaz, porque la interfaz desaparece al compilar y el contenedor de dependencias necesita un identificador que exista en ejecución.

**Los dos últimos puertos no los satisface ningún adaptador de la plantilla.** Lo que el marco prohíbe es que un producto declare un puerto de **dominio** sin realización, y un puerto técnico cuya capacidad vive en el catálogo es otra cosa.

El producto los declara ausentes y los inyecta opcionales donde reporta, de modo que responde igual sin ellos. La alternativa sería peor, porque un adaptador que no hace nada quedaría ligado en el módulo global y la capacidad del catálogo tendría que reemplazarlo.

## 6. Las capas de la plantilla y el análisis estático

La plantilla de referencia materializa la estructura canónica del doc 1 y es un proyecto ejecutable, que se clona, se instala y arranca por sí mismo. Esa condición la convierte en verificación del marco, porque si no arranca o exige editar algo a mano, el problema está en el marco y aparece cuando corregirlo todavía es barato.

| Capa | Qué contiene | De qué puede depender |
| :---- | :---- | :---- |
| `domain` | Entidades, objetos de valor, eventos y contratos de repositorio | De sí misma y del artefacto de contratos |
| `application` | Casos de uso que orquestan el dominio | De sí misma y del dominio |
| `infrastructure` | Adaptadores de entrada y de salida | De todas las anteriores y de la configuración |
| `config` | Lectura y validación de la configuración externalizada | De sí misma |

`app.module.ts`, `platform.module.ts` y `main.ts` son el punto de composición y quedan fuera de la restricción, porque su función es unir las capas.

![][image1]

**Cómo se hace cumplir.** Con `eslint-plugin-boundaries`, dentro del analizador que el contexto ya usa. La configuración declara un tipo por capa, una regla por dirección permitida, la prohibición de que `domain` y `application` importen el framework, y `boundaries/no-unknown-files` en error, porque un archivo que no coincide con ningún patrón quedaría sin examinar.

**Por qué dentro del analizador y no como paso aparte.** Una herramienta dedicada detecta además ciclos, pero reporta al ejecutar un comando. La regla sirve cuando corrige en el momento en que se está por romper, y el analizador ya está en todos los proyectos del contexto, así que verifica desde el primer minuto sin configurar nada.

Los mensajes nombran la salida correcta, porque un error que dice qué hacer convierte al analizador en el canal por el que el marco se enseña. La misma configuración lleva las reglas de TSDoc del estándar de documentación, de modo que una sola pasada verifica las capas y la documentación.

**Límite asumido.** No detecta ciclos de importación. Entre capas son imposibles por construcción, y el ciclo posible es entre archivos de una misma capa, que es un problema de diseño de quien escribe.

## 7. El agregado de referencia

Para ser un proyecto ejecutable la plantilla necesita un agregado, y se adopta **Party Reference Data Directory**, con el agregado `PartyReference` y dos operaciones, `initiate` y `retrieve`.

**Por qué un Service Domain real.** El activo demuestra que la cadena del estándar se materializa, con el metadato registrado, el agregado derivado del control record y las operaciones convertidas en casos de uso y rutas. Uno inventado rompería esa demostración en el artefacto que debe darla.

**Por qué este.** Es el más genérico del espacio de selección, gestiona datos de referencia de una parte y sus operaciones son las canónicas, así que nadie lo tomará por una plantilla de depósitos o de préstamos.

**Qué ocurre con él al derivar.** Nada de este agregado llega al producto, porque el mecanismo sustituye el agregado de referencia por el que la entrada resuelta declara. Un producto de `TermDeposit` contiene `term-deposit.entity.ts` y sus casos de uso, sin rastro de `PartyReference`.

**Cómo se declara que es referencia.** El campo `kind` del registro lo identifica como plantilla y no como producto, y el README lo declara en su primera línea.

**Qué fija cada pieza.** La entidad se crea solo por su fábrica estática, que valida los invariantes, de modo que una entidad inválida no puede existir. El puerto de repositorio vive en el dominio y declara un método por operación. El caso de uso recibe sus puertos por constructor, sin decoradores del framework. El orden de efectos es crear, persistir, publicar el evento y registrar el log.

## 8. Configuración externalizada

RNF-05 exige que ningún valor susceptible de cambiar entre entornos resida en el código, y se resuelve con un punto central de configuración, leído y validado una sola vez al arrancar.

**Por qué un módulo propio y no el del framework.** Con el mecanismo del framework, el código que consulta la configuración dependería de él, y esa dependencia alcanzaría capas donde la regla la prohíbe. El módulo propio mantiene la declaración de variables en un solo lugar y deja el framework confinado a la infraestructura.

**Qué aporta la validación.** Sin ella, una variable ausente produce un fallo tardío en la primera operación que la necesite; con ella, el proceso no arranca y nombra la variable y el problema. El esquema además convierte los tipos, así que el puerto devuelve el puerto de escucha como número.

El adaptador es la única pieza que conoce el módulo central, y las capas de dominio y aplicación consultan el puerto sin saber de dónde viene el valor. El archivo de ejemplo declara los nombres de las variables sin sus valores, de modo que dice qué hay que definir antes de arrancar.

`SERVICE_NAME` toma por defecto el nombre del paquete, que es lo que permite que un producto derivado arranque sin completar nada.

## 9. Adaptadores iniciales

Un producto válido no puede declarar un puerto de dominio sin adaptador, y la condición de llegada de la fase exige que arranque sin edición previa. La plantilla provee entonces los adaptadores de todo puerto de dominio y de los puertos técnicos que no dependen de la organización.

| Puerto | Adaptador de la plantilla | Qué lo sustituye |
| :---- | :---- | :---- |
| `LoggerPort` | Registro por salida estándar | Nada, el asiento es del producto |
| `ConfigPort` | Lectura del entorno de ejecución | Nada, es infraestructura propia del producto |
| `EventPublisherPort` | Publicación en proceso | Una capacidad de mensajería del catálogo |
| `DatabasePort` | Ninguno | La capacidad de persistencia del catálogo |
| `TelemetryPort` | Ninguno | La capacidad de observabilidad del catálogo |
| Repositorio del agregado | Implementación en memoria | El adaptador que el equipo escribe sobre `DatabasePort` |

El adaptador en memoria es provisional por diseño y lo declara en su encabezado, nombrando qué lo sustituye. Permite arrancar sin base de datos y tiene reemplazo previsto.

El logger, en cambio, no lo sustituye una capacidad del catálogo. El asiento del log es del producto, y una capacidad que reemplazara el adaptador tendría que reimplementar el formato y la redacción, de modo que el día que una de las dos cambiara, lo escrito y lo exportado dirían cosas distintas.

**La superficie que el controlador abre.** Una operación de la base produce su método en el controlador con su ruta, cuya raíz es el agregado en plural y en kebab-case, y el término de acción vive en el método HTTP y en el documento de la API.

| Operación | Ruta |
| :---- | :---- |
| `Initiate`, `Register`, `Evaluate` | `POST /term-deposits` |
| `Update` | `PATCH /term-deposits/:id` |
| `Retrieve` | `GET /term-deposits/:id` |
| `Control` | `POST /term-deposits/:id/control` |
| `Execute` | `POST /term-deposits/:id/execute` |

El parámetro del control record se llama `:id`, porque la estructura y los términos son del estándar y el nombre del parámetro es local al producto.

De los diecisiete términos que el estándar normaliza, la línea escribe **siete**. `Initiate`, `Register` y `Evaluate` crean el agregado, y `Update`, `Retrieve`, `Execute` y `Control` actúan sobre uno que existe. La validación de los artefactos exige que una base nombre términos de esos siete, declare exactamente una creación y lea el agregado de vuelta.

**Sondas de salud.** La plantilla incorpora un adaptador de entrada que no realiza ningún puerto, que es el controlador montado en `health`. `GET /health/live` responde mientras el proceso vive y `GET /health/ready` mientras el producto puede atender, y confundirlas en una sola convierte una dependencia caída en un ciclo de reinicios.

Ninguna de las dos respuestas lleva variables de entorno, versiones, direcciones internas ni trazas de error, porque una sonda es alcanzable antes de que se pida credencial alguna. La lista de comprobaciones de disponibilidad nace vacía y el lugar donde una capacidad reutilizable registra la suya queda marcado en el archivo.

**Una entrada de log por request, y todo fallo en un solo lugar.** El contexto de la request se abre en un middleware y no en el interceptor, porque un interceptor corre después de los guards y una request rechazada por un guard quedaría sin nombre. El interceptor escribe el asiento cuando el servicio respondió, y un filtro registrado para toda ruta lo escribe cuando falló, incluida una ruta que el servicio no tiene.

Al llamador el filtro le responde siempre la misma forma, con estado, razón, una línea de mensaje, la lista de problemas cuando lo que está mal es el request, y el identificador para que pueda citarlo; un `5xx` responde una línea genérica, porque el mensaje de un error interno nombra tablas y hosts. Al log le escribe lo contrario, con un `4xx` como `warn` nombrando campo y regla, y un `5xx` como `error` con el `code`, el stack y la cadena de causas.

**El cuerpo no se registra, ni cuando falla.** Lo que se registra es qué campo y qué regla, nunca el valor, y tampoco la dirección del llamador, que es dato personal. Las rutas bajo `health` se escriben en `debug`, de modo que al nivel con que corre un servicio desplegado no se ve ninguna.

**Qué dice cada asiento.** De qué despliegue viene, con `service`, `serviceVersion`, `environment`, `host`, `pid` y el número de severidad del modelo de datos de logs de OpenTelemetry. Lo que un operador consulta se iza al nivel superior en un conjunto cerrado, y lo que un caso de uso adjunta se queda en `context`, donde no puede chocar con un campo de la línea.

Lo adjuntado pasa por una redacción por nombre de clave y queda acotado en profundidad, en largo y en cantidad, porque `LogContext` es abierto por diseño. La clave no alcanza para distinguir dato de negocio, así que de no adjuntarlo responde quien escribe la entrada.

**Dos formas del asiento, una por entorno.** `LOG_FORMAT` resuelve a `json`, una línea por evento para un colector, o a `pretty`, en columnas para quien desarrolla. Su valor por defecto es `auto`, que da `pretty` solo mientras el entorno sea de desarrollo y la salida sea un terminal.

**El framework también escribe por el puerto.** NestJS registra lo que carga y las rutas que monta con su propio formato, lo que dejaría dos idiomas en el mismo flujo. Un adaptador implementa su interfaz de registro y delega en el puerto.

**La traza del estándar.** El producto lee `traceparent` del estándar W3C Trace Context cuando llega, abre la traza cuando no, siempre acuña su propio span y devuelve un `traceparent` que lo nombra, que es lo que permite leer este log junto al del servicio que lo llamó. El span de un `4xx` no declara que el servicio falló.

**El ciclo de vida del proceso.** El servicio dice qué es al arrancar, dice que le pidieron parar y dice por qué se muere ante una excepción o un rechazo sin manejar. Sin esa última entrada, una caída y un reinicio ordenado se leen igual en un stream.

**Límite asumido.** No hay métricas ni exportación de señales, que son propias de una capacidad transversal del catálogo. Lo que el producto hace es reportar en los tres lugares donde produce telemetría, con el puerto inyectado opcional, y lo que `LOG_LEVEL` descartó tampoco se exporta.

## 10. Punto de composición

El punto de composición es el único lugar que conoce todas las capas a la vez, y son dos archivos. `platform.module.ts` asocia los puertos técnicos de la línea, que son los mismos en todo producto, y `app.module.ts` asocia lo que este producto decidió sobre su dominio y registra las capacidades que se incorporen.

**Por qué fábricas y no proveedores de clase.** Un caso de uso no puede llevar anotaciones del framework, porque la capa de aplicación tiene prohibido depender de él. El punto de composición los construye con una fábrica, pasando los puertos ya resueltos; los adaptadores, que son infraestructura, sí se asocian por clase.

**El módulo de plataforma es global**, porque sin eso una capacidad del catálogo no alcanza el puerto de configuración ni el de registro, ya que el contenedor resuelve dentro del módulo que pide.

**El arranque informa dónde escucha y retiene lo escrito antes.** `main.ts` escribe la dirección en la que responde por el puerto de registro y no por la salida estándar, porque el activo no puede exigir puertos a los productos y saltárselos en su propio arranque. La aplicación retiene las entradas que el framework escribe antes de que el contenedor exista, y las vuelca por el puerto en cuanto el adaptador existe.

**El interceptor y el filtro se registran acá**, como proveedores de ámbito de aplicación, que es lo que permite que la inyección les entregue el puerto de registro.

**Los puntos de inserción existen desde la derivación**, porque un punto agregado después obligaría a modificar todos los productos ya derivados.

## 11. Registro de versiones del producto

RF-12 exige que el producto declare qué activos incorpora y en qué versión. El archivo reside en la raíz, la plantilla lo lleva y la derivación lo rellena, y se define acá porque es contenido del producto.

Su formato se fija completo desde el principio, incluidas las secciones que la Fase 3 utiliza, porque un cambio posterior invalidaría los productos ya derivados.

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

El registro de un producto derivado lleva los mismos campos con `kind: "product"`, más los tres que solo tienen sentido después de derivar, que son la forma, la entrada con que se derivó y los activos que incorporó.

El bloque `domain` nombra el bounded context en `productCapability` y lleva en `realises` una entrada por capacidad realizada. Un contexto puede alcanzar grupos distintos, así que el área y el grupo de arriba son los de la primera y cada entrada registra los suyos.

| Campo | Para qué existe |
| :---- | :---- |
| `kind` | Distingue la plantilla del producto; impide tomar el activo por un producto |
| `domain` | Metadato de dominio exigido por el marco |
| `aggregate` | Nombre del agregado raíz, que es el vocabulario del producto y puede diferir del que la capacidad sugiere |
| `shape` | La forma del producto, copiada del manifiesto de la plantilla |
| `derivation` | Con qué se derivó: las operaciones elegidas y lo que cada una hace |
| `assets` | Qué activos y versiones incorporó el producto y cuándo |
| `modules` | Cada capacidad reutilizable incorporada, su versión y su cableado. Lo escribe la Fase 3 |

El formato es **aditivo** y `schemaVersion` no sube. Lo que cambió es cómo se compara esa versión, que pasa a ser **por versión mayor y no por igualdad exacta**, en los tres lectores que la hacen. Una mayor distinta significa que el archivo dice algo distinto, y una menor posterior significa que dice más, y más se lee.

El arreglo `modules` se declara vacío desde el principio, que es lo que permitió que la Fase 3 escribiera en él sin cambiar el formato.

## 12. Documentación OpenAPI del producto

RF-04 pide que el producto genere su documentación de API bajo el estándar OpenAPI, disponible sin configuración adicional y reflejando sus endpoints. Se resuelve como **pieza de la plantilla, generada al derivar**.

| Opción | Veredicto |
| :-- | :-- |
| Capacidad del catálogo | Descartada, porque un activo genérico tendría que conocer las rutas y los tipos expuestos de cada producto |
| Pieza de la plantilla, generada al derivar | **Elegida** |
| Herramienta externa que lee el código del producto | Descartada, porque agrega un paso que alguien tiene que ejecutar |

Un documento de API describe la superficie de **entrada** del producto, y una capacidad reutilizable no aporta adaptadores de entrada. La consecuencia es que la documentación no depende de incorporar nada y que el catálogo no gana una entrada acoplada al dominio de cada producto.

**De dónde sale el documento.** El riesgo de toda documentación de API es que describa algo distinto de lo que el servicio hace, y acá se ataca por el origen, porque el documento se arma con los mismos esquemas que el servicio usa para aceptar y devolver datos.

| Parte del documento | De dónde sale | Qué garantiza |
| :-- | :-- | :-- |
| Esquema del cuerpo de una operación | El tipo expuesto de entrada, convertido en ejecución | Si el servicio rechaza un campo, el documento no lo ofrece |
| Esquema de la respuesta | El tipo expuesto de salida | Un campo agregado aparece sin escribirlo dos veces |
| Rutas, métodos y códigos de estado | La derivación, con las operaciones que escribieron el controlador | El documento y el controlador salen de la misma selección |
| Título y versión | La configuración del producto | Dos despliegues del mismo producto se distinguen |
| Sondas de estado | Fijas en todo producto de la línea | Quien lee el documento sabe cómo comprobar el servicio |

El tipo expuesto de salida se declara como esquema y no como tipo, porque un tipo de TypeScript no existe en ejecución y habría que escribir la respuesta por segunda vez. El esquema sirve para las dos cosas y el tipo se infiere de él.

**Los códigos de estado los deriva el término de acción**, igual que el controlador. Los tres que crean el agregado responden `201` y `400`; `Update`, `200`, `400` y `404`; `Retrieve`, `200` y `404`; `Execute` y `Control`, `200` y `404`.

**Lo que el documento lleva del estándar.** El grupo del control record, `CR - <control record>`, que es lo que permite leer el documento del producto contra el publicado, y el `operationId` con el término de acción **calificado por el agregado**, porque la especificación exige nombrar cada operación una sola vez y un producto realiza más de una capacidad. El `summary` lo deriva la línea del término y del agregado.

**La API como página.** El producto sirve `GET /docs`, que renderiza con el visor de OpenAPI el mismo documento que `/openapi.json` ya sirve, **cargado de la copia instalada con el producto y nunca de internet**. La dependencia es de desarrollo, así que no cambia lo que un servicio desplegado carga. `API_DOCS` decide si la ruta existe, con `auto` por defecto, que la deja prendida salvo en producción.

| Pieza | Clase | Qué hace |
| :-- | :-- | :-- |
| `openapi.controller.ts` | Copiada | Responde `GET /openapi.json` leyendo nombre y versión por el puerto de configuración |
| `api-docs.controller.ts` | Copiada | Responde `GET /docs` con el visor, en dos rutas explícitas |
| `openapi.ts` | Rendida por producto | El documento, con rutas literales y esquemas convertidos en ejecución |
| `SERVICE_VERSION`, `API_DOCS` | Copiadas al esquema de configuración | Versión publicada en el documento, y existencia de la página |

Las rutas se escriben como literal al derivar y los esquemas se convierten en ejecución, porque las rutas las fija la selección de operaciones y los esquemas los edita el equipo mientras desarrolla. El documento generado queda fuera del formateador del repositorio, para que no haya una diferencia permanente entre el activo y lo que la plantilla produce.

**Qué queda fuera, con su razón.** Los decoradores de documentación en el controlador, porque serían una segunda declaración de lo que el esquema ya dice. La documentación de los eventos de dominio, porque OpenAPI describe una API HTTP. Y las rutas que una capacidad reutilizable agregue, porque no aporta adaptadores de entrada.

**Límite declarado.** Una ruta agregada a mano al controlador aparece en el documento cuando se agrega también al archivo del documento. Las dos piezas salen de la misma derivación y a partir de ahí son código del producto, y el README lo dice con esas palabras.

## 13. Entorno de trabajo

El manifiesto del activo lleva nombre neutro y `private: true` para que no se publique por error, y la derivación lo reescribe con el nombre del producto, que sí es publicable por su equipo.

| Decisión | Contenido |
| :---- | :---- |
| Ejecutor de pruebas | Jest con `ts-jest`, el que el contexto ya utiliza, invocado con la bandera que habilita módulos ESM |
| Rango de Node | 24.9 o superior, que es lo que exige el ejecutor de pruebas para cargar los paquetes del framework. Es el piso de este producto y de un solo script suyo: la herramienta que lo deriva corre desde 22, y el producto de la plantilla de funciones declara 22 porque sus dependencias se cargan como CommonJS |
| Versión del framework | La estable vigente de NestJS, y la línea permanece en ese major |
| Resto del toolchain | TypeScript, ESLint, `eslint-plugin-boundaries`, Zod |
| Formato | Prettier, con configuración incluida en el activo |

**Criterio de versión.** La versión del framework que el activo adopta alcanza a todos los productos a la vez. El criterio conservador anterior mostró su costo cuando un aviso de severidad alta sobre una dependencia transitiva, sin arreglo dentro de la mayor anterior, dejó a la línea sin poder publicar.

Lo sustituyen dos reglas, que son adoptar la estable vigente y permanecer en ese major resolviendo dentro de él los avisos que aparezcan. Lo que controla el riesgo es que el activo supere su verificación completa con esa versión.

**Módulos de CommonJS sobre paquetes ESM.** El framework publica sus paquetes como ESM y el producto sigue siendo CommonJS, que es lo que su propia versión declara soportado. De ahí dos ajustes, que son invocar el binario de Jest con la bandera experimental y resolver los módulos con el modo que admite esa importación emitiendo CommonJS.

La alternativa descartada era fijar el ejecutor de pruebas en una versión anterior, que no carga los paquetes del framework.

**Fuera del activo.** La contenedorización y la integración continua son infraestructura de despliegue, excluida del alcance del marco, y su forma depende de la plataforma de cada equipo. Queda declarado para que la ausencia no se lea como omisión.

**El comando `verify`** reúne las cuatro comprobaciones que el producto debe superar, que son análisis estático, tipos, pruebas y compilación.

Los tipos son un paso propio porque se comprueban sobre el proyecto entero, `test/` incluido, mientras la compilación corre con la configuración de build, que deja las pruebas fuera. El caso aparece al incorporar una capacidad reutilizable, que agrega una variable al esquema de configuración, y por eso un doble de la configuración declara las variables que su prueba lee.

## 14. Frontera entre lo empaquetado y lo generado

*Todo lo que es implementación va en el paquete. Todo lo que es cableado o configuración específica del producto se genera.*

| Elemento | Al derivar |
| :---- | :---- |
| Entorno de trabajo: analizador, pruebas, formato, TypeScript | Viaja tal cual |
| Módulo central de configuración y su esquema | Viaja tal cual |
| Adaptadores técnicos: registro, configuración, eventos | Viajan tal cual |
| Sondas de salud, registro de requests, filtro de errores y arranque | Viajan tal cual: no dependen del agregado |
| Controlador del documento OpenAPI y de la página | Viajan tal cual |
| Punto de composición | Se rinde: depende de las operaciones, del repositorio y de si hay eventos |
| Capa de dominio y de aplicación | Se reescriben según el agregado y las operaciones de la entrada resuelta |
| Adaptador de entrada, tipos expuestos y documento OpenAPI | Se reescriben según las operaciones |
| Adaptador de persistencia en memoria | Se reescribe con el nombre del agregado |
| `package.json`, `project.json`, `README.md` | Se reescriben con los valores de identidad |
| Archivo de ejemplo del entorno | Viaja tal cual |
| Configuración del registro de paquetes | Se reescribe con la dirección del feed |

**Empaquetado.** Los contenidos del activo viven bajo `template/` dentro del paquete publicado, separados del manifiesto. Los archivos cuyo nombre el gestor de paquetes altera al empacar se almacenan con el nombre neutralizado, como `gitignore`, `env.example` y `npmrc`, y se restituyen al derivar.

## 15. Qué verifica el paquete de una plantilla

| Comprobación | Qué atrapa |
| :-- | :-- |
| El manifiesto contra su esquema | Un campo mal escrito, un tipo equivocado, una entrada sin su origen o su destino |
| Cada archivo copiado o reescrito existe | Un archivo que el catálogo nombra y el paquete no trae |
| Cada plantilla renderizada existe | Lo mismo, del lado de la carpeta de plantillas |
| Ninguna plantilla del paquete queda sin usar | Una plantilla huérfana, que es el síntoma de un colapso de familia a medias |
| La verificación del activo aislado | Que el activo es un proyecto que se sostiene solo, instalado desde tarballs como lo recibe un producto |
| La prueba de igualdad con el activo | Que el activo es exactamente la salida de las plantillas, archivo por archivo |
| `prepublishOnly` | Que el rango de contrato que declara lo sirva el feed |
| `npm pack --dry-run` | Que el manifiesto y las plantillas viajen en el tarball. Está acá porque falló: el `files` no listaba el manifiesto, el tarball salía sin él, y ninguna prueba lo habría encontrado porque todas corren contra el directorio del repositorio |

**La prueba de igualdad y lo que cuesta.** La plantilla hexagonal trae un producto de referencia, así que el activo y las plantillas describen el mismo código y pueden divergir sin que nadie lo note. El mecanismo que lo impide es rendir las plantillas con la entrada del agregado de referencia y comparar el resultado con los archivos del activo, byte a byte.

Con eso el activo pasa a ser **exactamente** lo que la herramienta genera, verificado en cada ejecución de `verify`, y deja de editarse a mano, porque se cambia la plantilla y el activo se ajusta a lo que ella produce.

**Y la forma recomendada es no traer producto de referencia.** La plantilla hexagonal trae el suyo por historia y lo paga con esa prueba. Una plantilla sin él tiene una sola fuente de su código, y su verificación deriva un producto y lo deja juzgarse a sí mismo.

[image1]: <../Insumos/Diagramas/MG-02_fig1_capas_y_dependencias.svg>
[image2]: <../Insumos/Diagramas/MG-02_fig2_contract_package.svg>
