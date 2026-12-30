# Verificación de la composición

## 1. Los tres niveles de prueba

Tres niveles, y cada uno alcanza hasta donde el anterior deja de ver.

| Nivel | Qué prueba |
| :-- | :-- |
| Unidad | Que cada pieza decide lo que su documento dice, con el manifiesto que se lee, el plan que se arma y las reglas que rechazan |
| Artefacto | Que lo declarativo es válido y que el producto de referencia sigue siendo la salida de sus plantillas |
| Circuito | Que un producto real recibe el módulo, arranca, persiste, sobrevive a un reinicio, se actualiza sin perder lo del equipo y vuelve a ser conforme sin ningún módulo |

**El tercer nivel dice lo que un doble no puede.** Con dobles se prueba que el plan es el correcto, y que el producto resultante compile, que el framework resuelva el adaptador que el módulo registró y que el dato llegue al disco lo dice un producto en ejecución.

**Las pruebas de la actualización trabajan sobre un producto compuesto de verdad**, construido llamando a la operación de composición, de modo que nunca pasan contra una forma que la composición ya no produce.

## 2. El circuito

Veintisiete comprobaciones agrupadas en catorce fases, en este orden.

| Fase | Qué comprueba |
| :-- | :-- |
| Preparación | Compila la herramienta, el contrato y los módulos, empaqueta lo que el producto va a recibir, copia el catálogo activando las entradas de los módulos que empaquetó, escribe una versión posterior de un módulo con una variable más y levanta un colector propio |
| Derivación | Deriva un producto con la plantilla de este repositorio, nombrándola |
| Rechazos antes de incorporar | Los cuatro que no necesitan el módulo adentro |
| Incorporación | El registro del producto declara el módulo, su versión y el archivo que generó, y el README dice qué almacena |
| Los dos caminos | Derivar con la capacidad en un comando deja el producto que dejan los dos comandos |
| Rechazos con el módulo adentro | Los dos que necesitan un producto ya compuesto |
| Conformidad del producto compuesto | Lo instala desde los paquetes empaquetados y corre su verificación, con análisis estático, pruebas y compilación |
| Ejecución y reinicio | Arranca el producto, guarda un registro por su API, lo lee, apaga, vuelve a arrancar y lo lee otra vez |
| Edición del equipo | Agrega una línea al archivo generado y pide el estado, que informa el módulo por detrás y el archivo cambiado |
| Actualización | Mueve la versión, conserva el archivo del equipo, agrega la configuración nueva y el producto vuelve a superar su verificación |
| Segundo módulo | Incorpora el segundo al mismo producto y comprueba contra el colector que las señales salen y que la traza del llamador se continúa |
| Segundo producto | Incorpora el mismo módulo a otro producto con otro agregado, lo instala y lo compila |
| Remoción | Quita los dos módulos del primer producto y comprueba que vuelve a ser conforme sin ninguno |
| Segunda forma | Deriva un producto de la otra plantilla e incorpora un módulo que sirve a las dos, comprobando qué escribió |

**La segunda forma mide lo que una sola forma deja sin medir.** Un módulo que sirve a dos declara cómo entra a la raíz de cada una, y mientras nada derive la otra forma esas líneas son una afirmación del manifiesto. El tramo comprueba que el producto recibe la entrada de **su** forma y no la de la otra, que su esquema de configuración gana la variable del módulo, que su archivo de ajustes queda intacto porque esa forma no declara punto de entorno, y que el producto supera después su propia verificación. Comprobado rompiéndolo: igualadas las dos entradas del manifiesto, el circuito falla nombrando la entrada que esa forma esperaba.

**El valor de una variable requerida lo pone el circuito, y es lo que un operador hace.** Un producto de esa forma lee su configuración donde compone, así que correr su propia verificación lo arranca, y una variable que el módulo declara obligatoria es un valor que el producto necesita. En esa forma el valor se escribe a mano en el archivo de ajustes, porque su archivo de ejemplo es JSON estricto y un punto de inserción es un comentario; el README del módulo lo dice.

**El segundo producto se compila, y el primero no alcanza.** El primero realiza una capacidad que el estándar inicia, así que componer sobre él acepta cualquier palabra de creación que el módulo traiga escrita; el segundo realiza una que el estándar registra, y ahí la palabra tiene que ser la que su entidad declara. Leer el archivo generado dice de qué se llama, y solo el compilador dice que lo que llama existe.

**Los dos productos quedan con versiones distintas del mismo módulo a la vez**, porque el segundo se compone después de actualizar el primero, que es el criterio literal de RNF-06.

**El colector es del script y no un contenedor**, por la misma razón que el motor de la persistencia es el embebido y que el circuito trabaja sin feed: una verificación que necesita infraestructura no se puede exigir en una puerta del repositorio. Treinta líneas alcanzan para comprobar que las señales salen y con qué forma.

**El circuito trabaja sin feed.** Empaqueta los módulos y usa una copia del catálogo, igual que la verificación de la Fase 2 empaqueta el contrato, de modo que la corrida es reproducible y falla por lo que está comprobando.

**Un hallazgo de la remoción, que resultó correcto.** La primera corrida falló porque el archivo que el módulo generó seguía ahí, y era lo correcto, porque un paso anterior lo edita para probar que la actualización lo preserva y por el criterio de la huella ese archivo es del equipo. Lo que mostró es la consecuencia que el doc 3 §8 ahora declara.

## 3. Los ocho rechazos, comprobados rompiéndolos

Cada rechazo exige dos cosas, que el mensaje diga lo que corresponde y que el producto quede idéntico después.

| Regla rota | Lo que se exige del mensaje |
| :-- | :-- |
| El módulo no sirve a la forma del producto | Que nombre las dos formas |
| Se incorpora un activo que no es módulo | Que diga de qué tipo es el activo pedido |
| Se incorpora un módulo que el catálogo no tiene | Que liste lo que el catálogo ofrece |
| El README del producto no delimita la región que el módulo reemplaza | Que nombre la región que falta |
| Se invoca sobre un directorio que no es un producto | Que nombre el archivo que buscó |
| Se incorpora un módulo que el producto ya tiene | Que diga qué versión tiene y qué comando lo mueve |
| Se incorpora un segundo módulo que provee el mismo puerto | Que nombre el puerto y quién lo provee hoy |
| Se quita un módulo cuyo registro no guardó qué reemplazó | Que diga que quitarlo dejaría un puerto sin adaptador |

![][cap1]

El primero de los ocho, ejecutado sobre un producto derivado de la plantilla de funciones. El mensaje nombra las dos formas, la que el módulo sirve y la que el producto tiene, y dice que la incompatibilidad está en los puntos de inserción que esa forma no tiene. El código de salida es 1 y el producto queda sin tocar.

**Se comprueba además que nada quedó escrito.** Un rechazo que deja medio cableado puesto deja el producto en un estado que nadie pidió y que la herramienta no sabe deshacer, así que la verificación lee el archivo antes y después del rechazo y exige que sean el mismo.

**El rechazo del puerto ocupado necesita un segundo módulo**, que la propia verificación construye copiando el real y cambiándole el identificador y el paquete. Vive el tiempo que dura la comprobación, porque lo que se prueba es la regla.

**La copia del módulo que prueba la forma difiere solo en su manifiesto**, lo que hace el rechazo atribuible a la declaración y a nada más.

## 4. Qué significa que el producto compuesto es conforme

Diez comprobaciones, cada una con el requerimiento que sostiene.

| Comprobación | Cómo se hace | Requerimiento |
| :-- | :-- | :-- |
| Supera su análisis estático con la regla de dependencia activa | El lint del producto, sin excepciones agregadas | RNF-03, RF-08 |
| Supera sus pruebas y su compilación | El resto de su verificación | RF-03 |
| Arranca sin que nadie edite un archivo | Se arranca con su script y solo se fija el puerto | RF-01, RF-08 |
| El adaptador del módulo queda resuelto en ejecución | Una petición real guarda y otra lee | RF-08, RF-09 |
| El producto declara qué tiene incorporado | Se lee su registro, con módulo, versión y cableado | RF-12 |
| El dato sobrevive al reinicio | Se apaga, se arranca y se vuelve a leer | RF-11 |
| La actualización preserva el código del equipo | Se compara el archivo antes y después | RF-15 |
| Lo desactualizado se informa | Se lee la salida de la consulta | RF-10, RF-14 |
| Dos productos conviven con versiones distintas del mismo módulo | Se leen los rangos que cada registro declara | RNF-06 |
| El producto vuelve a ser conforme sin ningún módulo | Se corre su verificación después de la remoción | RF-08 |

**El producto llega conforme tal como la línea lo deja**, sin una excepción de análisis estático, sin configuración extra y sin un archivo editado a mano. Si hiciera falta cualquiera de las tres, la condición de llegada quedaría sin cumplir por más que el comando terminara bien.

**Un hallazgo de la comprobación de convivencia.** La comparación de los rangos de los dos manifiestos pasaba por la razón equivocada, porque el del primer producto ya no es el que la incorporación escribió, dado que el paso que lo instala lo apunta a un tarball local. Se compara lo que cada registro declara.

## 5. Las puertas del repositorio

| Puerta | Qué corre | Cuánto tarda |
| :-- | :-- | :-- |
| `check:commit` | Formato, lint, tipos, las pruebas de cada paquete y la validación de los artefactos | Segundos |
| `check:push` | La verificación de cada paquete, la de generación, la de composición y las dos auditorías | Minutos |

**La composición vive en la puerta de envío.** Instala productos reales y arranca uno dos veces, y una puerta de confirmación que tarda minutos se termina salteando.

## 6. Evidencia obtenida

Cada fila es una corrida concreta con su fecha. Los conteos corresponden a esa fecha, y las versiones vigentes están en el `package.json` de cada paquete.

| Comprobación | Comando | Resultado | Fecha |
| :-- | :-- | :-- | :-- |
| El circuito completo | `npm run verify:composition -w @bsl/cli` | Termina en 0, con sus veintisiete comprobaciones y sus ocho rechazos | 2026-12-29 |
| Pruebas de la herramienta | `npm test -w @bsl/cli` | 33 suites, 370 pruebas | 2026-12-29 |
| Pruebas del contrato | `npm test -w @bsl/contracts` | 1 suite, 2 pruebas | 2026-12-15 |
| Pruebas de los seis módulos | El `test` de cada paquete | 11 en persistencia, 33 en observabilidad, 14 en cifrado, 34 en autenticación, 19 en mensajería y 22 en notificaciones | 2026-12-29 |
| Pruebas del producto de referencia | El `test` del producto de la plantilla hexagonal | 17 suites, 107 pruebas | 2026-12-15 |
| Puerta completa de envío | `npm run check:push` | Termina en 0, con cero vulnerabilidades | 2026-12-29 |
| Auditoría de producción | `npm run audit:prod` | Cero vulnerabilidades | 2026-12-15 |

Las líneas con que el circuito afirma cada paso, de la corrida de esa fecha.

```
refused: an asset of the catalog that is not a module
refused: a module the catalog does not have, listing what it offers
refused: a directory that is not a product of the line
refused: a module that does not serve the shape of the product
deposit-api declares @bsl/persistence@0.8.0 and its wiring.
deposit-api rewrote what its readme says it stores.
deposit-api derived with its capability in one command is the product the two commands leave.
refused: a module the product already has
refused: a second adapter for a port that already has one
deposit-api passed its own verification with the module incorporated.
deposit-api stored a record through its API and read it back.
deposit-api restarted and the record was still there.
update moved the module to 0.9.0, kept the file of the team and added its configuration.
deposit-api passed its own verification again after the update.
refused: a product whose readme has no region for what the module replaces
deposit-api declares @bsl/observability@0.5.0 beside the first module.
deposit-api passed its own verification with both modules incorporated.
deposit-api exported 3 spans, its entries and the duration of its requests, continuing the trace of its caller.
party-directory-api compiles with the adapter the module generated for its aggregate.
refused: a module whose record does not remember what it replaced
deposit-api dropped @bsl/observability, its configuration and what its readme claimed.
deposit-api is back to what the derivation wrote, with both modules taken out.
deposit-api passed its own verification again with no module incorporated.
```

**El tarball de cada módulo se revisa antes de publicarlo**, como exige el estándar de código, y lleva el compilado, el manifiesto, su esquema, el manifiesto de paquete y el README.

## 7. Los límites de esta verificación

| Límite | Dónde se cubre |
| :-- | :-- |
| La resolución de un módulo desde el feed | El circuito resuelve desde una ruta local, que es el mismo camino con otro origen, y el feed se comprueba al publicar |
| Un módulo que sirva a la segunda forma de producto | Los dos del catálogo exportan un módulo de un framework que un host de funciones no registra, así que lo comprobado es el rechazo. Llega con el crecimiento del catálogo |
| Pruebas de integración HTTP dentro del producto | El circuito ejerce la API real del producto en ejecución, y queda registrado como candidato no construido |
| El camino interactivo de las operaciones | El circuito corre con banderas, y lo cubren pruebas unitarias contra el doble del prompter. El render lo confirma el autor en una terminal real |
| Un módulo que reciba el puerto al que el producto le reporta | Cierra un ciclo que el contenedor resuelve en silencio, y lo sostiene la prueba de regresión de la plantilla |

[cap1]: <../Insumos/Evidencias/GM-04_cap1_rechazo_de_la_composicion.png>
