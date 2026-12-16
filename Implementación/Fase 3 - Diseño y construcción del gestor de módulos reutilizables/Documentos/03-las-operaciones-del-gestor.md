# Las operaciones del gestor

## 1. Las cuatro operaciones

| Comando | Qué hace | Requerimientos |
| :-- | :-- | :-- |
| `bsl modules add <módulo>[@versión]` | Incorpora un módulo del catálogo al producto | RF-08, RF-09, RF-12 |
| `bsl modules list` · `bsl status` | Dice qué ofrece el catálogo, qué tiene el producto, en qué versión y qué archivo generado cambió el equipo | RF-10, RF-14 |
| `bsl modules update <módulo>[@versión]` | Mueve un módulo incorporado a otra versión, reescribiendo lo que la herramienta escribió | RF-13, RF-15 |
| `bsl modules remove <módulo>` | Saca un módulo incorporado y restituye lo que reemplazó | Ampliación del alcance |

Las cuatro aceptan el directorio del producto y la vista previa del plan, y las dos que escriben aceptan además instalar las dependencias al terminar. Las tres primeras se montaron sobre el núcleo de la Fase 2 sin cambiar su interfaz, de modo que agregar una operación cuesta escribirla y registrarla.

**Una sola operación responde lo disponible y lo desactualizado.** Las dos preguntas se responden con la misma lectura, que es el catálogo, el registro del producto y la versión disponible, así que separarlas obligaría a leer dos veces lo mismo y a cruzar dos salidas a mano.

## 2. Qué hace la composición al invocarse

Once pasos, en este orden.

| Paso | Qué ocurre |
| :-- | :-- |
| 1 | Localiza el producto, buscando su registro desde el directorio dado hacia arriba |
| 2 | Lee el catálogo y busca la entrada del identificador |
| 3 | Rechaza lo que no es un módulo o no está activo |
| 4 | Resuelve la versión, que es la de la invocación o la última publicada |
| 5 | Resuelve el activo y deja su contenido en disco |
| 6 | Lee el manifiesto del módulo y comprueba lo que la herramienta necesita de él |
| 7 | Comprueba las nueve reglas sobre el producto |
| 8 | Produce el plan de cambios |
| 9 | Con la vista previa, imprime el plan y termina |
| 10 | Aplica el plan, con respaldo de cada archivo que toca |
| 11 | Informa qué incorporó, qué puertos quedaron provistos, qué configuración apareció y qué archivos son del equipo |

**Nada de esto conoce la persistencia.** La operación no nombra ningún módulo, y todo lo que escribe sale del manifiesto que el módulo publica.

**Es el único camino que incorpora.** El comando que crea un producto ofrece las capacidades reutilizables del catálogo y, con el producto ya escrito, pasa por esta misma función, con sus once pasos, sus nueve reglas y sus mismos rechazos. Elegir una capacidad al crear el producto y elegirla meses después se distinguen en el momento, y el circuito comprueba que los dos caminos dejan el mismo producto. Un rechazo en el camino de la creación deja el producto escrito sin esa capacidad, que es un producto válido de la línea, y la incorporación queda disponible para volver a intentarlo.

![][image1]

## 3. El plan que produce

Diez cambios sobre siete archivos, en el orden en que se aplican.

| # | Cambio | Qué escribe |
| :-- | :-- | :-- |
| 1 | Reescritura del manifiesto del producto | La dependencia del módulo, con las dependencias ordenadas |
| 2 | Escritura del adaptador de repositorio | La plantilla del módulo, con los nombres del producto |
| 3 | Inserción en el punto de los imports | El import del módulo |
| 4 | Inserción en el punto de los módulos | La expresión de registro |
| 5 | Reemplazo de la región del import del repositorio | El import del adaptador generado |
| 6 | Reemplazo de la región de la ligadura | La ligadura del puerto de dominio al adaptador generado |
| 7 | Reemplazo de la región del README | Qué almacén usa el producto y si el dato sobrevive a un reinicio |
| 8 | Inserción en el punto de la configuración | La variable con su validación y su documentación |
| 9 | Inserción en el punto del archivo de entorno | El ejemplo y el comentario de la variable |
| 10 | Reescritura del registro del producto | La entrada del módulo |

**El README entra al plan.** Un producto que declara en su readme que persiste en memoria y acaba de incorporar el módulo de persistencia se contradice a sí mismo, y la región la escribió la plantilla para que el módulo la reemplace, con la misma mecánica del cableado.

**El orden de aplicación es el declarado**, porque varios cambios tocan el mismo archivo y cada uno se apila sobre el anterior. La vista previa ordena por ruta, que es como se lee.

## 4. Qué creció en el núcleo

| Pieza | Qué resuelve |
| :-- | :-- |
| Modo del plan | En creación rige la regla de la Fase 2, con el destino vacío; en modificación el destino existe y trae un registro de producto |
| Clase de reescritura | Reemplaza un archivo completo que ya existe, porque el manifiesto y el registro son JSON y no admiten un marcador en comentario |
| Clase de reemplazo de región | Reemplaza lo que hay entre dos marcas y deja el resto intacto |
| Respaldo del conjunto tocado | Copia cada archivo que el plan modifica antes de mover nada, de modo que un fallo restituye el producto |
| La escritura no pisa | En modificación, escribir sobre un archivo que ya existe es un error |
| Una ruta se mueve una sola vez | Apareció al ejecutar, con tres cambios sobre el punto de composición intentando mover el mismo archivo; cada cambio se prepara sobre lo ya preparado |
| Un marcador es una línea de comentario propia | Apareció al ejecutar, con la inserción cayendo dentro de la documentación que menciona el marcador |

**Una operación sigue sin escribir.** Produce un plan como dato y el núcleo lo aplica, así que las clases nuevas son datos y la vista previa gana valor, porque muestra qué archivos existentes van a cambiar.

## 5. Cómo se resuelve la versión del módulo

| Qué | Cómo se resuelve |
| :-- | :-- |
| El módulo con una versión en la invocación | Esa versión exacta |
| El módulo sin versión | La última publicada, consultada al registro de paquetes |
| El módulo resuelto desde una ruta local | La que esa ruta declara en su manifiesto |

**Un módulo no se fija en la herramienta.** Pinarlo obligaría a publicar una versión de la herramienta por cada versión de cada módulo del catálogo, que es la dependencia que el catálogo existe para evitar. La reproducibilidad la sostiene el registro del producto, donde queda escrita la versión que se resolvió y de donde la lee la actualización.

**La ruta local también responde una versión**, que es la que esa ruta trae, de modo que la consulta, la incorporación y la actualización dan la misma respuesta y la verificación de la fase trabaja sin feed.

**Esto agregó una operación al puerto del registro de paquetes**, que es leer la última versión publicada. El adaptador la delega en el gestor, igual que todo lo demás, así que la credencial sigue sin pasar por la herramienta.

## 6. Qué informa la incorporación

*Salida de `bsl modules add persistence`, con el activo resuelto por ruta local*

```
  >   Resolving @bsl/persistence@0.8.0
  ok  @bsl/persistence@0.8.0 resolved  0ms

@bsl/persistence@0.8.0 incorporated
───────────────────────────────────
  Product         deposit-api
  Ports provided  DATABASE_PORT
  Configuration   DATABASE_FILE
  Written         src/contexts/term-deposit/infrastructure/persistence/sql-term-deposit.repository.ts · Repository adapter of the aggregate, written on the database port
  ok  10 changes applied; the record of the product declares the module

Next steps:
───────────
  npm install
  review src/contexts/term-deposit/infrastructure/persistence/sql-term-deposit.repository.ts, which is yours from now on
```

La duración nula es la de un activo que vino de una ruta local. La forma de la salida la decide el adaptador de consola, y lo que la operación decide es qué escribe. Lo que queda registrado en el producto es la entrada del módulo con su versión, sus puertos, el momento y su cableado, en el formato del doc 2 §7.

## 7. La consulta

*Salida de `bsl status` sobre un producto con el módulo incorporado, una versión posterior disponible y el archivo generado editado por el equipo*

```
Modules of party-directory-api
──────────────────────────────
ID             PACKAGE             IN PRODUCT  PUBLISHED  STATE
────────────────────────────────────────────────────────────
observability  @bsl/observability  -           0.5.0      not incorporated
persistence    @bsl/persistence    0.8.0       0.9.0      outdated
  src/contexts/party-reference/infrastructure/persistence/sql-party-reference.repository.ts was changed after 'persistence' was incorporated; an update will leave it as it is.

Next steps:
───────────
  bsl modules update persistence
```

| Columna | De dónde sale |
| :-- | :-- |
| Identificador y paquete | El manifiesto del catálogo, filtrado a los activos de tipo módulo |
| En el producto | El registro del producto, con un guión cuando no lo tiene |
| Publicada | La versión disponible, con un guión cuando no se pudo averiguar |
| Estado | Lo que el producto tiene, con incorporado, no incorporado o desactualizado, o el estado del catálogo cuando la entrada no está activa |

**La línea que no es una columna** informa cada archivo generado cuyo contenido ya no es el que la herramienta escribió, y cada uno que desapareció. Está ahí porque es exactamente lo que la actualización va a respetar, y quien decide actualizar lo necesita antes.

**La consulta deja el disco intacto.** Lee el catálogo, el registro del producto y la versión disponible, sin resolver el activo ni descargarlo, que es la misma razón por la que la Fase 2 construyó una operación de lectura antes que la de derivación.

**Dice lo que el producto tiene y no lo que podría tener.** Decía `can be added` y `available` de módulos que la composición rechaza, porque no comprobaba la forma del producto, y lo encontró recorrer la herramienta de punta a punta para el tutorial.

**Las versiones se comparan por partes numéricas**, de izquierda a derecha, sin interpretar rangos ni etiquetas, porque la pregunta es si lo que el producto tiene quedó por detrás de lo disponible.

## 8. La actualización, y el criterio de preservación

*Salida de `bsl modules update persistence`, con una versión posterior que agrega una variable de configuración*

```
  >   Resolving @bsl/persistence@0.9.0
  ok  @bsl/persistence@0.9.0 resolved  0ms

@bsl/persistence updated from 0.8.0 to 0.9.0
────────────────────────────────────────────
  Product        deposit-api
  Configuration  DATABASE_FILE, DATABASE_BUSY_TIMEOUT_MS
  !   src/contexts/term-deposit/infrastructure/persistence/sql-term-deposit.repository.ts kept as it is: it was changed after the module was incorporated, so the update left it as it is
  ok  9 changes applied
```

| Qué | Cómo se toca |
| :-- | :-- |
| La dependencia del módulo | Reescritura, al rango de la versión nueva |
| El import del módulo y su registro | Reemplazo de la región que ese módulo dejó al incorporarse |
| Las regiones que el módulo liga | Reemplazo, con lo que el manifiesto nuevo declara |
| Las entradas de configuración y de entorno | Reemplazo, de modo que una variable nueva aparece y una que el módulo dejó de pedir desaparece |
| Un archivo generado con la huella registrada | Reescritura, con lo que la plantilla nueva produce |
| Un archivo generado que el equipo cambió | Se conserva, se informa y mantiene su huella anterior |
| El registro del producto | Reescritura, con la versión, el momento de la actualización y el cableado vigente |

Son nueve cambios y no diez porque el archivo generado quedó fuera del plan, dado que el equipo lo había cambiado. Con el archivo intacto son diez, los mismos que al incorporar.

**La actualización reemplaza regiones y no inserta.** Insertar otra vez dejaría dos copias del cableado del mismo módulo, y buscar la copia anterior por su contenido sería adivinar sobre un archivo que el equipo pudo tocar.

**El criterio de preservación es la huella que la incorporación guardó.** Antes de reescribir un archivo que generó, la operación compara la huella de lo que hay en disco con la que registró.

Las tres clases de archivo del producto, lo que la actualización hace con cada una y las dos salidas que dejan el disco intacto.

![][image2]

| Caso | Qué hace | Por qué |
| :-- | :-- | :-- |
| La huella coincide | Reescribe con la plantilla de la versión nueva | Nadie lo tocó, y el equipo recibe la mejora sin hacer nada |
| La huella cambió | Lo conserva, lo informa y mantiene la huella anterior | Es código del equipo desde que se escribió, y fusionarlo sería resolver un conflicto sobre código ajeno |
| El archivo ya no está | Lo vuelve a escribir | Un archivo borrado no tiene cambios que preservar |

**Editar el adaptador generado es sustituir el adaptador**, en la escala de adaptación: el equipo se queda con su mantenimiento y el módulo sigue propagándose, porque lo que llega por el paquete es la capacidad técnica y no lo que el equipo editó. Por eso la actualización no marca nada como bifurcado, que sería copiar los fuentes del módulo al producto y retirar la dependencia.

**Lo que esta decisión cuesta.** Una mejora de la plantilla no alcanza a un producto cuyo equipo ya editó el archivo. La herramienta lo dice en la actualización y en la consulta, de modo que el equipo sabe que hay una versión nueva y puede compararla cuando quiera, y automatizar la fusión exigiría que la herramienta decidiera sobre código que no escribió.

**El registro conserva los dos momentos.** El de la incorporación dice desde cuándo el producto tiene la capacidad y el de la actualización desde cuándo la tiene en esta versión, y la huella de un archivo preservado sigue siendo la de la versión en que se generó, que es la referencia contra la que se comparó.

**Cada inserción queda envuelta en una región nombrada**, con el identificador del módulo y el punto donde entró, y el registro guarda ese nombre junto al punto. Es lo que permite que una actualización reemplace exactamente lo que una versión anterior escribió.

*Fragmento del punto de composición de un producto compuesto*

```ts
  imports: [
    // bsl:modules
    // bsl:module:persistence:modules:start
    PersistenceModule.register(),
    // bsl:module:persistence:modules:end
    PlatformModule
  ],
```

| Consecuencia | Qué permite |
| :-- | :-- |
| La actualización reemplaza por región | Reescribir lo que escribió una versión anterior, sin buscarlo por contenido |
| Dos módulos en el mismo punto conviven | Cada uno tiene su región, y el orden entre ellos da igual |
| La remoción es construible | El cableado está delimitado y registrado, así que la operación no adivina qué parte del producto era suya |

**El precio son dos líneas de comentario por inserción**, visibles en el código del equipo, y es lo que permite a la herramienta decir exactamente qué parte es suya.

## 9. La remoción

Es una ampliación del alcance de la línea, decidida por el autor, con el argumento de que una decisión que no se puede deshacer es un compromiso: incorporar un módulo lo era, y ahora el costo de probar uno está acotado.

| Propiedad | Qué significa |
| :-- | :-- |
| Lee solo el registro del producto | Trabaja sin el registro de paquetes y sin que el módulo siga existiendo |
| Restituye la región que el módulo reemplazó | Lo que el producto tenía antes vuelve a su lugar, desde lo que el registro guardó |
| Conserva lo que el equipo editó | Con el mismo criterio de huella que la actualización |
| Rechaza antes de tocar nada si un puerto quedaría sin adaptador | Un producto compuesto por una versión anterior, cuyo registro no guardó qué había antes, se rechaza nombrando el caso |

**Una consecuencia que apareció al verificarla.** Un archivo generado que el equipo editó y la remoción conserva sigue importando el paquete que el producto acaba de dejar de declarar, así que el producto compila cuando alguien decide qué hacer con él. La herramienta lo dice en su advertencia, y la decisión es del equipo.

## 10. Las pruebas de las operaciones

| Suite | Pruebas | Qué fija |
| :-- | :-- | :-- |
| El manifiesto del módulo | 10 | Que un paquete sin manifiesto no es un módulo, que un formato desconocido se rechaza, que el campo que falta se nombra con un ejemplo, que un identificador mal formado se rechaza, que lo opcional queda en listas vacías y que un manifiesto que no es JSON lo dice |
| La composición | 18 | Que el plan trae los diez cambios en su orden, que las plantillas se renderizan con los nombres del producto, que la dependencia queda ordenada, que el registro guarda el cableado y la huella, y las reglas que rechazan con su mensaje |
| La incorporación | 8 | Que deja el producto declarando el módulo, que sin versión se consulta la publicada, que la vista previa no escribe, y los rechazos de un módulo propuesto, de un activo que no es módulo y de un identificador inexistente |
| La actualización | 10 | Que el plan solo reescribe y reemplaza regiones, que la dependencia cambia de versión, que un archivo intacto se reescribe, que uno cambiado se preserva con su huella, que el registro guarda versión, momento y configuración, y sus rechazos |
| La consulta | 8 | Que un módulo que el producto no tiene aparece como no incorporado, que uno por detrás aparece como desactualizado con el comando que lo mueve, que uno al día no propone nada, y que un archivo cambiado o desaparecido se informa |
| La remoción | 8 | Que el cableado vuelve a lo que el registro guardó, que el archivo del equipo se conserva, y el rechazo del puerto que quedaría sin adaptador |
| El escritor del plan | 20 | Que la reescritura reemplaza y deja el resto, que el reemplazo toca solo lo que hay entre marcas, que varios cambios se apilan sobre el mismo archivo, que una mención del marcador no se confunde con él, que la escritura no pisa, y que un fallo restituye el producto |

**Las pruebas de la actualización trabajan sobre un producto compuesto por la propia operación de composición**, en lugar de un árbol escrito a mano, de modo que nunca prueban contra una forma que la composición ya no produce.

[image1]: <../Insumos/Diagramas/GM-03_fig1_camino_de_la_composicion.svg>
[image2]: <../Insumos/Diagramas/GM-03_fig2_la_actualizacion_y_los_archivos.svg>
