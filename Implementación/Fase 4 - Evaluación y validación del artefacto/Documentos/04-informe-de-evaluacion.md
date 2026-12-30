# Informe de evaluación

## 1. Qué informa, y en qué condiciones se evaluó

Es el resultado esperado 4 del anteproyecto, que pide el informe de evaluación del proceso de creación de proyectos y del mecanismo de módulos reutilizables, con los resultados obtenidos, la comparación contra el proceso actual y **los hallazgos sobre su aplicación práctica**. Interpreta lo que las mediciones establecieron y no vuelve a medir.

**El propósito quedó fijado antes de medir**, y es la viabilidad, la usabilidad, las oportunidades de mejora y las recomendaciones de adopción. Un resultado adverso es resultado, y pesa lo mismo que uno favorable.

**Esta versión se escribe con dos de las tres llamadas ocurridas**, la del desarrollador interno del **2026-12-10**, que carga los tres criterios del objetivo 4, y la del desarrollador externo del **2026-12-17**, que aporta el juicio de un par técnico de otro entorno. Cada afirmación dice de qué participante sale.

**Lo que depende del líder técnico sale de un registro provisional**, que el autor escribió para dejar el informe armado mientras esa llamada se agenda y que **no contiene respuestas del participante**. Todo lo marcado *(provisional)* se recalcula con el registro de la llamada real, y hasta entonces ningún veredicto que dependa de él es definitivo.

**La participación del desarrollador interno está cerrada.** Fue una sesión de 1 h 49 min, y lo que quedó registrado en ella es su insumo completo, así que lo que esa sesión no ejerció es **límite del informe** y no una medición en camino.

**Y de la del desarrollador externo quedan sus preguntas de transferibilidad en escrito.** Su sesión de 1 h 13 min se ocupó del recorrido de la herramienta de punta a punta, y lo que ya dejó medido son once observaciones nuevas y su juicio sobre la forma del producto.

| Qué | Valor |
| :---- | :---- |
| Qué se evaluó | La línea completa, con la herramienta, la plantilla y los dos módulos del catálogo, instalados del feed |
| Versión evaluada | Herramienta **`0.40.0`**, la misma en las dos llamadas, instalada del feed de la organización |
| Quiénes participaron | Los cuatro participantes, con el autor, el desarrollador interno, el líder técnico y el desarrollador externo |
| Cómo | Tres llamadas separadas, una por participante y a solas con el autor, conversadas y con instrumento escrito al cierre. Dos ocurrieron, y la tercera aporta por registro provisional |
| Qué fue en lugar del caso de estudio | Una evaluación con las personas del contexto y en sus propios entornos, porque el autor salió del contexto de aplicación |

## 2. Los tres criterios del objetivo 4

| # | Criterio | Referencia | Resultado |
| :-- | :---- | :---- | :---- |
| 1 | Tiempo requerido para la generación de un proyecto | 8 a 15 días, o 52 a 98 horas-persona | **≈ 15 minutos** sobre las 23 tareas cubiertas, con el producto arrancando y respondiendo por HTTP. Cumplido sobre las tareas cubiertas, y la lectura sobre el total se reporta sin cifra |
| 2 | Correcta incorporación de un módulo reutilizable | Copia de carpetas sin vínculo con el origen | **Tres de las cuatro comprobaciones.** Dos módulos con un comando cada uno y sin editar un archivo, el registro declarándolos con su versión, y la declaración de que era lo que esperaba |
| 3 | Inicio de implementación de lógica de negocio | El andamio del producto derivado | **Cuatro de las cinco condiciones.** Capacidad elegida por él y de su trabajo real, andamio que atraviesa las capas, responde por HTTP y trae su prueba. La operación escrita por él queda sin evidencia |

**La comparación del criterio 1 se reporta en dos lecturas**, como exige la regla de las tres clases de cobertura: sobre las 23 tareas que la herramienta cubre y sobre el arranque completo, que incluye las 6 que no cubre. Leer solo la primera exagera, y leer solo la segunda esconde lo que la herramienta hace.

La evidencia de cada criterio vive en el documento de las mediciones, criterio por criterio.

## 3. La revisión del equipo, y la mirada de fuera

La **revisión del 2026-10-28** la escribió un desarrollador del equipo que usó la herramienta y el producto que deriva, y llegó por escrito: cinco riesgos principales en catorce temas con cuarenta y dos propuestas. El estado de cada una está en el seguimiento de mejoras.

| Qué | Después |
| :---- | :---- |
| Propuestas hechas, de cuarenta y dos | **30**, más 3 en parte |
| Propuestas sin hacer | **2**, los documentos por audiencia y los checks configurables de la sonda |
| Propuestas que no aplican al alcance | **7**, cada una con su razón |
| Quién lo declara | El autor, por inspección, y quien use el artefacto puede contradecirlo |
| Discrepancias registradas | **Una**, la propuesta 7.2 |

**La mirada de fuera es otra cosa, y es la del desarrollador externo.** El 2026-12-17 instaló del feed, derivó un producto, lo levantó, lo leyó archivo por archivo e incorporó y retiró los dos módulos, y era la primera vez que usaba la herramienta. Lo que esa hora y cuarto produjo son once observaciones del camino que recorre un usuario nuevo, y **una coincidencia que vale doble**: pidió repartir el README por audiencias sin saber que la revisión de octubre había pedido lo mismo.

## 4. Recomendaciones

Salen de las preguntas abiertas del instrumento y de la conversación de cada llamada. Van priorizadas y con destinatario, porque una recomendación sin dueño no se ejecuta.

| # | Recomendación | Qué atiende | A quién le toca | Costo |
| :-- | :---- | :---- | :---- | :---- |
| 1 | **Documentación con un ejemplo guiado**, visual o en video, alcanzable desde el repositorio que el equipo abre | El tutorial que viaja en el paquete y no se encuentra | La línea | Bajo. El contenido existe en el tutorial, y lo que falta es la forma y el lugar donde se tropieza con él |
| 2 | **Que cada pregunta del recorrido diga qué va a producir la respuesta**, con una guía corta dentro del propio comando, la tecla que retrocede anunciada en pantalla y la descripción de cada capacidad al lado de su nombre | El recorrido que se entiende después de ver el resultado | La línea | Bajo a medio. Toca el texto de los puntos de variación y la forma de dos pantallas |
| 3 | **Un glosario mínimo del vocabulario**, con capacidad de negocio, dominio y agregado, ofrecido al abrir el recorrido y en la ayuda, con la distinción entre plantilla y módulo | El vocabulario del estándar y del modelado que la herramienta supone | La línea | Bajo |
| 4 | **Que la instalación traiga la versión vigente sin fijarla**, y que el piso de Node se diga antes de instalar | La versión que la instalación por defecto deja y el piso del entorno | La línea | Bajo. Es un rango de versión y un mensaje previo |
| 5 | **La muestra de comparación de tiempos** como palanca de adopción | La condición que el participante puso | El equipo que adopta | Bajo. El dato ya está medido |
| 6 | **Una operación que retire un producto derivado** | La operación que retira un producto derivado | Trabajo futuro | Medio. Ningún requerimiento la pide |
| 7 | **Una segunda vuelta de uso con el equipo que adopte**, que ejerza el reinicio con el dato, la actualización sobre un archivo ya editado, una operación escrita por el equipo y el analizador de la organización | Lo que una sola sesión no alcanzó a medir | El equipo que adopta | Medio. Es una sesión de uso real |
| 8 | **Repartir el README del producto** en un README base y una carpeta de documentación enlazada desde él, con el detalle de dónde va un caso de uso, los eventos y cómo agregar una operación propia | El README del producto en un solo archivo | La línea | Medio. La plantilla ya escribe el contenido, y lo que cambia es en cuántos archivos lo escribe |
| 9 | **Escribir el camino de instalación desde el feed privado**, con el token y el archivo de configuración del registro paso a paso, al comienzo del tutorial | La fricción de los pasos preliminares del feed privado | La línea | Bajo. Es la parte que el evaluador resolvió por experiencia previa y que un desarrollador nuevo no tiene |
| 10 | **Mover la pregunta por las capacidades reutilizables** al bloque de qué va a hacer el producto, antes de los datos de identidad | El orden de los dos grupos de preguntas del recorrido | La línea | Bajo. Es el orden de los pasos del cuestionario |
| 11 | **Dos ajustes del reporte de pasos**, con el paso que abre el README distinguido de los comandos y la salida de la derivación conservada al correrlos | La forma del reporte de pasos | La línea | Bajo |
| 12 | **Que el módulo de persistencia nombre el motor** cuyo adaptador implementa | El nombre del módulo de persistencia, que no declara su motor | La línea | Bajo. Es el nombre y la descripción de su entrada del catálogo |
| 13 | **Evaluar si lo que vive en la infraestructura de la raíz del producto pertenece a la plataforma**, dado que cada subdominio tiene la suya y allí hoy vive un solo archivo | La carpeta de infraestructura de la raíz, con un solo archivo | La línea | Bajo a medio. Mueve un archivo y su punto de composición en las dos plantillas |
| 14 | **Que el desarrollador externo responda en escrito sus preguntas de transferibilidad**, sobre el producto que derivó y que quedó en su máquina | Las preguntas de transferibilidad sin responder en escrito | Esta fase | Bajo. El producto existe y las preguntas están escritas |
| 15 | *(provisional)* **Asignar titular y tiempo al rol que sostiene el catálogo**, que es la condición real para que crezca | El rol del catálogo sin titular ni tiempo | El equipo que adopta | Medio. Es una decisión de organización y no de código |
| 16 | *(provisional)* **Que el procedimiento de incorporación comprometa un tiempo de respuesta** y lleve el registro de qué productos usan cada módulo | El procedimiento de incorporación sin tiempo de respuesta comprometido | La línea | Bajo a medio. El registro se lee de lo que cada producto ya declara |
| 17 | *(provisional)* **Una pieza corta que muestre la comparación de tiempos** a quien aprueba la adopción | La ganancia que se entiende viendo la demostración | El equipo que adopta | Bajo. El dato ya está medido |

**La primera coincide con un compromiso del anteproyecto que este informe declara incumplido**, que es la documentación accesible orientada a distintos niveles de experiencia. Que el pedido haya salido de un desarrollador que usó la herramienta por primera vez, sin conocer ese compromiso, es la mejor evidencia de que la recomendación no es formal.

**Los tres destinos se separan a propósito**, entre lo que la línea debe cambiar, lo que el equipo que adopta resuelve de su lado y lo que es trabajo futuro fuera del alcance de este trabajo de grado.

## 5. Viabilidad y adopción

Es lo que el autor pidió que esta fase respondiera, y no está en el objetivo 4 con esas palabras.

| Pregunta | Respuesta |
| :---- | :---- |
| ¿Es viable usarla en el equipo? | **5 de 5** del desarrollador interno, con un argumento de encaje, porque la arquitectura hexagonal es el lineamiento al que el equipo ya apunta. Pone además la condición del contexto, porque *«uno no inicia proyectos todos los días»*. **4 de 5** *(provisional)* del líder técnico, cuya reserva es quién la sostiene en el tiempo. *(el ítem no se tomó al evaluador externo)* |
| ¿Qué habría que resolver antes de adoptarla? | **Tres cosas, en sus palabras**: aprenderla, con *«dos o tres días de práctica»* para que sea de uso diario, promoverla con el equipo, y mostrar la comparación de tiempos. Más las dos primeras recomendaciones, que atienden la fricción del primer uso |
| ¿Se entiende qué produce y qué no? | **3 de 5** del desarrollador interno, que es el valor más bajo que dio junto con el del mantenimiento, y es coherente con que entendió el resultado después de verlo. **4 de 5 del evaluador externo**, que llegó con el vocabulario de otro entorno y pidió la distinción entre plantilla y módulo por escrito. **4 de 5** *(provisional)* del líder técnico, cuya respuesta libre distingue el habilitador técnico del producto de negocio |
| ¿Hay quien sostenga el catálogo? | *(provisional)* **El procedimiento sí y el titular no.** El custodio natural declara que podría aplicarlo, y señala que el rol no tiene titular ni tiempo asignado, que es la condición real para que el catálogo crezca |
| ¿Se sostiene fuera de este contexto? | **Sí, en lo que la sesión ejerció.** El evaluador instaló del feed, derivó, levantó y compuso desde su propio entorno, y los supuestos que la línea hace del entorno existen igual allá, porque el registro de paquetes privado le resultó familiar por su trabajo anterior. Su juicio de la forma, *«siento que va muy de la mano una buena implementación de lo que es una arquitectura hexagonal»*. *(las cuatro preguntas de transferibilidad se responden en escrito)* |

> «El hecho de que estés implementando arquitectura hexagonal hace de plano que sí sea algo viable para implementar en los proyectos de banco, ya que es a lo que le apuntamos en cada uno de los desarrollos backend.»

**Dos valores de 3 que el informe no suaviza.** El participante puntuó con 3 la claridad de qué produce la herramienta y con 3 la claridad del mantenimiento, frente a 4 y 5 en el resto. Los dos apuntan al mismo lugar, porque lo que la herramienta hace se entiende usándola y lo que la sostiene en el tiempo se le explicó en la sesión en lugar de descubrirlo él. Las tres primeras recomendaciones atienden exactamente eso.

## 6. El antes y el después

Los seis ítems que las entrevistas de agosto de 2026 ya habían tomado, ahora sobre el artefacto. Es la comparación más directa del proyecto, porque es la misma escala y las mismas personas.

| Ítem | `PE-02` antes | `PE-02` después | `PE-03` antes | `PE-03` después | `PE-04` antes | `PE-04` después |
| :---- | :--: | :--: | :--: | :--: | :--: | :--: |
| Dificultad del arranque | 3 | **2** | 5 | **2** | 4 | **2** |
| Tiempo hasta que el proyecto corre | 15 días | **medio día** | 8 días | **15 minutos** | 2 semanas | **1 hora** |
| Frecuencia de reutilizar por copia | 3 | **2** | 4 | **sin tomar** | 4 | **sin tomar** |
| Costo de propagar un cambio | 4 | **2** | 5 | **2** | 3 | **1** |
| Divergencia entre proyectos | 2 | **2** | 3 | **sin tomar** | — | **sin tomar** |
| Utilidad, esperada antes y comprobada después | 5 | **4** | 5 | **4** | — | **4** |

**La columna del después de `PE-02` es *(provisional)***, porque sale del registro escrito por el autor mientras esa llamada se agenda.

**Los dos informantes se mueven en la misma dirección y con la misma forma.** La dificultad del arranque baja de 5 a 2 y de 4 a 2, el tiempo pasa de 8 días a 15 minutos y de 2 semanas a 1 hora, y el costo de propagar baja de 5 a 2 y de 3 a 1. Que dos personas de entornos distintos, con la misma escala y su propia respuesta de agosto delante, muevan los tres ítems hacia el mismo lado es el dato más fuerte de esta tabla.

**Y un movimiento a la baja, que el informe no suaviza.** La utilidad del desarrollador interno pasa de **5 esperada a 4 comprobada**, el único descenso del instrumento. Es consistente con lo que dijo en la conversación, que la herramienta tiene *«más cosas de las que esperaba»* y que necesita práctica, y con sus dos ítems de claridad en 3: lo que descontó no es del resultado sino del camino hasta el resultado. El evaluador externo da **4** en el mismo ítem, sin antes con que compararlo.

**Siete pares quedan sin su después**, tres del desarrollador interno y cuatro del evaluador externo, y todos tienen antes de agosto. Está registrado como límite de la medición en los dos casos.

Los seis ítems nuevos no tienen antes, porque no existían en agosto.

| Ítem | `PE-03` | `PE-04` | `PE-02` *(provisional)* |
| :---- | :--: | :--: | :--: |
| N1 · Claridad de qué produce la herramienta | **3** | **4** | **4** |
| N2 · Facilidad de la instalación y del primer uso | **4** | **4** | no aplica |
| N3 · Confianza en el proyecto generado frente a uno hecho a mano | **5** | **4** | **4** |
| N4 · Suficiencia del andamio para empezar la lógica de negocio | **sin tomar** | **sin tomar** | no aplica |
| N5 · Claridad del mantenimiento | **3** | **4** | **3** |
| N6 · Viabilidad de adoptarlo en el equipo | **5** | **sin tomar** | **4** |

**El valor más alto es la confianza en el producto generado**, con 5 de 5 del desarrollador interno y 4 del evaluador externo, y lo sostiene lo que cada uno dijo al leerlo: que la forma en que el producto aplica el modelado de dominio sobre el framework *«es muy fácil de entender»* y que tener las tres capas en cada subdominio *«permite que se vuelva muy escalable y más entendible el proyecto»*, el primero; que *«va muy de la mano una buena implementación de lo que es una arquitectura hexagonal»*, el segundo. Los dos lo respondieron después de recorrer el producto archivo por archivo.

**Y la claridad se lee al revés entre los dos.** El desarrollador interno la puntúa con 3 y el evaluador externo con 4, aunque el externo sea quien venía de más lejos. Lo que lo explica está en las dos sesiones: el externo dedicó la suya a recorrer la superficie y a leer el producto, con el fundamento explicado cada vez que lo pidió, mientras el interno además derivó, compuso y tropezó con dos defectos.

**Advertencia de lectura.** Es una persona por columna, así que no hay promedio, ni dispersión, ni significancia, y cada dato se reporta con su rol. Un movimiento en estos valores es indicio, y de las tres columnas de después **dos salen de llamadas ocurridas** y la tercera del registro provisional.

## 7. Pertinencia del artefacto

Es la pregunta final del anteproyecto y la única que exige un juicio en lugar de una medición: **¿era este el artefacto que el problema pedía?** Se responde contra lo que la Fase 1 documentó.

| Qué documentó la Fase 1 | Qué dice la evaluación |
| :---- | :---- |
| El arranque es manual y recae en una sola persona | **Sigue siendo así, y el mismo informante lo volvió a describir cuatro meses después**, con alrededor de una semana entre definir arquitectura con el equipo, crear el repositorio y copiar estructuras. La herramienta llevó las 23 tareas cubiertas a quince minutos en su propia máquina, y lo que el arranque conserva son las seis tareas fuera del alcance |
| Reutilizar es copiar, porque no hay mecanismo formal | **Confirmado en esta sesión y con sus palabras**, con la estrategia de copiar lo que se pueda copiar *«que no es una estrategia para nada profesional»*. Frente a eso, dos capacidades llegaron a su producto con un comando cada una, sin editar un archivo y con el registro declarando su versión |
| Propagar un cambio es manual y el contrato es su punto frágil | **El costo percibido baja de 5 a 2 en el informante del contexto y de 3 a 1 en el evaluador externo**, y los dos leyeron el mecanismo donde está, porque cambiar el adaptador de persistencia no obliga a tocar el producto. El externo lo dijo desde la forma, que tener desacoplado *«lo que estoy haciendo de la infraestructura, o del con qué lo implemento»* es consistente con la plantilla que eligió. Propagar de verdad, sobre varios productos, es lo que esta fase no mide |
| El costo técnico se paga en alcance de negocio | **Sin medir**, porque lo sostiene la mirada de producto y ningún participante la cubre. Lo que las llamadas aportan es el lado del desarrollador, porque lo que se ahorra del arranque es tiempo que queda para la lógica del producto, y *(provisional)* la lectura del líder técnico, que valora la consistencia entre proyectos por encima del minutaje de una derivación |
| Adoptar exige ganancia real con uso mínimo | **La evaluación le da una medida y una condición.** La ganancia está medida, con minutos contra días sobre lo cubierto, y el uso mínimo lo estimó él en *«dos o tres días de práctica»*. La condición que puso es que la ganancia se **muestre** |

**El juicio, con el alcance que dos llamadas permiten.** Para el frente que el desarrollador interno representa, que es quien arranca el servicio y escribe su primera capacidad, el artefacto es el que el problema pedía: atacó el arranque manual con una medida de orden de magnitud y reemplazó la copia por una incorporación con vínculo. **Y el evaluador externo lo confirma desde afuera**, sin conocer la línea base ni los temas de la Fase 1: lo que juzgó favorablemente es la forma del producto y el mecanismo de los módulos, y lo que le objetó es el camino de entrada. Las dos llamadas separan lo mismo por dos vías distintas, que **lo derivado se sostiene y llegar hasta ello cuesta más de lo necesario**. Lo que falta juzgar con evidencia real es el frente de gobierno, cuyo juicio está escrito de forma provisional y se confirma con la llamada del líder técnico, y el frente de producto, que ningún participante cubre.

## 8. Los límites de este informe

| Límite | Qué significa |
| :---- | :---- |
| La tercera llamada aporta por registro provisional | Todo lo marcado *(provisional)* lo escribió el autor y se recalcula con la llamada real, de modo que el veredicto de RF-18, la mirada de negocio, las tres últimas recomendaciones y la columna de después del líder técnico no son definitivos |
| Las llamadas miden uso informado | Una vez y con acompañamiento, que no es adopción |
| Una persona por rol | Ningún dato admite generalización |
| El autor construyó, condujo y escribe | Lo que lo contiene es el diseño de la evaluación, con lo que sesga cada participación y el instrumento escrito e individual |
| Faltan el tester y el líder de producto | La consistencia entre productos y el costo en alcance de negocio quedan sin medir |
| La línea base es autoreporte de dos informantes | La comparación del primer criterio hereda esa debilidad |
| Se evaluó una versión | Lo que se corrija después no está evaluado |
| El participante que carga los tres criterios aportó una sesión | De ahí que el criterio 1 se reporte sobre las tareas cubiertas, que el 2 traiga tres de sus cuatro comprobaciones, que el 3 se sostenga en su lectura del producto, y que RNF-03 quede sin evidencia |
| El estado de las cuarenta y dos lo declara el autor por inspección | Lo sostiene la inspección y no el uso; la sesión de diciembre ya dejó una discrepancia, la propuesta 7.2 |
| Las dos llamadas las condujo el autor | En las dos explicó el fundamento cuando se lo pidieron, así que lo que miden es uso acompañado, y la estimación de cuánto cuesta aprenderla sola es la del propio participante |
| Se evaluó una de las dos plantillas | La sesión mide la hexagonal, que es la que la línea base compara y la única con módulos que la sirvan. De la de funciones el informe dice que existe, que deriva un producto que pasa su propia verificación y que ningún módulo la sirve todavía |

## 9. Las divergencias respecto del anteproyecto

Un informe que reporta tres criterios cumplidos y calla que el piso de Node no era el prometido no es un informe honesto, así que las lleva. Ninguna invalida un requerimiento de la Fase 1, porque los 26 se miden contra su propio criterio de aceptación; lo que esta tabla reporta es el cumplimiento del anteproyecto, que es otra cosa.

| Qué promete el anteproyecto | Qué pasó |
| :---- | :---- |
| Objetivo general y alcance, con «entornos Node.js (v22–v24)» | **Cumplido desde el 2026-12-11.** El piso de la herramienta estuvo en 24 mientras llevó el piso del script de pruebas de un producto, y hoy es **22**, medido sobre v22.14.0 y v24.22.0 derivando el mismo producto archivo por archivo. Lo que pide 24.9 es un solo script del producto de la forma hexagonal, y el reporte de la derivación lo nombra leyéndolo de ese producto |
| Objetivo general y objetivo 1, «alineados con BIAN e **ISO 20022**» | ISO 20022 **no se cumple**, porque opera en la capa de mensajería que el artefacto no produce. BIAN sí, en **12 de las 46** capacidades extraídas, con una transcrita de su documento oficial |
| Alcance, «documentación openAPI **basada en los módulos**» | **Incumplible por diseño**, porque un módulo no aporta adaptadores de entrada. Lo que se cumple es la cláusula de la metodología del propio anteproyecto, que la pide basada en la estructura del proyecto generado |
| Alcance, «**desarrollo** de un sistema de almacenamiento de plantillas» | Cumplido **por adopción y no por desarrollo**, porque el almacén existe con su catálogo, su manifiesto por plantilla y su listado, y el servicio que guarda los bytes es el registro de la organización, ya que RF-17 pide que no haya canal propio de distribución |
| Objetivo 4, «en el contexto del laboratorio» | La evaluación se hizo **con las personas de ese contexto y en sus entornos**, y no como caso de estudio institucional, porque el autor salió del contexto de aplicación |
| Riesgo ético 3, «documentación accesible orientada a **distintos niveles de experiencia**» | **No se construyó.** Se rechazó en la Fase 3 por un argumento de oportunidad, sin ver que era un compromiso ético, y pasa a ser la primera recomendación de adopción |
| Riesgo ético 4, «modelo de gobernanza **distribuido** con procesos participativos» | **El mecanismo está y el ejercicio no**, con responsable por activo, `CODEOWNERS` y procedimiento de incorporación, y un solo participante. La documentación exhaustiva que el mismo compromiso pide sí está, con 221 decisiones registradas |
| Riesgo ético 2, revisiones especializadas para módulos con lógica financiera | **No se materializó**, porque ninguno de los dos módulos lleva lógica financiera, ya que el marco reparte lo técnico al módulo y el dominio al producto. Queda la condición de reactivación escrita |
| Riesgo ético 1, separación entre estructura y valores sensibles | **Cumplido y verificado por ejecución**, con configuración por variable validada por esquema, barrido de valores fijos en el circuito y redacción por nombre de clave en el log |

**Dos cláusulas se cerraron antes de medir.** El plural de «plantillas configurables» del objetivo 2 quedó cumplido con el almacén de plantillas, y el «compartidos entre proyectos» del objetivo 3 quedó comprobado **por ejecución** el mismo día. Las dos estaban incumplidas cuando esta fase se abrió.

**Y una divergencia del método.** Ninguna de estas la detectó el mecanismo de evolución del marco, ni los logs por fase, ni la tabla de pendientes, ni la auditoría de cierre, porque los cuatro comparan lo construido contra el **expediente** y ninguno contra el **compromiso original**. Queda como recomendación de método: una auditoría de cumplimiento del anteproyecto es un paso de cierre de **cada** fase.

## 10. Qué queda como trabajo futuro

De las recomendaciones cuyo destino queda fuera del alcance de este trabajo de grado. Con dos llamadas hechas son cuatro, y se consolidan en el índice de la fase al cerrarla.

| Qué | De dónde sale |
| :---- | :---- |
| **Una segunda vuelta de uso con el equipo que adopte**, que ejerza el reinicio con el dato, la actualización sobre un archivo ya editado, una operación de negocio escrita por el equipo y el analizador de la organización | La séptima recomendación, y lo que una sola sesión no alcanzó a medir |
| **Una operación que retire un producto derivado** | Ningún requerimiento la pide, así que ampliar el alcance es decisión del autor |
| **La medición de la plantilla de funciones**, incluido su arranque, que ninguna puerta del repositorio comprueba | La decisión de medir una sola plantilla |
| **Un camino para que una capacidad declarada por un equipo llegue al catálogo común**, por la vía del ticket al equipo que mantiene la línea | La propuesta del evaluador externo, que describió cómo su propia organización lo resuelve hoy |

