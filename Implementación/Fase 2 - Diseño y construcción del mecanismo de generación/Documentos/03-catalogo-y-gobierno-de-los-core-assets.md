# Catálogo y gobierno de los core assets

## 1. Qué es un core asset

Un core asset es un artefacto que la línea publica para que los productos lo reutilicen, en lugar de que cada equipo lo escriba de nuevo.

Todos viven como paquetes publicados en el registro de la organización, bajo el espacio de nombres `@bsl`, y el catálogo es el manifiesto que declara cuáles existen, en qué paquete reside cada uno y quién responde por él.

**Los cuatro tipos que el catálogo reconoce.**

| Tipo | Qué aporta | Cuándo lo usa un producto |
| :---- | :---- | :---- |
| Plantilla | Los archivos de un producto entero y su forma | Al derivarse |
| Módulo | Una o más capacidades técnicas transversales | Al incorporarlo |
| Contract package | Los puertos técnicos de la línea | Siempre |
| Activo base | El tipo que tuvo la plantilla antes de que hubiera más de una | La herramienta CLI lee una entrada suya como plantilla |

**Tres condiciones son comunes a todo activo**, con independencia de su tipo.

| Condición | Contenido |
| :---- | :---- |
| Responsable declarado | Todo activo tiene un equipo responsable nombrado en el catálogo |
| Versionado | Todo activo se distribuye con una versión que sigue el versionado semántico |
| Dependencias declaradas | Todo activo declara de qué otros activos depende, y en qué versión |

**Los nueve activos que el catálogo ofrece hoy**.

| Entrada | Tipo | Paquete |
| :---- | :---- | :---- |
| `contracts` | Contract package | `@bsl/contracts` |
| `nestjs-hexagonal-api` | Plantilla | `@bsl/nestjs-hexagonal-api` |
| `azure-functions-api` | Plantilla | `@bsl/azure-functions-api` |
| `persistence` | Módulo | `@bsl/persistence` |
| `observability` | Módulo | `@bsl/observability` |
| `crypto` | Módulo | `@bsl/crypto` |
| `authentication` | Módulo | `@bsl/authentication` |
| `messaging` | Módulo | `@bsl/messaging` |
| `notifications` | Módulo | `@bsl/notifications` |

La herramienta CLI no es un core asset, porque es el mecanismo que los usa y no algo que un producto derivado reutilice.

## 2. Dónde viven

| Repositorio | Contenido |
| :---- | :---- |
| `bsl-catalog` | El manifiesto del catálogo y sus políticas de revisión |
| `bsl-assets` | El contrato, las plantillas bajo `packages/templates/`, los módulos bajo `packages/modules/` y la herramienta, como paquetes independientes |

La vista muestra los dos repositorios, los paquetes que cada uno publica y el registro privado desde el que la herramienta CLI los resuelve.

![][image2]

## 3. El catálogo

El catálogo es un manifiesto declarativo, y una entrada no contiene el activo sino que lo describe y señala dónde reside.

| Campo | Contenido |
| :---- | :---- |
| `id` | Nombre único del activo dentro del catálogo, en kebab-case |
| `type` | Plantilla, módulo, contract package o activo base |
| `package` | Paquete donde reside el artefacto distribuible |
| `owner` | El equipo que responde por el activo |
| `description` | Qué capacidad aporta |
| `contractVersion` | Versión mayor del contrato que implementa. Obligatoria para un módulo, admitida para una plantilla y prohibida para el contract package y para un activo base |
| `serves` | Las formas de producto que el manifiesto del módulo declara servir. Admitida solo para un módulo |
| `status` | `proposed`, `active` o `deprecated` |

*Archivo: `catalog.json` en `bsl-catalog` - un arreglo `assets` con una entrada por activo, con dos de las nueve*

```json
{
  "$schema": "./catalog.schema.json",
  "schemaVersion": "1.0",
  // Una entrada por activo, y ninguna contiene el activo
  "assets": [
    {
      // El nombre con que se lo pide, y su tipo
      "id": "contracts",
      "type": "contract-package",
      // Dónde reside el artefacto distribuible
      "package": "@bsl/contracts",
      // Quién responde por él
      "owner": "Line governance",
      "description": "Declaration of the technical ports of the line.",
      // Si se ofrece al derivar o al componer
      "status": "active"
    },
    // ...
    {
      "id": "persistence",
      "type": "module",
      "package": "@bsl/persistence",
      "owner": "Line governance",
      "description": "Relational persistence capability: connection to the product store and execution of statements inside a transaction. The product writes its own repository adapter on top of it.",
      // Los dos campos que solo un módulo lleva: la versión mayor del contrato
      // que implementa, y las formas de producto a las que sirve
      "contractVersion": 0,
      "serves": [
        {
          "shape": "nestjs-hexagonal",
          "version": 4
        }
      ],
      "status": "active"
    }
  ]
}
```

![][cap1]

El listado del almacén muestra lo que el catálogo decide. La primera línea nombra la versión del catálogo y de qué fuente salió, y cada fila trae el estado de su entrada, que es lo que decide si una plantilla se puede derivar o solo mirar.

## 4. Quién gobierna el catálogo

El catálogo vive en un repositorio bajo control de versiones y se publica desde ahí como paquete, de modo que todo el ciclo ocurre sobre el repositorio y no sobre una consola de administración.

Cambiar el catálogo es editar su manifiesto, y eso se hace con una propuesta de cambio sobre el repositorio, que alguien revisa y aprueba antes de que entre. El historial queda en el repositorio, con quién propuso cada entrada, quién la aprobó y cuándo.

**Quién aprueba.** El rol responsable del gobierno de la línea, declarado en un `CODEOWNERS` sobre la ruta del manifiesto, lo que hace que ninguna propuesta sobre esa ruta pueda integrarse sin su revisión. El marco fija que ese rol existe y que su revisión es obligatoria, y cada organización decide a quién se lo asigna.

Con eso la línea tiene un catálogo con modelo de propiedad sin desplegar ni operar una aplicación, que es lo que RF-16 exige.

**Cómo se incorpora un activo al catálogo**, en cinco pasos.

| # | Paso |
| :---- | :---- |
| 1 | El activo cumple las condiciones de validez de su tipo y está publicado en el registro |
| 2 | Se abre una propuesta de cambio sobre el repositorio del catálogo, agregando su entrada con estado `proposed` |
| 3 | El responsable del gobierno la revisa y la aprueba, y la propuesta se integra |
| 4 | La entrada pasa a `active` |
| 5 | Se publica una versión nueva del catálogo |

El quinto paso llega después de que el registro sirva el paquete, y el orden de la publicación lo garantiza: el catálogo se publica al final de todos los activos, porque una entrada `active` nombra un paquete que el registro tiene, y publicarla antes ofrecería un activo que todavía no existe.

**El recorrido de `azure-functions-api`**, que es la última plantilla que entró al catálogo, muestra los cinco pasos sobre un activo real.

| Paso | Qué ocurrió |
| :---- | :---- |
| 1 | El paquete `@bsl/azure-functions-api` superó su verificación y se publicó en el registro |
| 2 | Se propuso su entrada en el manifiesto, con `status: "proposed"` |
| 3 | El responsable del gobierno revisó la propuesta sobre el repositorio del catálogo |
| 4 | La entrada pasó a `active`, con lo que `bsl new --template azure-functions-api` dejó de rechazarse |
| 5 | Se publicó la versión nueva del catálogo, y desde ahí la plantilla quedó ofrecida a quien instale la herramienta CLI |

## 5. Cómo se publica un activo

Publicar un activo es subir su paquete al registro, que es el acto que lo pone a disposición de los productos.

**Hoy se publica de forma local**, con la credencial de quien publica, porque la línea tiene un solo responsable y eso alcanza para construirla y verificarla.

**La forma esperada en la organización es un flujo gobernado**, donde la publicación la dispara la integración del cambio y la credencial vive en ese flujo y no en una máquina.

Lo que no depende de quién publique es que el activo esté sano, porque eso lo declara el propio paquete y el gestor lo ejecuta antes de subirlo.

*Archivo: `packages/modules/persistence/package.json` - lo que declara un activo publicable, con el resto recortado*

```json
{
  // Identidad del paquete en el registro
  "name": "@bsl/persistence",
  "version": "0.9.0",
  // Qué viaja dentro del paquete publicado
  "files": [
    "dist",
    "bsl-module.json",
    "templates"
  ],
  "scripts": {
    // Lo que el activo debe superar para considerarse válido
    "verify": "npm run verify:manifest && npm run lint && npm run test && npm run build",
    // La puerta que el gestor ejecuta antes de subirlo al registro
    "prepublishOnly": "npm run verify && node ../../../scripts/verify-publish-order.mjs"
    // ...
  }
  // ...
}
```

## 6. Escala de adaptación de un activo instalado

Un producto derivado recibe los core assets de dos maneras distintas, y de eso depende qué puede cambiar el equipo y qué puede traer de la línea más adelante.

**Lo que queda copiado dentro del producto derivado** son los archivos que la plantilla escribe al derivarlo. El paquete de la plantilla no queda como dependencia, así que esos archivos son código del equipo desde el primer commit y se editan sin pedir permiso.

**Lo que queda instalado como dependencia** son el contrato y los módulos que se incorporen. Ese código vive en `node_modules`, el equipo no lo edita, y cuando se publica una versión nueva del activo el equipo la trae actualizando esa dependencia, con la herramienta CLI en el caso de un módulo.

Un equipo puede adaptar un activo instalado de tres formas, y cada una determina si después podrá actualizar esa dependencia a las versiones que se publiquen del activo.

| Nivel | En qué consiste | Qué pasa con las versiones posteriores |
| :---- | :---- | :---- |
| Configurar | Fijar los valores que el activo declara como configurables | El equipo puede actualizar la dependencia cuando quiera |
| Sustituir el adaptador | Realizar el puerto con una implementación propia y registrarla en lugar de la que el activo provee | El equipo puede actualizarla igual, porque el activo no se modificó. El mantenimiento de esa implementación es suyo |
| Bifurcar | Copiar los fuentes del activo al producto derivado y retirar la dependencia | Ya no hay dependencia que actualizar, y el mantenimiento de esos fuentes queda en el equipo |

[cap1]: <../Insumos/Evidencias/MG-03_cap1_almacen_de_plantillas.png>
[image2]: <../Insumos/Diagramas/MG-03_fig3_contenedores_de_la_linea.svg>
