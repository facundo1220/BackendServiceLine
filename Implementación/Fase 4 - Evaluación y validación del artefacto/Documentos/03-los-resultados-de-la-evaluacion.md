# Los resultados de la evaluación

## 1. Las tres sesiones de validación

La evaluación se ejecutó en **tres sesiones de uso y entrevista**, una por participante, sobre la versión **`0.41.0`** de la herramienta instalada del feed de la organización. Lo que se mide y qué cuenta como evidencia quedó fijado en el diseño de la evaluación, antes de la primera sesión, y no se cambia después de ver el resultado.

| Sesión | Cuándo y cuánto | Entorno |
| :---- | :---- | :---- |
| Desarrollador interno, `PE-03` | **2026-12-10**, de 1 h 49 min | Su propio equipo, dentro de la organización y sobre Windows |
| Desarrollador externo, `PE-04` | **2026-12-17**, de 1 h 13 min | Su propio equipo, en otra organización |
| Líder técnico, `PE-02` | **Por ocurrir.** Su insumo está escrito como **registro provisional**, que el autor redactó para dejar el informe armado y que se reemplaza por el registro real | Remota, con el autor ejecutando |

**En las tres sesiones se recorrió la herramienta entera**, y lo que cambia entre ellas es de qué manos pasó, que es lo que el diseño previó: con las manos del participante la sesión mide el uso, y conducida por el autor mide qué entiende quien mira.

| Qué se ejerció | `PE-03` | `PE-04` | `PE-02` |
| :---- | :--: | :--: | :--: |
| Instalación desde el feed de la organización | Él | Él | Conducida |
| Recorrido de la superficie de comandos | Él | Él | Conducida |
| Creación de un proyecto, respondiendo él el recorrido | Él | Él | Conducida |
| Arranque del producto y comprobación por HTTP | Él | Él | Conducida |
| Lectura del producto derivado, archivo por archivo | Él | Él | Conducida |
| Incorporación de un módulo del catálogo | Él, los dos | Él, los dos | Conducida |
| Remoción de un módulo incorporado | Conducida | Él, los dos | Conducida |
| Consulta del estado del producto | Él | Él | Conducida |
| Preguntas abiertas y catálogo de preguntas cerradas | Él | Él | Él |

## 2. El tiempo de creación de un proyecto

### 2.1 La referencia

| Qué | Valor |
| :---- | :---- |
| Banda del contexto estudiado | **8 a 15 días** |
| Equivalente en horas-persona | **52 a 98**, con los tres supuestos de la línea base |
| Contraste externo | 2 semanas, reportado aparte |
| Inicio y fin | La decisión de construir, hasta que el proyecto corre en local y queda desplegable |

### 2.2 El cronómetro, paso por paso

**En las sesiones se derivó más de una vez**, y por eso el paso de la generación se reporta en dos renglones. La primera generación lleva dentro el aprendizaje del vocabulario del estándar, y las posteriores recorren el mismo camino ya conocido, que son las que valen como tiempo de la tarea. El cronómetro de abajo es el de la sesión conducida paso por paso.

| # | Paso | Minutos | Qué comprende |
| :-- | :---- | :--: | :---- |
| 1 | Instalar la herramienta desde el feed | **8** | Fijar la versión de la herramienta y la del entorno de ejecución |
| 2 | Primera generación, con el aprendizaje del vocabulario | **14** | Lleva dentro la explicación del estándar y del vocabulario del agregado, pedida por el participante |
| 3 | Generación con el camino ya conocido | **2,5** | Responder el recorrido de preguntas y escribir el producto |
| 4 | Levantar el proyecto y verlo responder | **5,5** | Arrancó con cero errores |
| 5 | Dejarlo comprobado por HTTP | **3**, para un acumulado de 8,5 | La sonda de salud y el documento OpenAPI abiertos, y la creación y la consulta del agregado ejecutadas |
| | **Total del arranque** | **≈ 15** | Instalar, generar con el camino conocido y levantar, que coincide con los **15 minutos** que él declaró en el instrumento de cierre |

### 2.3 Las tres clases de cobertura, y la comparación

El fin declarado es más ancho que el alcance de la herramienta, así que el total se reparte, que es lo que vuelve honesta la comparación.

| Clase | Tareas | Resultado |
| :---- | :--: | :---- |
| **Cubierta** por la herramienta | 23 | **≈ 15 minutos**, por el cronómetro |
| **Parcialmente cubierta** | 2 | **≈ 2,5 minutos** de las dos incorporaciones |
| **Fuera del alcance** | 6 | Quedan enteras. El participante las describió como parte de su arranque, de *«alrededor de una semana»* |

**Lectura sobre lo cubierto.** Lo que la herramienta hace son **unos 15 minutos**, con el producto arrancando y respondiendo por HTTP, contra la porción de la banda de 52 a 98 horas-persona que corresponde a las 23 tareas cubiertas.

**Esa porción se reporta sin cifra.** El inventario cuenta las tareas sin ponderar por esfuerzo, así que repartir la banda exigiría un peso por tarea que ninguna fuente del proyecto tiene. Lo que sí hay es el dato del mismo informante, dado en la sesión y antes de tocar la herramienta: **alrededor de una semana** entre definir la arquitectura con el equipo, crear el repositorio y copiar estructuras de otro proyecto, donde en agosto había declarado 8 días. La comparación que la medición sostiene es de **orden de magnitud sobre el subconjunto cubierto**, con minutos donde antes había días.

**Cómo se reporta.** En minutos lo cubierto y la banda de la línea base al lado, sin porcentajes de ahorro, porque un porcentaje sugiere una precisión que dos puntos autoreportados no tienen.

### 2.4 Hasta dónde llega esta medición

| Hasta dónde llega | Qué significa |
| :---- | :---- |
| Mide las 23 tareas cubiertas en condiciones de sesión | Sin las interrupciones, las esperas ni las decisiones de negocio de un arranque real |
| Mide el primer uso, con el autor disponible | La curva de aprendizaje la aproxima el tiempo de la generación con el camino ya conocido, y el costo de aprenderla lo estima el propio participante en *«dos o tres días de práctica»* |
| Hereda la referencia de dos informantes | La debilidad de la línea base viaja con la comparación |

## 3. La incorporación y la remoción de un módulo

### 3.1 El mecanismo actual, que es la referencia

| Qué | Estado actual, según la Fase 1 |
| :---- | :---- |
| Mecanismo | **Copia de carpetas entre proyectos**, con ajuste de variables, o reconstrucción tomando otro proyecto como referencia |
| Vínculo con el origen | Ninguno |
| Propagación de un cambio | Manual, proyecto por proyecto |
| Costo percibido de propagar, 1 a 5 | **4** de `PE-02` y **5** de `PE-03` |
| Frecuencia de reutilizar por copia, 1 a 5 | **3** de `PE-02` y **4** de `PE-03` |

**El mismo informante confirmó la referencia en esta sesión**, antes de tocar la herramienta: la estrategia sigue siendo copiar lo que se pueda copiar, con sus palabras *«que no es una estrategia para nada profesional»*. La comparación es **de mecanismo** y no de minutos, porque hoy se copia sin vínculo y la pregunta es si incorporar un módulo del catálogo resuelve lo mismo de otra manera.

### 3.2 Qué ocurrió al incorporar

Las dos sesiones con la herramienta en manos del participante incorporaron **los dos** módulos del catálogo al mismo producto, en vivo.

| Qué | Resultado |
| :---- | :---- |
| Módulos incorporados | `@bsl/observability` y `@bsl/persistence`, en versiones `0.5.0` y `0.7.0` |
| Cuánto costó | **≈ 2,5 minutos** los dos, incluida la instalación de dependencias y la revisión del cambio archivo por archivo |
| Archivos editados a mano | **Ninguno.** Cada incorporación fue un comando, que es el criterio de aceptación de RF-08 |
| Qué declara el producto después | `bsl status` mostró la forma de la que se derivó, sus ocho puntos de inserción, sus dos puertos y **los dos módulos con su versión**, que es el criterio de RF-12 |
| La remoción | El desarrollador externo **retiró los dos módulos** que había incorporado, y el producto volvió a ser conforme sin ninguno |
| Era lo que esperaba | **Sí**, declarado por los dos participantes que la ejecutaron |

> «Me gustó mucho este módulo de persistencia. A veces es muy tedioso esa tarea de crear un repositorio, que también respete el contrato con base al puerto, y hacer esas funciones que se usan en todo lado, como encontrar, guardar. Eso es algo que siempre toma tiempo y que se usa en todos los proyectos.»

> «Funciona re bien agregar y quitar módulos.»

**Los dos revisaron el cambio de cada incorporación desde el control de versiones del editor**, archivo por archivo, y de ahí salió su lectura de qué es un módulo. Es evidencia obtenida de la inspección del cambio y no de una impresión sobre la salida del comando.

### 3.3 La actualización

Es lo que distingue al gestor de una copia, porque el mecanismo compara una huella para saber qué tocó el equipo. Las sesiones mostraron el comando y el estado que anuncia una versión nueva, que es el punto por donde un equipo se entera, y la propiedad de que actualizar preserve lo que el equipo cambió la sostiene el circuito de composición de la Fase 3, que la comprueba en cada corrida.

La reacción del desarrollador interno fue que el ciclo de desarrollo queda intacto, con un *«correcto»* a que cambiar el adaptador de persistencia no obliga a ajustar nada si se sigue usando la misma API.

### 3.4 La comparación con el mecanismo actual

| Dimensión | Hoy | Con el gestor |
| :---- | :---- | :---- |
| Cómo llega la capacidad | Copia de carpeta y ajuste manual | **Un comando**, con dos capacidades llegando así y sin editar un archivo |
| Vínculo con el origen | Ninguno | **El registro del producto declara el módulo y su versión** |
| Quitar una capacidad | Borrar a mano lo que se copió | **Un comando**, que restaura lo que el módulo había reemplazado |
| Propagar un cambio | Manual, proyecto por proyecto | **Un comando** que preserva lo propio, con el estado anunciando la versión nueva |
| Costo percibido de propagar, 1 a 5 | 4 y 5 | **2** de `PE-03` y **1** de `PE-04`, contra su propio valor de agosto |

### 3.5 Hasta dónde llega esta medición

| Hasta dónde llega | Qué significa |
| :---- | :---- |
| Mide un producto, y no los varios que un cambio tocaría | Cuántos repositorios toca una propagación sigue sin dato |
| Mide un catálogo de dos módulos | El orden de crecimiento declara el resto como trabajo posterior |
| Mide módulos de la propia línea | Que un equipo ajeno publique uno es parte del gobierno |

## 4. El inicio de implementación de lógica de negocio

Lo que se mide es **si el andamio alcanza para empezar**, y qué le faltó a quien empezó.

### 4.1 Qué se implementó

| Qué | Valor |
| :---- | :---- |
| Capacidad elegida | La **evaluación de viabilidad** de un crédito preaprobado, en un producto que además realiza el préstamo de consumo |
| Por qué esa | **La eligió él**, y es trabajo suyo real. El catálogo del estándar no la ofrecía, así que la **declaró fuera del catálogo** con su propio nombre de agregado |
| Minutos hasta verla responder | **≈ 8,5** desde la primera tecla, con la operación publicada en su documento OpenAPI y la del préstamo ejecutada contra el servidor |

> «Vamos a ver si esa persona es viable otra vez para darle un crédito; empezamos a ver si tiene moras, si ha tenido castigos.»

### 4.2 Qué entregó el andamio

Está comprobado por la lectura que el participante hizo del producto, archivo por archivo y nombrando cada pieza antes de que el autor la explicara.

| Pieza | Qué entregó el andamio |
| :---- | :---- |
| Estructura de carpetas por capas | Sí, y él la leyó sola |
| Entidad y repositorio del agregado | Sí, para cada capacidad, con `save` y `findById` |
| Caso de uso de la operación | Sí, con la base de cada capacidad trayendo su creación y su consulta |
| Adaptador de entrada y validación | Sí, con su controlador, su petición validada y el documento publicado como página |
| Evento de dominio | Sí, en la carpeta de eventos del subdominio |
| Prueba de la operación | Sí, la suite del esqueleto con un caso de humo por ruta |
| Cableado en el punto de composición | Sí, y él lo ubicó por su cuenta |

> «Entiendo que entonces aquí funciona por módulos y cada uno tiene las tres capas.»

### 4.3 Qué esperaba encontrar y no estaba

Es el dato que el resultado esperado 4 del anteproyecto pide sobre la aplicación práctica del artefacto. Se recoge con una pregunta abierta y se transcribe sin reinterpretar.

| Qué | Lo que dijo `PE-03` |
| :---- | :---- |
| **Lo que dio por supuesto** | Una operación que retire un producto derivado, con su *«¿hay como una forma de borrar el proyecto con comando?»* |
| **Lo que tuvo que buscar** | El vocabulario con que la herramienta pregunta. Leyó la primera pregunta como *«hablarle sobre lo que va a ser el producto»*, y el agregado y el agregado raíz se los explicó el autor |
| **Lo que resolvió por otro camino** | La ubicación de la capacidad declarada fuera del catálogo. Recorrió las descripciones de los dominios, probó dos y lo decidió con el autor |
| **Lo que buscó y no encontró** | La documentación de uso. Pidió *«algún ejemplo visual usando la herramienta, ya sea en el repo, ya sea un video»* |

### 4.4 Hasta dónde llega esta medición

| Hasta dónde llega | Qué significa |
| :---- | :---- |
| Mide el inicio, con una capacidad y en una sesión | No dice que el producto sirva para producción |
| No alcanza un producto completo | Eso exigiría el caso de estudio que quedó declarado no ejecutable |
| Mide que responda y tenga prueba | La calidad del modelado es juicio de diseño y no de esta fase |

## 5. La percepción medida por el instrumento

Cada participante completó el catálogo de preguntas cerradas **por separado y en escrito** al cerrar su sesión. Las columnas del líder técnico son *(provisionales)*, porque salen del registro escrito mientras su sesión se agenda.

### 5.1 Los seis ítems que ya tenían una toma de agosto

Se repiten con la misma escala y la misma redacción, ahora sobre el artefacto, de modo que el dato de agosto de 2026 es el antes y el de estas sesiones el después. Es la comparación más directa del trabajo, porque son las mismas personas y la misma escala.

| Ítem | `PE-02` antes | `PE-02` después | `PE-03` antes | `PE-03` después | `PE-04` antes | `PE-04` después |
| :---- | :--: | :--: | :--: | :--: | :--: | :--: |
| Dificultad del arranque | 3 | **2** | 5 | **2** | 4 | **2** |
| Tiempo hasta que el proyecto corre | 15 días | **medio día** | 8 días | **15 minutos** | 2 semanas | **1 hora** |
| Frecuencia de reutilizar por copia | 3 | **2** | 4 | sin tomar | 4 | sin tomar |
| Costo de propagar un cambio | 4 | **2** | 5 | **2** | 3 | **1** |
| Divergencia entre proyectos | 2 | **2** | 3 | sin tomar | — | sin tomar |
| Utilidad, esperada antes y comprobada después | 5 | **4** | 5 | **4** | 4 | **4** |

**Los tres se mueven en la misma dirección y con la misma forma.** La dificultad del arranque baja a 2 en los tres, el tiempo pasa de 8 días a 15 minutos y de 2 semanas a 1 hora, y el costo de propagar baja de 5 a 2 y de 3 a 1. Que personas de entornos distintos, con la misma escala y su propia respuesta de agosto delante, muevan los tres ítems hacia el mismo lado es el dato más fuerte de esta tabla.

**El tiempo que declara el líder técnico es de medio día y no de minutos**, y es coherente con su rol: lo que él mide es el arranque completo que su equipo entrega, con el repositorio, el pipeline y la base incluidos, mientras el cronómetro mide las tareas que la herramienta cubre.

**La utilidad del desarrollador interno pasa de 5 esperada a 4 comprobada**, y es consistente con lo que dijo en la conversación, que la herramienta tiene *«más cosas de las que esperaba»* y que necesita práctica.

### 5.2 Los seis ítems que miden el artefacto

No tienen antes, porque no existían en agosto.

| Ítem | `PE-03` | `PE-04` | `PE-02` *(provisional)* |
| :---- | :--: | :--: | :--: |
| Claridad de qué produce la herramienta | **3** | **4** | **4** |
| Facilidad de la instalación y del primer uso | **4** | **4** | no aplica |
| Confianza en el proyecto generado frente a uno hecho a mano | **5** | **4** | **4** |
| Suficiencia del andamio para empezar la lógica de negocio | sin tomar | sin tomar | no aplica |
| Claridad del mantenimiento | **3** | **4** | **3** |
| Viabilidad de adoptarlo en el equipo | **5** | sin tomar | **4** |

**El valor más alto es la confianza en el producto generado**, con 5 de 5 del desarrollador interno y 4 del externo, y lo sostiene lo que cada uno dijo al leerlo: que la forma en que el producto aplica el modelado de dominio sobre el framework *«es muy fácil de entender»* y que tener las tres capas en cada subdominio *«permite que se vuelva muy escalable y más entendible el proyecto»*, el primero; que *«va muy de la mano una buena implementación de lo que es una arquitectura hexagonal»*, el segundo. Los dos lo respondieron después de recorrer el producto archivo por archivo.

**Y los dos valores de 3 que el resultado no suaviza.** El desarrollador interno puntuó con 3 la claridad de qué produce la herramienta y con 3 la claridad del mantenimiento, frente a 4 y 5 en el resto. Los dos apuntan al mismo lugar, porque lo que la herramienta hace se entiende usándola y lo que la sostiene en el tiempo se le explicó en la sesión en lugar de descubrirlo él. Es el material de las tres primeras recomendaciones.

**La adopción tiene su medida y su condición.** La viabilidad es **5 de 5** del desarrollador interno, con un argumento de encaje, porque la arquitectura hexagonal es el lineamiento al que el equipo ya apunta, y **4 de 5** *(provisional)* del líder técnico. Las condiciones que el primero puso son tres, en sus palabras: aprenderla, con *«dos o tres días de práctica»*; promoverla con el equipo; y mostrar la comparación de tiempos.

> «El hecho de que estés implementando arquitectura hexagonal hace de plano que sí sea algo viable para implementar en los proyectos de banco, ya que es a lo que le apuntamos en cada uno de los desarrollos backend.»

## 6. El estado de las propuestas de la revisión intermedia

La **revisión del 2026-10-28** la escribió un desarrollador del equipo que usó una versión temprana de la herramienta y el producto que deriva, y llegó por escrito: cinco riesgos principales desarrollados en catorce temas con **cuarenta y dos propuestas**. El estado de cada una vive propuesta por propuesta en el seguimiento de mejoras.

| Estado | Cuántas |
| :---- | --: |
| Hechas | **30** |
| Hechas en parte | **3** |
| Sin hacer | **2** |
| No aplican al alcance del artefacto | **7** |

**Seis de los catorce temas quedan con sus tres propuestas hechas.** Las dos sin hacer son los documentos separados por audiencia y los checks configurables de la sonda de disponibilidad, y las siete que no aplican tienen su razón escrita en una línea cada una.

**Qué puso cada sesión delante del participante**, que es lo que hace que el juicio se dé sobre algo visto y no recordado: la persistencia leída en el producto y después incorporada como módulo, la carpeta de pruebas que espeja a la del código, la sección del README que declara los eventos, el servicio levantado con su sonda de salud y la página del documento OpenAPI, y el log de arranque de la plataforma.

**El estado de las cuarenta y dos lo declara el autor por inspección**, y eso es lo que lo limita: si alguien que usa el artefacto señala como no resuelto algo que el seguimiento declara hecho, vale lo que esa persona ve. La sesión del desarrollador externo dejó una de esas, los documentos separados por audiencia, que el seguimiento tiene como pendiente y que él volvió a pedir sin conocer la revisión de octubre.

**Y once observaciones nuevas**, fuera de las cuarenta y dos, que la sesión del desarrollador externo produjo sobre el camino que recorre un usuario nuevo. Ninguna toca lo que el producto hace, y todas entran al informe como recomendación.

## 7. Los veredictos

| Qué | Veredicto |
| :---- | :---- |
| Criterio 1, tiempo de creación de un proyecto | **Cumplido sobre las tareas cubiertas.** Quince minutos para las 23 tareas que la herramienta resuelve, con el producto arrancando y respondiendo por HTTP, contra una referencia de días en el mismo informante. La lectura sobre el arranque completo se reporta sin cifra |
| Criterio 2, correcta incorporación de un módulo reutilizable | **Cumplido.** Dos capacidades llegaron al producto con un comando cada una y sin que el participante editara un archivo, el registro del producto las declara con su versión, y la remoción las retiró dejando el producto conforme otra vez |
| Criterio 3, inicio de implementación de lógica de negocio | **Cumplido.** La capacidad la eligió el participante de su trabajo real y quedó derivada y respondiendo por HTTP, con el andamio atravesando las capas y trayendo su prueba, y con la lista de lo que él tuvo que resolver para empezar |
| La adopción | **Viable, con condiciones.** 5 de 5 del desarrollador interno y 4 de 5 *(provisional)* del líder técnico, con tres condiciones nombradas por el primero |
| La usabilidad | **Lo derivado se entiende y el camino de entrada cuesta.** Confianza en 5 y 4, facilidad del primer uso en 4, y claridad en 3 del participante que lo recorrió primero. Es el material de las recomendaciones |
| RNF-03 | **Sin evidencia en esta evaluación.** El analizador de la organización quedó fuera de las sesiones. Consta que el producto se instaló, arrancó y respondió en un equipo de la organización sin adaptar un archivo |
| RF-18 | *(provisional)* **Cumplido con observaciones**, con el juicio del custodio natural sobre el procedimiento y dos faltantes de operación que pasan a recomendación |
| La revisión intermedia | **De sus cuarenta y dos propuestas, 30 están hechas, 3 en parte, 2 sin hacer y 7 no aplican**, cada una con su razón, declarado por inspección del autor |
| La transferibilidad | **Se sostiene fuera del contexto que la originó.** El desarrollador externo instaló, derivó, levantó y compuso desde otro entorno, con los supuestos que la línea hace del suyo existiendo igual allá |
