# Variabilidad y forma del producto generado

## 1. Estructura canónica

El código del negocio vive bajo `src/contexts/`, en tres niveles.

**El subdominio.** Un subdominio es una pieza del negocio que el producto posee, y tiene una carpeta nombrada como su agregado. Hay una por cada capacidad del estándar que el producto realiza, y las propias del equipo tienen la misma forma.

**El dominio, la aplicación y la infraestructura.** Dentro del subdominio, `domain/` tiene lo que el negocio es, `application/` lo que el producto hace con él, e `infrastructure/` por dónde entra una petición y dónde queda guardado el agregado. Son las tres capas de la arquitectura hexagonal.

**El rol.** Dentro de esas tres, cada rol que se repite tiene su propia carpeta, de modo que el agregado, su contrato de persistencia, sus eventos y los tipos de su superficie HTTP se encuentran por la ruta.

**Lo que excede a un subdominio.** Vive fuera de `contexts/`, repartido por a quién sirve: `shared/` lo que todos usan, `platform/` lo que la línea aporta, `config/` la configuración externalizada, y `application/` junto con `infrastructure/` lo que cruza dos subdominios.

```
src/
  contexts/
    <subdominio>/
      domain/
        model/ · ports/ · events/ · services/
      application/
      infrastructure/
        http/ · http/dtos/ · persistence/
  application/
  infrastructure/
    http/openapi.ts
  shared/
    domain/
  platform/
    http/endpoints/ · http/pipeline/ · http/openapi.port.ts
    logging/ · observability/ · configuration/ · events/
  config/
  main.ts · app.module.ts · platform.module.ts
test/
```

## 2. Reglas de dependencia

Cada capa declara qué puede importar, y lo que no está declarado queda rechazado.

| Origen | Destino permitido |
| :---- | :---- |
| `domain` | Únicamente `domain` |
| `application` | `application` y `domain` |
| `infrastructure` | `infrastructure`, `application`, `domain` y `config` |
| `config` | Únicamente `config` |

**Cómo se comprueba.** Las reglas se comprueban por análisis estático sobre las rutas de importación, con el rol y el subdominio leídos de la ruta de cada archivo. Que todo archivo bajo `src/` tenga un rol declarado es condición de la comprobación, así que uno que no lo tenga se rechaza por su nombre.

**Severidad.** El incumplimiento se reporta como error, de modo que un proyecto que lo tenga queda sin superar su verificación. Esa severidad es la que da contenido a RNF-03, porque una regla que solo advierte deja de restringir.

## 3. Convenciones de nomenclatura

Un nombre dice el rol de lo que nombra, de modo que se reconozca sin abrir el archivo.

| Aspecto | Convención | Ejemplo |
| :---- | :---- | :---- |
| Idioma | Inglés, con los nombres del dominio tomados del Service Domain | `PartyReference` |
| Carpetas | El agregado en kebab-case, y adentro el rol | `contexts/party-reference/domain/model/` |
| Archivos | Kebab-case, con el rol como sufijo | `party-reference.entity.ts` |
| Clases y tipos | PascalCase, con el rol como sufijo | `PartyReferenceRepository` |
| Agregado y evento | El nombre del negocio, el evento en pasado | `PartyReference`, `PartyReferenceRegistered` |
| Caso de uso | Término de acción, agregado y rol | `RegisterPartyReferenceUseCase` |
| Símbolo de un puerto | Mayúsculas con guion bajo | `PARTY_REFERENCE_REPOSITORY` |
| Imports | El alias `@/`, que apunta a `src/` | `@/contexts/party-reference/domain/model/party-reference.entity` |

## 4. Frontera del contrato externo

Los tipos que un adaptador de entrada expone al exterior son distintos de los objetos de dominio, y el adaptador traduce entre unos y otros.

**Dónde viven.** En `infrastructure/http/dtos/` del subdominio, con un tipo de entrada por cada operación que recibe datos y uno de salida por agregado. Cada uno se declara como esquema, y el controlador es el único que conoce las dos formas.

**Por qué son dos contratos.** Cada uno responde a algo distinto y cambia cuando eso cambia. El objeto de dominio responde a las reglas del negocio, y el tipo expuesto al acuerdo con quienes consumen el servicio.

**El documento de la API.** Los tipos expuestos son explícitos, de modo que son la fuente de la que se deriva el documento de la API, en cumplimiento de RF-04.

## 5. Invariantes de la familia

El modelo de variabilidad declara también lo que no varía, que es lo que todo producto de la familia comparte cualquiera sea la selección con que se derive.

| Invariante | Qué conserva en todo producto |
| :---- | :---- |
| Estructura canónica | Un subdominio por capacidad bajo `src/contexts/`, con `domain/`, `application/` e `infrastructure/` adentro y una carpeta por rol en cada una |
| Reglas de dependencia | `domain` alcanza únicamente `domain`, cada subdominio alcanza lo suyo, y el incumplimiento se reporta como error |
| Convenciones de nomenclatura | Inglés, kebab-case con el rol como sufijo en carpetas y archivos, y PascalCase en clases y tipos |
| Frontera del contrato externo | Un tipo de entrada por operación que recibe datos y uno de salida por agregado, declarados en `infrastructure/http/dtos/` |
| Un bounded context por producto | Un contexto por producto, que realiza una o más capacidades del estándar, cada una con su propio agregado |
| Metadato de dominio | `project.json` con el área, el grupo y la capacidad del producto, y por cada capacidad realizada su control record, su agregado y sus operaciones |
| Configuración externalizada | `config/` con el esquema de las variables del entorno y su validación al arrancar, que falla nombrando cada variable que no cumple |
| Lenguaje y gestor de paquetes | TypeScript y npm, con un solo archivo de bloqueo y un solo registro privado que verificar |
| Protocolo del adaptador de entrada | REST sobre HTTP, con el núcleo declarando puertos y otro protocolo entrando como un adaptador más |

## 6. Clases de variabilidad

La variabilidad que el proyecto modela son **once piezas**, y cada una es una decisión que cambia el producto que se genera. Cada pieza declara qué le hace al producto la decisión que resuelve, y ese efecto es el que las agrupa en dos clases.

**Identidad.** Nombra al producto o a algo que contiene, de modo que responderla distinto deja el mismo conjunto de archivos con otro nombre.

| Pieza | Qué cambia en el producto |
| :---- | :---- |
| `productCapability` | El nombre del bounded context que el producto aloja |
| `projectName` | La carpeta raíz del producto y el nombre de su paquete |
| `description` | La descripción que publican el paquete y el readme |
| `owner` | El equipo responsable que el registro declara |
| `authorEmail` | El contacto que declaran el registro y el paquete |
| `businessDomain` | El grupo de la capacidad, y el área que se deriva de él |
| `capabilityName` | El nombre de la capacidad que el producto realiza |
| `aggregateName` | El nombre del agregado, de su subdominio y de sus archivos |

**Selección.** Incorpora piezas al producto, cada una con los archivos que produce, de modo que responderla distinto cambia **cuántos archivos** tiene.

| Pieza | Qué cambia en el producto |
| :---- | :---- |
| `serviceDomains` | Cuántos subdominios tiene el producto, cada uno con su agregado y su base de operaciones |
| `template` | La forma del producto, que es un servidor propio o una función en un host |
| `modules` | Los adaptadores que el producto incorpora detrás de un puerto |

## 7. Espacio de selección de dominio

Lo que varía en el dominio es la capacidad de negocio que el producto realiza, y cada capacidad se elige de un conjunto declarado.

**Qué se decide en el dominio.** La capacidad que el producto realiza, el grupo del estándar que la contiene y el nombre del agregado que la gobierna. Las tres quedan escritas en el registro del producto como el metadato que lo ubica en el estándar.

`service-landscape.json` declara las capacidades disponibles, y `business-domains.json` los grupos entre los que se elige.

### 7.1 Las capacidades disponibles

| Campo | Qué aporta |
| :---- | :---- |
| `businessArea`, `businessDomain` | El área y el grupo que la contienen |
| `serviceDomain` | El nombre del bounded context |
| `plainName`, `plainDescription` | La capacidad en lenguaje de negocio, de redacción propia |
| `description` | Qué modela, transcrito de su documento publicado |
| `controlRecord` | La entidad que gobierna |
| `suggestedAggregate` | El agregado sugerido, en PascalCase |
| `baseOperations[]` | Las operaciones con que arranca, en el orden de sus rutas |

*Archivo: `src/domain-space/service-landscape.json` - las doce entradas viven en un arreglo; se muestra la primera*

```json
{
  "$schema": "./service-landscape.schema.json",
  "schemaVersion": "1.0",
  "serviceDomains": [
    {
      "businessArea": "Operations and Execution",
      "businessDomain": "Loans and Deposits",
      "serviceDomain": "Consumer Loan",
      "plainName": "Consumer loan",
      "description": "Handles the fulfillment of a consumer loan product, including the initial set-up of the loan facility and the scheduled and ad-hoc processing tasks of the product.",
      "plainDescription": "A loan the bank gives a person, which is then paid back in instalments over an agreed term.",
      "controlRecord": "Consumer Loan Facility",
      "suggestedAggregate": "ConsumerLoan",
      "baseOperations": ["initiate", "retrieve"]
    }
    // ...
  ]
}
```

### 7.2 Los grupos entre los que se elige

Nueve grupos del estándar, cada uno con su área, en `business-domains.json`.

| Business domain | Business area |
| :-- | :-- |
| Customer Management · Sales · Servicing · Cross Channel | Sales and Service |
| Loans and Deposits · Payments · Account Management · Operational Services · Collateral Administration | Operations and Execution |

*Archivo: `src/domain-space/business-domains.json` - los nueve grupos viven en un arreglo; se muestra el primero y los ocho restantes van elididos*

```json
{
  "$schema": "./business-domains.schema.json",
  "schemaVersion": "1.0",
  "businessDomains": [
    {
      "name": "Customer Management",
      "businessArea": "Sales and Service",
      "description": "The relationship with the customer and what the institution knows about them: their data, their agreements, their consents and what they are eligible for."
    }
    // ...
  ]
}
```

### 7.3 Una capacidad fuera del catálogo

El marco admite que un producto realice una capacidad que el espacio no ofrece, siempre que registre el grupo del estándar que la contiene y conserve el metadato de dominio completo.

**Qué se escribe.** Dos valores, que son el grupo elegido entre los nueve y el nombre de la capacidad, validado con el mismo patrón que el de una capacidad del catálogo.

**Qué se deriva.** El área sale del grupo, la entidad gobernada es la capacidad misma, y el agregado se escribe de su nombre en PascalCase, con un valor dado en la invocación ganando sobre esa derivación.

## 8. Puntos de variación

Un punto de variación es una pieza que se resuelve preguntando o leyendo su valor, y el archivo `variability-model.json` los declara en tres listas, con su esquema haciéndolos exigibles.

| Lista | Cantidad | Qué agrupa |
| :---- | :---- | :---- |
| **Producto** | 6 | Lo que se decide una vez, sobre el producto entero |
| **Capacidad** | 3 | Lo que se decide una vez por cada capacidad que el producto realiza |
| **Activos** | 2 | Las piezas cuyas opciones son activos que el catálogo publica |

**La lista del producto.** Sus puntos se resuelven una vez para el producto entero.

| Identificador | Obligatorio | Valores |
| :---- | :---- | :---- |
| `productCapability` | Sí | Nombre, cada palabra capitalizada, hasta 60 caracteres |
| `serviceDomains` | Sí, al menos una | Capacidades del espacio de selección, o una declarada |
| `projectName` | Sí | kebab-case, hasta 50 caracteres |
| `description` | Sí | Texto de una línea, hasta 160 caracteres |
| `owner` | Sí | Nombre del equipo responsable, hasta 60 caracteres |
| `authorEmail` | Sí | Dirección de correo |

**La lista de la capacidad.** Sus puntos se resuelven una vez por cada capacidad que el producto realiza, y toman su valor por defecto de la que se está resolviendo, que el modelo nombra `capability`.

| Identificador | Obligatorio | Valores |
| :---- | :---- | :---- |
| `businessDomain` | Sí | Uno de los nueve grupos del estándar |
| `capabilityName` | Sí | Nombre, cada palabra capitalizada, hasta 60 caracteres |
| `aggregateName` | Sí | PascalCase, hasta 40 caracteres |

**La lista de los activos.** Sus puntos declaran el origen de sus opciones en lugar de listarlas, porque las publica el catálogo.

| Identificador | Qué elige | De dónde salen sus opciones |
| :---- | :---- | :---- |
| `template` | Exactamente una plantilla, que decide el modelo de ejecución y la forma del código del producto | Las entradas de tipo plantilla del catálogo, de las que se ofrecen las activas |
| `modules` | Cualquier número de capacidades reutilizables, cada una detrás de un puerto del producto | Las entradas de tipo módulo del catálogo que sirven a la forma del producto |

**Cómo se ve el archivo.** Las tres listas son tres claves del mismo archivo, y cada punto es una entrada suya.

*Archivo: `src/model/variability-model.json` - las tres listas, con una entrada de cada una*

```json
{
  "$schema": "./variability-model.schema.json",
  "schemaVersion": "2.0",
  // La lista del producto: se resuelve una vez, sobre el producto entero
  "variationPoints": [
    {
      "id": "projectName",
      "class": "identity",
      "type": "string",
      "required": true,
      "bindingTime": "derivation",
      "stage": "Project",
      "prompt": "Project name",
      "validation": {
        "pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$",
        "maxLength": 50,
        "format": "kebab-case",
        "example": "bnpl-api"
      },
      "affects": ["package.json#name", "<project root>/", "project.json#name"]
    },
    // ...
  ],
  // La lista de la capacidad: se resuelve una vez por cada capacidad realizada,
  // sobre la respuesta que `over` nombra
  "perCapability": {
    "over": "serviceDomains",
    "label": "capability",
    "points": [
      {
        "id": "businessDomain",
        "class": "identity",
        "type": "selection",
        "required": true,
        "bindingTime": "derivation",
        "stage": "Capability",
        "prompt": "Business domain that contains the capability",
        "source": "domain-space/business-domains.json",
        "affects": [
          "project.json#domain.realises[].businessDomain",
          // ...
        ]
      },
      // ...
    ]
  },
  // La lista de los activos: sus opciones las publica el catálogo
  "assets": [
    {
      "id": "modules",
      "class": "selection",
      "type": "multi-select",
      "bindingTime": "composition",
      "source": "catalog.modules",
      "summary": "Reusable capabilities the product incorporates, such as relational persistence or telemetry export.",
      "affects": [
        "project.json#modules",
        // ...
      ]
    }
    // ...
  ],
  // ...
}
```

**Las restricciones que una selección cumple.** Viven en el arreglo `constraints` del mismo archivo, y la derivación las comprueba antes de escribir un archivo.

| Restricción | Qué exige |
| :---- | :---- |
| `at-least-one-capability` | Que el producto realice al menos una capacidad |
| `distinct-aggregates` | Que dos capacidades del producto nombren distinto su agregado |
| `declared-businessdomain`, `declared-capabilityname` | Que el grupo y el nombre se respondan solo para una capacidad declarada fuera del catálogo |

Que residan en el modelo es lo que permitió ampliar la variabilidad en la Fase 3 conservando la herramienta.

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

[image3]: <../Insumos/Diagramas/MG-01_fig3_modelo_de_caracteristicas.svg>
