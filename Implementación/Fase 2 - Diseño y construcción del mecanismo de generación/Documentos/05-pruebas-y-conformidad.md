# Pruebas y conformidad

## 1. Cómo se prueba la herramienta

La herramienta CLI se prueba en tres niveles, y cada uno llega hasta donde el anterior deja de ver.

| Nivel | Qué prueba | Contra qué corre |
| :-- | :-- | :-- |
| Unidad | Las reglas del modelo, la resolución de la entrada, el catálogo, la obtención de un activo, el plan de cambios y las formas de nombre | Dobles en memoria |
| Operación | Una operación completa, del valor recibido al plan aplicado | Dobles en memoria, con las plantillas reales leídas del disco |
| Extremo a extremo | La herramienta construida, derivando productos que se instalan y se verifican | El sistema real, sobre una copia temporal |

**El núcleo llega al entorno por seis puertos**, así que los dos primeros niveles corren sin entorno, sustituyendo el puerto y observando lo que la pieza decidió. Lo que un doble no puede decir es si el entorno real se comporta como el doble supone, y eso lo comprueba el tercero.

**Los dobles están escritos a mano** e implementan el puerto, como pide el estándar de código.

| Doble | Qué hace |
| :-- | :-- |
| Sistema de archivos falso | Guarda el árbol en memoria |
| Sistema de archivos que registra | Lee del disco real y guarda las escrituras en memoria |
| Registro de paquetes falso | Anota qué paquete se pidió y deja el activo en el destino |
| Prompter con guion | Responde desde un guion, y falla la prueba ante una pregunta sin guion |
| Reporter que acumula | Guarda lo escrito, con un par por línea |
| Ejecutor de comandos falso | Anota qué comando se pidió |

**El sistema de archivos que registra es el único que lee del disco real**, y ninguno de sus métodos escribe fuera de sus propios mapas. Con él una operación corre contra las plantillas reales sin dejar un producto en la máquina.

## 2. Qué queda exento de prueba

Se prueba toda unidad con lógica propia, y un archivo sin lógica propia queda exento con su razón escrita. Una prueba del adaptador del reloj solo podría fallar si fallara el entorno, y contarla como cobertura infla una cifra que después se cita como garantía.

| Archivo exento | Por qué |
| :-- | :-- |
| Los seis puertos del núcleo | Son interfaces y tipos |
| Adaptador del reloj | Devuelve la fecha, y las pruebas inyectan el reloj |
| Adaptador del ejecutor de comandos | Envuelve una función de la plataforma, y el circuito corre comandos de verdad |
| Tabla de códigos de salida y banner | Constantes y presentación |
| Registro de operaciones | Declara el arreglo, y el despacho se prueba con operaciones propias |
| Composición del punto de entrada | Construye los adaptadores, y el circuito invoca el binario |

**Dos archivos con lógica propia quedan con cobertura indirecta**, que son el adaptador de consola, cuya regresión de formato no la detecta ninguna puerta, y el adaptador del registro de paquetes, cuya evidencia es el circuito contra el feed, que se repite al publicar.

**Un límite conocido viaja como aserción.** El límite de pluralización se prueba con un nombre que dice que es un límite, de modo que el día que alguien lo cambie sea por decisión y no por descuido.

## 3. Las suites de las piezas con más decisiones

La herramienta tiene 33 suites, y cinco cubren las piezas donde se concentran las ramas.

| Suite | Qué fija |
| :-- | :-- |
| La operación de derivación | De dónde sale cada valor, qué escribe, qué reporta, la revisión enmendable y los rechazos, incluido que resuelve la plantilla antes que la entrada |
| La operación de lectura del catálogo | La tabla que escribe, el origen que informa y los dos fallos que distingue |
| Los nombres de la derivación | Las siete reglas de nombre, el método y la ruta de cada término, y qué términos crean el agregado |
| El análisis de la invocación | La bandera global leída donde aparezca, el booleano negado, la lista por comas y los cuatro rechazos |
| El inicio de un comando | Que el gestor se inicia con el Node en curso y que un ejecutable se inicia por su nombre |

**Ningún camino automático pasa por una pregunta**, porque los dos circuitos corren con banderas. El camino interactivo lo cubren pruebas unitarias contra el doble del prompter, y el render de una pregunta lo confirma el autor en una terminal real.

## 4. Equivalencia ante la misma entrada

RF-05 pide que dos ejecuciones con los mismos parámetros produzcan estructuras equivalentes. El circuito deriva el primer producto una segunda vez en otro directorio y compara las dos copias, con una comparación recursiva de directorios.

**El único valor apartado es el momento de la derivación**, que es lo único que la herramienta toma del reloj. Todo el resto del registro entra en la comparación, con el nombre, la capacidad, las operaciones, la versión del activo y la entrada resuelta.

**La comparación corre entre dos derivaciones de la misma versión en la misma máquina.** Que dos máquinas produzcan lo mismo lo sostiene el pin de versiones, que fija qué activo resuelve cada una.

## 5. La conformidad del producto derivado

Trece comprobaciones, que el circuito de generación afirma sobre los productos que deriva. La lista es cerrada, y lo que no está acá no se afirma del producto.

| # | Comprobación | Cómo se comprueba | Requerimiento |
| :-- | :-- | :-- | :-- |
| 1 | Arranca sin que nadie edite un archivo | El circuito lo arranca sin escribir ningún archivo de entorno | RF-01 |
| 2 | Responde las dos sondas | Durante ese arranque | RF-01 |
| 3 | Escribe los archivos que su manifiesto declara | La lista de rutas del producto, comparada ruta por ruta | RF-05 |
| 4 | Supera su análisis estático con la regla de dependencia activa | El `verify` del producto, más la prueba negativa de la regla | RF-03, RNF-03 |
| 5 | Supera sus propias pruebas | El `verify` del producto | RF-03 |
| 6 | Compila, con sus tipos cerrando con las pruebas dentro | El `typecheck` y el `build` de ese mismo `verify` | RF-03 |
| 7 | Declara con qué versión del activo fue derivado | Su registro de versiones | RF-12, RNF-06 |
| 8 | Dice qué almacena, qué publica y qué hace cada operación | Su registro y su README, contra las rutas y los eventos que deriva | RF-03 |
| 9 | Sirve su documento OpenAPI sin configuración | Su respuesta, con las rutas de su base y el esquema de la entidad | RF-04 |
| 10 | Sirve su página de documentación | Su respuesta en `/docs`, con el visor instalado en el producto | RF-04 |
| 11 | Registra cada request y deja las sondas fuera | Las entradas que el producto escribió durante el arranque | RNF-02 |
| 12 | Declara en su arranque el adaptador de persistencia ligado | Esa entrada del log, con el adaptador y la durabilidad | RF-03 |
| 13 | No fija direcciones ni lee el entorno fuera de su configuración | El barrido de sus fuentes | RNF-05 |

**Sobre qué producto corre cada una.** Las que no necesitan un proceso corren sobre los cuatro productos del circuito, que entre ellos realizan cuatro capacidades del catálogo con sus dos términos de creación, un producto de tres capacidades y una capacidad declarada fuera del catálogo. Las que necesitan un proceso corren sobre el primero.

## 6. Las comprobaciones que exigen ejecutar algo

El circuito levanta el producto una vez, corre el lint sobre una copia suya y barre sus fuentes, y de esos tres actos salen las comprobaciones que ninguna prueba del núcleo puede afirmar. Del arranque salen seis de las trece, que son las dos de RF-01, las dos de la API documentada, el registro de requests y el adaptador de persistencia ligado.

**El arranque corre sobre un solo producto**, que es el más caro de los pasos porque levanta un proceso, espera a que escuche y lo apaga. Todos los productos derivan de la misma plantilla, así que arrancar uno afirma lo mismo que arrancar los cuatro.

**Lo que hace del arranque una evidencia** es que el verificador no escribe un archivo de entorno, no exporta variables de servicio y no edita un archivo del producto. Arranca con el script que el README del producto indica, y solo fija el puerto, porque la corrida necesita uno libre.

**Tres decisiones de esa implementación.** El puerto se pide al sistema operativo, para que dos corridas simultáneas no se estorben; la espera está acotada, y al vencerse la comprobación falla con el log capturado en el mensaje; y el proceso se lanza en su propio grupo, porque el gestor de paquetes lanza a su vez el servidor.

**La regla de dependencia se comprueba rompiéndola.** Que el lint del producto pase demuestra que el lint corre, y lo que RNF-03 exige es que la regla esté activa. Sobre la copia temporal se escribe en la entidad raíz una importación que la regla prohíbe, se corre el lint esperando que falle, y se restaura el archivo.

**El fallo tiene que ser el fallo correcto**, así que la comprobación exige que la salida nombre la regla de tipos de elemento, y falla con la salida en el mensaje cuando el lint rechaza por otra cosa. La violación se escribe siempre en la copia temporal que el verificador borra, nunca en la plantilla.

**El registro de requests se lee del log que el producto escribió** durante ese arranque, sin agregarle nada, porque el arranque pide una ruta de la capacidad, una ruta que no existe y las dos sondas.

| Lo que el log tiene que mostrar | Por qué importa |
| :-- | :-- |
| Las dos rutas servidas, y ninguna sonda | Una sonda registrada entierra todo lo demás en un servicio desplegado |
| La dirección en que quedó escuchando | Es el dato con que se lo alcanza |
| De qué despliegue viene cada entrada | Es lo que permite leer el log de varios despliegues juntos |
| El arranque y el apagado como eventos propios | Un apagado sin su entrada se lee como una caída |
| La request fallida como advertencia, con su duración | Es lo que separa un error del llamador de un fallo del servicio |
| El identificador de cada request, y el que el llamador mandó | Es lo que ata las entradas de una misma request |
| La traza del llamador conservada, con span propio | Es lo que une el viaje a través de varios servicios |
| El adaptador de persistencia ligado y su durabilidad | Dice qué pasa con el dato al reiniciar |

**La prueba del interceptor no viaja con el producto.** El interceptor se copia al producto y su prueba viaja con las de ejemplo, y lo que el circuito comprueba es el comportamiento en ejecución, que dice que el producto tal como se entrega registra lo que sirve.

**El barrido de configurabilidad aplica dos reglas.** El entorno se lee únicamente bajo la carpeta de configuración, que es donde el esquema lo valida, y ningún archivo de las fuentes lleva una dirección absoluta cuyo host tenga un punto, lo que atrapa tanto un dominio como una IP. La dirección local que el arranque compone con el puerto configurado queda admitida a propósito.

## 7. Las puertas de verificación

Cinco puertas del repositorio, y cada una existe porque la anterior no puede pagar su costo.

| Puerta | Qué corre | Cuándo |
| :-- | :-- | :-- |
| `check:commit` | Formato, lint, tipos, pruebas de cada paquete y validación de los artefactos | Antes de cada commit |
| `verify:artifacts` | Los esquemas de los artefactos, más lo que un esquema no expresa | Dentro de las dos puertas |
| `verify` de cada activo | Lint, pruebas y compilación del paquete, más lo propio de su tipo | Antes de publicar, y en `check:push` |
| `verify:generation` | Deriva los productos, los instala, corre su `verify` y arranca el primero | Dentro de `check:push` |
| `audit:prod` | Auditoría de las dependencias de producción | Dentro de `check:push` |

**El arranque vive en la puerta de envío y no en la de commit.** Instalar productos y levantar uno son minutos, y una puerta de commit que tarda minutos se empieza a saltar.

**El circuito compara la lista de archivos y no su número.** Un conteo dice cuántos y nunca cuáles, así que una plantilla agregada y otra retirada se cancelaban con la puerta en verde. Cada producto tiene ahora su manifiesto de rutas, y al diferir el circuito imprime qué ruta apareció, qué ruta desapareció y el comando que acepta el cambio. La lista de rutas del documento OpenAPI sigue escrita a mano, porque derivarla con las reglas que la producen haría que un error en esas reglas pasara la comprobación.

**El orden de publicación se comprueba al publicar**, en el `prepublishOnly` de cada activo, porque al empujar el contrato puede legítimamente no estar publicado todavía. Lo que lo motiva ocurrió, cuando el activo y la herramienta salieron antes que el contrato que declaran y el feed sirvió un artefacto que no se podía instalar.

**Dos huecos de puerta aparecieron ejecutándolas**, los dos de la misma clase, que es la puerta lenta comprobando menos que la rápida. Eran el lint de los scripts del repositorio y el typecheck del monorepo, porque el `build` de cada `verify` usa una configuración que deja las pruebas fuera. Los dos entraron a la puerta de envío.

**La verificación de la plantilla de funciones no arranca su producto**, porque correrlo exige una herramienta externa que ninguna puerta puede dar por instalada. Deriva dos capacidades, comprueba que el producto registre ese paquete y esa forma, que su documento declare un identificador por operación, lo instala y corre el `verify` que trae; su superficie la ejercitan las pruebas del producto, que invocan el handler con una request armada a mano. Deriva dos y no una porque con una sola el identificador de cada operación es único por construcción, y con dos que elijan el mismo término la propiedad se mide donde puede fallar.

## 8. Comprobación de que una prueba falla cuando debe

Una suite que pasa no dice si está mirando. Para cada pieza nueva se rompió lo que la prueba afirma, se comprobó que la prueba falla y se restauró el archivo.

| Qué se rompió | Qué falló |
| :-- | :-- |
| La pluralización sin sus terminaciones irregulares | La prueba del plural regular |
| El resumen de la derivación sin nombrar los andamios | La prueba del efecto de negocio |
| La tabla de activos sin el guion del activo no fijado | La prueba del guion |
| El booleano negado dejando de apagarse | La prueba de la bandera negada |
| La ruta que el arranque afirma haber registrado | El circuito, con `The product served a request and did not log it.` |
| La invocación del gestor sustituida por su nombre pelado, con el PATH vaciado | La prueba del inicio del comando, con `ENOENT` |

La prueba negativa de la regla de dependencia se sostiene por construcción, porque falla si el lint acepta la importación prohibida y además exige que el fallo nombre la regla.

## 9. Evidencia obtenida

Cada fila es una corrida concreta con su fecha, y es la que el índice de la fase cita en lugar de volver a producir la evidencia. Los conteos corresponden a esa fecha, y las versiones vigentes están en el `package.json` de cada paquete.

| Comprobación | Comando | Resultado | Fecha |
| :-- | :-- | :-- | :-- |
| Pruebas de la herramienta | `npm test -w @bsl/cli` | 33 suites, 363 pruebas | 2026-12-15 |
| Pruebas del contrato | `npm test -w @bsl/contracts` | 1 suite, 2 pruebas | 2026-12-15 |
| Pruebas del producto de referencia | El `test` del producto de la plantilla hexagonal | 17 suites, 107 pruebas | 2026-12-15 |
| Artefactos declarativos | `npm run verify:artifacts -w @bsl/cli` | Los cinco válidos, con el árbol de nueve características y `Every pinned asset is declared in the catalog.` | 2026-12-15 |
| Formato, capas y tipos | `npm run check:commit` | Termina en 0, sin hallazgos | 2026-12-15 |
| Derivación extremo a extremo | `npm run verify:generation -w @bsl/cli` | Cuatro productos de 57, 60, 57 y 80 archivos, cada uno `passed its own verification.` | 2026-12-15 |
| Equivalencia ante la misma entrada | El mismo comando | `Two derivations of the same input produced the same product.` | 2026-12-15 |
| Configurabilidad del producto | El mismo comando | `No address and no read of the environment is fixed outside the configuration.` | 2026-12-15 |
| Regla de dependencia activa | El mismo comando | `The dependency rule of the product refuses an import from infrastructure.` | 2026-12-15 |
| Arranque, sondas y registro | El mismo comando | El producto arrancó, respondió las dos sondas y registró lo que sirvió | 2026-12-15 |
| API documentada del producto | El mismo comando | Sirvió su documento con cuatro rutas y su página en `/docs` | 2026-12-15 |
| Auditoría de producción | `npm run audit:prod` | Cero vulnerabilidades | 2026-12-15 |
| Puerta completa de envío | `npm run check:push` | Termina en 0, con todo lo anterior dentro | 2026-12-15 |

## 10. Límites de esta verificación

| Límite | Razón |
| :-- | :-- |
| El adaptador de consola y el del registro de paquetes | Cobertura indirecta declarada, con el inicio de un comando cubierto por su prueba y su oráculo del PATH vaciado |
| Las puertas corren en un solo sistema operativo | La resolución del inicio de un comando es una sola, de modo que lo que una prueba ejercita en un sistema es lo que los otros ejecutan |
| El límite de pluralización | Cubre las terminaciones regulares del inglés, y viaja como aserción |
| Alcance del barrido de configurabilidad | Atrapa direcciones con host y lecturas del entorno fuera de la configuración, y el juicio completo de RNF-05 sigue siendo de revisión |
| El arranque necesita un puerto libre y poder señalar al grupo de procesos | En una máquina donde el grupo no pueda señalarse, la comprobación falla con el producto bien. Es el costo de verificar un proceso real |
| El adaptador del registro en el circuito | El verificador resuelve el activo por ruta local, que es lo que permite verificar sin red, y el camino del registro lo verifica el circuito contra el feed |
| El espacio de selección con doce entradas | La variabilidad se resuelve igual con doce entradas que con las cuarenta y seis del estándar |
| La bandera experimental en las pruebas del producto hexagonal | Su ejecutor de pruebas la necesita para cargar un paquete ESM, y se retira cuando deje de exigirla |
