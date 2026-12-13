# Variabilidad y forma del producto generado

## 1. Estructura canónica

El proyecto se organiza primero por **subdominio** y, dentro de cada uno, por capa.

Un subdominio es una pieza del negocio que el producto posee. La derivación escribe uno por cada capacidad del estándar que el producto realiza, y el equipo agrega los suyos con la misma forma.

Lo que sirve a todos vive en `shared/`, lo que la línea aporta en `platform/`, y los casos de uso que cruzan subdominios en `application/`.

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

**Por qué el subdominio va arriba.** Lo que cambia junto queda junto, de modo que un subdominio se lee, se revisa y crece dentro de su carpeta, y agregar uno deja los demás intactos.

Repartiendo primero por capa, lo de cada uno queda en tres árboles y el nombre del agregado se repite como prefijo en cada archivo para decir a cuál pertenece.

**Qué decide la carpeta.** El estándar nombra y registra lo que el producto realiza, y eso vive en el registro del producto; cómo se divide el código lo decide el equipo.

Un producto real agrupa piezas que el estándar no nombra, como un alta de cliente o un cálculo de pago mínimo, y cada una recibe carpeta con la misma forma. Atar la carpeta a la capacidad obligaba a declarar cada pieza interna como capacidad del estándar.

**Cómo se nombra la carpeta de un subdominio derivado.** Por su agregado en kebab. El modelo de características exige que dos capacidades de un producto no compartan el nombre de su agregado, de modo que el nombre identifica sin ambigüedad y es el mismo que llevan los archivos de adentro.

**Cómo se nombra lo que se importa.** Por el alias `@/`, que apunta a `src/`. La ruta de un import dice dónde vive lo importado y no cuántos niveles hay que subir desde quien lo nombra.

**La carpeta de pruebas espeja a `src/`.** La prueba de un archivo vive bajo la misma ruta. Lo que prueba un archivo de la raíz de `src/` vive en la raíz de `test/`.

**El vocabulario viene de la guía del equipo.** `contexts/` es la palabra con que la guía de diseño del contexto nombra estas carpetas. El producto sigue alojando **un** bounded context, y cada carpeta es un subdominio suyo; el plural es el de la guía y no una afirmación de que el producto aloje varios.

![][image1]

## 2. Reglas de dependencia

Una capa es un rol, y el producto la tiene en más de un lugar. Está en `shared/` y en `platform/` para lo que sirve a todos, en `application/` para lo que orquesta varios subdominios, y dentro de cada subdominio para lo suyo.

Todas esas escrituras son la misma capa y responden a la misma regla, de modo que la tabla habla de capas y no de carpetas.

| Origen | Destino permitido |
| :---- | :---- |
| `domain` | Únicamente `domain` |
| `application` | `domain` y contratos de puerto |
| `infrastructure` | `application`, `domain`, `config` y contratos de puerto |
| `config` | Únicamente `config` |

De esas direcciones se deriva el criterio verificable, que es que ningún elemento de `domain` importa un elemento de `application` o de `infrastructure`.

El dominio opera sin conocer el framework de aplicación, el motor de persistencia ni el protocolo de transporte.

**Cada capacidad arranca con la base que su entrada declara.** Son dos o tres operaciones, que son la que trae el agregado a existencia, la que lo lee de vuelta, y la que lo mueve cuando lo que gobierna va más allá de un registro que se abre.

Esa base vuelve el producto ejecutable y comprobable el primer día, porque ejercita los dos métodos de su repositorio y le da a la prueba de humo un ida y vuelta real. La superficie que el producto termine teniendo la escribe el equipo que lo recibe, en los cinco lugares que su readme nombra.

**Y una segunda restricción, entre subdominios.** Un subdominio alcanza solo lo suyo y lo que `shared/` ofrece a todos. Lo que necesita de otro lo pide por un puerto propio, declarado en su dominio y ligado en la raíz de composición, o lo resuelve el producto por encima.

| Dónde vive un caso de uso | Cuándo |
| :---- | :---- |
| `contexts/<subdominio>/application/` | Pertenece a un subdominio y alcanza su propio dominio |
| `application/` | Cruza subdominios: toma el puerto que cada uno declara y compone lo que lee |
| `infrastructure/` | El adaptador de lo anterior, cuando la ruta no cuelga de un recurso de un subdominio |

**Por qué la segunda restricción existe.** Dos productos del contexto fueron inspeccionados por sus propiedades. En el mayor, un módulo que necesita otro **importa sus tripas**, con treinta y cuatro servicios, treinta y tres tipos expuestos y doce modelos cruzando la frontera, y de un solo módulo cuelgan cincuenta y cinco importaciones.

Eso vuelve inseparable un módulo del resto y convierte cualquier cambio en una propagación. La restricción admite el cruce, que es legítimo y frecuente, y exige que se haga por el puerto que el otro subdominio declara.

**Verificación.** Las dos reglas se comprueban por análisis estático sobre las rutas de importación, con el subdominio leído de la ruta del archivo. La herramienta concreta y su configuración son del doc 2 §4.

El mensaje de un cruce entre subdominios nombra los dos y dice la salida, que es declarar un puerto propio u orquestar en la capa de aplicación del producto.

El punto de composición queda fuera de la restricción, porque su función es unir las capas y es el único lugar que las conoce todas a la vez.

**Severidad.** La violación se reporta como error, de modo que un proyecto que la incumpla queda sin superar su verificación. Esa severidad es la que da contenido a RNF-03, porque una regla que solo advierte deja de restringir.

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

Son dos contratos con ciclos de vida independientes. El objeto de dominio responde a las reglas del negocio y cambia cuando esas reglas cambian, y el tipo expuesto responde al acuerdo con quienes consumen el servicio.

Exponer el objeto de dominio convertiría cualquier reorganización interna en un cambio incompatible para los consumidores.

La separación tiene una consecuencia que RF-04 aprovecha, y es que los tipos expuestos, al ser explícitos, son la fuente de la que se deriva la documentación del contrato.

## 5. Invariantes de la familia

Un invariante es una regla ya establecida que el modelo de variabilidad conserva.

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

**El lenguaje y el gestor de paquetes son TypeScript y npm.** Hacer variable el gestor obligaría a ramificar la plantilla en el archivo de bloqueo, en la configuración del registro privado y en la documentación, multiplicando los caminos a verificar. La homogeneidad es, además, el objeto de la línea.

**El protocolo del adaptador de entrada es REST.** La regla de dependencia garantiza que el núcleo no conoce el protocolo, de modo que incorporar otros es agregar adaptadores sin tocar el dominio. Queda como punto de extensión.

**Los adaptadores iniciales vienen de la plantilla.** La regla que exige un adaptador por puerto dejaría inejecutable un producto que dependiera de un módulo sin instalar, y la condición de llegada de la fase exige que el producto arranque sin edición previa.

## 6. Clases de variabilidad

Cada punto de variación declara **qué le hace al producto** la decisión que resuelve, y son dos clases.

La clasificación es propia. La teoría del feature model clasifica la relación de una característica con su padre, que es obligatoria, opcional o alternativa, y eso vive en el modelo de características; acá se clasifica el efecto de responder una pregunta.

| Clase | Qué efecto tiene en el producto | Forma de la decisión |
| :---- | :---- | :---- |
| Identidad | Nombra al producto o a algo que contiene. Responderla distinto deja el mismo conjunto de archivos con otro nombre | Un valor escrito o elegido |
| Selección | Incorpora capacidades del dominio, con los archivos que cada una produce. Responderla distinto cambia **cuántos archivos** tiene el producto | Un subconjunto de un conjunto declarado, o de los términos del estándar cuando la capacidad se declara |

**La clase dice el efecto y no la forma de responder**, que es lo que declara el tipo del punto.

El caso que lo muestra es `businessDomain`, que se elige de una lista de nueve y es de **identidad**, porque aporta el nombre del grupo al que la capacidad pertenece y deja el producto con los mismos archivos.

**La obligatoriedad la declaran `required` y `minItems`.** De los tres puntos de selección, el de las capacidades es el único que la derivación resuelve, y exige al menos una opción.

Leído sobre un producto que realiza tres capacidades del estándar, el reparto queda así.

| Clase | Del producto | De cada capacidad |
| :---- | :---- | :---- |
| Identidad | `productCapability`, `projectName`, `description`, `owner`, `authorEmail` | `businessDomain`, `capabilityName`, `aggregateName` |
| Selección | `serviceDomains` | — |

**La selección vive en la lista del producto y la identidad en las dos.** El producto se nombra y elige qué capacidades del estándar realiza, cada capacidad se nombra, y con qué arranca lo declara su entrada del espacio de selección.

La clase de selección sitúa este modelo en el cuadrante de análisis de requerimientos de la aplicación, porque es el punto donde quien deriva elige características además de nombrar lo que se genera.

## 7. Espacio de selección de dominio

El Service Domain se elige de un conjunto declarado en `service-landscape.json`.

Escribirlo libremente dejaría el metadato de dominio sin validación posible y convertiría la alineación con el estándar en una afirmación sin modo de comprobarse.

Cada entrada describe una capacidad de negocio del estándar, y sus campos son el contrato del archivo que el esquema hace exigible.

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

**Una entrada dice qué es la capacidad, dónde vive, cómo se nombran sus piezas y con qué arranca un producto suyo.** Los tres primeros son lo que el estándar gobierna, que es la identidad, la frontera y la nomenclatura.

El cuarto es **la base**, y es una decisión de la línea, que la declara en la entrada en lugar de transcribirla de la Semantic API del Service Domain o de preguntarla al derivar.

**El criterio de una base.** Crear con el término con que el estándar crea esa capacidad, leerla de vuelta, y mover el agregado cuando lo que gobierna va más allá de un registro que se abre.

De las doce entradas, ocho arrancan con dos operaciones y cuatro con tres.

**Qué operaciones expone un producto sigue siendo decisión del producto**, y lo que cambia es cuándo la toma. Nace con una base que corre y se comprueba, y el equipo la hace crecer en los cinco lugares que su readme nombra.

Preguntarlo al derivar pedía lo que todavía no se sabe, porque el conjunto de operaciones se conoce cuando se escribe la lógica de negocio.

**Las operaciones que la línea escribe son siete, y tres crean el agregado.** `Initiate`, `Register` y `Evaluate` lo traen a existencia, y `Update`, `Retrieve`, `Execute` y `Control` actúan sobre uno que existe.

El estándar usa una u otra creación según lo que la capacidad gobierne, porque una facility se inicia, una entrada de directorio se registra y una evaluación se evalúa.

La palabra de la creación es la fábrica del agregado y el nombre del momento que registra, de modo que un directorio declara `static register(...)` y `registeredAt`.

La descripción en lenguaje llano es la que permite elegir con criterio, porque el análisis cualitativo registró que el estándar está fuera de uso en el contexto y un identificador a secas dejaría la elección a ciegas.

**Los nueve grupos que una capacidad declarada puede elegir**, en `business-domains.json`, con su área derivada.

| Business domain | Business area |
| :-- | :-- |
| Customer Management · Sales · Servicing · Cross Channel | Sales and Service |
| Loans and Deposits · Payments · Account Management · Operational Services · Collateral Administration | Operations and Execution |

El Business Area **se lee del grupo**, de modo que un producto queda con una sola respuesta y conserva la coherencia con el estándar.

Los nueve llevan además una glosa en lenguaje de negocio en el archivo, para que el grupo se elija sin leer el estándar.

**La excepción que el marco admite.** MR-02 §3 permite declarar un Service Domain fuera del espacio por defecto registrando el Business Domain que lo contiene, y exige el metadato en todos los casos.

Está implementado. Una capacidad declarada elige su grupo entre los nueve, escribe su nombre, y el registro del producto la marca con `declaredOutsideCatalog`.

**Alcance y límite del dato.** El archivo contiene **doce** entradas, que son las capacidades del subconjunto que el contexto de aplicación necesita.

De ellas, `Term Deposit` tiene su definición transcrita de su documento oficial publicado, y las once restantes conservan una descripción parafraseada, porque la extracción se hizo de las vistas del landscape y el proyecto tiene un solo documento oficial.

La definición de una capacidad se transcribe de su fuente, así que el hueco queda declarado en lugar de rellenado, y alcanza a dos campos de texto. La identidad, la frontera, la nomenclatura y la base de las doce se sostienen con independencia de él, y el resto del subconjunto se incorpora sin cambio en el formato ni en la herramienta.

## 8. Puntos de variación

La variabilidad de la línea son **once piezas en tres listas**, que el archivo `variability-model.json` declara y su esquema hace exigibles.

| Lista | Cuántas | Qué agrupa |
| :---- | :---- | :---- |
| **Producto** | seis | Lo que se decide una vez, sobre el producto entero |
| **Capacidad** | tres | Lo que se decide una vez por cada capacidad que el producto realiza |
| **Activos** | dos | Las piezas cuyas opciones son activos que el catálogo publica, en §8.b |

Las nueve de las dos primeras son los puntos de variación que la derivación resuelve, repartidos en dos etapas.

Un producto es un bounded context que realiza una o más capacidades del estándar, y cada una aporta su agregado y la superficie que el producto abre sobre ella, que es de donde salen las dos listas.

**Los seis del producto.**

| Identificador | Etapa | Clase | Obligatorio | Valores | Por defecto |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `productCapability` | Capability | Identidad | Sí | Nombre del bounded context, cada palabra capitalizada | — |
| `serviceDomains` | Capability | Selección | Sí, al menos una | Subconjunto del espacio de selección, o una capacidad declarada | — |
| `projectName` | Project | Identidad | Sí | Cadena en kebab-case | — |
| `description` | Project | Identidad | Sí | Texto breve | — |
| `owner` | Project | Identidad | Sí | Equipo responsable | — |
| `authorEmail` | Project | Identidad | Sí | Dirección de correo | — |

**Los tres de cada capacidad**, resueltos tantas veces como capacidades realice el producto. Los tres son de identidad y toman su valor por defecto de la capacidad que se está resolviendo, que el modelo nombra `capability`.

La base con que arranca un producto la declara la entrada de la capacidad, en §7, de modo que la superficie queda fuera de estos tres.

| Identificador | Etapa | Clase | Obligatorio | Valores | Por defecto |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `businessDomain` | Capability | Identidad | Sí | Uno de los nueve Business Domains | — |
| `capabilityName` | Capability | Identidad | Sí | Nombre, cada palabra capitalizada | — |
| `aggregateName` | Capability | Identidad | Sí | Identificador en PascalCase | `suggestedAggregate` de la capacidad, o el nombre de la capacidad en PascalCase cuando se declara |

**Dos de los nueve se ofrecen bajo condición**, y la condición vive en el modelo y no en el código.

| Punto | Se ofrece |
| :---- | :---- |
| `businessDomain`, `capabilityName` | Solo si la capacidad se declara fuera del catálogo |

**Y un punto declara cuándo su valor se escribe en lugar de preguntarse**, que es la forma que §8.c desarrolla. `aggregateName` lo hace para una capacidad declarada fuera del catálogo, leyendo el nombre de la capacidad, de modo que declararla cuesta **dos** valores, que son el grupo que la contiene y su nombre.

**Qué reparte las listas de producto y de capacidad.** Un producto aloja un bounded context, y el nombre de ese contexto es `productCapability`. Las capacidades del estándar que el contexto realiza se eligen en `serviceDomains`, y cada una aporta su agregado y la base de operaciones que su entrada declara.

Por eso los tres de la segunda lista se resuelven una vez por capacidad, porque un solo valor de `aggregateName` alcanzaría para un producto de una capacidad y dejaría sin nombre a los demás agregados del mismo contexto.

**Un valor dado en la invocación** responde a un punto de capacidad mientras el producto realice una sola, y un producto de varias se responde por archivo de entrada, que nombra a qué capacidad pertenece cada valor.

El archivo tiene la forma del registro que el producto escribe, así que un producto derivado se vuelve a derivar desde su propio registro.

El nombre del proyecto es también el nombre de su paquete. El producto derivado no se publica en ningún registro, por lo que no lleva espacio de nombres.

**La forma de un punto de variación es la decisión de este documento.** Lo que un punto declara es lo que la herramienta puede hacer con él sin conocerlo, que es de dónde salen sus opciones, qué condición cumple su valor, qué produce y bajo qué regla se ofrece.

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

El campo `affects` es lo que convierte el modelo en evidencia, porque enumera qué produce cada punto y es contra eso que se verifica el criterio de aceptación de RF-02 sin inspeccionar el código del generador.

**Papel de los esquemas.** Un esquema declara qué campos son obligatorios, de qué tipo es cada uno y qué valores admite, y vive fuera del recorrido de quien deriva.

Su función es que un error de transcripción se detecte al construir la herramienta, señalando la entrada y el campo, en lugar de aparecer al derivar un producto como un proyecto mal generado.

Hace cumplir además una regla condicional, que es que un punto de tipo `selection` o `multi-select` exige `source`, y el juego de clases y de formas de respuesta que la línea usa, de modo que una clase nueva entra al esquema a la vez que al documento.

La condición `additionalProperties: false` es deliberada, porque un campo escrito con un nombre equivocado se detecta como error en lugar de pasar inadvertido.

**Formato.** Los tres artefactos se declaran en JSON, el mismo formato del manifiesto del catálogo. La uniformidad evita que la herramienta interprete dos lenguajes declarativos, permite validar todo con el mismo mecanismo y no agrega dependencias de análisis. Sus textos están en inglés, como todo el contenido de los repositorios de código.

**Consecuencia asumida.** Ampliar el espacio de selección exige publicar una versión nueva de la herramienta, y a cambio la derivación corre sin servicio externo ni conectividad.

**Qué queda por mover, declarado como punto de extensión.** El modelo de variabilidad es de la herramienta, y con más de una familia de plantillas pasaría a ser de cada plantilla. Hoy una plantilla se refiere a él y la herramienta lo conserva.

Lo mismo vale para los nombres que el estándar impone sobre una operación, que son el último trozo de lógica del estándar dentro de la herramienta. Moverlos exige transforms encadenados en el motor, que es una capacidad del motor que queda por construir.

![][image2]

## 8.b. Los activos: la variabilidad que el catálogo sirve

Nueve puntos describen lo que el cuestionario de la derivación responde, y hay dos diferencias reales entre dos productos de la línea que se deciden en otro momento.

Una es que un producto corra con servidor propio y otro sea una función en un host; la otra, que uno persista en una base de datos y otro en memoria. Las dos existen hoy, porque la línea publica dos plantillas y dos módulos, y el cuestionario deja las dos a otro acto, de modo que el modelo describía una parte de la línea y se leía como si las describiera todas.

**Lo que las agrupa es de dónde salen sus opciones.** Las dos eligen un activo que el catálogo publica, que es una plantilla en un caso y las capacidades reutilizables en el otro.

Eso es lo que las separa de los nueve puntos, cuyas opciones el modelo declara o lee del espacio de selección de dominio.

**Y las dos ligan en un momento distinto de la derivación**, que es lo que cada una declara. La plantilla queda ligada antes de derivar, porque decide qué se va a derivar, y una capacidad reutilizable queda ligada cuando la composición la incorpora al producto ya escrito.

Las dos se eligen dentro del mismo comando que crea el producto, y lo que ocurre en otro momento es el ligado.

**Lo que cambia es el alcance del modelo y la herramienta se conserva igual.** El archivo gana la tercera lista, `assets`, que declara esas dos piezas y las deja fuera del cuestionario.

El resolvedor sigue leyendo únicamente `variationPoints`, así que el comando se comporta igual que antes.

| Pieza | Qué difiere entre dos productos | Cuándo se decide | De dónde salen sus opciones |
| :---- | :---- | :---- | :---- |
| `template` | El modelo de ejecución y la forma del código del producto | Se elige antes de la primera pregunta y liga ahí mismo, porque decide qué se va a derivar | Las entradas de tipo plantilla del catálogo |
| `modules` | Qué capacidades reutilizables incorpora | Se eligen al cerrar el cuestionario y ligan al componer, sobre el producto ya escrito | Las entradas de tipo módulo del catálogo |

**Las dos declaran que su origen es el catálogo**, en lugar de listar sus opciones. La consecuencia es que publicar una plantilla o un módulo **deja este archivo intacto**, y que el modelo se mantiene al día con el catálogo por construcción.

**El tiempo de ligado queda declarado.** Cada pieza del modelo dice en qué momento se decide, con tres valores posibles, que son antes de la derivación, durante, y en la composición.

Los nueve puntos son todos de derivación, y el esquema lo hace exigible en los dos sentidos, porque un punto de variación admite solo ese momento y una pieza de la lista de activos admite los otros dos. Es la distinción que permite que las dos piezas entren al modelo y se lean como lo que son.

**Lo que esto cierra.** El modelo pasa a declarar la variabilidad completa de la línea, que son **once piezas**, nueve que el cuestionario responde y dos que se ligan en otro momento.

**Elegir y ligar son dos actos distintos**, y es la distinción que esto hace visible. Una capacidad reutilizable se elige mientras el producto se crea y se liga cuando la composición la incorpora, de modo que un producto que lleva un año corriendo puede incorporar una.

Lo que el cuestionario responde queda escrito en los archivos, y corregirlo pide derivar otra vez.

**Una pieza que liga en otro momento pesa lo mismo.** Incorporar una capacidad reutilizable escribe archivos en el producto, con un adaptador por agregado, y modifica varios más. Lo que la separa de los nueve es que **parte de un producto que ya existe** en lugar de producirlo.

**Cómo se comprueba.** La validación de los artefactos rechaza que una pieza esté declarada en dos de las tres listas, y comprueba contra el catálogo que cada origen sirva entradas reales.

Si el catálogo dejara de ofrecer plantillas o módulos, la puerta falla en lugar de dejar el modelo afirmando una variabilidad que ningún producto puede ejercer. Las dos comprobaciones se probaron rompiéndolas, y el arreglo de variabilidad diferida **queda vacío**.

## 8.c. El valor que se escribe en lugar de preguntarse

Declarar una capacidad fuera del catálogo costaba **cuatro** valores, y medidos sobre el producto que el circuito deriva eran el mismo sustantivo cuatro veces, que es `Savings Pocket` como capacidad del producto, como nombre de la capacidad y como entidad gobernada, y `SavingsPocket` como agregado.

Las dos primeras comparten validación, con el mismo patrón, el mismo tope de sesenta y el mismo rótulo, y las dos últimas son ese valor en otra escritura.

**Lo que explica la repetición es de dónde sale cada campo.** Los tres los publica el documento oficial de un Service Domain, y medidos sobre las doce entradas del espacio de selección **los tres difieren en las doce**.

El control record siempre agrega un sustantivo, de modo que `Term Deposit` gobierna `Term Deposit Facility` y `Underwriting` gobierna `Underwriting Assessment`. El agregado es una contracción propia, porque `Party Reference Data Directory` da `PartyReference` y `Transaction Engine` da `TransactionSchedule`.

Para una capacidad del catálogo los tres cargan información distinta y el cuestionario pregunta **uno solo**, que es el agregado, precargado con la sugerencia de la entrada. **La repetición vive únicamente en el camino declarado**, donde quien declara la capacidad tiene su propio nombre como única fuente.

**Lo construido.** La entidad gobernada deja de ser un punto de variación: para una capacidad declarada es la capacidad misma, derivada donde ya se deriva el Business Area a partir del grupo. Y el agregado declara en el modelo la condición bajo la cual su valor **se escribe en lugar de preguntarse**.

| Campo del punto | Qué dice |
| :---- | :---- |
| `when` | La condición, en la misma gramática que leen las restricciones, bajo la cual el valor se deriva |
| `from` | El punto cuya respuesta se lee |
| `as` | La transformación aplicada a esa respuesta: `pascal-case` o `as-is` |

**El orden de los puntos en el modelo es lo que lo sostiene.** La respuesta de la que se lee tiene que estar resuelta, y un punto derivado de otro posterior se pregunta, de modo que el recorrido degrada en la pregunta en lugar de escribir un valor vacío.

**Un valor dado en la invocación gana sobre la derivación**, de modo que la derivación quita una pregunta y conserva la posibilidad de fijar el valor.

Es el caso que lo hace necesario, porque la transformación escribe `BnplCheckout` a partir de `BNPL Checkout`, y quien quiera `BNPLCheckout` lo nombra.

**Y la revisión que cierra el recorrido sí pregunta por un valor derivado**, que es el único lugar donde se pregunta.

La derivación ahorra la pregunta porque la respuesta que escribe es casi siempre la correcta, y la revisión es donde la persona la enmienda. La pregunta se abre sobre el valor que la línea escribió, de modo que conservarlo cuesta una tecla.

**Qué queda fijado por esto.** Una capacidad declarada gobierna una entidad con su propio nombre editando el registro que el producto lleva. Es el precio medido de las dos preguntas que se fueron, y lo paga el camino en que la información para responderlas tiene una sola fuente.

## 9. Validación y normalización

Cada valor se valida contra su patrón y se normaliza a las formas que las convenciones de §3 exigen.

La normalización ocurre una sola vez, antes de ensamblar, de modo que las plantillas reciban cada forma ya escrita.

**La condición se declara y el mensaje se explica.** Un punto declara su condición como expresión regular, que es lo que la herramienta comprueba, y declara además dos campos para quien la lee, que son `format`, el nombre de la forma, y `example`, un valor que la satisface.

El rechazo dice la forma, el ejemplo y lo que llegó, en lugar de imprimir la expresión. El ejemplo viaja con la pregunta, de modo que la ayuda lo muestra antes del intento.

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

**La forma de la ruta.** La raíz es el agregado en plural y en kebab, y el término de acción vive en el método HTTP y en el documento de la API.

| Operación | Ruta |
| :---- | :---- |
| `Initiate`, `Register`, `Evaluate` | `POST /term-deposits` |
| `Update` | `PATCH /term-deposits/:id` |
| `Retrieve` | `GET /term-deposits/:id` |
| `Control` | `POST /term-deposits/:id/control` |
| `Execute` | `POST /term-deposits/:id/execute` |

El parámetro del control record se llama `:id`, porque la estructura y los términos de acción son del estándar y el nombre del parámetro es local al producto.

**Por qué una sola forma de ruta.** La forma que el estándar publica, con segmentos capitalizados y el término de acción como último segmento, existió como punto de variación y se retiró.

**El costo de un punto de variación está fuera del código que lo implementa.** Cada documento gana una columna, cada tabla de rutas se escribe dos veces, el circuito deriva un producto más, y quien adopta la herramienta decide en su primera semana algo que todavía no puede decidir.

**Lo que el estándar gobierna en este marco es el dominio.** El agregado sale del control record, los casos de uso y los eventos se nombran con el término de acción, y el documento OpenAPI lleva ese término en su `operationId` y los tags de los dos niveles. **La trazabilidad vive en el documento de la API**, y es lo que vuelve barata esa decisión.

**Lo que queda fijado.** Comparar las URLs carácter a carácter con el documento publicado del Service Domain corresponde a quien implementa el estándar como contrato de interoperabilidad entre entidades, y queda fuera de lo que un servicio interno necesita.

**Lo que el mecanismo deja al equipo.** El contrato del repositorio declara la unión de los métodos que las operaciones de la base necesitan, que son `save` si alguna cambia estado y `findById` si alguna actúa sobre uno que existe.

En `Execute` y en `Control` el efecto sobre el agregado queda marcado con un comentario, porque depende de la capacidad de negocio que el equipo escribe.

**Y un andamio dice lo que hay.** Una operación cuyo efecto la derivación deja al equipo lee, responde y escribe en su comentario qué falta y en qué orden, que es escribir el efecto, guardar y publicar.

La razón es que guardar un agregado que conserva su estado y anunciar un hecho que todavía no ocurre llevarían a un suscriptor a actuar sobre ello. El evento de esa operación lo escribe quien escribe el efecto, con el del `Initiate` al lado como ejemplo.

**Recorte declarado.** De los diecisiete términos de acción que el estándar normaliza, la línea escribe **siete**, que son `Initiate`, `Register` y `Evaluate`, los tres que crean el agregado, más `Update`, `Retrieve`, `Execute` y `Control`.

Son los que tienen plantilla, y una plantilla se gana su lugar cuando un caso la ejercita. La validación de los artefactos exige que una base nombre términos de esos siete, declare exactamente una creación y lea el agregado de vuelta.

## 11. Eventos de dominio

Todo producto de la línea lleva la **capacidad de publicar**, que son la clase base `DomainEvent` en `shared/domain/`, el puerto de publicación declarado en el artefacto de contratos, su adaptador en proceso en `platform/events/`, y un evento por cada operación que cambia estado **y cuyo efecto la derivación escribe**.

Cada plantilla lo declara en lo que realiza, y lo que el producto publica el día que se deriva es consecuencia de las operaciones elegidas. Un producto cuyas operaciones consultan lleva el puerto y su adaptador, y la tabla de eventos de su readme aparece cuando tiene filas.

Una operación de andamio trae su evento el día que alguien escribe el efecto, porque el hecho que anuncia ocurre ahí.

**Las dos plantillas la realizan, cada una con la mecánica de su forma.** La hexagonal registra el adaptador en el módulo de plataforma y lo inyecta por token, y la de funciones lo construye en su raíz de composición y lo pasa al caso de uso, porque un host de funciones resuelve sus dependencias ahí.

El caso de uso es el mismo de los dos lados, porque recibe el puerto y publica.

**Por qué la capacidad viaja con la plantilla y queda fuera del cuestionario.** El conjunto de operaciones de un producto queda fijado al derivar y la lógica de negocio del equipo se escribe después, así que el día que alguien agrega la primera operación que cambia estado publicar cuesta una línea.

La asimetría es lo que lo decide, porque quitar del producto una pieza cuesta borrar tres archivos y escribirla después cuesta reconstruir el puerto, el adaptador y su cableado a mano. Es la misma razón con que la plantilla trae las pruebas de ejemplo.

**El destino del evento es una capacidad reutilizable.** El adaptador en proceso cubre el mínimo y el puerto anticipa su reemplazo, de modo que entregar el evento al bus institucional es la capacidad C-03 del catálogo de la Fase 3 y se incorpora al producto ya escrito conservando el dominio y la aplicación.

El reparto lo decide la línea hexagonal, porque emitir es código de dominio y de aplicación, y el transporte es infraestructura detrás de un puerto, que es lo que un módulo del catálogo reemplaza.

## 12. Reglas del modelo

| Regla | Tipo | Expresión en el modelo |
| :---- | :---- | :---- |
| Al menos una capacidad | Obligatoriedad | `at-least-one-capability` |
| Agregados con nombre propio dentro del contexto | Unicidad | `distinct-aggregates` |
| Agregado condicionado al Service Domain | Dependencia | `aggregateName.defaultFrom` |
| Business Domain, nombre de capacidad y entidad gobernada, solo para una capacidad declarada | Dependencia | `declared-businessdomain`, `declared-capabilityname`, `declared-controlrecordname` |

Las reglas residen en el modelo, y esa separación es lo que permitió ampliar la variabilidad en la Fase 3 conservando la herramienta.

## 13. Entrada resuelta

La resolución del modelo produce un documento que el mecanismo de derivación consume, y que se admite también como entrada de la vía no interactiva, de modo que la ejecución asistida y la automatizada consuman la misma forma.

Es el artefacto que hace verificable el determinismo de RF-05, porque dos ejecuciones con la misma entrada resuelta producen estructuras equivalentes.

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

**Recorrido de una resolución.** Los puntos se resuelven en el orden declarado, y `projectName` se valida contra su patrón.

`serviceDomains` se resuelve contra el espacio de selección y fija la entrada de dominio de cada capacidad, y a partir de ella `aggregateName` toma su valor por defecto de `suggestedAggregate`.

La base de operaciones la declara esa entrada, y el registro del producto la escribe para que volver a derivarlo desde su propio registro produzca lo mismo. El resultado deja cada punto con un valor único y normalizado.

Tres propiedades del recorrido, que son de la resolución y no de la pantalla:

- **Lo que la pregunta no acepta se rechaza en la pregunta**, que queda abierta con la forma, el ejemplo y lo recibido. Vale también para una selección múltiple por debajo de su mínimo, y lo obligatorio se comprueba sobre lo escrito, de modo que un punto sin patrón exija igual una respuesta.
- **La tecla de escape retrocede una pregunta** y, cuando no queda ninguna atrás, sale. Retroceder vuelve a la última pregunta realmente hecha, que es la que la persona respondió, y olvida lo que dependía de ella. En la revisión final la tecla sale, porque es la última pantalla y la revisión ofrece enmendar cualquier respuesta.
- **Cancelar es una salida prevista**, de modo que las dos escriben `Cancelled. Nothing was written.` y terminan con el código que un shell usa para un comando interrumpido.

**La plantilla se decide antes de la primera pregunta del modelo**, porque lo que se deriva decide qué es el producto, y con eso un rechazo por plantilla o por catálogo ilegible llega antes de que nadie escriba nada.

Si la invocación no la nombra, se pregunta, con una opción por plantilla ofrecida. Las tres propiedades rigen dentro de una terminal, y fuera de ella el rechazo es el de siempre.

**Límite asumido.** La tecla de escape en la primera pregunta del modelo sale del comando, porque elegir la plantilla es su propio acto antes del cuestionario y el resolvedor del núcleo conoce solo este modelo.

Hacerle aceptar una pregunta que está fuera del modelo acoplaría el núcleo al catálogo por una tecla. El día que una plantilla traiga su propio modelo de variabilidad, elegirla pasa a ser la primera pregunta del cuestionario y el límite se resuelve con ella.

## 14. El modelo de características de la línea

### 14.1 Qué es

Un modelo de características describe una familia de productos como **una sola jerarquía**, con una característica raíz de la que todo cuelga, cada hija declarada obligatoria u opcional respecto de su padre, las que admiten varias opciones declarando cuántas, y un conjunto de reglas entre ramas distintas.

Con eso queda definido lo que el modelo existe para definir, que es **qué selección de características produce un producto legítimo de la familia**.

Las secciones anteriores declaran cada decisión por separado, con su clase, sus valores y su condición de oferta.

El modelo de características agrega las tres cosas que completan ese cuadro, que son la **jerarquía**, la **cardinalidad** de lo que admite varias opciones, y la **noción de validez** de una selección completa.

**Por qué la cardinalidad en lugar de grupos de hermanas.** La forma clásica agrupa características hermanas y declara que se elige una, o una o más, de entre ellas.

Acá las opciones de una característica son entradas del catálogo o del espacio de selección, y cambian cuando alguien publica un activo. Entonces la característica declara **cuántas** admite y **de dónde** salen, en lugar de listarlas.

La consecuencia es que publicar una plantilla o un módulo deja el modelo intacto, y que el árbol describe la línea en lugar del estado del catálogo en una fecha.

El archivo es `feature-model.json`, con su esquema al lado, y es el único que guarda la jerarquía, porque todo lo demás que el árbol afirma vive en los artefactos que ya lo declaraban.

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

**Qué entra al árbol.** Una característica existe en el árbol cuando una configuración puede tenerla o dejarla fuera.

La base de operaciones de una capacidad la declara su entrada en el espacio de selección y la lleva toda configuración que realice esa capacidad, de modo que vive donde se declara.

**El nivel del contexto es lo que sostiene la cardinalidad de la capacidad.** Un producto aloja un bounded context y ese contexto realiza **una o más** capacidades del estándar, cada una con su agregado.

Por eso la capacidad cuelga del contexto, porque lo que un producto tiene uno de es el contexto y lo que admite varios son las capacidades que el contexto realiza.

**Las dos primeras ramas son lo común de la familia**, y están en el árbol por la misma razón que lo variable, que es que el modelo diga qué comparten los productos que describe.

La arquitectura común reúne los invariantes de §5, y la API documentada es la condición de pertenencia que el alcance de la familia exige.

**Dos ramas más las aporta la plantilla, que son los eventos de dominio y las pruebas de ejemplo.** Están en el árbol como obligatorias porque las dos plantillas las escriben en todo producto que derivan.

Que viajen con el producto es la razón de §11, porque lo que es barato de quitar y caro de agregar después viaja con él. Lo que un producto lleva lo dice el manifiesto de la plantilla de la que nace.

### 14.3 Las reglas entre ramas

Dos condiciones relacionan características de ramas distintas, y cada una nombra qué la hace cumplir, de modo que una regla escrita acá es una regla que algo rechaza.

| Regla | Qué exige | Qué la hace cumplir |
| :---- | :---- | :---- |
| Dos capacidades no comparten el nombre de su agregado | Que cada capacidad del contexto nombre su agregado de una manera propia | Una restricción del modelo de variabilidad, comprobada antes de construir el plan |
| Una capacidad reutilizable exige la forma que sirve | Que la forma de producto que la plantilla deriva sea una que el módulo declare servir | El primer rechazo de la composición, que compara las dos formas antes de producir un solo cambio |

**La segunda es la que más dice sobre la línea.** Hoy los módulos del catálogo sirven a la forma hexagonal, de modo que un producto derivado de la plantilla de funciones realiza sus capacidades con lo que la plantilla escribe.

Es una combinación que el modelo declara inválida y que la herramienta rechaza nombrando la causa, en lugar de componer un producto que no la admite.

### 14.4 Qué es una configuración válida

Una selección de características es válida cuando cumple tres condiciones a la vez, que son que **toda característica obligatoria está presente** siempre que lo esté su padre, que **cada característica que admite opciones respeta cuántas admite**, y que **las dos reglas entre ramas se cumplen**.

Un producto de la familia es el resultado de una configuración válida, y el mecanismo produce únicamente productos de configuraciones válidas.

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
| La misma de arriba, con la plantilla de funciones | La segunda regla entre ramas, porque los módulos del catálogo declaran servir a la forma hexagonal y la composición lo rechaza antes de tocar un archivo |

**Cómo se comprueba que esto siga siendo cierto.** La validación de los artefactos exige que el árbol tenga una sola raíz, que todo padre exista y que toda característica llegue a la raíz, y que cada tiempo de ligado del árbol sea uno de los que el modelo de variabilidad usa. Las tres comprobaciones se probaron rompiéndolas.

### 14.5 Qué realiza cada característica

Un modelo de características describe el espacio del problema, y lo que resta es decir cuál activo construye cada una de sus nueve características.

El modelo de referencia lo llama **mapeo** y lo sitúa entre el análisis del dominio y su implementación, de modo que se establece una vez y vale para todos los productos.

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

**Por qué declara el activo.** Es la razón de §14.1 aplicada al mapeo, porque publicar un activo deja el modelo intacto. Si la característica nombrara sus activos, cada módulo publicado sería un cambio de este archivo y el árbol pasaría a describir el estado del catálogo en una fecha.

Un punto de variación es parte del modelo y declara en su campo `affects` qué archivos del producto toca, así que nombrar el punto alcanza para seguir el mapeo hasta el archivo.

**Cómo se comprueba.** La validación de los artefactos exige el mapeo completo, con todo punto nombrado en `realisedBy` existiendo, todo `realises` nombrando una característica que existe, y cada característica con algo que la realice. Las tres comprobaciones se probaron rompiéndolas.

### 14.6 Cómo se decide que una configuración es válida

La definición de §14.4 la aplica una función del núcleo que recibe el árbol y la selección resuelta, que son las respuestas del cuestionario, la plantilla elegida y las capacidades reutilizables, y devuelve toda razón por la que esa selección deja de ser válida.

La derivación la invoca **antes de construir el plan**, de modo que un producto se escribe cuando su configuración es válida.

Las características que todo producto lleva entran a la configuración por lo que la plantilla declara realizar: una plantilla que realiza la API HTTP documentada es lo que pone esa característica en la configuración del producto que deriva.

| Qué decide | Quién lo decide | Cuándo |
| :---- | :---- | :---- |
| Qué se ofrece, y qué respuesta se acepta | Las restricciones del modelo de variabilidad | En la pregunta que produce la respuesta |
| Si la selección entera es una configuración válida | La comprobación contra el árbol | Al cerrar la selección, antes de derivar |

Son dos preguntas distintas y las dos hacen falta, porque rechazar en la pregunta conserva las demás respuestas y decidir sobre el árbol es lo que permite afirmar que el mecanismo produce únicamente productos que la línea admite.

Una regla declarada en el modelo y sin comprobación en la versión instalada **hace inválida la configuración**, porque una regla escrita sin mecanismo es la forma en que una regla deja de cumplirse.

[image1]: <../Insumos/Diagramas/MG-01_fig1_estructura_canonica.svg>
[image2]: <../Insumos/Diagramas/MG-01_fig2_clases_de_variabilidad.svg>
[image3]: <../Insumos/Diagramas/MG-01_fig3_modelo_de_caracteristicas.svg>
