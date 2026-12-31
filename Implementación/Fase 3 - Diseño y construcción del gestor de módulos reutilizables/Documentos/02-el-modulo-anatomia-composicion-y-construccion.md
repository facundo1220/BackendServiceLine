# El módulo: anatomía, reglas de composición y construcción

## 1. Qué es un módulo

Un módulo es un core asset que aporta a un producto de la familia la realización de una o más capacidades técnicas. Tres condiciones lo hacen válido, y cada una tiene su forma en el artefacto y quién la comprueba.

| Condición | Forma en el artefacto | Quién la comprueba |
| :-- | :-- | :-- |
| Implementa contrato | Aporta al menos un adaptador de un puerto técnico del contrato, y la forma de entrar a la raíz de composición de cada forma que sirve | El manifiesto declara qué puertos provee, y la operación comprueba que el producto no tenga ya un adaptador de ese puerto |
| Declara versión de contrato | Su manifiesto trae la versión mayor del contrato que implementa, y la entrada del catálogo repite ese número | La operación la compara con la que el producto declara en su registro |
| Mantiene el dominio fuera | El contrato es su única dependencia de la línea, y nombra conceptos técnicos | El análisis estático del módulo en su repositorio, y la revisión de su entrada del catálogo |

**Un módulo depende del contrato y de nada más de la línea.** Cuando necesita una capacidad de otro módulo, la declara como puerto en el contrato y el producto decide qué adaptador la satisface, de modo que la composición incorpora un módulo por vez y nunca resuelve un grafo.

**Un puerto de dominio es del producto.** Un repositorio expresa intención de negocio en el lenguaje del producto, así que proviene del producto y no de un activo genérico.

**La superficie de entrada del producto también es suya.** Un módulo aporta adaptadores de salida, y las sondas de estado son la excepción que el marco declara, que viaja en la plantilla.

## 2. Anatomía del paquete

Un módulo es un paquete publicado en el feed de la línea, con la forma del contrato, que compila a su directorio de salida, publica lo necesario y se verifica solo.

![][image4]

La forma canónica, que todo módulo de la línea tiene bajo `packages/modules/<capacidad>/`. Las dos primeras piezas lo describen, `src/` lleva la implementación que viaja compilada y `templates/` el código que la herramienta renderiza dentro del producto.

**Dentro de `src/` el reparto es el que hace legible a un módulo cualquiera.** `core/` lleva la capacidad escrita sobre las primitivas de la plataforma, `adapters/` el puerto cumplido sobre una tecnología concreta, y un archivo por forma con contenedor lleva el envoltorio que entra a su raíz de composición. Las dos primeras las lee un producto de cualquier forma, y el envoltorio es la única pieza que conoce una. Un módulo cuya capacidad es el adaptador entero, como la persistencia sobre el motor de la plataforma, no lleva `core/`. De ahí sale que servir una forma más cueste una entrada del manifiesto: la capacidad viaja y lo que se vuelve a escribir es la manera de llegar a la raíz.

![][image3]

La misma forma en el módulo de persistencia. El `index.ts` de `src/` expone la capacidad y sus tipos, y `adapters/` lleva un archivo por puerto provisto.

| Campo del manifiesto de paquete | Valor | Qué sostiene |
| :-- | :-- | :-- |
| `name` | El espacio de nombres de la línea más el identificador del catálogo | Quien lee el nombre sabe de qué entrada se trata |
| `peerDependencies` | El contrato y el framework | El módulo usa la copia del producto, porque dos copias del contrato producen dos símbolos y el adaptador queda sin resolver |
| `exports` | Dos puntos de entrada, la capacidad y el envoltorio de una forma con contenedor | El barril lo lee un producto de cualquier forma, y una forma sin contenedor no tiene el framework que el envoltorio importa |
| `files` | El compilado, el manifiesto y las plantillas | Lo que viaja al producto, con el código fuente fuera |
| `engines.node` | El mismo piso que la plantilla | Un módulo que exija más que el producto lo rompe al instalarse |

**Las plantillas de cableado son opcionales**, y de los dos módulos construidos solo uno las trae, porque un módulo puede aportar su capacidad sin escribir un archivo en el producto.

## 3. El manifiesto del módulo

Es la pieza que hace genérica a la operación. El módulo declara qué provee y qué cableado necesita, y la herramienta traduce esa declaración a cambios sobre el producto sin saber qué es la persistencia.

*Archivo: `packages/modules/persistence/bsl-module.json`*

```json
{
  "$schema": "../../../scripts/bsl-module.schema.json",
  "schemaVersion": "1.2",
  "id": "persistence",
  "package": "@bsl/persistence",
  // La versión mayor del contrato que implementa
  "contractVersion": 0,
  // La característica del modelo de la línea que construye
  "realises": ["reusable-capabilities"],
  "provides": ["DATABASE_PORT"],
  // Las formas de producto a las que sirve
  "serves": [
    {
      "shape": "nestjs-hexagonal",
      "version": 4
    }
  ],
  // Las dos líneas que el producto escribe en su punto de composición, una entrada por forma
  "composition": {
    "nestjs-hexagonal": {
      "import": "import { PersistenceModule } from '@bsl/persistence/nestjs';",
      "register": "PersistenceModule.register(),"
    }
  },
  // Lo que el producto agrega a su esquema de configuración
  "configuration": [
    {
      "name": "DATABASE_FILE",
      "schema": "z.string().min(1).default('./data/store.db')",
      "example": "./data/store.db",
      "comment": "File the relational store writes to. A relative path resolves from the working directory of the service."
    }
  ],
  // Los archivos que el módulo escribe en el producto, desde sus plantillas
  "scaffolds": [
    {
      "template": "templates/sql-repository.ts.tpl",
      "target": "{{repositoryAdapters}}/sql-{{aggregateKebab}}.repository.ts",
      "describe": "Repository adapter of the aggregate, written on the database port"
    }
  ],
  // Las regiones del producto que el módulo reemplaza, con el resto recortado
  "bindings": [
    {
      "region": "bsl:repository-binding",
      "path": "src/app.module.ts",
      "replace": "{ provide: {{aggregateUpperSnake}}_REPOSITORY, useClass: Sql{{aggregatePascal}}Repository },"
    }
  ]
}
```

| Nivel | Campos obligatorios |
| :---- | :---- |
| Raíz | `schemaVersion`, `id`, `package`, `contractVersion`, `provides`, `serves` y `composition`, con `realises` admitido |
| Una forma servida | `shape` y `version` |
| Una entrada de composición | `import` y `register`, bajo el identificador de la forma |
| Una variable de configuración | `name`, `schema`, `example` y `comment` |
| Un scaffold | `template`, `target` y `describe` |
| Un cableado | `region`, `path` y `replace` |

Un manifiesto que no los cumpla falla al verificar el paquete del módulo, antes de que nadie lo incorpore a un producto.

**`realises` nombra la característica del modelo que el módulo construye**, que es el mapeo entre el espacio del problema y el activo que lo implementa. Lo declara el activo porque publicar un módulo no toca el modelo, y la validación de artefactos exige que el nombre sea una característica que existe. Al leer es opcional, porque un módulo escrito contra otro modelo lo deja fuera.

**Las formas que sirve se declaran dos veces a propósito.** El manifiesto es el veredicto y la entrada del catálogo es la pista con que el comando que crea un producto ofrece las capacidades que sirven a la forma que va a derivar, porque responderlo desde los manifiestos exigiría descargar cada módulo para dibujar una lista. La validación compara las dos declaraciones y falla si difieren.

**El esquema es uno solo para los seis módulos**, en `scripts/` del repositorio, y cada módulo lo apunta desde su manifiesto para que el editor ayude mientras se escribe. Lo comparte por la razón que ya valía para las plantillas: un esquema del que cada módulo lleva su copia es un esquema que se desvía, porque el día que uno gana una regla los demás siguen pasando sin ella. En ejecución decide la comprobación que la herramienta hace campo por campo, con mensajes que nombran lo que falta y dan un ejemplo, porque un esquema responde que algo no es válido y quien escribe un módulo necesita saber qué campo y cómo.

**El validador comparte la misma suerte.** `scripts/validate-module-manifest.mjs` comprueba lo que el esquema no puede decir: que el paquete del manifiesto sea aquel en que viaja, que el identificador sea el sufijo del paquete y el nombre de su carpeta, que la versión mayor del contrato corresponda al intervalo que el paquete declara, que cada token de `provides` exista en el contrato, que cada plantilla declarada esté en el paquete y ninguna sobre, y que las formas servidas y las entradas de composición sean la misma lista por los dos lados. El `verify` de cada módulo lo invoca antes de su lint.

**El manifiesto viaja dentro del paquete y no en el catálogo**, porque el cableado es parte del activo y cambia con él. En el catálogo, incorporar una versión nueva exigiría cambiar dos repositorios de forma coordinada, y una desincronización dejaría a la herramienta aplicando el cableado de otra versión.

**La gramática del manifiesto es la sustitución de nombres**, y las admitidas son las que el apartado de puntos de inserción enumera. Un manifiesto capaz de ejecutar lógica sería código del módulo corriendo dentro de la herramienta, y la herramienta dejaría de poder prever qué va a cambiar.

**La composición se declara por forma, y una entrada sola se lee como la de la única forma servida.** Un módulo que sirve dos formas declara cómo entra a la raíz de cada una, porque una forma con contenedor registra el envoltorio y una que compone por construcción directa construye el adaptador. La incorporación busca la entrada de la forma del producto y rechaza nombrándola cuando el módulo no la trae.

**Tres cláusulas de lectura tienen fecha de retiro.** El nombre anterior de la sección de composición se lee como alias de la actual, un manifiesto que no declara a qué formas sirve se lee como si sirviera a la forma hexagonal, y una composición escrita como una entrada sola se lee como la de la forma que el manifiesto sirve. Las tres se retiran en `1.0.0`.

## 4. Frontera entre lo empaquetado y lo generado

Lo que es implementación viaja en el paquete, y lo que es cableado o configuración del producto se genera.

| Pieza | Dónde vive | Por qué |
| :-- | :-- | :-- |
| Adaptadores del puerto técnico | Paquete | Es implementación, y actualizarla deja el producto intacto |
| El módulo del framework y su registro | Paquete | Decide cómo se construyen sus proveedores |
| La línea que registra el módulo | Producto | Es cableado, y nombra al módulo dentro del árbol del producto |
| La variable y su entrada del esquema | Producto | La configuración es del producto, y el módulo declara qué necesita |
| El adaptador del repositorio | Producto, desde una plantilla del módulo | Realiza un puerto de dominio, que es del producto |
| La dependencia en el manifiesto del producto | Producto | Es la declaración de consumo, bajo su control de versiones |
| La entrada del registro | Producto | Es la memoria de lo incorporado |

**El recorrido completo, de un paquete publicado a un producto compuesto.** El comando toma del paquete la declaración contra la que corren las nueve reglas, la dependencia que el plan escribe y la plantilla que renderiza, y de ahí salen diez cambios repartidos entre la composición, el contexto, la configuración y la identidad del producto.

![][image1]

**El módulo aporta una plantilla y no una clase base.** La herencia entre un activo del catálogo y el código del producto crea un acoplamiento que ninguna de las dos partes controla entera, mientras que una plantilla renderizada produce código que desde ese momento es del equipo, que puede editarlo sin pedir permiso porque la herramienta guarda su huella.

## 5. Los puntos de inserción y las sustituciones del cableado

Un producto derivado trae marcas en los archivos que el cableado toca, escritas por la derivación, así que las tiene desde su primer commit. Son los ocho que la forma del producto declara, con su clase, su rol y su estilo de comentario en el doc 2 §4 de la Fase 2. De esos ocho, el de registrar un módulo es el que existía al cerrar la Fase 2, y los otros siete se agregaron a las plantillas.

**El import es una región y no una inserción.** Reemplazar la ligadura del repositorio deja sin uso el import del adaptador anterior, y el producto compuesto dejaría de pasar su propio análisis estático, así que el módulo reemplaza la región que contiene los dos.

**Una región delimitada reemplaza por marcas y no por texto.** Buscar la línea por su contenido obligaría a la herramienta a adivinar sobre código que el equipo pudo tocar, mientras que una región con marcas de apertura y cierre declara en el archivo qué parte es cableado generado y cuál es del equipo.

**Las sustituciones admitidas salen del registro del producto**, y son las mismas que la derivación resuelve. El nombre del agregado en sus seis formas, el nombre del producto, las ranuras de disposición que la forma declara y las palabras con que el agregado nombra su creación.

**Las palabras de la creación salen del registro porque las decidió la base de la capacidad.** El estándar inicia un depósito, registra una entrada de directorio y evalúa una suscripción, de modo que el registro del producto declara las operaciones con que se derivó y de ahí salen la fábrica que el adaptador llama, el campo del momento, la columna que lo almacena y la palabra de su prosa. Una capacidad declarada fuera del catálogo no tiene entrada que consultar, y el producto sí la tiene.

## 6. Las nueve reglas que la composición comprueba

Se comprueban antes de producir un solo cambio, de modo que un rechazo deja el producto exactamente como estaba.

| # | Regla | Qué dice el rechazo |
| :-- | :-- | :-- |
| 1 | El módulo sirve a la forma del producto | Nombra las dos formas. Va primero porque es la más general |
| 2 | El destino es un producto derivado y su registro lo declara | Nombra el archivo que buscó |
| 3 | El activo pedido está en el catálogo y es un módulo | Lista los módulos que el catálogo tiene |
| 4 | Su entrada está activa | Dice en qué estado está |
| 5 | El módulo todavía no está incorporado | Dice qué versión tiene el producto y cuál el catálogo, y nombra la actualización |
| 6 | Cada puerto que provee sigue sin adaptador en el producto | Nombra el puerto y el módulo que lo provee hoy |
| 7 | Su versión de contrato coincide con la del producto | Nombra las dos versiones y qué actualizar primero |
| 8 | Los puntos de inserción que el cableado necesita existen y los declara la forma | Nombra la marca y el archivo, y rechaza también la región que la forma no declara |
| 9 | Ningún archivo que el módulo genera existe ya en el producto | Nombra el archivo, porque lo que el equipo escribió se conserva |

**Una condición más es del producto**, y es que su registro declare el agregado, porque de ahí salen los nombres del cableado. Un producto derivado antes de que el registro lo guardara se rechaza diciéndolo.

**Y una más es del módulo**, y es que traiga la entrada de composición de la forma del producto. Un módulo que declara servir a una forma y no dice cómo entra a su raíz se rechaza nombrando esa forma, y el validador del manifiesto lo rechaza antes, al verificar el paquete.

**Las reglas 1, 6 y 7 las comprueba también la actualización.** Sin ellas, un cambio de versión podía mover un módulo a una versión construida contra otra mayor del contrato, o que cambió de forma, sin que nadie lo mirara.

**La composición rechaza en lugar de arreglar.** Cada regla describe un producto que la herramienta sabría componer solo suponiendo algo sobre código que no escribió, y suponer en código ajeno deja el daño para después, en un producto que ya nadie relaciona con el comando que lo tocó.

## 7. Qué queda registrado en el producto

El registro del producto reserva su arreglo de módulos desde la Fase 2, y una entrada tiene esta forma.

*Archivo: `project.json` de un producto que incorporó el módulo, fragmento*

```json
{
  "modules": [
    {
      "id": "persistence",
      "name": "@bsl/persistence",
      "version": "0.8.0",
      "contractVersion": 0,
      "provides": ["DATABASE_PORT"],
      "incorporatedAt": "2026-12-15T18:20:14.000Z",
      // Dónde quedó el cableado, para la actualización y la remoción
      "wiring": {
        "edits": [{ "path": "src/app.module.ts", "marker": "bsl:module-imports", "region": "bsl:module:persistence:module-imports" }],
        "regions": [{ "path": "src/app.module.ts", "region": "bsl:repository-binding" }],
        // La huella dice si el equipo editó el archivo generado
        "files": [{ "path": "src/contexts/party-reference/infrastructure/persistence/sql-party-reference.repository.ts", "digest": "sha256:4f1c0d8b…" }],
        "configuration": ["DATABASE_FILE"]
      }
    }
  ]
}
```

| Campo | Para qué sirve después |
| :-- | :-- |
| `version` y `contractVersion` | La consulta informa qué hay incorporado, y la comparación con el catálogo detecta lo desactualizado |
| `provides` | Comprueba la regla del adaptador único en la siguiente incorporación sin resolver de nuevo el módulo |
| `incorporatedAt` | Dice desde cuándo el producto tiene la capacidad |
| `wiring.edits` y `wiring.regions` | La actualización y la remoción saben dónde quedó el cableado |
| `wiring.files` con su huella | La actualización compara la huella antes de tocar un archivo generado, y lo conserva cuando el equipo lo editó |
| `wiring.configuration` | Enumera las variables que el producto necesita por causa del módulo |

**Se guarda la huella y no una copia.** Una copia duplicaría código del producto dentro de su propio registro y envejecería con cada edición, mientras que la huella responde la única pregunta que importa al actualizar, que es si el archivo sigue siendo el que la herramienta escribió.

## 8. El puerto técnico, y cómo crece el contrato

Un módulo nuevo normalmente necesita puertos que todavía no existen, y cada clase de cambio mueve la versión del contrato de una forma.

| Cambio en el contrato | Efecto en la versión | Por qué |
| :-- | :-- | :-- |
| Un submódulo con un puerto nuevo y su token | Menor | Nada de lo publicado cambia de forma |
| Un método opcional en un puerto existente | Menor | Las implementaciones existentes siguen siendo válidas |
| Una firma distinta, un método menos o un token renombrado | Mayor | Rompe toda implementación existente |

Los puertos de los seis módulos entraron como submódulo nuevo, que es la primera fila, y la versión que un módulo declara sigue siendo la mayor. El contrato declara nueve puertos y ninguna de las seis incorporaciones movió su versión mayor, que es la propiedad que la primera fila promete medida sobre seis casos.

| Puerto técnico | Módulo que lo realiza | Qué expresa |
| :-- | :-- | :-- |
| `DatabasePort` | `@bsl/persistence` | La conexión al almacén y la ejecución de sentencias dentro de una transacción |
| `TelemetryPort` | `@bsl/observability` | La entrega de lo que el producto observa de sí mismo |
| `CryptoPort` | `@bsl/crypto` | La protección de un valor con una clave y su lectura de vuelta |
| `TokenVerifierPort` | `@bsl/authentication` | La verificación del token que presenta quien llama |
| `NotificationPort` | `@bsl/notifications` | La entrega de un mensaje a una persona |
| `MessageBrokerPort` | `@bsl/messaging` | La salida de un mensaje hacia otro servicio de la organización |

**El puerto se nombra por lo que el producto necesita y no por la tecnología que lo cumple.** Un puerto llamado por su protocolo ataría el producto al protocolo, que es lo contrario de lo que el puerto existe para evitar: el producto pide proteger un valor o entregar un mensaje, y qué cifrado o qué servidor lo hace es decisión del adaptador y de la configuración.

**El rango de `0.x` cobra una republicación.** Un cambio menor del contrato conserva la compatibilidad, y en `0.x` un intervalo sobre `0.2.0` no acepta `0.3.0`, así que la plantilla y cada módulo se republican con el rango movido, sin un cambio de código.

*Archivo: `packages/contracts/src/persistence/database.port.ts` - el puerto, sin su TSDoc*

```ts
export type DatabaseValue = string | number | bigint | boolean | null | Uint8Array;

export interface DatabasePort {
  query<TRow>(statement: string, parameters?: readonly DatabaseValue[]): Promise<readonly TRow[]>;

  execute(statement: string, parameters?: readonly DatabaseValue[]): Promise<void>;

  withTransaction<TResult>(work: () => Promise<TResult>): Promise<TResult>;
}

export const DATABASE_PORT = Symbol('DatabasePort');
```

| Decisión del puerto | Por qué |
| :-- | :-- |
| Tres operaciones | Lectura, escritura y la unidad de trabajo, porque una cuarta sería infraestructura disfrazada de contrato |
| Los valores van aparte de la sentencia | Concatenar valores en una sentencia es como ocurre una inyección, y el puerto admite una sola forma |
| La fecha viaja como texto en ISO 8601 | Un tipo de fecha obligaría a cada motor a traducir su representación, que es trabajo del adaptador |
| La escritura devuelve nada | Ningún caso de uso de la línea cuenta filas afectadas hoy, y agregarlo después es un cambio menor |

**El reparto que esto respeta** pone el repositorio del agregado como puerto de dominio del producto, la conexión y la transacción como puertos técnicos del contrato, y el adaptador que los une del lado del equipo. Con eso el dominio del producto desconoce el motor.

Las dos implementaciones apuntan al contrato, y la raíz de composición es la única pieza del producto que nombra al módulo.

## 9. El módulo de persistencia construido

El adaptador usa el motor relacional que la plataforma de ejecución trae consigo, elegido entre cuatro opciones.

| Opción | Qué costaba | Veredicto |
| :-- | :-- | :-- |
| Motor embebido de la plataforma | Es una interfaz de la plataforma | **Elegida**, con cero dependencias de ejecución y verificable en la máquina de quien desarrolla |
| Driver nativo de un motor embebido | Compilación al instalar o binarios por plataforma, y superficie de suministro nueva | Descartada por el riesgo de suministro en un entorno regulado |
| Mapeo objeto-relacional | Impone un modelo de mapeo y una clase base que el producto extendería | Descartada por el marco, porque el módulo aporta capacidad técnica |
| Servidor relacional real | Infraestructura que levantar y un proveedor concreto | Descartada, porque la integración con infraestructura está fuera del alcance |

**Límite asumido.** La estabilidad del motor embebido la fija la plataforma, y si su interfaz cambia de forma el cambio queda contenido en el adaptador, sin alcanzar al puerto, al módulo ni a ningún producto.

**Tres piezas del adaptador tienen su razón.** El enlace de valores convierte los booleanos que el motor rechaza, y vive en el único lugar que conoce el motor; el almacén se abre la primera vez que se usa, de modo que un producto que no toca la base no crea el archivo, y el cierre lo llama el framework por el nombre del método; y una unidad de trabajo abierta dentro de otra se une a la que ya está abierta, porque ningún caso de uso de la línea necesita todavía puntos de guardado.

*Archivo: `packages/modules/persistence/src/persistence.module.ts` - el método de registro*

```ts
  static register(): DynamicModule {
    return {
      module: PersistenceModule,
      providers: [
        {
          provide: DATABASE_PORT,
          // La configuración se lee por el puerto del producto, no del entorno
          useFactory: (config: ConfigPort<PersistenceConfig>, logger: LoggerPort) =>
            new SqliteDatabaseAdapter(config.get('DATABASE_FILE'), logger),
          inject: [CONFIG_PORT, LOGGER_PORT]
        }
      ],
      exports: [DATABASE_PORT]
    };
  }
```

**El módulo lee su configuración por el puerto del producto**, de modo que su variable se valida junto con las del producto una sola vez al arrancar y el producto sigue siendo el dueño de su configuración. Para eso el producto expone sus puertos técnicos más allá de su módulo raíz, que es lo que hace el módulo global de la plantilla. El valor por defecto de la variable deja arrancar a un producto compuesto sin que nadie defina nada.

**El adaptador del repositorio llega como plantilla**, y lo que produce es código del producto desde que se escribe.

| Decisión de la plantilla | Por qué | Límite que deja |
| :-- | :-- | :-- |
| El esquema se crea en el primer uso | Un producto de la línea arranca con una tabla, y migrar una tabla es infraestructura sin trabajo | Un producto con datos que preservar adopta la herramienta de migración que elija |
| La tabla toma el nombre del agregado en singular | Un nombre singular no depende del límite de pluralización | Un equipo que prefiera plural renombra la tabla y la sentencia, que son suyas |
| La rehidratación usa la fábrica de inicio | La semilla no distingue crear de reconstruir, y agregar esa distinción sería modelar dominio desde el catálogo | Cuando el agregado gane invariantes, el equipo escribe su fábrica |
| Implementa los dos métodos del puerto | Un manifiesto sin condicionales no elige cuáles escribir, y una clase puede implementar más de los que declara | El producto que declara uno compila igual |

**El módulo reemplaza dos regiones de código y no una**, que son la que declara de dónde viene el adaptador y la que lo liga al puerto de dominio, porque reemplazar solo la ligadura deja sin uso el import anterior.

**Once pruebas, sin producto alrededor.** El almacén de las pruebas es el mismo adaptador sobre un archivo que vive lo que vive el proceso.

| Prueba | Qué fija |
| :-- | :-- |
| Del adaptador | Que una fila guardada se lee de vuelta, que un booleano se enlaza como el entero que el motor acepta, que una consulta sin coincidencias devuelve vacío, que un valor nunca se interpola en la sentencia —probado con uno que intenta cerrarla y borrar la tabla—, que lo confirmado en una unidad de trabajo queda, que lo escrito en una que falla se deshace, que una unidad dentro de otra se une a la abierta, y que la apertura del almacén se informa por el puerto de registro |
| Del manifiesto | Que declara el paquete en el que viaja, que su versión de contrato es la mayor que el paquete declara como peer, y que la entrada de composición escribe el subcamino del envoltorio. Lo demás lo comprueba el validador compartido |

**La prueba de la inyección de valores vive acá y no en el circuito**, porque es una propiedad del adaptador, que falla sola si deja de preparar la sentencia, sin levantar un producto.

## 10. Los módulos del catálogo

El módulo de la fase es el de persistencia, y el catálogo tiene seis. El segundo, `@bsl/observability`, construye la primera capacidad del orden de crecimiento y queda registrado acá porque es lo que prueba que esta forma sirve para un módulo de otra naturaleza.

| | `@bsl/persistence` | `@bsl/observability` |
| :-- | :-- | :-- |
| Capacidad | Persistencia relacional | Exportación de la telemetría |
| Puerto que provee | Uno que nada de la plantilla ligaba | Uno que nada liga **y al que el producto ya reporta** |
| Reparto | Módulo más adaptador del producto | Todo el módulo |
| Qué escribe en el producto | Un archivo, desde plantilla | Ninguno |
| Cableado | Dos regiones de código y una del README | Una región del README |
| Configuración | Una variable | Seis, con el nombre que el estándar les da |

![][image5]

La misma forma en el módulo de observabilidad. Donde el de persistencia tiene `templates/`, éste lleva su `core/` con tres archivos —el documento del protocolo, el muestreo y las series de medición—, y todos viajan compilados.

**Un módulo de otra naturaleza entró sin cambiar el núcleo, ni el esquema del manifiesto, ni la operación.** Los scaffolds y los cableados ya eran opcionales, y la herramienta sigue sin conocer un módulo por su nombre, de modo que lo único que creció fue el catálogo, con una entrada.

**Lo que el segundo exporta** son las entradas del log, el span de cada request y su duración, entregadas a un colector en el protocolo OpenTelemetry sobre HTTP y sin dependencias de ejecución, con el muestreo del estándar y una cola acotada. Raspar métricas desde fuera exigiría un adaptador de entrada, que es del producto.

**Construirlo dejó una regla nueva.** Un módulo recibe por constructor los puertos que consume, y el puerto al que el producto le reporta lo que ese módulo exporta queda fuera: el adaptador pedía el puerto de registro, cerró un ciclo con el logger del producto, y el contenedor lo resolvió dejando al logger sin puerto **en silencio**, con el producto arrancando, atendiendo y sin exportar nada. Queda entre los límites del doc 4 §7, con su prueba de regresión en la plantilla.

**Los cuatro que siguieron cierran cuatro capacidades del inventario**, y entran con la misma forma que los dos primeros.

| Módulo | Capacidad | Formas que sirve | Configuración |
| :-- | :-- | :-- | :-- |
| `@bsl/persistence` | Persistencia relacional | La hexagonal | Una variable |
| `@bsl/observability` | Exportación de la telemetría | La hexagonal | Seis variables |
| `@bsl/crypto` | Protección de un valor con una clave | Las dos | Una variable |
| `@bsl/authentication` | Verificación del token de quien llama | Las dos | Cuatro variables |
| `@bsl/messaging` | Salida de un mensaje hacia otro servicio | La hexagonal | Cinco variables |
| `@bsl/notifications` | Entrega de un mensaje a una persona | La hexagonal | Ocho variables |

**Qué decide a cuántas formas sirve un módulo**, medido sobre los seis. Un módulo cuya capacidad es una llamada que responde sirve a toda forma, porque su adaptador se construye y se usa. Un módulo que **guarda trabajo entre requests** necesita que la forma le diga cuándo el servicio arranca y cuándo se apaga, y un host que atiende una request por vez y no conserva nada entre ellas no tiene dónde guardarlo: por eso la mensajería y las notificaciones sirven a una sola forma, y el cifrado y la autenticación a las dos.

**Dónde vive cada decisión, que es lo que un módulo declara en su README.** La capacidad es del módulo, lo que se protege, se publica o se notifica es del producto, y la dirección, la credencial y la política son de la organización y llegan por configuración. Ese reparto es el que permitió construir cuatro capacidades que el cuarto criterio de selección había dejado como crecimiento: lo institucional nunca entra al código del módulo.

[image1]: <../Insumos/Diagramas/GM-02_fig1_del_paquete_al_producto.svg>
[image3]: <../Insumos/Diagramas/GM-02_fig3_estructura_del_modulo.svg>
[image4]: <../Insumos/Diagramas/GM-02_fig4_estructura_canonica_del_modulo.svg>
[image5]: <../Insumos/Diagramas/GM-02_fig5_estructura_del_modulo_de_observabilidad.svg>
