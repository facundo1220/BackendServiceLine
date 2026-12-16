# Catálogo y gobierno de los core assets

## 1. Qué es un core asset

Un core asset es un artefacto que la línea publica para que los productos lo reutilicen, en lugar de que cada equipo lo escriba de nuevo.

Todos viven como paquetes publicados en el registro de la organización, bajo el espacio de nombres `@bsl`, y el catálogo es el manifiesto que declara cuáles existen, quién responde por cada uno y en qué versión se sirven.

**Los cuatro tipos que el catálogo reconoce.**

| Tipo | Qué aporta | Cuándo lo usa un producto |
| :---- | :---- | :---- |
| Plantilla | Los archivos de un producto entero y su forma | Al derivarse |
| Módulo | Una o más capacidades técnicas transversales | Al incorporarlo |
| Contract package | Los puertos técnicos de la línea | Siempre |
| Activo base | El tipo que tuvo la plantilla antes de que hubiera más de una | Lo conservan las entradas que ya lo usaron |

**Tres condiciones son comunes a todo activo**, con independencia de su tipo.

| Condición | Contenido |
| :---- | :---- |
| Responsable declarado | Todo activo tiene un equipo responsable nombrado en el catálogo |
| Versionado | Todo activo se distribuye con una versión que sigue el versionado semántico |
| Dependencias declaradas | Todo activo declara de qué otros activos depende, y en qué versión |

**Los cinco activos publicados hoy**.

| Entrada | Tipo | Paquete |
| :---- | :---- | :---- |
| `contracts` | Contract package | `@bsl/contracts` |
| `nestjs-hexagonal-api` | Plantilla | `@bsl/nestjs-hexagonal-api` |
| `azure-functions-api` | Plantilla | `@bsl/azure-functions-api` |
| `persistence` | Módulo | `@bsl/persistence` |
| `observability` | Módulo | `@bsl/observability` |

La herramienta CLI no es un core asset, porque es el mecanismo que los usa y no algo que un producto derivado reutilice.

## 2. Dónde viven

| Repositorio | Contenido |
| :---- | :---- |
| `bsl-catalog` | El manifiesto del catálogo y sus políticas de revisión |
| `bsl-assets` | El contrato, las plantillas bajo `packages/templates/`, los módulos bajo `packages/modules/` y la herramienta, como paquetes independientes |

La vista de contenedores muestra las piezas que se publican y por dónde llega cada una al equipo, con los dos repositorios, los paquetes que cada uno publica y el registro desde el que la herramienta CLI los resuelve.

![][image2]

Los activos se distribuyen mediante un registro de paquetes privado compatible con el gestor del ecosistema. El marco exige que esa distribución sea agnóstica del proveedor: sustituir el registro es un cambio de configuración y no afecta a ningún activo ni a ningún producto.

El espacio de nombres, el feed y el nombre del comando coinciden deliberadamente, de modo que quien ve `@bsl/contracts` en un manifiesto deduce dónde reside sin consultar nada.

**La declaración se separa de la credencial.** El gestor de paquetes consulta el registro público por defecto, así que para que el espacio de nombres se resuelva hay que declarar que reside en otro sitio.

| Elemento | Dónde reside | Por qué |
| :---- | :---- | :---- |
| Asociación del espacio de nombres al feed | En el producto generado, en un archivo de configuración de registro versionado | Es una dirección, no un secreto. Hace el producto instalable sin configuración previa |
| Credencial de acceso | En la configuración del usuario o del proceso de publicación | Es un secreto y no puede residir en un repositorio |

Podría objetarse que ese archivo ata el producto a un proveedor. La dirección del feed es precisamente el punto de configuración que el marco declaró sustituible: cambiar de registro es cambiar esa línea, y que la sustitución sea un cambio de configuración es lo que el marco pide.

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

*Archivo: `catalog.json` en `bsl-catalog`, una entrada*

```json
{
  "id": "persistence",
  "type": "module",
  "package": "@bsl/persistence",
  "owner": "Line governance",
  "description": "Relational persistence capability: connection to the product store and execution of statements inside a transaction. The product writes its own repository adapter on top of it.",
  "contractVersion": 0,
  "serves": [{ "shape": "nestjs-hexagonal", "version": 4 }],
  "status": "active"
}
```

El esquema que lo valida vive al lado y es lo que hace exigibles esos campos: `additionalProperties: false` convierte un campo mal escrito en un error en lugar de ignorarlo en silencio, y una regla condicional declara `contractVersion` obligatoria para un módulo y prohibida para los dos tipos que no la tienen. El manifiesto apunta a su esquema y la validación corre en su `verify`.

| Estado | Se ofrece al derivar o al componer | Efecto sobre los productos que lo consumen |
| :---- | :---- | :---- |
| `proposed` | No | No aplica |
| `active` | Sí | Reciben propagación |
| `deprecated` | No | Siguen funcionando y reciben correcciones |

![][cap1]

El listado del almacén muestra las dos cosas que esta sección decide. La primera línea nombra la versión del catálogo y de qué fuente salió, y las dos filas traen el estado de cada entrada, que es lo que decide si una plantilla se puede derivar o solo mirar.

**No se admite retirar un activo.** Un activo del que dependen productos existentes no puede eliminarse del catálogo sin romperlos. `deprecated` es el estado terminal, en el que el activo deja de ofrecerse y permanece en el catálogo indefinidamente. El retiro acompañado de un procedimiento de migración queda como trabajo futuro.

**Un activo nuevo cuesta una sola publicación.** Basta publicar el catálogo, porque la herramienta CLI lo resuelve en ejecución y la copia que trae instalada es solo el respaldo.

**Un archivo único y no un directorio por activo.** Con el número de activos previsto, la división en archivos añadiría navegación sin aportar aislamiento, porque la política de revisión opera igual sobre una ruta que sobre muchas. La división queda como punto de extensión si el catálogo crece.

## 4. Quién gobierna y cómo entra una entrada

El catálogo se materializa en dos capas, donde el repositorio bajo control de versiones aporta la **gobernanza** y el artefacto versionado publicado desde él aporta la **distribución**.

| Capa | Qué aporta |
| :---- | :---- |
| Repositorio | La incorporación de una entrada es una propuesta de cambio sujeta a revisión, y la propiedad declarada se hace exigible mediante políticas sobre las rutas del manifiesto |
| Distribución | Resolución versionada, inmutabilidad y uso del mismo canal, credenciales y red que los demás activos |

Esta combinación reproduce el patrón de catálogo con modelo de propiedad identificado en el estudio comparativo, sin desplegar ni operar una aplicación, que es precisamente lo que RF-16 exige.

**Regla de incorporación.** Agregar o modificar una entrada exige una propuesta de cambio sobre el manifiesto, aprobada por el rol responsable del gobierno de la línea. La política se declara sobre la ruta del archivo, con un `CODEOWNERS` que nombra a ese rol. El marco define la existencia del rol y la obligatoriedad de la revisión; su asignación concreta dentro de la organización corresponde a cada instanciación.

**Procedimiento, en cinco pasos.**

| # | Paso |
| :---- | :---- |
| 1 | El activo satisface las condiciones de validez de su tipo y **está publicado en el registro** |
| 2 | Se propone la entrada sobre el manifiesto, en `proposed` |
| 3 | El responsable del gobierno la revisa y aprueba |
| 4 | **La entrada pasa a `active`**, que es lo que la vuelve ofrecible al derivar o al componer |
| 5 | Se publica una versión nueva del catálogo |

El cuarto paso es explícito porque su ausencia costó un rechazo. Un paquete servido por el feed con su entrada todavía en `proposed` existe y no se puede usar, y el mensaje de la herramienta CLI decía que no estaba en el catálogo. Publicar un activo y ofrecerlo son dos actos.

## 5. Cómo se publica un activo

La publicación se realiza de forma local, con credencial del usuario. La condición de validez que el marco exige no se delega en la memoria de quien publica: se aplica automáticamente.

*Archivo: `package.json` de cada activo publicable, extracto*

```json
{
  "scripts": {
    "verify": "npm run lint && npm run test && npm run build",
    "prepublishOnly": "npm run verify && node ../../scripts/verify-publish-order.mjs"
  }
}
```

`prepublishOnly` se ejecuta antes de publicar, así que un activo que no supera el análisis estático, que falla una prueba o que no compila no llega al registro ni, por tanto, al catálogo. Es la condición de validez del marco hecha exigible por construcción. El segundo script hace exigible la regla de orden que ya estaba escrita: **el contrato se publica primero, y nada que lo declare se publica antes que él**; rechaza publicar lo que declara un rango que el feed no sirve, comprobado rompiéndolo.

**Verificación previa del empaquetado.** Antes de publicar por primera vez, cada activo se empaqueta y se instala desde el archivo resultante en un proyecto de prueba. Es la única comprobación que detecta los problemas de empaquetado —archivos que quedaron fuera y nombres neutralizados que no se restituyen—, porque un paquete que funciona por enlace local puede fallar al publicarse por no incluir un archivo.


## 6. Escala de adaptación de un activo instalado

Un producto derivado recibe los core assets de dos maneras distintas, y de eso depende qué puede cambiar el equipo y qué puede traer de la línea más adelante.

**Lo que queda copiado dentro del producto derivado** son los archivos que la plantilla escribe al derivarlo. El paquete de la plantilla no queda como dependencia, así que esos archivos son código del equipo desde el primer commit y se editan sin pedir permiso.

**Lo que queda instalado como dependencia** son el contrato y los módulos que se incorporen. Ese código vive en `node_modules`, el equipo no lo edita, y cuando se publica una versión nueva del activo el equipo la trae actualizando esa dependencia, con la herramienta CLI en el caso de un módulo.

Un equipo puede adaptar un activo instalado de tres formas, y cada una determina si después podrá actualizar esa dependencia a las versiones que se publiquen del activo.

| Nivel | En qué consiste | Qué pasa con las versiones posteriores |
| :---- | :---- | :---- |
| Configurar | Fijar los valores que el activo declara como configurables | El equipo puede actualizar la dependencia cuando quiera |
| Sustituir el adaptador | Realizar el puerto con una implementación propia y registrarla en lugar de la que el activo provee | El equipo puede actualizarla igual, porque el activo no se modificó. El mantenimiento de esa implementación es suyo |
| Bifurcar | Copiar los fuentes del activo al producto derivado y retirar la dependencia | Ya no hay dependencia que actualizar, y el registro del producto declara el activo como bifurcado |

[cap1]: <../Insumos/Evidencias/MG-03_cap1_almacen_de_plantillas.png>
[image2]: <../Insumos/Diagramas/MG-03_fig3_contenedores_de_la_linea.svg>
