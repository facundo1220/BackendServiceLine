# Variabilidad y forma del producto generado

Fija dónde vive cada elemento de un producto de la familia, qué dependencias admite y cómo se nombra cada cosa, y declara **toda** la variabilidad de la línea con la precisión suficiente para que el mecanismo de derivación consuma la suya sin interpretar nada: lo que se decide al derivar, lo que se decide antes y lo que se decide después, cada pieza con el momento en que se liga. Entrega tres archivos declarativos que la herramienta lee en ejecución: el modelo de variabilidad, el espacio de selección de dominio y los grupos de negocio.

---

## 1. Estructura canónica

El proyecto se organiza primero por **subdominio** y, dentro de cada uno, por capa. Un subdominio es una pieza del negocio que el producto posee: la derivación escribe uno por cada capacidad del estándar que el producto realiza, y el equipo agrega los suyos con la misma forma. Lo que sirve a todos vive en `shared/`, lo que la línea aporta en `platform/`, y los casos de uso que cruzan subdominios en `application/`.

```
src/
  config/
  platform/
    http/endpoints/ · http/pipeline/ · http/openapi.ts
    logging/ · observability/ · configuration/ · events/
  shared/
    domain/
  application/
  infrastructure/
  contexts/
    <subdominio>/
      domain/
        model/ · ports/ · events/ · services/
      application/
      infrastructure/
        http/ · http/dtos/ · persistence/
```

| Ubicación | Contiene |
| :---- | :---- |
| `contexts/<subdominio>/` | Todo lo que un subdominio aporta al producto |
| `contexts/<subdominio>/domain/model/` | La raíz de agregado y sus objetos de valor |
| `contexts/<subdominio>/domain/ports/` | Las interfaces por las que se sirve el dominio, empezando por su repositorio |
| `contexts/<subdominio>/domain/events/` | Los hechos que el subdominio anuncia |
| `contexts/<subdominio>/domain/services/` | Las reglas que no son de un solo agregado |
| `contexts/<subdominio>/application/` | Un caso de uso por operación |
| `contexts/<subdominio>/infrastructure/` | Su superficie HTTP, con `dtos/` para lo que acepta y lo que responde, y su persistencia |
| `application/` | Los casos de uso que cruzan subdominios, cada uno tomando el puerto de los que lee |
| `infrastructure/` | Los adaptadores de esos casos de uso, cuando la ruta no cuelga de un subdominio |
| `shared/domain/` | La clase base del evento y los objetos de valor comunes |
| `platform/` | Lo que la línea aporta, agrupado por la naturaleza de cada pieza |
| `config/` | La lectura y validación de la configuración externalizada |

**Por qué el subdominio va arriba.** Lo que cambia junto queda junto: un subdominio se lee, se revisa y crece dentro de su carpeta, y agregar uno deja los demás intactos. Repartiendo primero por capa, lo de cada uno queda en tres árboles y el nombre del agregado se repite como prefijo en cada archivo para decir a cuál pertenece.

**Por qué el subdominio no es la capacidad.** El estándar nombra y registra lo que el producto realiza, y eso vive en el registro del producto; no decide cómo se divide el código. Un producto real agrupa piezas que el estándar no nombra —un alta de cliente, un cálculo de pago mínimo— y necesita carpeta para ellas con la misma forma. Atar la carpeta a la capacidad obligaba a declarar cada pieza interna como capacidad del estándar.

**La capa es un rol, y el producto la tiene en más de un lugar.** En `shared/`, en `platform/`, en `application/` y dentro de cada subdominio. Las cuatro escrituras son la misma capa y responden a la misma regla, que es por qué la tabla de §2 nombra capas y nunca carpetas.

**Cómo se nombra la carpeta de un subdominio derivado.** Por su agregado en kebab. El modelo de características exige que dos capacidades de un producto no compartan el nombre de su agregado, de modo que el nombre identifica sin ambigüedad y es el mismo que llevan los archivos de adentro.

**Cómo se nombra lo que se importa.** Por el alias `@/`, que apunta a `src/`. La ruta de un import dice dónde vive lo importado y no cuántos niveles hay que subir desde quien lo nombra.

**La carpeta de pruebas espeja a `src/`.** La prueba de un archivo vive bajo la misma ruta. Lo que prueba un archivo de la raíz de `src/` vive en la raíz de `test/`.

**El vocabulario viene de la guía del equipo.** `contexts/` es la palabra con que la guía de diseño del contexto nombra estas carpetas. El producto sigue alojando **un** bounded context, y cada carpeta es un subdominio suyo; el plural es el de la guía y no una afirmación de que el producto aloje varios.

![][image1]

## 2. Reglas de dependencia

Una capa es un rol, y el producto la tiene en más de un lugar: en `shared/` y en `platform/` para lo que sirve a todos, en `application/` para lo que orquesta varios subdominios, y dentro de cada subdominio para lo suyo. Todas esas escrituras son la misma capa y responden a la misma regla, de modo que la tabla habla de capas y no de carpetas.

| Origen | Destino permitido |
| :---- | :---- |
| `domain` | Únicamente `domain` |
| `application` | `domain` y contratos de puerto |
| `infrastructure` | `application`, `domain`, `config` y contratos de puerto |
| `config` | Únicamente `config` |

De esas direcciones se deriva el criterio verificable: ningún elemento de `domain` importa un elemento de `application` o de `infrastructure`. El dominio no conoce el framework de aplicación, el motor de persistencia ni el protocolo de transporte.

**Cada capacidad arranca con la base que su entrada declara.** Son dos o tres operaciones: la que trae el agregado a existencia, la que lo lee de vuelta, y la que lo mueve cuando lo que gobierna no es solo un registro que se abre. Esa base es lo que vuelve el producto ejecutable y comprobable el primer día, porque ejercita los dos métodos de su repositorio y le da a la prueba de humo un ida y vuelta real. La superficie que el producto termine teniendo la escribe el equipo que lo recibe, en los cinco lugares que su readme nombra.

**Y una segunda restricción, entre subdominios.** Un subdominio alcanza solo lo suyo y lo que `shared/` ofrece a todos. Lo que necesita de otro lo pide por un puerto propio, declarado en su dominio y ligado en la raíz de composición, o lo resuelve el producto por encima.

| Dónde vive un caso de uso | Cuándo |
| :---- | :---- |
| `contexts/<subdominio>/application/` | Pertenece a un subdominio y alcanza su propio dominio |
| `application/` | Cruza subdominios: toma el puerto que cada uno declara y compone lo que lee |
| `infrastructure/` | El adaptador de lo anterior, cuando la ruta no cuelga de un recurso de un subdominio |

**Por qué la segunda restricción existe.** Dos productos del contexto fueron inspeccionados por sus propiedades: en el mayor, un módulo que necesita otro **importa sus tripas** —treinta y cuatro servicios, treinta y tres tipos expuestos y doce modelos cruzan la frontera—, y de un solo módulo cuelgan cincuenta y cinco importaciones. Eso es lo que vuelve inseparable un módulo del resto y lo que convierte cualquier cambio en una propagación. La restricción no impide el cruce, que es legítimo y frecuente: impide que se haga tomando lo de adentro.

**Verificación.** La comprueba el mismo análisis estático que la regla de capas, con el subdominio leído de la ruta del archivo. El mensaje nombra los dos y dice la salida: declarar un puerto propio, u orquestar en la capa de aplicación del producto.

El punto de composición queda fuera de la restricción, porque su función es unir las capas y es el único lugar que las conoce todas a la vez.

**Verificación.** La regla se comprueba por análisis estático sobre las rutas de importación, no por revisión manual. La herramienta concreta y su configuración son del doc 2 §4.

**Severidad.** La violación se reporta como error, no como advertencia. Un proyecto que la incumpla no supera su verificación. Esa severidad es la que da contenido a RNF-03: una regla que solo advierte no restringe.

## 3. Convenciones de nomenclatura

| Aspecto | Regla |
| :---- | :---- |
| Idioma | Todo el código se escribe en inglés, incluidos los nombres del dominio, que provienen del vocabulario del Service Domain |
| Identificadores | El nombre incorpora el rol del elemento como sufijo, de modo que el rol sea evidente sin conocer la ubicación del archivo |
| Archivos | Nombre en minúsculas con guiones, seguido del sufijo de rol y la extensión |
| Carpetas | La de una capacidad lleva el nombre de su agregado en kebab; la de una capa, el nombre de la capa |
| Imports | Dentro del producto se nombra por el alias `@/`, que apunta a `src/` |

| Elemento | Archivo |
| :---- | :---- |
| Entidad | `consumer-loan.entity.ts` |
| Objeto de valor | `money.value-object.ts` |
| Contrato de repositorio | `consumer-loan.repository.ts` |
| Evento de dominio | `consumer-loan-initiated.event.ts` |
| Caso de uso | `initiate-consumer-loan.use-case.ts` |

## 4. Frontera del contrato externo

Los tipos que un adaptador de entrada expone al exterior son distintos de los objetos de dominio, y el adaptador traduce explícitamente entre unos y otros.

Son dos contratos con ciclos de vida independientes. El objeto de dominio responde a las reglas del negocio y cambia cuando esas reglas cambian; el tipo expuesto responde al acuerdo con quienes consumen el servicio y solo debe cambiar cuando ese acuerdo cambia. Si el adaptador expone el objeto de dominio, cualquier reorganización interna se convierte en un cambio incompatible para los consumidores.

La separación tiene una consecuencia que RF-04 aprovecha: los tipos expuestos, al ser explícitos, son la fuente desde la cual se deriva la documentación del contrato.

## 5. Invariantes de la familia

Un invariante no es una decisión de este punto: es una regla ya establecida que el modelo de variabilidad no puede contradecir.

| Invariante | Origen |
| :---- | :---- |
| Estructura canónica por capacidad y capa | §1 |
| Reglas de dependencia y su severidad de error | §2 |
| Convenciones de nomenclatura e idioma | §3 |
| Separación entre tipos expuestos y objetos de dominio | §4 |
| Un bounded context por producto | MR-02 §3 |
| Metadato de dominio obligatorio | MR-02 §3 |
| Configuración externalizada sin valores fijos | RNF-05 |

A ellos se suman tres valores que la fase declara fijos, y que por eso no son puntos de variación.

**Lenguaje y gestor de paquetes: TypeScript y npm.** Hacer variable el gestor obligaría a ramificar la plantilla en el archivo de bloqueo, en la configuración del registro privado y en la documentación, multiplicando los caminos a verificar. La homogeneidad es, además, el objeto de la línea.

**Protocolo del adaptador de entrada: REST.** La regla de dependencia garantiza que el núcleo no conoce el protocolo, de modo que incorporar otros es agregar adaptadores sin tocar el dominio. Queda como punto de extensión.

**Procedencia de los adaptadores iniciales: la plantilla.** La regla que impide puertos sin adaptador haría inejecutable un producto que dependiera de un módulo no instalado, y la condición de llegada de la fase exige que el producto arranque sin edición previa.

## 6. Clases de variabilidad

Cada punto de variación declara **qué le hace al producto** la decisión que resuelve. Son dos clases,
y la clasificación es propia: la teoría del feature model clasifica la relación de una característica
con su padre —obligatoria, opcional, alternativa— y eso vive en el modelo de características; esto
clasifica otra cosa, que es el efecto de responder una pregunta.

| Clase | Qué efecto tiene en el producto | Forma de la decisión |
| :---- | :---- | :---- |
| Identidad | Nombra al producto o a algo que contiene. Responderla distinto deja el mismo conjunto de archivos con otro nombre | Un valor escrito o elegido |
| Selección | Incorpora capacidades del dominio, con los archivos que cada una produce. Responderla distinto cambia **cuántos archivos** tiene el producto | Un subconjunto de un conjunto declarado, o de los términos del estándar cuando la capacidad se declara |

**La clase dice el efecto y no la forma de responder**, que es lo que declara el tipo del punto. El
caso que lo muestra es `businessDomain`: se elige de una lista de nueve y su clase es **identidad**,
porque lo que aporta es el nombre del grupo al que la capacidad pertenece y no una pieza más del
producto.

**La obligatoriedad tampoco la decide la clase.** La declaran `required` y `minItems`: de los tres
puntos de selección, el de las capacidades es el único que la derivación resuelve, y exige al menos
una opción.

Leído sobre un producto que realiza tres capacidades del estándar, el reparto queda así.

| Clase | Del producto | De cada capacidad |
| :---- | :---- | :---- |
| Identidad | `productCapability`, `projectName`, `description`, `owner`, `authorEmail` | `businessDomain`, `capabilityName`, `aggregateName` |
| Selección | `serviceDomains` | — |

**La selección vive en la lista del producto y la identidad en las dos**: el producto se nombra y
elige qué capacidades del estándar realiza; cada capacidad se nombra, y con qué arranca lo declara su
entrada del espacio de selección.

La clase de selección sitúa este modelo en el cuadrante de análisis de requerimientos de la
aplicación: es el punto donde quien deriva elige características y no solo nombra lo que se genera.

## 7. Espacio de selección de dominio

El Service Domain no se escribe libremente: se elige de un conjunto declarado en `service-landscape.json`. La escritura libre dejaría el metadato de dominio sin validación posible y convertiría la alineación con el estándar en una afirmación no verificable.

Cada entrada describe una capacidad de negocio del estándar. Los campos son el contrato del archivo, y es lo que el esquema hace exigible.

| Campo | Qué aporta |
| :---- | :---- |
| `businessArea`, `businessDomain` | Clasificación superior y agrupación; se registran como metadato del producto |
| `serviceDomain` | Identidad del bounded context |
| `plainName`, `plainDescription` | La capacidad en lenguaje de negocio, que es lo primero que se lee al elegir. Redacción propia de la línea |
| `description` | Qué modela la capacidad, transcrito de su documento publicado |
| `controlRecord` | Entidad de información que el Service Domain gobierna |
| `suggestedAggregate` | Valor por defecto del nombre del agregado, en PascalCase |
| `baseOperations[]` | Las operaciones con que arranca un producto de esta capacidad, en el orden en que declara sus rutas |

*Archivo: `src/domain-space/service-landscape.json` — la entrada de `Party Reference Data Directory`, que es la del producto de referencia*

```json
{
  "businessArea": "Sales and Service",
  "businessDomain": "Customer Management",
  "serviceDomain": "Party Reference Data Directory",
  "plainName": "Customer directory",
  "description": "Handles the reference data of a party: its identification and the basic information that describes it to the institution.",
  "plainDescription": "The record of who a customer is: how they are identified and the basic data that describes them.",
  "controlRecord": "Party Reference Data Directory Entry",
  "suggestedAggregate": "PartyReference",
  "baseOperations": ["register", "retrieve", "update"]
}
```

**Una entrada dice qué es la capacidad, dónde vive, cómo se nombran sus piezas y con qué arranca un producto suyo.** Los tres primeros son lo que el estándar gobierna: identidad, frontera y nomenclatura. El cuarto es **la base**, y es una decisión de la línea: no la transcribe de la Semantic API del Service Domain —el documento de su superficie publicada— ni la pregunta al derivar.

**El criterio de una base.** Crear con el término con que el estándar crea esa capacidad, leerla de vuelta, y el término que la mueve cuando lo que gobierna no es solo un registro que se abre. De las doce entradas, ocho arrancan con dos operaciones y cuatro con tres.

**Qué operaciones expone un producto sigue siendo decisión del producto**, y lo que cambia es cuándo la toma: nace con una base que corre y se comprueba, y el equipo la hace crecer en los cinco lugares que su readme nombra. Preguntarlo al derivar pedía lo que todavía no se sabe, porque el conjunto de operaciones se conoce cuando se escribe la lógica de negocio.

**Las operaciones que la línea escribe son siete, y tres crean el agregado.** `Initiate`, `Register` y `Evaluate` lo traen a existencia —el estándar usa una u otra según lo que la capacidad gobierne: una facility se inicia, una entrada de directorio se registra, una evaluación se evalúa—, y `Update`, `Retrieve`, `Execute` y `Control` actúan sobre uno que existe. La palabra de la creación es la fábrica del agregado y el nombre del momento que registra, de modo que un directorio declara `static register(...)` y `registeredAt`.

La descripción en lenguaje llano no es ornamental: el análisis cualitativo registró que el estándar no está en uso en el contexto, de modo que un identificador sin explicación no permitiría elegir con criterio.

**Los nueve grupos que una capacidad declarada puede elegir**, en `business-domains.json`, con su área derivada.

| Business domain | Business area |
| :-- | :-- |
| Customer Management · Sales · Servicing · Cross Channel | Sales and Service |
| Loans and Deposits · Payments · Account Management · Operational Services · Collateral Administration | Operations and Execution |

El Business Area **no se pregunta**: se lee del grupo. Eso es lo que impide que un producto responda las dos cosas por separado y se contradiga con el estándar. Los nueve llevan además una glosa en lenguaje de negocio en el archivo, para que el grupo se elija sin leer el estándar.

**La excepción que el marco admite.** MR-02 §3 permite declarar un Service Domain fuera del espacio por defecto registrando el Business Domain que lo contiene, y prohíbe solo omitir el metadato. Está implementado: una capacidad declarada elige su grupo entre los nueve, escribe su nombre y el de la entidad que gobierna, y el registro del producto la marca con `declaredOutsideCatalog`.

**Alcance y límite del dato.** El archivo contiene **doce** entradas, que son las capacidades del subconjunto que el contexto de aplicación necesita. De ellas, `Term Deposit` tiene su definición transcrita de su documento oficial publicado; las once restantes conservan una descripción parafraseada, porque la extracción se hizo de las vistas del landscape y el proyecto tiene un solo documento oficial. Inventar la definición de una capacidad está prohibido, así que el hueco queda declarado en lugar de rellenado, y lo que alcanza son dos campos de texto: la identidad, la frontera, la nomenclatura y la base de las doce no dependen de él. El resto del subconjunto se incorpora sin cambio en el formato ni en la herramienta.

## 8. Puntos de variación

La variabilidad de la línea son **once piezas en tres listas**, que el archivo `variability-model.json` declara y su esquema hace exigibles.

| Lista | Cuántas | Qué agrupa |
| :---- | :---- | :---- |
| **Producto** | seis | Lo que se decide una vez, sobre el producto entero |
| **Capacidad** | tres | Lo que se decide una vez por cada capacidad que el producto realiza |
| **Activos** | dos | Las piezas cuyas opciones son activos que el catálogo publica, en §8.b |

Las nueve de las dos primeras son los puntos de variación que la derivación resuelve, repartidos en dos etapas. Un producto es un bounded context que realiza una o más capacidades del estándar, y cada una aporta su agregado y la superficie que el producto abre sobre ella: de ahí que las dos listas existan.

**Los seis del producto.**

| Identificador | Etapa | Clase | Obligatorio | Valores | Por defecto |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `productCapability` | Capability | Identidad | Sí | Nombre del bounded context, cada palabra capitalizada | — |
| `serviceDomains` | Capability | Selección | Sí, al menos una | Subconjunto del espacio de selección, o una capacidad declarada | — |
| `projectName` | Project | Identidad | Sí | Cadena en kebab-case | — |
| `description` | Project | Identidad | Sí | Texto breve | — |
| `owner` | Project | Identidad | Sí | Equipo responsable | — |
| `authorEmail` | Project | Identidad | Sí | Dirección de correo | — |

**Los tres de cada capacidad**, resueltos tantas veces como capacidades realice el producto. Los tres son de identidad y toman su valor por defecto de la capacidad que se está resolviendo, que el modelo nombra `capability`. La superficie no está entre ellos: la base con que arranca un producto la declara la entrada de la capacidad, en §7.

| Identificador | Etapa | Clase | Obligatorio | Valores | Por defecto |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `businessDomain` | Capability | Identidad | Sí | Uno de los nueve Business Domains | — |
| `capabilityName` | Capability | Identidad | Sí | Nombre, cada palabra capitalizada | — |
| `aggregateName` | Capability | Identidad | Sí | Identificador en PascalCase | `suggestedAggregate` de la capacidad, o el nombre de la capacidad en PascalCase cuando se declara |

**Dos de los nueve se ofrecen bajo condición**, y la condición vive en el modelo y no en el código.

| Punto | Se ofrece |
| :---- | :---- |
| `businessDomain`, `capabilityName` | Solo si la capacidad se declara fuera del catálogo |

**Y un punto declara cuándo su valor se escribe en lugar de preguntarse**, que es la forma que §8.c desarrolla: `aggregateName` lo hace para una capacidad declarada fuera del catálogo, leyendo el nombre de la capacidad. De ahí que declarar una capacidad cueste **dos** valores —el grupo que la contiene y su nombre— y no cuatro.

**Qué reparte las listas de producto y de capacidad.** Un producto aloja un bounded context, y el nombre de ese contexto es `productCapability`. Las capacidades del estándar que el contexto realiza se eligen en `serviceDomains`, y cada una aporta su agregado y la base de operaciones que su entrada declara. Por eso los tres de la segunda lista se resuelven una vez por capacidad: un solo valor de `aggregateName` describiría un producto de una capacidad y dejaría sin nombre a los demás agregados del mismo contexto.

**Un valor dado en la invocación** responde a un punto de capacidad mientras el producto realice una sola; un producto que realice varias se responde por archivo de entrada, que nombra a qué capacidad pertenece cada valor. El archivo tiene la forma del registro que el producto escribe, así que un producto derivado se vuelve a derivar desde su propio registro.

El nombre del proyecto es también el nombre de su paquete. El producto derivado no se publica en ningún registro, por lo que no lleva espacio de nombres.

**La forma de un punto de variación es la decisión de este documento.** Lo que un punto declara es lo que la herramienta puede hacer con él sin conocerlo: de dónde salen sus opciones, qué condición debe cumplir su valor, qué produce y bajo qué regla se ofrece.

*Archivo: `src/model/variability-model.json`, el punto del agregado, que se resuelve una vez por capacidad*

```json
{
  "id": "aggregateName",
  "class": "identity",
  "type": "string",
  "required": true,
  "bindingTime": "derivation",
  "stage": "Capability",
  "prompt": "Name of the aggregate of this capability",
  "defaultFrom": "capability.suggestedAggregate",
  "derivedWhen": {
    "when": "capability.some(s => s.declared)",
    "from": "capabilityName",
    "as": "pascal-case"
  },
  "validation": {
    "pattern": "^[A-Z][A-Za-z0-9]*$",
    "maxLength": 40,
    "format": "PascalCase",
    "example": "Loan"
  },
  "affects": [
    "src/contexts/<aggregate>/domain/",
    "<aggregate>.entity.ts",
    "<aggregate>.repository.ts"
  ]
}
```

El campo `affects` es lo que convierte el modelo en evidencia: enumera qué produce cada punto, y es contra eso que se verifica el criterio de aceptación de RF-02 sin inspeccionar el código del generador.

**Papel de los esquemas.** Un esquema no lo lee quien deriva ni interviene en la derivación: declara qué campos son obligatorios, de qué tipo es cada uno y qué valores admite. Su función es que un error de transcripción se detecte al construir la herramienta, señalando la entrada y el campo, y no al derivar un producto, cuando el efecto es un proyecto mal generado. Hace cumplir además una regla condicional: un punto de tipo `selection` o `multi-select` exige `source`. Y hace cumplir el juego de clases y el de formas de respuesta que la línea usa, de modo que una clase o una forma nueva se agrega al esquema a la vez que al documento. La condición `additionalProperties: false` es deliberada: un campo escrito con un nombre equivocado se detecta como error en lugar de ignorarse en silencio.

**Formato.** Los tres artefactos se declaran en JSON, el mismo formato del manifiesto del catálogo. La uniformidad evita que la herramienta interprete dos lenguajes declarativos, permite validar todo con el mismo mecanismo y no agrega dependencias de análisis. Sus textos están en inglés, como todo el contenido de los repositorios de código.

**Consecuencia asumida.** Ampliar el espacio de selección exige publicar una versión nueva de la herramienta. A cambio, la derivación no depende de ningún servicio externo ni de conectividad.

**Qué queda por mover, declarado como punto de extensión.** El modelo de variabilidad es de la herramienta, y con más de una familia de plantillas tendría que ser de cada plantilla: hoy una plantilla puede referirse a él pero no reemplazarlo. Lo mismo vale para los nombres que el estándar impone sobre una operación, que son el último trozo de lógica del estándar dentro de la herramienta. Moverlos exige transforms encadenados en el motor, que el de hoy no tiene.

![][image2]

## 8.b. Los activos: la variabilidad que el catálogo sirve

Nueve puntos describen lo que el cuestionario de la derivación responde, y eso deja fuera dos diferencias que son reales entre dos productos de la línea: que uno corra con servidor propio y el otro sea una función en un host, y que uno persista en una base de datos y el otro en memoria. Las dos existen hoy —la línea publica dos plantillas y dos módulos— y ninguna se respondía en el cuestionario, de modo que el modelo describía una parte de la línea y se leía como si las describiera todas.

**Lo que las agrupa es de dónde salen sus opciones.** Las dos eligen un activo que el catálogo publica: una plantilla, y las capacidades reutilizables. Es lo único que comparten, y es lo que las separa de los nueve puntos, cuyas opciones el modelo declara o lee del espacio de selección de dominio.

**Y las dos ligan en un momento distinto de la derivación**, que es lo que cada una declara: la plantilla queda ligada antes de derivar, porque decide qué se va a derivar, y una capacidad reutilizable queda ligada cuando la composición la incorpora al producto ya escrito. Las dos se eligen dentro del mismo comando que crea el producto; lo que ocurre en otro momento es el ligado.

**Lo que cambia es el alcance del modelo, no el de la herramienta.** El archivo gana la tercera lista, `assets`, que declara esas dos piezas sin convertirlas en preguntas del cuestionario. El resolvedor sigue leyendo únicamente `variationPoints`, así que el comando se comporta igual que antes.

| Pieza | Qué difiere entre dos productos | Cuándo se decide | De dónde salen sus opciones |
| :---- | :---- | :---- | :---- |
| `template` | El modelo de ejecución y la forma del código del producto | Se elige antes de la primera pregunta y liga ahí mismo, porque decide qué se va a derivar | Las entradas de tipo plantilla del catálogo |
| `modules` | Qué capacidades reutilizables incorpora | Se eligen al cerrar el cuestionario y ligan al componer, sobre el producto ya escrito | Las entradas de tipo módulo del catálogo |

**Ninguna de las dos lista sus opciones.** Las dos declaran que su origen es el catálogo, igual que `operations` declara que el suyo es la capacidad elegida. La consecuencia es que publicar una plantilla o un módulo nuevo **no toca este archivo**, y que el modelo no puede quedar desactualizado respecto del catálogo por descuido.

**El tiempo de ligado, declarado por fin.** Cada pieza del modelo dice ahora en qué momento se decide, con tres valores posibles: antes de la derivación, durante, y en la composición. Los nueve puntos son todos de derivación, y el esquema lo hace exigible en los dos sentidos: un punto de variación no puede declarar otro momento, y una pieza de la lista de activos no puede declarar la derivación. Es la distinción que permite que las dos piezas entren al modelo sin que nadie las confunda con una pregunta.

**Lo que esto cierra.** El modelo pasa a declarar la variabilidad completa de la línea: **once piezas**, nueve que el cuestionario responde y dos que se ligan en otro momento. **Elegir y ligar son dos actos distintos**, y es la distinción que esto hace visible: una capacidad reutilizable se elige mientras el producto se crea y se liga cuando la composición la incorpora, de modo que un producto que lleva un año corriendo puede incorporar una. Lo que el cuestionario responde, en cambio, queda escrito en los archivos, y corregirlo exige derivar otra vez.

**Que una pieza ligue en otro momento no la hace menor.** Incorporar una capacidad reutilizable escribe archivos en el producto —un adaptador por agregado— y modifica varios más. Lo que la separa de los nueve no es cuánto produce, sino que **parte de un producto que ya existe** en lugar de producirlo.

**Cómo se comprueba.** La validación de los artefactos rechaza que una pieza esté declarada en dos de las tres listas, y comprueba contra el catálogo que cada origen sirva entradas reales: si el catálogo dejara de ofrecer plantillas o módulos, la puerta falla en lugar de dejar el modelo afirmando una variabilidad que ningún producto puede ejercer. Las dos comprobaciones se probaron rompiéndolas. Y el arreglo de variabilidad diferida, que declaraba la selección de módulos como pendiente desde que el archivo se escribió, **queda vacío**.

## 8.c. El valor que se escribe en lugar de preguntarse

Declarar una capacidad fuera del catálogo costaba **cuatro** valores, y medidos sobre el producto que el circuito deriva eran el mismo sustantivo cuatro veces: `Savings Pocket` como capacidad del producto, `Savings Pocket` como nombre de la capacidad, `Savings Pocket` como entidad gobernada y `SavingsPocket` como agregado. Las dos primeras comparten validación —mismo patrón, mismo tope de sesenta, mismo rótulo— y las dos últimas son ese valor en otra escritura.

**Lo que explica la repetición es de dónde sale cada campo.** Los tres los publica el documento oficial de un Service Domain, y medidos sobre las doce entradas del espacio de selección **los tres difieren en las doce**: el control record siempre agrega un sustantivo —`Term Deposit` gobierna `Term Deposit Facility`, `Underwriting` gobierna `Underwriting Assessment`— y el agregado es una contracción que no se deriva de ninguno de los dos, porque `Party Reference Data Directory` da `PartyReference` y `Transaction Engine` da `TransactionSchedule`. Para una capacidad del catálogo, entonces, los tres cargan información distinta y el cuestionario pregunta **uno solo**: el agregado, precargado con la sugerencia de la entrada. **La repetición vive únicamente en el camino declarado**, donde quien declara la capacidad no tiene documento del que transcribir una entidad separada.

**Lo construido.** La entidad gobernada deja de ser un punto de variación: para una capacidad declarada es la capacidad misma, derivada donde ya se deriva el Business Area a partir del grupo. Y el agregado declara en el modelo la condición bajo la cual su valor **se escribe en lugar de preguntarse**.

| Campo del punto | Qué dice |
| :---- | :---- |
| `when` | La condición, en la misma gramática que leen las restricciones, bajo la cual el valor se deriva |
| `from` | El punto cuya respuesta se lee |
| `as` | La transformación aplicada a esa respuesta: `pascal-case` o `as-is` |

**El orden de los puntos en el modelo es lo que lo sostiene.** La respuesta de la que se lee tiene que estar resuelta, y un punto derivado de otro que viene después no encuentra nada y se pregunta, de modo que el recorrido degrada en la pregunta en lugar de escribir un valor vacío.

**Un valor dado en la invocación gana sobre la derivación**, y por eso la derivación quita una pregunta y nunca la posibilidad de fijar el valor. Es el caso que lo hace necesario: la transformación escribe `BnplCheckout` a partir de `BNPL Checkout`, y quien quiera `BNPLCheckout` lo nombra.

**Y la revisión que cierra el recorrido sí pregunta por un valor derivado**, que es el único lugar donde se pregunta. La derivación ahorra la pregunta porque la respuesta que escribe es casi siempre la correcta; la revisión es donde la persona dice que no lo es, y la pregunta se abre sobre el valor que la línea escribió, de modo que conservarlo cuesta una tecla.

**Qué queda fijado por esto.** Una capacidad declarada gobierna una entidad con su propio nombre solo editando el registro que el producto lleva. Es el precio medido de las dos preguntas que se fueron, y lo paga el camino en que la información para responderlas no existe.

## 9. Validación y normalización

Cada valor se valida contra su patrón y se normaliza a las formas que las convenciones de §3 exigen. La normalización ocurre una sola vez, antes de ensamblar, de modo que las plantillas no transformen cadenas.

**La condición se declara, el mensaje se explica.** Un punto declara su condición como expresión regular, que es lo que la herramienta comprueba, y declara además dos campos para quien la lee: `format`, el nombre de la forma, y `example`, un valor que la satisface. El rechazo dice la forma, el ejemplo y lo que llegó, en lugar de imprimir la expresión; y el ejemplo viaja con la pregunta, de modo que la ayuda lo muestra antes del intento.

| Valor de entrada | Forma derivada | Dónde se usa |
| :---- | :---- | :---- |
| `aggregateName: TermDeposit` | PascalCase: `TermDeposit` | Clases, tipos, nombres de símbolo |
| | kebab-case: `term-deposit` | Directorios y nombres de archivo |
| | camelCase: `termDeposit` | Identificadores de variable y parámetro |
| | plural en kebab: `term-deposits` | Base de las rutas |
| `baseOperations: register` | PascalCase con el agregado: `RegisterPartyReference` | Nombre del caso de uso, y en kebab-case el de su archivo |
| | camelCase del término: `register` | Fábrica del agregado, y `registeredAt` el momento que registra |

## 10. Qué produce cada operación de la base

Cada operación produce un recorrido completo desde la superficie externa hasta el contrato del repositorio.

| Elemento generado | Capa | Multiplicidad |
| :---- | :---- | :---- |
| Caso de uso | `application` | Uno por operación de la base |
| Tipo expuesto de entrada | `infrastructure/http/dtos` | Uno por operación que recibe datos |
| Tipo expuesto de salida | `infrastructure/http/dtos` | Uno por agregado |
| Método del controlador y su ruta | `infrastructure/http` | Uno por operación de la base |
| Método del contrato del repositorio | `domain` | La unión de los métodos que las operaciones de la base necesitan |
| Evento de dominio | `domain/events` | Uno por operación que cambia estado **y cuyo efecto la derivación escribe** |

**La forma de la ruta.** La raíz es el agregado en plural y en kebab. El término de acción vive en el método HTTP y en el documento de la API, nunca en la ruta.

| Operación | Ruta |
| :---- | :---- |
| `Initiate`, `Register`, `Evaluate` | `POST /term-deposits` |
| `Update` | `PATCH /term-deposits/:id` |
| `Retrieve` | `GET /term-deposits/:id` |
| `Control` | `POST /term-deposits/:id/control` |
| `Execute` | `POST /term-deposits/:id/execute` |

El parámetro del control record se llama `:id` y no como el estándar lo escribe: la estructura y los términos de acción son del estándar, y el nombre del parámetro es local al producto.

**Por qué una sola forma de ruta.** La forma que el estándar publica —segmentos capitalizados y el término de acción como último segmento— existió como punto de variación y se retiró. El costo de un punto de variación no es el código que lo implementa: es que cada documento gana una columna, cada tabla de rutas se escribe dos veces, el circuito deriva un producto más, y quien adopta la herramienta tiene que decidir en su primera semana algo que no sabe decidir. Y el estándar no gobierna la URL en este marco, sino el dominio: el agregado sale del control record, los casos de uso y los eventos se nombran con el término de acción, y el documento OpenAPI lleva el término de acción en su `operationId` y los tags de los dos niveles. **La trazabilidad vivía en el documento de la API, no en la URL**, y es lo que vuelve barata esa decisión. Lo que se pierde es comparar las URLs carácter a carácter con el documento publicado del Service Domain, que lo necesita quien implementa el estándar como contrato de interoperabilidad entre entidades y no quien construye un servicio interno.

**Lo que el mecanismo no genera.** El contrato del repositorio declara la unión de los métodos que las operaciones de la base necesitan —`save` si alguna cambia estado, `findById` si alguna actúa sobre uno que existe—, no uno por operación. En `Execute` y en `Control` el efecto sobre el agregado queda marcado con un comentario y no se inventa: depende de la capacidad de negocio, que el modelo no declara.

**Y un andamio no anuncia nada.** Una operación cuyo efecto la derivación no escribe no guarda el agregado ni publica su evento: lee, responde y deja dicho en su comentario qué falta y en qué orden —escribir el efecto, guardar, publicar—. Guardar un agregado que no cambió y anunciar un hecho que no ocurrió son la misma mentira, y un suscriptor actuaría sobre ella. El evento de esa operación lo escribe quien escribe el efecto, con el del `Initiate` al lado como ejemplo.

**Recorte declarado.** De los diecisiete términos de acción que el estándar normaliza, la línea escribe **siete**: `Initiate`, `Register` y `Evaluate`, que crean el agregado, y `Update`, `Retrieve`, `Execute` y `Control`. Son los que tienen plantilla, y una plantilla sin un caso que la ejercite sería código no verificado. La validación de los artefactos rechaza una base que nombre un término fuera de esos siete, que declare más de una creación o ninguna, o que no lea el agregado de vuelta.

## 11. Eventos de dominio

Todo producto de la línea lleva la **capacidad de publicar**: la clase base `DomainEvent` en `shared/domain/`, el puerto de publicación declarado en el artefacto de contratos, su adaptador en proceso en `platform/events/`, y un evento por cada operación que cambia estado **y cuyo efecto la derivación escribe**. Cada plantilla lo declara en lo que realiza, y lo que el producto publica el día que se deriva es consecuencia de las operaciones elegidas: un producto cuyas operaciones solo consultan lleva el puerto y su adaptador, y la tabla de eventos de su readme aparece cuando hay algo en ella. Una operación de andamio no trae evento: el hecho que anunciaría todavía no ocurre, y lo escribe quien escriba el efecto.

**Las dos plantillas la realizan, cada una con la mecánica de su forma.** La hexagonal registra el adaptador en el módulo de plataforma y lo inyecta por token; la de funciones lo construye en su raíz de composición y lo pasa al caso de uso, porque un host de funciones no tiene contenedor. El caso de uso es el mismo de los dos lados: recibe el puerto y publica.

**Por qué la capacidad viaja con la plantilla y no se pregunta.** El conjunto de operaciones de un producto queda fijado al derivar, y la lógica de negocio del equipo se escribe después: el día que alguien agrega la primera operación que cambia estado, publicar tiene que costar una línea y no reconstruir el puerto, el adaptador y su cableado a mano. Quitar del producto lo que no usa cuesta borrar tres archivos; escribirlo después cuesta exactamente lo que la línea existe para evitar. Esa asimetría es la razón, y es la misma con que la plantilla trae las pruebas de ejemplo.

**Lo que sí es una capacidad reutilizable es el destino.** El adaptador en proceso cubre el mínimo, y el puerto anticipa su reemplazo: entregar el evento al bus institucional es la capacidad C-03 del catálogo de la Fase 3, y se incorpora al producto ya escrito sin tocar ni el dominio ni la aplicación. La capacidad de emitir es de la plantilla porque es código de dominio y de aplicación; el transporte es infraestructura detrás de un puerto, que es lo que un módulo del catálogo reemplaza.

## 12. Reglas del modelo

| Regla | Tipo | Expresión en el modelo |
| :---- | :---- | :---- |
| Al menos una capacidad | Obligatoriedad | `at-least-one-capability` |
| Agregados con nombre propio dentro del contexto | Unicidad | `distinct-aggregates` |
| Agregado condicionado al Service Domain | Dependencia | `aggregateName.defaultFrom` |
| Business Domain, nombre de capacidad y entidad gobernada, solo para una capacidad declarada | Dependencia | `declared-businessdomain`, `declared-capabilityname`, `declared-controlrecordname` |

Las reglas residen en el modelo y no en el código del generador. Esa separación es lo que permitió ampliar la variabilidad en la Fase 3 sin modificar la herramienta.

## 13. Entrada resuelta

La resolución del modelo produce un documento que el mecanismo de derivación consume, y que se admite también como entrada de la vía no interactiva, de modo que la ejecución asistida y la automatizada consuman la misma forma. Es el artefacto que hace verificable el determinismo de RF-05: dos ejecuciones con la misma entrada resuelta producen estructuras equivalentes.

*Archivo que recibe la operación de generación en su vía no interactiva*

```json
{
  "schemaVersion": "1.0",
  "projectName": "term-deposit-api",
  "description": "Servicio de apertura y gestión de depósitos a término.",
  "owner": "Equipo de desarrollo",
  "authorEmail": "persona@ejemplo.co",
  "domain": {
    "productCapability": "Term Deposit",
    "businessArea": "Operations and Execution",
    "businessDomain": "Loans and Deposits",
    "realises": [
      {
        "serviceDomain": "Term Deposit",
        "businessArea": "Operations and Execution",
        "businessDomain": "Loans and Deposits",
        "controlRecord": "Term Deposit Facility",
        "aggregate": "TermDeposit",
        "declaredOutsideCatalog": false
      }
    ]
  }
}
```

**Recorrido de una resolución.** Los puntos se resuelven en el orden declarado. `projectName` se valida contra su patrón. `serviceDomains` se resuelve contra el espacio de selección y fija la entrada de dominio de cada capacidad; a partir de ella, `aggregateName` toma su valor por defecto de `suggestedAggregate`. La base de operaciones no se resuelve: la declara esa entrada, y el registro del producto la escribe para que volver a derivarlo desde su propio registro produzca lo mismo. El resultado no conserva opciones ni valores por defecto pendientes: cada punto aparece con un valor único y normalizado.

Tres propiedades del recorrido, que son de la resolución y no de la pantalla:

- **Lo que la pregunta no acepta se rechaza en la pregunta**, que queda abierta, con la forma, el ejemplo y lo recibido. Vale también para una selección múltiple por debajo de su mínimo. Lo obligatorio se comprueba sobre lo escrito, de modo que una respuesta vacía no pasa en un punto que no declara patrón.
- **La tecla de escape retrocede una pregunta** y, cuando no queda ninguna atrás, sale. Retroceder vuelve a la última pregunta realmente hecha —no a un punto que respondió una bandera— y olvida lo que dependía de ella. En la revisión final la tecla sale, porque es la última pantalla y la revisión ya ofrece algo mejor que un paso atrás.
- **Cancelar no es un fallo de la herramienta**: las dos salidas escriben `Cancelled. Nothing was written.` y terminan con el código que un shell usa para un comando interrumpido.

**La plantilla se decide antes de la primera pregunta del modelo**, porque lo que se deriva decide qué es el producto; con eso, un rechazo por plantilla o por catálogo ilegible llega antes de que nadie escriba nada. Si la invocación no la nombra, se pregunta, con una opción por plantilla ofrecida. Fuera de una terminal nada de esto aplica: no hay preguntas que rechazar ni teclas que leer, y el rechazo es el de siempre.

**Límite asumido.** La tecla de escape en la primera pregunta del modelo sale del comando y no vuelve a la pregunta de la plantilla, porque ésa es su propio acto antes del cuestionario y el resolvedor del núcleo conoce solo este modelo. Hacerle aceptar una pregunta que no es un punto de variación acoplaría el núcleo al catálogo por una tecla. El día que una plantilla traiga su propio modelo de variabilidad, elegirla pasa a ser la primera pregunta del cuestionario y el límite se va solo.

## 14. El modelo de características de la línea

### 14.1 Qué es

Un modelo de características describe una familia de productos como **una sola jerarquía**: una característica raíz de la que todo cuelga, cada hija declarada obligatoria u opcional respecto de su padre, las que admiten varias opciones declarando cuántas, y un conjunto de reglas entre ramas distintas que la jerarquía no puede expresar. Con eso queda definido lo único que el modelo existe para definir: **qué selección de características produce un producto legítimo de la familia y cuál no**.

Lo que las secciones anteriores declaran es cada decisión por separado —su clase, sus valores, su condición de oferta— y eso no dice de qué cuelga cada una ni qué combinaciones valen. El modelo de características agrega las tres cosas que faltan: la **jerarquía**, la **cardinalidad** de lo que admite varias opciones, y la **noción de validez** de una selección completa.

**Por qué la cardinalidad y no grupos de hermanas.** La forma clásica agrupa características hermanas y declara que se elige una, o una o más, de entre ellas. Acá las opciones de una característica no son hermanas dibujadas en el árbol: son entradas del catálogo o del espacio de selección, y cambian cuando alguien publica un activo. Entonces la característica declara **cuántas** admite y **de dónde** salen, en lugar de listarlas. La consecuencia es que publicar una plantilla o un módulo no toca el modelo, y que el árbol describe la línea en lugar de describir el estado del catálogo en una fecha.

El archivo es `feature-model.json`, con su esquema al lado, y es el único que guarda la jerarquía: todo lo demás que el árbol afirma lo leen de los artefactos que ya lo declaraban.

### 14.2 El árbol

![][image3]

| Característica | Cuelga de | Relación | Opciones que admite | Cuándo se decide | De dónde salen |
| :---- | :---- | :---- | :---- | :---- | :---- |
| Producto de la línea | — | raíz | — | — | — |
| Arquitectura común | la raíz | obligatoria | — | al derivar | — |
| API HTTP documentada | la raíz | obligatoria | — | al derivar | — |
| Bounded context del producto | la raíz | obligatoria | — | al derivar | — |
| Capacidad de negocio | el contexto | obligatoria | una o más | al derivar | El espacio de selección de dominio |
| Plantilla | la raíz | obligatoria | exactamente una | antes de derivar | Las entradas de tipo plantilla del catálogo |
| Eventos de dominio | la raíz | obligatoria | — | al derivar | — |
| Pruebas de ejemplo | la raíz | obligatoria | — | al derivar | — |
| Capacidades reutilizables | la raíz | opcional | cualquier número | al componer | Las entradas de tipo módulo del catálogo |

**Lo que el árbol no tiene, y por qué.** La base de operaciones de una capacidad no es una característica: no se elige, la declara la entrada de la capacidad en el espacio de selección. Una característica existe en el árbol cuando una configuración puede tenerla o no, y toda configuración tiene la base de las capacidades que realiza.

**El nivel del contexto es lo que sostiene la cardinalidad de la capacidad.** Un producto aloja un bounded context y ese contexto realiza **una o más** capacidades del estándar, cada una con su agregado. Por eso la capacidad cuelga del contexto y no de la raíz: lo que un producto tiene uno de es el contexto, y lo que puede tener varios son las capacidades que el contexto realiza.

**Las dos primeras ramas son lo común de la familia**, y están en el árbol por la misma razón que lo variable: un modelo de características que solo dibujara lo que cambia no diría qué tienen en común los productos que describe. La arquitectura común reúne los invariantes de §5, y la API documentada es la condición de pertenencia que el alcance de la familia exige.

**Hay dos ramas más que todo producto lleva y que no son del marco: los eventos de dominio y las pruebas de ejemplo.** Están en el árbol como obligatorias porque las dos plantillas las escriben en todo producto que derivan, y la razón de que no se pregunten es la de §11: lo que es barato de quitar y caro de agregar después viaja con el producto. Lo que un producto lleva lo dice el manifiesto de la plantilla de la que nace, y no una respuesta de quien deriva.

### 14.3 Las reglas entre ramas

Dos condiciones relacionan características de ramas distintas, y ninguna se lee en el árbol. Cada una nombra qué la hace cumplir, de modo que una regla escrita acá es una regla que algo rechaza.

| Regla | Qué exige | Qué la hace cumplir |
| :---- | :---- | :---- |
| Dos capacidades no comparten el nombre de su agregado | Que cada capacidad del contexto nombre su agregado de una manera propia | Una restricción del modelo de variabilidad, comprobada antes de construir el plan |
| Una capacidad reutilizable exige la forma que sirve | Que la forma de producto que la plantilla deriva sea una que el módulo declare servir | El primer rechazo de la composición, que compara las dos formas antes de producir un solo cambio |

**La segunda es la que más dice sobre la línea.** Hoy ningún módulo del catálogo sirve a la plantilla de funciones, de modo que un producto derivado de ella no admite ninguna capacidad reutilizable. No es un defecto: es una combinación que el modelo declara inválida y que la herramienta rechaza nombrando la causa, en lugar de producir un producto roto.

### 14.4 Qué es una configuración válida

Una selección de características es válida cuando cumple tres condiciones a la vez: **toda característica obligatoria está presente** siempre que lo esté su padre, **cada característica que admite opciones respeta cuántas admite**, y **las dos reglas entre ramas se cumplen**. Un producto de la familia es el resultado de una configuración válida, y el mecanismo no produce ninguno que no lo sea.

*Una configuración válida*

| Característica | Selección |
| :---- | :---- |
| Capacidad de negocio | Term Deposit |
| Plantilla | la de servidor propio, que realiza los eventos de dominio y las pruebas de ejemplo |
| Capacidades reutilizables | persistencia |

*Dos configuraciones inválidas, con la regla que las rechaza*

| Selección | Por qué no vale |
| :---- | :---- |
| La misma de arriba, con dos capacidades que nombran igual su agregado | La primera regla entre ramas, comprobada antes de construir el plan |
| La misma de arriba, con la plantilla de funciones | La tercera regla entre ramas: ningún módulo del catálogo declara servir a esa forma de producto, y la composición lo rechaza antes de tocar un archivo |

**Cómo se comprueba que esto siga siendo cierto.** La validación de los artefactos rechaza un árbol que no lo sea —una sola raíz, ningún padre inexistente, ninguna característica que no llegue a la raíz— y comprueba que ningún tiempo de ligado del árbol sea uno que el modelo de variabilidad no use. Las tres comprobaciones se probaron rompiéndolas.

### 14.5 Qué realiza cada característica

Un modelo de características describe el espacio del problema, y la pregunta que falta es cuál activo construye cada una de sus nueve características. El modelo de referencia la llama **mapeo** y la sitúa entre el análisis del dominio y su implementación: se establece una vez y no por producto.

El mapeo se declara por los dos lados, y cada lado declara lo que le consta.

| Característica | Qué la realiza | Dónde está declarado |
| :---- | :---- | :---- |
| Arquitectura común | Las plantillas de la línea | `realises` del manifiesto de cada plantilla |
| API HTTP documentada | Las plantillas de la línea | `realises` del manifiesto de cada plantilla |
| Pruebas de ejemplo | Las plantillas de la línea | `realises` del manifiesto de cada plantilla |
| Eventos de dominio | Las plantillas de la línea | `realises` del manifiesto de cada plantilla |
| Plantilla | Las plantillas de la línea | `realises` del manifiesto de cada plantilla |
| Bounded context del producto | Un punto de variación: la capacidad de producto que lo nombra | `realisedBy` de la característica |
| Capacidad de negocio | Cuatro puntos de variación: la capacidad, su dominio de negocio, su nombre y el agregado | `realisedBy` de la característica |
| Capacidades reutilizables | Los módulos del catálogo | `realises` del manifiesto de cada módulo |

**Por qué el activo declara y la característica no lo lista.** Es la razón de §14.1 aplicada al mapeo: publicar un activo no toca el modelo. Si la característica nombrara sus activos, cada módulo publicado sería un cambio de este archivo, y el árbol pasaría a describir el estado del catálogo en una fecha. Un punto de variación, en cambio, sí es parte del modelo, y además ya declaraba en su campo `affects` qué archivos del producto toca: nombrar el punto alcanza para seguir el mapeo hasta el archivo.

**Cómo se comprueba.** La validación de los artefactos exige el mapeo completo: todo punto nombrado en `realisedBy` existe, todo `realises` nombra una característica que existe, y ninguna característica queda sin algo que la realice. Las tres comprobaciones se probaron rompiéndolas.

### 14.6 Cómo se decide que una configuración es válida

La definición de §14.4 la aplica una función del núcleo que recibe el árbol y la selección resuelta —las respuestas del cuestionario, la plantilla elegida y las capacidades reutilizables— y devuelve toda razón por la que esa selección no es válida. La derivación la invoca **antes de construir el plan**, de modo que un producto se escribe cuando su configuración es válida y no antes.

Las características que todo producto lleva entran a la configuración por lo que la plantilla declara realizar: una plantilla que realiza la API HTTP documentada es lo que pone esa característica en la configuración del producto que deriva.

| Qué decide | Quién lo decide | Cuándo |
| :---- | :---- | :---- |
| Qué se ofrece, y qué respuesta se acepta | Las restricciones del modelo de variabilidad | En la pregunta que produce la respuesta |
| Si la selección entera es una configuración válida | La comprobación contra el árbol | Al cerrar la selección, antes de derivar |

Son dos preguntas distintas y las dos hacen falta: rechazar en la pregunta es lo que evita perder las demás respuestas, y decidir sobre el árbol es lo que permite afirmar que el mecanismo no produce un producto que la línea no admite. Una regla declarada en el modelo y sin comprobación en la versión instalada **hace inválida la configuración** en lugar de pasar en silencio, porque una regla escrita sin mecanismo es la forma en que una regla deja de cumplirse.

[image1]: <../Insumos/Diagramas/MG-01_fig1_estructura_canonica.svg>
[image2]: <../Insumos/Diagramas/MG-01_fig2_clases_de_variabilidad.svg>
[image3]: <../Insumos/Diagramas/MG-01_fig3_modelo_de_caracteristicas.svg>
