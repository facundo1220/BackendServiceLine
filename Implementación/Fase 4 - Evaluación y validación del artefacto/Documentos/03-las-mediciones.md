# Las mediciones

## 1. Con qué llamadas se midió

Se miden los tres criterios del objetivo específico 4 contra su referencia, que son el tiempo de generación, la correcta incorporación de un módulo y el inicio de implementación de lógica de negocio, más el estado de las propuestas de la revisión del equipo y la mirada del desarrollador externo sobre la versión publicada.

**La referencia, la regla de comparación, el procedimiento, qué cuenta como correcto y los límites quedaron decididos antes de medir**, y no se cambian después de ver el resultado. Lo marcado *(provisional)* sale del registro provisional del líder técnico y se recalcula con el registro de su llamada.

| Llamada | Estado | Qué aporta |
| :---- | :---- | :---- |
| Desarrollador interno, `PE-03` | **Ocurrida el 2026-12-10**, de 1 h 49 min | Los tres criterios del objetivo 4 |
| Desarrollador externo, `PE-04` | **Ocurrida el 2026-12-17**, de 1 h 13 min | El juicio de un par técnico de otro entorno sobre la superficie y la forma del producto. Su lectura de las propuestas de octubre se responde en escrito |
| Líder técnico, `PE-02` | **Por ocurrir.** Su insumo está escrito como **registro provisional**, que el autor redactó para dejar el informe armado y que se reemplaza por el registro real | La mirada de negocio y el juicio sobre el gobierno del catálogo |

**Lo que la segunda llamada ejerció y lo que dejó para escrito.** El desarrollador externo instaló del
feed, recorrió la superficie de comandos, derivó un producto respondiendo él el recorrido, lo levantó,
lo leyó archivo por archivo e incorporó y retiró los dos módulos. La hora y cuarto se ocupó en eso, de
modo que **su lectura de las cuarenta y dos propuestas de octubre se responde aparte**, contra el
producto que él mismo derivó, y la §5 lo declara así.

**La participación del desarrollador interno está cerrada, y esa sesión es todo su insumo.** Lo que no se ejerció ahí queda como **límite declarado de la medición** y no como celda a la espera, de modo que los tres criterios se juzgan con eso, cada uno diciendo sobre qué se pronuncia y hasta dónde llega. El diseño de la evaluación no se reescribe por ese hecho, porque se decidió antes de medir; lo que se ajusta es lo que la medición puede afirmar.

## 2. Criterio 1 · El arranque

### 2.1 La referencia, y en qué condiciones se midió

| Qué | Valor |
| :---- | :---- |
| Banda del contexto estudiado | **8 a 15 días** |
| Equivalente en horas-persona | **52 a 98**, con los tres supuestos de la línea base |
| Piso si los días eran calendario | 37 a 70 horas-persona |
| Contraste externo | 2 semanas, reportado aparte |
| Naturaleza | Autoreporte de dos informantes, previo al artefacto y sin corroboración publicable |
| Inicio y fin | La decisión de construir, hasta que el proyecto corre en local y queda desplegable |

| Condición de la medición | Valor |
| :---- | :---- |
| Versión de la herramienta | **`0.40.0`**, instalada del feed de la organización |
| Instalada desde | El **feed de la organización**, con la versión fijada en el comando |
| Quién ejecutó | `PE-03`, con el autor conduciendo y cronometrando |
| Entorno | El equipo del participante, **dentro de la organización y sobre Windows** |
| Fecha | **2026-12-10**, de 20:34 a 22:23 |

**La forma que ocurrió es la prevista por el diseño**, que es `PE-03` ejecutando observado en su propia llamada. Las otras dos formas valían menos y se declaran por eso: ejecutar por su cuenta con la hoja de pasos pierde la observación de dónde se trabó, y que ejecute el autor mide el artefacto en manos de quien lo construyó. El dato de dónde se trabó existe porque la sesión tuvo esta forma.

### 2.2 El cronómetro, paso por paso

La sesión derivó **dos veces**, y las dos se reportan porque miden cosas distintas: la primera pasada lleva dentro aprender el vocabulario del estándar, y la segunda es el mismo recorrido ya conocido, que es la que vale como tiempo de la tarea.

| # | Paso | Minutos | Observación |
| :-- | :---- | :--: | :---- |
| 1 | Instalar la herramienta desde el feed | **8** | La instalación previa quedó sin cronometrar, y los ocho minutos son la corrección que hizo falta, porque la instalación por defecto trajo una versión muy anterior a la publicada, así que fijó la versión y subió Node de la 22 a la 24 |
| 2 | Derivar el proyecto respondiendo las preguntas | **14** la primera · **2,5** la segunda | La primera lleva dentro la explicación del estándar y del vocabulario del agregado, pedida por él. En la segunda corrigió una respuesta dentro de la misma pregunta |
| 3 | Levantar el proyecto y verlo responder | **5,5** hasta responder · **8,5** hasta comprobado | A los 5,5 min arrancó con cero errores, y a los 8,5 había abierto la sonda de salud y el documento OpenAPI, y ejecutado la creación y la consulta del agregado |
| 4 | Correr la verificación propia del producto | **Sin medir** | El tramo con las manos cerró con el producto arrancado y respondiendo, y el script del producto queda sin cronometrar |
| | **Total de lo cubierto por la herramienta** | **≈ 15** | Los 8 de la instalación corregida más los 8,5 de derivar, levantar y comprobar, que coincide con los **15 minutos** que él declaró en el instrumento |

**Veintinueve minutos quedan fuera del cronómetro.** En ese tramo de la llamada, `bsl new` se detuvo dos veces en Windows, se publicó la corrección y el participante la instaló. Ese tiempo es el costo de un defecto y se reporta como hallazgo, mientras que el cronómetro mide el camino con la versión corregida.

### 2.3 Las tres clases de cobertura, y la comparación

El fin declarado es más ancho que el alcance de la herramienta, así que el total se reparte, que es lo que vuelve honesta la comparación.

| Clase | Tareas | Resultado |
| :---- | :--: | :---- |
| **Cubierta** por la herramienta | 23 | **≈ 15 minutos**, por el cronómetro |
| **Parcialmente cubierta** | 2 | **≈ 2,5 minutos** de las dos incorporaciones, con lo que quede manual |
| **Fuera del alcance** | 6 | **Sin estimación propia.** Quedan su descripción del arranque completo, de *«alrededor de una semana»*, y la constancia de que las seis siguen enteras |

**Lectura 1, sobre lo cubierto.** Lo que la herramienta hace son **unos 15 minutos**, con el producto arrancando y respondiendo por HTTP, contra la porción de la banda de 52-98 horas-persona que corresponde a las 23 tareas cubiertas.

**Esa porción no se reporta como número.** El inventario cuenta las tareas sin ponderar por esfuerzo, así que repartir la banda exigiría un peso por tarea que ninguna fuente del proyecto tiene. Lo que sí hay es el dato del mismo informante, dado en la sesión y antes de tocar la herramienta: **alrededor de una semana** entre definir la arquitectura con el equipo, crear el repositorio y copiar estructuras de otro proyecto, donde en agosto había declarado 8 días. La comparación que la medición sostiene es de **orden de magnitud sobre el subconjunto cubierto**, con minutos donde antes había días.

**Lectura 2, sobre el total.** **Se reporta sin cifra**, porque la estimación de las seis tareas no cubiertas era su único insumo y la participación quedó cerrada. Lo que el informe afirma del total es su forma: las seis tareas **siguen enteras**, el participante las nombró como parte de su semana de arranque, y el ahorro medido vive dentro de esa semana.

**Cómo se reporta.** En minutos lo cubierto, en horas-persona el total y la banda de la línea base al lado, sin porcentajes de ahorro, porque un porcentaje sugiere una precisión que dos puntos autoreportados no tienen.

### 2.4 RNF-03, que se mide acá

Su criterio textual es que *«el proyecto generado se analiza con las herramientas de la organización sin adaptación previa»*, y el diseño lo asignó al reporte posterior de `PE-03`, que es quien tiene acceso a ellas.

**Esta evaluación no produce esa medición**, y es el límite más grande que deja la primera llamada, porque es el único requerimiento cuyo criterio textual dependía de un recurso de la organización.

| Qué | Resultado |
| :---- | :---- |
| Herramienta de análisis que se usó | **Ninguna de la organización.** El producto trae la suya, que la plantilla configura con la regla de dependencia |
| Corrió sin adaptación previa | **Sin medir** con el analizador de la organización |
| Qué hubo que adaptar | **Nada.** El participante no editó un archivo del producto, ni para arrancarlo ni para incorporarle los dos módulos |
| **Veredicto** | **Sin evidencia en esta evaluación.** El criterio sigue siendo verificable, y su veredicto final lo levanta el cierre del proyecto |

Lo que la sesión sí estableció es la condición previa del criterio, porque el producto derivado **se instaló, arrancó y respondió** por HTTP en un equipo dentro de la organización y sobre Windows, sin que el participante editara un archivo. Si hubiera que adaptar el proyecto para que el analizador lo acepte, el criterio **no se cumple** aunque el análisis después pase, porque el criterio es sobre la adaptación.

### 2.5 Hasta dónde llega esta medición

| Hasta dónde llega | Qué significa |
| :---- | :---- |
| Mide las 23 tareas cubiertas en condiciones de sesión | Sin las interrupciones, las esperas ni las decisiones de negocio de un arranque real |
| Mide el primer uso, con el autor disponible | La curva de aprendizaje la aproxima el tiempo de la segunda derivación, y el costo de aprenderla lo estima el propio participante |
| Hereda la referencia de dos informantes | La debilidad de la línea base viaja con la comparación |
| Mide una sesión de 1 h 49 min | Que alguien arranque rápido una vez no dice que el equipo lo adopte |

## 3. Criterio 2 · La incorporación y la actualización de un módulo

El criterio nombra la correcta incorporación, y se mide además la **actualización**, porque que actualizar no destruya lo que el equipo cambió es lo que RF-15 pide y la razón de ser del gestor.

### 3.1 La referencia, y qué significa correcta

| Qué | Estado actual, según la Fase 1 |
| :---- | :---- |
| Mecanismo | **Copia de carpetas entre proyectos**, con ajuste de variables, o reconstrucción tomando otro proyecto como referencia |
| Alcance | Solo código de aplicación |
| Vínculo con el origen | Ninguno |
| Propagación de un cambio | Manual, proyecto por proyecto |
| Punto más frágil | El contrato del servicio consumido, que al cambiar desencadena ajustes en cascada |
| Costo percibido de propagar, 1 a 5 | **4** de `PE-02` y **5** de `PE-03` |
| Frecuencia de reutilizar por copia, 1 a 5 | **3** de `PE-02` y **4** de `PE-03` |

La comparación es **de mecanismo** y no de minutos, porque hoy se copia sin vínculo y la pregunta es si incorporar un módulo del catálogo resuelve lo mismo de otra manera.

**Qué cuenta como correcta** se fija antes de medir, con tres comprobaciones en ejecución y una declaración.

| # | Comprobación | Cómo se verifica |
| :-- | :---- | :---- |
| 1 | El producto sigue arrancando después de incorporar el módulo | Se levanta y responde |
| 2 | El producto declara qué módulo tiene y en qué versión | Su registro lo dice, que es el criterio de RF-12 |
| 3 | La capacidad del módulo funciona de verdad | El dato persiste y sobrevive al reinicio |
| 4 | El resultado es el que el participante esperaba | Su declaración, en sus palabras |

### 3.2 La incorporación

La sesión incorporó **los dos** módulos del catálogo al mismo producto, en vivo y en ese orden.

| Qué | Resultado |
| :---- | :---- |
| Módulos incorporados | `@bsl/observability` primero y `@bsl/persistence` después, en versiones `0.5.0` y `0.7.0` |
| Minutos | **≈ 2,5** los dos, incluida la instalación de dependencias y la revisión del cambio archivo por archivo |
| Archivos editados a mano | **Ninguno**, que es el criterio de RF-08, porque cada incorporación fue un comando |
| Comprobación 1, arranca | **Sin medir.** Las dos se hicieron con el producto detenido y el tramo cerró ahí. Consta que el producto arrancaba y servía sus rutas antes |
| Comprobación 2, el registro lo declara | **Sí.** `bsl status` mostró la forma de la que se derivó, sus ocho puntos de inserción, sus dos puertos y los módulos con su versión |
| Comprobación 3, el dato sobrevive al reinicio | **Sin medir** en manos del participante. Es lo que el circuito de composición ejerce en cada corrida |
| Comprobación 4, era lo que esperaba | **Sí**, y es la declaración más fuerte de la sesión |

> «Me gustó mucho este módulo de persistencia. A veces es muy tedioso esa tarea de crear un repositorio, que también respete el contrato con base al puerto, y hacer esas funciones que se usan en todo lado, como encontrar, guardar. Eso es algo que siempre toma tiempo y que se usa en todos los proyectos.»

**La sesión agregó una evidencia que el diseño no pedía.** El participante revisó el cambio de cada incorporación **desde el control de versiones del editor**, archivo por archivo, y de ahí salió su lectura de qué es un módulo, con el de observabilidad resultándole acotado y el de persistencia *«tangible»*. Es evidencia de la cuarta comprobación obtenida por inspección del cambio y no por una impresión sobre la salida del comando.

### 3.3 La actualización

Es lo que distingue al gestor de una copia, porque el mecanismo compara una huella para saber qué tocó el equipo.

**Lo que la llamada dejó es la explicación del mecanismo y la reacción del participante.** El autor le mostró que un módulo se retira y se actualiza, y para qué sirve durante la vida del producto, y su respuesta fue que el ciclo de desarrollo queda intacto, con un *«correcto»* a que cambiar el adaptador de persistencia no obliga a ajustar nada si se sigue usando la API. El estado del producto le mostró además los módulos con su versión y si había una nueva, que es el punto por donde un equipo se entera.

**Ejercer la actualización con un tercero queda sin medir**, y es un límite de esta evaluación. Lo que sostiene la propiedad sigue siendo el circuito de composición de la Fase 3, que la comprueba en cada corrida incluida la preservación de lo que el equipo cambió, y lo que esta fase aporta es la declaración del participante.

| Qué | Resultado |
| :---- | :---- |
| Se modificó a mano un archivo que el módulo generó | **Sin ejercer con `PE-03`** |
| Se actualizó el módulo a una versión posterior | **Sin ejercer con `PE-03`.** Vio el comando y el estado que lo anuncia |
| Se preservó lo que el equipo había cambiado | **Sin medir con un tercero.** Lo comprueba el circuito de composición |
| Lo informó en lugar de sobrescribir en silencio | **Sin medir con un tercero**, por lo mismo |
| Declaración del participante | **Sí**, y es lo que esta fase aporta sobre ese comportamiento |

Si la actualización hubiera sobrescrito el cambio del equipo, el hallazgo sería grave y **se reporta como tal** en lugar de corregirse antes, que es la diferencia entre evaluar y demostrar.

### 3.4 RF-18, que se evalúa acá

El requerimiento pide que cada entrada del catálogo declare su responsable y que exista un procedimiento documentado de incorporación. La primera mitad está comprobada por inspección, y la segunda quedó abierta desde la Fase 3 porque nadie había decidido qué cuenta como evidencia de que un procedimiento en prosa alcanza.

Se cierra con el juicio del custodio natural, que es el rol que la Fase 1 identificó para mantener el catálogo.

> Leído el procedimiento de incorporación al catálogo, ¿te alcanza para ejercer ese gobierno? ¿Qué le falta?

| Qué | Resultado |
| :---- | :---- |
| Juicio de `PE-02` | *(provisional)* El procedimiento le alcanza para ejercer el gobierno, porque los pasos están y cada activo declara su responsable |
| Qué le faltaría | *(provisional)* Un tiempo de respuesta comprometido para quien propone un módulo, y un registro de qué productos usan cada uno, porque sin él no sabe a quién avisar cuando una versión cambia |
| **Veredicto de RF-18** | *(provisional)* **Cumplido con observaciones.** El procedimiento documentado existe y el custodio natural declara que podría aplicarlo, con dos faltantes de operación que pasan a recomendación |

Es mejor evidencia que cualquier comprobación automática, porque un procedimiento de gobierno se valida por si quien debe aplicarlo puede aplicarlo.

### 3.5 La comparación con el mecanismo actual

| Dimensión | Hoy | Con el gestor | Resultado |
| :---- | :---- | :---- | :---- |
| Cómo llega la capacidad | Copia de carpeta y ajuste manual | Un comando | **Comprobado**, con dos capacidades llegando con un comando cada una |
| Vínculo con el origen | Ninguno | El registro declara módulo y versión | **Comprobado**, con el estado mostrándolo |
| Propagar un cambio | Manual, proyecto por proyecto | Un comando que preserva lo propio | **Sin ejercer con `PE-03`.** Queda su declaración y el estado anunciando la versión nueva |
| Costo percibido de propagar, 1 a 5 | 4 y 5 | **2** de `PE-03` y **1** de `PE-04` | **Baja de 5 a 2** en el informante del contexto, y **de 3 a 1** en el evaluador externo contra su propio antes de agosto. El 1 es el valor más bajo de todo el instrumento |
| Frecuencia de copiar, 1 a 5 | 3 y 4 | **Sin tomar** a `PE-03` ni a `PE-04`, y *(provisional)* **2** de `PE-02` | Baja de 3 a 2 en la única columna que la tiene, que es provisional hasta su llamada |

**El mismo informante confirmó la referencia en esta sesión**, antes de tocar la herramienta: la estrategia sigue siendo copiar lo que se pueda copiar, con sus palabras *«que no es una estrategia para nada profesional»*, y nada se ha implementado para reemplazarla. Lo único que cambió desde agosto es el apoyo parcial de la IA para romper el arranque, con su propia salvedad de que *«la IA a veces hace lo que se le antoja»*.

### 3.6 Hasta dónde llega esta medición

| Hasta dónde llega | Qué significa |
| :---- | :---- |
| Actualiza un producto, y no los varios que un cambio tocaría | Cuántos repositorios toca una propagación sigue sin dato |
| Mide un catálogo de dos módulos | El orden de crecimiento declara el resto como trabajo posterior |
| Mide módulos de la propia línea | Que un equipo ajeno publique uno es parte del gobierno |

## 4. Criterio 3 · El inicio de implementación de lógica de negocio

Es el criterio más difícil de los tres, porque lo que se mide es **si el andamio alcanza para empezar**, y qué le faltó a quien empezó.

### 4.1 Qué cuenta como inicio de implementación

Se fija antes, porque es el criterio más fácil de declarar cumplido con poca evidencia. Cuenta cuando **una operación de negocio nueva queda funcionando de punta a punta sobre lo derivado**, con cinco condiciones.

| # | Condición | Por qué |
| :-- | :---- | :---- |
| 1 | La operación es de negocio | Agregar un logger no es lógica de negocio |
| 2 | Atraviesa las capas, del adaptador al dominio | Es lo que prueba que el andamio sirve para lo que dice servir |
| 3 | Responde por HTTP a una petición real | Es lo que la revisión del equipo pide del producto generado |
| 4 | Tiene al menos una prueba que la ejerce | Es la regla de la plantilla, y una de las propuestas de esa revisión |
| 5 | La escribe el participante | Si la escribe el autor, mide otra cosa |

**El límite declarado** es que esto mide el inicio y no la implementación de un producto, que es lo que el anteproyecto pide y lo que el artefacto declara ser, porque la línea produce estructura.

### 4.2 Qué se implementó

La llamada llegó hasta la **capacidad elegida y derivada**, con su operación de creación respondiendo, y ahí cerró la participación. **Escribir una operación de negocio nueva sobre ese andamio queda sin ejercer**, y eso acota el criterio con precisión: lo que la medición establece es que el andamio **llega hasta el punto de empezar**, y la suficiencia se juzga por la lectura del producto y por la declaración del participante.

| Qué | Valor |
| :---- | :---- |
| Operación elegida | La **creación de una evaluación de viabilidad** de un crédito preaprobado, en un producto que además realiza el préstamo de consumo |
| Por qué esa | **La eligió él**, y es trabajo suyo real. El catálogo del estándar no la ofrecía, así que la **declaró fuera del catálogo** con su propio nombre de agregado |
| Quién la escribió | La derivó la herramienta a partir de la capacidad que él declaró, y **una operación propia queda sin escribir** |
| Minutos hasta verla responder | **≈ 8,5** desde la primera tecla, con la operación publicada en su documento OpenAPI y la del préstamo ejecutada contra el servidor |
| Las cinco condiciones | Las condiciones 1 a 4 **sí**, y la quinta **sin evidencia**, porque la operación que respondió la escribió la plantilla |

> «Vamos a ver si esa persona es viable otra vez para darle un crédito; empezamos a ver si tiene moras, si ha tenido castigos.»

### 4.3 Qué entregó el andamio

La columna de la izquierda está comprobada por la lectura que el participante hizo del producto, archivo por archivo y nombrando cada pieza antes de que el autor la explicara. La de la derecha queda vacía con su razón, porque la sesión cerró con el andamio leído y ejercitado por HTTP, y ninguna pieza hizo falta escribirla para llegar hasta ahí.

| Qué | Lo entregó el andamio | Lo escribió el participante |
| :---- | :---- | :---- |
| Estructura de carpetas por capas | Sí, y él la leyó sola | — |
| Entidad y repositorio del agregado | Sí, para cada capacidad, con `save` y `findById` | — |
| Caso de uso de la operación | Sí, con la base de cada capacidad trayendo su creación y su consulta | — |
| Adaptador de entrada y validación | Sí, con su controlador, su petición validada y el documento publicado como página | — |
| Evento de dominio | Sí, en la carpeta de eventos del subdominio | — |
| Prueba de la operación | Sí, la suite del esqueleto con un caso de humo por ruta | — |
| Cableado en el punto de composición | Sí, y él lo ubicó por su cuenta | — |

> «Entiendo que entonces aquí funciona por módulos y cada uno tiene las tres capas.»

### 4.4 Qué esperaba encontrar y no estaba

Es el dato que el resultado esperado 4 del anteproyecto pide con el nombre de hallazgos sobre su aplicación práctica. Se recoge con una pregunta abierta y se transcribe sin reinterpretar.

| Qué | Lo que dijo `PE-03` |
| :---- | :---- |
| **Lo que dio por supuesto** | Una operación que retire un producto derivado, con su *«¿hay como una forma de borrar el proyecto con comando?»*. Él mismo la relativizó, y el autor la reconoció como pieza útil que nadie había pensado |
| **Lo que tuvo que buscar** | El vocabulario con que la herramienta pregunta. Leyó la primera pregunta como *«hablarle sobre lo que va a ser el producto»*, y el agregado y el agregado raíz se los explicó el autor |
| **Lo que resolvió por otro camino** | La ubicación de la capacidad declarada fuera del catálogo. Recorrió las descripciones de los dominios, probó dos y lo decidió con el autor |
| **Lo que buscó y no encontró** | La documentación de uso. Pidió *«algún ejemplo visual usando la herramienta, ya sea en el repo, ya sea un video»*, y el tutorial completo viaja dentro del paquete publicado desde la Fase 3. El autor se lo mostró al cierre y él mantuvo el pedido |

**Y una fricción que la pregunta no esperaba, que es el idioma.** Escribió el nombre de su capacidad en español y con tilde, y la herramienta lo rechazó pidiendo el nombre capitalizado. El rechazo llegó dentro de la pregunta, que es lo que la corrección del recorrido buscaba, y de ahí salió una fricción propia del contexto, porque quien usa la herramienta piensa el dominio en español y la línea nombra en inglés.

### 4.5 Hasta dónde llega esta medición

| Hasta dónde llega | Qué significa |
| :---- | :---- |
| Mide el inicio, con una capacidad y en una sesión | No dice que el producto sirva para producción |
| No alcanza un producto completo | Eso exigiría el caso de estudio que quedó declarado no ejecutable |
| Mide que responda y tenga prueba | La calidad del modelado es juicio de diseño y no de esta fase |
| Mide una capacidad | Otra capacidad del estándar podría exigir más |

## 5. La revisión del equipo, y la mirada de fuera

Son dos cosas distintas y esta sección lleva las dos. La **revisión del 2026-10-28** la escribió un
desarrollador del equipo que usó la herramienta y el producto que deriva, y llegó por escrito: cinco
riesgos principales desarrollados en catorce temas con **cuarenta y dos propuestas**, cuyo estado en el
producto final vive propuesta por propuesta en el seguimiento de mejoras. La **llamada del
desarrollador externo**, del 2026-12-17, es la mirada de alguien de otro entorno que usa la herramienta
por primera vez.

### 5.1 Las dos miradas no se hicieron sobre lo mismo

Declararlo es lo que hace legítima la comparación, porque quien revisó en octubre no vio lo que se evalúa ahora.

| Qué | La revisión del equipo | La mirada de fuera |
| :---- | :---- | :---- |
| Fecha | 2026-10-28 | **2026-12-17**, con la sesión de 1 h 13 min |
| Versión de la herramienta | `0.2.1`, del 2026-10-21 | **`0.40.0`** |
| Versión de la plantilla | `0.1.0` | La que la `0.40.0` fija |
| Plantillas en el catálogo | Una | **Dos**, la hexagonal renombrada y la de funciones |
| Módulos en el catálogo | Ninguno | Dos, persistencia y observabilidad |
| Sobre qué se ejerció | Una prueba de concepto propia de quien revisó, dos productos | **Un producto que él derivó en la sesión**, con dos capacidades del catálogo bajo un contexto acotado propio, levantado y recorrido archivo por archivo, con los dos módulos incorporados y retirados |
| Qué había entre medio | — | Dieciocho rondas de mejoras, y las fases 3 y 4 |

**Hay una plantilla más que ninguno de los dos vio.** La de funciones no existía en octubre y la
sesión de diciembre midió la hexagonal, así que su superficie queda fuera por la decisión que el diseño
de la evaluación tomó: se mide la hexagonal y se muestra la otra.

**Tres cosas que la revisión señaló ya estaban resueltas y no pudo verlas**, porque las sondas de
salud, la carpeta propia por rol y el paso a la mayor siguiente del framework entraron el mismo
2026-10-28, después de la versión que tenía instalada. De ahí sale la condición de la mirada de
diciembre, que **se hace sobre una versión publicada** y no sobre el repositorio de trabajo.

### 5.2 Las cuarenta y dos propuestas

El estado de cada una está en el seguimiento de mejoras, tema por tema y con la razón de la que no se
hizo. El recuento:

| Estado | Cuántas |
| :---- | --: |
| Hechas | **30** |
| Hechas en parte | **3** |
| Sin hacer | **2** |
| No aplican al alcance del artefacto | **7** |

**Seis de los catorce temas quedan con sus tres propuestas hechas.** Las dos sin hacer son los
documentos separados por audiencia y los checks configurables de la sonda de disponibilidad, y las
siete que no aplican tienen su razón escrita en una línea cada una.

**Qué puso la sesión delante de él.** Es lo que hace que su juicio se dé sobre algo visto y no
recordado.

- **Persistencia:** lo leyó y lo dijo con sus palabras, *«esto yo vi que dice que es persistencia en
  memoria de forma inicial»*, y después incorporó el módulo y vio el adaptador escrito.
- **Pruebas:** recorrió la carpeta, que espeja a la del código fuente.
- **Eventos:** leyó la sección del README que los declara.
- **API y sondas:** levantó el servicio, abrió la sonda de salud y la página del documento OpenAPI.
- **Alcance de lo derivado:** leyó el resumen de lo que la derivación produce y el reporte de pasos que
  la cierra.
- **Observabilidad:** vio el log de arranque de la plataforma, con el endpoint de salud y la página
  nombrados en él.

### 5.3 Discrepancias

El estado de las cuarenta y dos lo declara el autor por inspección, y eso es lo que lo limita: si
alguien que usa el artefacto señala como no resuelto algo que el seguimiento declara hecho, **vale lo
que esa persona ve**. La sesión de diciembre dejó una de esas: los documentos separados por audiencia,
que el seguimiento tiene como pendiente y que el desarrollador externo volvió a pedir sin conocer la
revisión de octubre.

| Qué | El seguimiento declara | Quién lo contradice, y qué vio |
| :---- | :---- | :---- |
| 7.2, documentos separados por audiencia | Sin hacer | El desarrollador externo, que pidió repartir el README por el mismo motivo, en otras palabras |

Una discrepancia se analiza por su causa, que puede ser de tres clases: la mejora existe y no se
encuentra, que es un problema de descubribilidad; la mejora existe y no alcanza; o se declaró hecha sin
evidencia suficiente. Las tres son resultados útiles, y la tercera obliga a corregir el seguimiento.

### 5.4 La mirada de negocio, que responde el líder técnico

Es lo que el informe de octubre señaló como el problema principal del artefacto: que se confunda la
capability de referencia con un producto de negocio terminado. Lo responde quien tiene la mirada de
negocio, con sus palabras y sin leer código.

Las tres filas siguientes son *(provisionales)* y salen del registro provisional de esa llamada.

| Qué pide la pregunta | Apareció en la respuesta | Cómo lo dijo |
| :---- | :---- | :---- |
| **Propósito**, para qué sirve | Sí | Arrancar un servicio con la estructura y las piezas comunes puestas, distinguiéndolo de un producto de negocio |
| **Alcance**, hasta dónde llega | Sí | Hasta el proyecto corriendo con sus capacidades incorporadas, con el despliegue, el pipeline y la base del lado del equipo |
| **Pendientes**, qué le falta | Sí | Quién sostiene el catálogo en el tiempo, y material corto para presentarlo a quien decide |
| **Veredicto** | **Cumplido**, porque las tres cosas aparecen y la respuesta distingue el habilitador técnico del producto de negocio | |

La respuesta se transcribe textual. Si dice que es «un generador de proyectos» sin distinguir el
habilitador técnico del producto de negocio, **no se cumple** por más que el resto sea favorable.

### 5.5 Resultado, y hasta dónde llega

| Qué | Resultado |
| :---- | :---- |
| Propuestas hechas, de cuarenta y dos | **30**, más 3 en parte |
| Propuestas sin hacer | **2** |
| Propuestas que no aplican | **7** |
| Discrepancias con lo que el seguimiento declara | **Una**, la propuesta 7.2 |
| Hallazgos nuevos, fuera de las cuarenta y dos | **Once**, los de la §6, todos de superficie y de forma del producto |

Lo que el desarrollador externo encuentra y no estaba en las cuarenta y dos entra al informe como
hallazgo y no como propuesta incumplida. **La sesión del 2026-12-17 produjo once de esos**, y es lo que
esa llamada deja medido: ninguno toca lo que el producto hace, y todos están en el camino que un
usuario nuevo recorre.

| Hasta dónde llega | Qué significa |
| :---- | :---- |
| El estado de las cuarenta y dos lo declara el autor | Lo sostiene la inspección y no el uso, y quien use el artefacto puede contradecirlo |
| El juicio de fuera es de transferibilidad | No habla del encaje con el proceso del equipo |
| Esa mirada evalúa el producto generado | Los tres criterios del objetivo 4 evalúan el uso de la herramienta |

## 6. Dónde se trabó

Del registro de cada llamada, y vale tanto como los tiempos, porque es el material de las recomendaciones del informe.

**Desarrollador interno, el 2026-12-10**, en el orden en que ocurrió. El registro completo, con sus marcas de tiempo, vive en los insumos de la fase.

| Dónde | Qué pasó | Cómo se resolvió |
| :---- | :---- | :---- |
| La instalación | El comando dejó una versión muy anterior a la publicada, y el entorno pedía Node 24 | Fijó la versión y subió Node, en ocho minutos y con el autor indicando el camino |
| El primer `bsl new` | Se detuvo al leer la versión publicada de la plantilla, dos veces seguidas, sobre Windows | Se publicó la corrección durante la sesión y la instaló, en veintinueve minutos |
| La primera pregunta | Leyó la capacidad de negocio como una descripción del producto | El autor la explicó con un proyecto real de su propio equipo |
| El nombre de la capacidad | Lo escribió en español y con tilde | La herramienta lo rechazó dentro de la pregunta, nombrando la forma esperada |
| El dominio de la capacidad declarada | Recorrió las descripciones de los nueve dominios y probó dos | Lo decidió con el autor, que propuso el de préstamos y depósitos |
| El vocabulario del agregado | Preguntó qué era el agregado y en qué se diferencia del raíz | Lo explicó el autor, y de ahí salió el supuesto que él confirmó, que usar la herramienta pide conocer el estándar |
| La capacidad de evaluación de riesgo | El producto con esa capacidad y la persistencia falló por una propiedad que el agregado no tiene | Se registró como defecto en vivo y se derivó un segundo producto sin ella. La corrección entró el mismo día |
| La ruta de trabajo | Quedó dentro de una carpeta que no esperaba | El propio reporte le dijo dónde estaba y cómo seguir, porque lee la ruta actual |

**Lo que no se trabó.** La segunda derivación la hizo entera sin preguntar nada, en dos minutos y medio; la lectura del producto la hizo sola, nombrando las capas, el repositorio y el punto de inyección antes de que el autor los explicara; y las dos incorporaciones de módulo las ejecutó sin ayuda.

**Observación de método.** El autor condujo, resolvió las dudas del vocabulario y señaló el camino de la instalación, así que el tiempo de la primera pasada es el de un usuario acompañado. La segunda pasada es la que se reporta como tiempo de la tarea, y de ahí sale también la estimación que él mismo dio para quedar solo, de *«unos dos o tres días de práctica»*.

**Desarrollador externo, el 2026-12-17**, en el orden en que ocurrió. Su llamada no se cronometra, así
que lo que se anota es dónde se detuvo y qué lo resolvió.

| Dónde | Qué pasó | Cómo se resolvió |
| :---- | :---- | :---- |
| La instalación | El `.npmrc` y el token del feed privado los resolvió por experiencia previa con artefactos de Azure DevOps | Sin ayuda, y él señaló que ahí se traba quien no ha trabajado así: *«a veces les costaba entender cómo crear su token de acceso»* |
| La ayuda principal | Leyó los comandos y no la distinción entre plantilla y módulo | Se la explicó el autor, y él la pidió por escrito: *«para uno externo, de pronto saber qué es un template y qué es un módulo»* |
| La primera pregunta del recorrido | *«Me queda la duda de qué es una capability»*, con el riesgo que él mismo nombró de nombrar lo que no es | Lo resolvió **la segunda pregunta**, que muestra la lista del estándar: *«ya digo: ah bueno, una capability es como un dominio de negocio»* |
| La corrección de una respuesta | Pensó que corregir costaba salirse y empezar de cero | El autor le dijo que la tecla de escape retrocede, y él pidió que estuviera escrita en pantalla |
| La descripción de cada capacidad | La leyó tarde, porque se imprime debajo de la lista | La leyó al rato y declaró el costo: *«si no lo leo, quizá pase por alto cosas que me hubieran servido»* |
| El orden de las preguntas | Dio por cerrado el bloque de qué va a hacer al llegar a los datos de contacto, y después le preguntaron por las capacidades reutilizables | Siguió el recorrido y lo reportó como un tema de orden |
| El reporte de pasos | La indentación le hizo leer el paso que abre el README como un comando más | Lo nombró y propuso quitar la indentación o distinguirlo por color |
| El README del producto | Lo recorrió entero y lo encontró extenso para una persona y para un modelo | Propuso repartirlo en un README base y una carpeta de documentación enlazada |
| La carpeta `infrastructure/` de la raíz | Preguntó por qué es distinta de `platform/` | El autor explicó que hoy aloja solo el documento OpenAPI, y de ahí salió su propuesta de englobarla en `platform/` |

**Lo que no se trabó.** Derivó el producto entero respondiendo él las preguntas, lo levantó con los
pasos del reporte, abrió la sonda y el documento OpenAPI, leyó la estructura nombrando por su cuenta
qué es el contexto, qué la plataforma y qué la infraestructura, e incorporó y retiró los dos módulos
sin ayuda. Su veredicto de ese tramo: *«funciona re bien agregar y quitar módulos»*.

**Observación de método.** El autor condujo también esta llamada y explicó el fundamento cada vez que
se lo preguntaron, de modo que lo que la sesión mide es el juicio de un par técnico sobre lo que ve, y
no el camino de alguien que la recorre solo.

## 7. Los veredictos

Los tres criterios del objetivo 4 los medía la llamada del desarrollador interno, y esa llamada está cerrada, así que los tres veredictos son **los que esta evaluación deja**, cada uno diciendo hasta dónde llega.

| Qué | Veredicto |
| :---- | :---- |
| Criterio 1, tiempo de generación | **Cumplido sobre las tareas cubiertas.** Quince minutos para las 23 tareas que la herramienta resuelve, con el producto arrancando y respondiendo, contra una referencia de días en el mismo informante. La lectura sobre el total se reporta sin cifra |
| Criterio 2, correcta incorporación de un módulo | **Cumplido en tres de las cuatro comprobaciones.** Dos módulos con un comando cada uno y sin editar un archivo, el registro declarándolos con su versión, y la declaración de que era lo que esperaba. El dato sobreviviendo al reinicio y la actualización ejercida quedan sin medir con un tercero |
| Criterio 3, inicio de lógica de negocio | **Cumplido en cuatro de las cinco condiciones.** La capacidad la eligió él y es trabajo suyo real, el andamio atraviesa las capas, responde por HTTP y trae su prueba. La quinta pide que la operación la escriba él, y queda sin evidencia |
| RNF-03 | **Sin evidencia en esta evaluación.** Consta que el producto se instaló, arrancó y respondió en un equipo de la organización sin adaptar un archivo |
| RF-18 | *(provisional)* **Cumplido con observaciones**, con el juicio del custodio natural sobre el procedimiento y dos faltantes de operación que pasan a recomendación |
| La revisión del equipo | **De sus cuarenta y dos propuestas, 30 están hechas, 3 en parte, 2 sin hacer y 7 no aplican**, cada una con su razón, declarado por inspección del autor |
| La mirada del desarrollador externo | **La llamada ocurrió**, y deja once hallazgos nuevos fuera de las cuarenta y dos, más una discrepancia con lo que el seguimiento declara |

**Y dos veredictos que estas llamadas agregan.** La **viabilidad de adopción** tiene su primera
respuesta, con un **5 sobre 5** del desarrollador interno, el argumento de que la arquitectura
hexagonal es el lineamiento al que el equipo ya apunta, y sus tres condiciones, que son aprenderla,
promoverla con el equipo y mostrar la comparación de tiempos. Y la **transferibilidad** tiene la suya:
el desarrollador externo instaló, derivó y compuso desde otro entorno, con los supuestos que la línea hace
del suyo —el registro de paquetes privado— existiendo igual allá, y con el camino de gobierno que su
organización ya usa ofrecido como el que le falta a la línea.
