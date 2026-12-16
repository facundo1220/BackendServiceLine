# Informe de evaluación

## 1. Qué informa, y en qué condiciones se evaluó

Es el resultado esperado 4 del anteproyecto, que pide el informe de evaluación del proceso de creación de proyectos y del mecanismo de módulos reutilizables, con los resultados obtenidos, la comparación contra el proceso actual y **los hallazgos sobre su aplicación práctica**. Interpreta lo que las mediciones establecieron y no vuelve a medir.

**El propósito quedó fijado antes de medir**, y es la viabilidad, la usabilidad, las oportunidades de mejora y las recomendaciones de adopción. Un resultado adverso es resultado, y pesa lo mismo que uno favorable.

**Esta versión se escribe con la primera de las tres llamadas**, la del desarrollador interno del **2026-12-10**, que es la que carga los tres criterios del objetivo 4. Cada afirmación dice de qué participante sale, y lo que depende de los otros dos espera su llamada, de modo que esto es el primer tercio del informe de la fase y se lee así. Lo marcado *(pendiente)* se completa cuando exista su medición.

**La participación del desarrollador interno está cerrada.** Fue una sesión de 1 h 11 min, y lo que quedó registrado en ella es su insumo completo, así que lo que esa sesión no ejerció es **límite del informe** y no una medición en camino.

| Qué | Valor |
| :---- | :---- |
| Qué se evaluó | La línea completa, con la herramienta, la plantilla y los dos módulos del catálogo, instalados del feed |
| Versiones de la llamada | Herramienta **`0.39.0`**, publicada durante la propia sesión con el primer tramo sobre `0.38.0`, plantilla `0.26.0`, contrato `0.3.0`, persistencia `0.7.0`, observabilidad `0.5.0` y catálogo `0.8.0` |
| Quiénes participaron | Los cuatro participantes, con el autor, el desarrollador interno, el líder técnico y el desarrollador externo |
| Cómo | Tres llamadas separadas, una por participante y a solas con el autor, conversadas y con instrumento escrito al cierre |
| Qué fue en lugar del caso de estudio | Una evaluación con las personas del contexto y en sus propios entornos, porque el autor salió del contexto de aplicación |

## 2. Los tres criterios del objetivo 4

| # | Criterio | Referencia | Resultado |
| :-- | :---- | :---- | :---- |
| 1 | Tiempo requerido para la generación de un proyecto | 8 a 15 días, o 52 a 98 horas-persona | **≈ 15 minutos** sobre las 23 tareas cubiertas, con el producto arrancando y respondiendo por HTTP. Cumplido sobre la cubeta cubierta, y la lectura sobre el total se reporta sin cifra |
| 2 | Correcta incorporación de un módulo reutilizable | Copia de carpetas sin vínculo con el origen | **Tres de las cuatro comprobaciones.** Dos módulos con un comando cada uno y sin editar un archivo, el registro declarándolos con su versión, y la declaración de que era lo que esperaba |
| 3 | Inicio de implementación de lógica de negocio | El andamio del producto derivado | **Cuatro de las cinco condiciones.** Capacidad elegida por él y de su trabajo real, andamio que atraviesa las capas, responde por HTTP y trae su prueba. La operación escrita por él queda sin evidencia |

**La comparación del criterio 1 se reporta en dos lecturas**, como exige la regla de las tres cubetas: sobre las 23 tareas que la herramienta cubre y sobre el arranque completo, que incluye las 6 que no cubre. Leer solo la primera exagera, y leer solo la segunda esconde lo que la herramienta hace.

La evidencia de cada criterio vive en el documento de las mediciones, criterio por criterio.

## 3. La rúbrica externa

| Qué | Antes, en `0.2.1` | Después |
| :---- | :---- | :---- |
| Criterios que cumplen, de nueve | 0 | *(pendiente)* |
| Discrepancias con lo que el autor declaraba | — | *(pendiente)* |
| El noveno criterio, respondido por la mirada de negocio | Falla | *(pendiente)* |

## 4. Hallazgos

Un hallazgo es algo que la evaluación encontró y que nadie había anotado, que puede ser un defecto, una fricción, una expectativa incumplida o un supuesto equivocado. Llevan la serie `HE-xx`, propia de esta fase.

**La escala de severidad quedó fijada antes de tener hallazgos.**

| Severidad | Qué significa |
| :---- | :---- |
| **Bloquea** | Sin resolverlo, el equipo no puede adoptar la línea |
| **Encarece** | Se puede adoptar, con un costo de uso mayor que el previsto |
| **Molesta** | Empeora la experiencia o la claridad |
| **Hallazgo de método** | Es de cómo se evaluó, y afecta a lo que esta fase puede concluir |

Once hallazgos de la primera llamada, ordenados por severidad.

| ID | Hallazgo | Severidad | Qué lo evidencia |
| :-- | :---- | :---- | :---- |
| `HE-01` | La herramienta se detuvo al derivar sobre Windows, por nombrar el gestor de paquetes en lugar de resolverlo | **Bloquea** | Dos intentos seguidos fallidos en su equipo, en el primer uso de la línea desde otro sistema operativo |
| `HE-02` | Un producto que realiza la capacidad de evaluación de riesgo con la persistencia incorporada falla al compilar, porque el módulo nombraba la creación del agregado con una palabra escrita a mano | **Bloquea** | El error apareció al levantarlo, sobre una capacidad que había entrado al espacio de selección ese mismo día |
| `HE-03` | La instalación por defecto trae una versión muy anterior a la publicada | **Encarece** | Quedó en la `0.22` estando publicada la `0.38`, dieciséis versiones después |
| `HE-04` | El piso de Node obliga a mover el entorno de quien la instala | **Encarece** | Subió de la 22 a la 24 para poder correrla |
| `HE-05` | El recorrido de preguntas se entiende después de ver el resultado | **Encarece** | *«¿Por qué me está preguntando todo esto? Como que quiero ya ver algo»*, y después *«una vez ves el resultado, entiendes por qué tantas preguntas»* |
| `HE-06` | Usar la herramienta supone el vocabulario del estándar bancario y del modelado de dominio | **Encarece** | Preguntó qué era la capacidad de negocio, el agregado y el agregado raíz, y confirmó el supuesto con un *«claro, sí, tenía razón»* |
| `HE-07` | Quien usa la herramienta piensa el dominio en el idioma del negocio y la línea nombra en inglés | **Molesta** | Escribió el nombre en español y con tilde, y lo reescribió tras el rechazo |
| `HE-08` | El tutorial viaja en el paquete publicado y no se encuentra sin que alguien lo señale | **Molesta** | Pidió *«algún ejemplo visual usando la herramienta»* sobre un tutorial que existe desde la Fase 3 |
| `HE-09` | Quien deriva busca además una operación que retire el producto | **Molesta** | *«¿Hay como una forma de borrar el proyecto con comando?»*, relativizada por él mismo |
| `HE-10` | El autor condujo la sesión y resolvió las dudas del vocabulario dentro del tramo cronometrado | **Hallazgo de método** | La primera derivación lleva dentro la explicación del estándar, por eso el tiempo de la tarea se reporta sobre la segunda |
| `HE-11` | La participación del participante que carga los tres criterios fue una sola sesión, con nueve de los doce ítems cerrados y cuatro de los seis pasos con las manos | **Hallazgo de método** | Tres ítems quedan sin su después pese a tener antes, y el reinicio con el dato, la actualización ejercida, la operación escrita por él y el analizador de la organización quedan sin evidencia de uso por un tercero |

**Los dos que bloquean se corrigieron el mismo 2026-12-10**, cada uno con su decisión en el log de la fase cuyo artefacto toca, y **este informe sigue diciendo que la medición se hizo con el defecto presente**: el primero se corrigió durante la sesión, con la versión publicada y reinstalada en el equipo del participante, y el segundo con el tramo con las manos ya cerrado. La corrección de los dos **no está evaluada** por esta llamada.

**El valor propio del segundo** es que lo encontró el único camino que ninguna puerta del repositorio recorre, que es un producto de una capacidad nueva, con un módulo incorporado y compilado en la máquina de un tercero. Es la misma clase de defecto que el proyecto ya había registrado dos veces, y la primera vez que lo encuentra alguien que no construyó la línea.

**Un hallazgo es el producto de la fase y no su fracaso**, y no se corrige antes de reportarlo. Si alguno se corrige después, la corrección es otra ronda con su decisión registrada, y este informe seguirá diciendo que la medición se hizo sobre la versión anterior.

## 5. Recomendaciones

Salen de los hallazgos, de las preguntas abiertas del instrumento y de la conversación de cada llamada. Van priorizadas y con destinatario, porque una recomendación sin dueño no se ejecuta.

| # | Recomendación | Qué atiende | A quién le toca | Costo |
| :-- | :---- | :---- | :---- | :---- |
| 1 | **Documentación con un ejemplo guiado**, visual o en video, alcanzable desde el repositorio que el equipo abre | `HE-08`, `HE-05` | La línea | Bajo. El contenido existe en el tutorial, y lo que falta es la forma y el lugar donde se tropieza con él |
| 2 | **Que cada pregunta del recorrido diga qué va a producir la respuesta**, con una guía corta dentro del propio comando | `HE-05` | La línea | Bajo a medio. Toca el texto de los puntos de variación |
| 3 | **Un glosario mínimo del vocabulario**, con capacidad de negocio, dominio y agregado, ofrecido al abrir el recorrido | `HE-06` | La línea | Bajo |
| 4 | **Que la instalación traiga la versión vigente sin fijarla**, y que el piso de Node se diga antes de instalar | `HE-03`, `HE-04` | La línea | Bajo. Es un rango de versión y un mensaje previo |
| 5 | **La muestra de comparación de tiempos** como palanca de adopción | La condición que el participante puso | El equipo que adopta | Bajo. El dato ya está medido |
| 6 | **Una operación que retire un producto derivado** | `HE-09` | Trabajo futuro | Medio. Ningún requerimiento la pide |
| 7 | **Una segunda vuelta de uso con el equipo que adopte**, que ejerza el reinicio con el dato, la actualización sobre un archivo ya editado, una operación escrita por el equipo y el analizador de la organización | `HE-11` | El equipo que adopta | Medio. Es una sesión de uso real |

**La primera coincide con un compromiso del anteproyecto que este informe declara incumplido**, que es la documentación accesible orientada a distintos niveles de experiencia. Que el pedido haya salido de un desarrollador que usó la herramienta por primera vez, sin conocer ese compromiso, es la mejor evidencia de que la recomendación no es formal.

**Los tres destinos se separan a propósito**, entre lo que la línea debe cambiar, lo que el equipo que adopta resuelve de su lado y lo que es trabajo futuro fuera del alcance de este trabajo de grado.

## 6. Viabilidad y adopción

Es lo que el autor pidió que esta fase respondiera, y no está en el objetivo 4 con esas palabras.

| Pregunta | Respuesta |
| :---- | :---- |
| ¿Es viable usarla en el equipo? | **5 de 5** del desarrollador interno, con un argumento de encaje, porque la arquitectura hexagonal es el lineamiento al que el equipo ya apunta. Pone además la condición del contexto, porque *«uno no inicia proyectos todos los días»*. *(faltan los otros dos participantes)* |
| ¿Qué habría que resolver antes de adoptarla? | **Tres cosas, en sus palabras**: aprenderla, con *«dos o tres días de práctica»* para que sea de uso diario, promoverla con el equipo, y mostrar la comparación de tiempos. Más las dos primeras recomendaciones, que atienden la fricción del primer uso |
| ¿Se entiende qué produce y qué no? | **3 de 5** en claridad, que es el valor más bajo que dio junto con el del mantenimiento, y es coherente con que entendió el resultado después de verlo. *(el noveno criterio lo responde el líder técnico)* |
| ¿Hay quien sostenga el catálogo? | *(pendiente de la llamada del líder técnico)* |
| ¿Se sostiene fuera de este contexto? | *(pendiente de la llamada del desarrollador externo)* |

> «El hecho de que estés implementando arquitectura hexagonal hace de plano que sí sea algo viable para implementar en los proyectos de banco, ya que es a lo que le apuntamos en cada uno de los desarrollos backend.»

**Dos valores de 3 que el informe no suaviza.** El participante puntuó con 3 la claridad de qué produce la herramienta y con 3 la claridad del mantenimiento, frente a 4 y 5 en el resto. Los dos apuntan al mismo lugar, porque lo que la herramienta hace se entiende usándola y lo que la sostiene en el tiempo se le explicó en la sesión en lugar de descubrirlo él. Las tres primeras recomendaciones atienden exactamente eso.

## 7. El antes y el después

Los seis ítems que las entrevistas de agosto de 2026 ya habían tomado, ahora sobre el artefacto. Es la comparación más directa del proyecto, porque es la misma escala y las mismas personas.

| Ítem | `PE-02` antes | `PE-02` después | `PE-03` antes | `PE-03` después |
| :---- | :--: | :--: | :--: | :--: |
| Dificultad del arranque | 3 | *(pendiente)* | 5 | **2** |
| Tiempo hasta que el proyecto corre | 15 días | *(pendiente)* | 8 días | **15 minutos** |
| Frecuencia de reutilizar por copia | 3 | *(pendiente)* | 4 | **sin tomar** |
| Costo de propagar un cambio | 4 | *(pendiente)* | 5 | **2** |
| Divergencia entre proyectos | 2 | *(pendiente)* | 3 | **sin tomar** |
| Utilidad, esperada antes y comprobada después | 5 | *(pendiente)* | 5 | **4** |

**Tres movimientos, y uno que baja.** La dificultad del arranque pasa de 5 a 2, el tiempo de 8 días a 15 minutos y el costo de propagar de 5 a 2. La utilidad pasa de **5 esperada a 4 comprobada**, que es el único movimiento a la baja del instrumento, y el informe lo reporta como lo que es. Es consistente con lo que dijo en la conversación, que la herramienta tiene *«más cosas de las que esperaba»* y que necesita práctica, y con los dos ítems de claridad en 3: lo que descontó no es del resultado sino del camino hasta el resultado.

**Tres de los doce ítems quedaron sin aplicar**, y los tres tienen antes de agosto, así que sus pares quedan abiertos en su columna, porque su participación está cerrada. Está registrado como hallazgo de método.

Los seis ítems nuevos no tienen antes, porque no existían en agosto.

| Ítem | `PE-03` |
| :---- | :--: |
| N1 · Claridad de qué produce la herramienta | **3** |
| N2 · Facilidad de la instalación y del primer uso | **4** |
| N3 · Confianza en el proyecto generado frente a uno hecho a mano | **5** |
| N4 · Suficiencia del andamio para empezar la lógica de negocio | **sin tomar** |
| N5 · Claridad del mantenimiento | **3** |
| N6 · Viabilidad de adoptarlo en el equipo | **5** |

**El valor más alto es la confianza en el producto generado**, con 5 de 5, y lo sostiene lo que dijo al leerlo: que la forma en que el producto aplica el modelado de dominio sobre el framework *«es muy fácil de entender»* y que tener las tres capas en cada subdominio *«permite que se vuelva muy escalable y más entendible el proyecto»*. Lo respondió después de recorrer el producto archivo por archivo.

**Advertencia de lectura.** Son dos personas, así que no hay promedio, ni dispersión, ni significancia, y cada dato se reporta con su rol. Un movimiento en estos valores es indicio, y esta versión del informe trae **una sola** de las tres columnas de después.

## 8. Pertinencia del artefacto

Es la pregunta final del anteproyecto y la única que exige un juicio en lugar de una medición: **¿era este el artefacto que el problema pedía?** Se responde contra lo que la Fase 1 documentó.

| Qué documentó la Fase 1 | Qué dice la evaluación |
| :---- | :---- |
| El arranque es manual y recae en una sola persona | **Sigue siendo así, y el mismo informante lo volvió a describir cuatro meses después**, con alrededor de una semana entre definir arquitectura con el equipo, crear el repositorio y copiar estructuras. La herramienta llevó las 23 tareas cubiertas a quince minutos en su propia máquina, y lo que el arranque conserva son las seis tareas fuera del alcance |
| Reutilizar es copiar, porque no hay mecanismo formal | **Confirmado en esta sesión y con sus palabras**, con la estrategia de copiar lo que se pueda copiar *«que no es una estrategia para nada profesional»*. Frente a eso, dos capacidades llegaron a su producto con un comando cada una, sin editar un archivo y con el registro declarando su versión |
| Propagar un cambio es manual y el contrato es su punto frágil | **El costo percibido baja de 5 a 2** en el mismo informante, y leyó el mecanismo donde está, porque cambiar el adaptador de persistencia no obliga a tocar el producto. Propagar de verdad, sobre varios productos, es lo que esta fase no mide |
| El costo técnico se paga en alcance de negocio | *(pendiente, lo sostiene la mirada de producto, que ningún participante cubre)*. Lo que esta llamada aporta es el lado del desarrollador, porque lo que se ahorra del arranque es tiempo que queda para la lógica del producto |
| Adoptar exige ganancia real con uso mínimo | **La evaluación le da una medida y una condición.** La ganancia está medida, con minutos contra días sobre lo cubierto, y el uso mínimo lo estimó él en *«dos o tres días de práctica»*. La condición que puso es que la ganancia se **muestre** |

**El juicio, con el alcance que una sola llamada permite.** Para el frente que el desarrollador interno representa, que es quien arranca el servicio y escribe su primera capacidad, el artefacto es el que el problema pedía: atacó el arranque manual con una medida de orden de magnitud y reemplazó la copia por una incorporación con vínculo. Lo que esta llamada no puede juzgar es el frente de producto y el de gobierno, cada uno con su participante asignado, y el juicio completo se escribe con las tres llamadas.

## 9. Los límites de este informe

| Límite | Qué significa |
| :---- | :---- |
| Tres llamadas en sesión miden uso informado | Una vez y con acompañamiento, que no es adopción |
| Una persona por rol | Ningún dato admite generalización |
| El autor construyó, condujo y escribe | Lo que lo contiene es el diseño de la evaluación, con lo que sesga cada participación y el instrumento escrito e individual |
| Faltan el tester y el líder de producto | La consistencia entre productos y el costo en alcance de negocio quedan sin medir |
| La línea base es autoreporte de dos informantes | La comparación del primer criterio hereda esa debilidad |
| Se evaluó una versión | Lo que se corrija después no está evaluado |
| El participante que carga los tres criterios aportó una sesión | De ahí que el criterio 1 se reporte sobre la cubeta cubierta, que el 2 traiga tres de sus cuatro comprobaciones, que el 3 se sostenga en su lectura del producto, y que RNF-03 quede sin evidencia |
| Se evaluó una de las dos plantillas | La sesión mide la hexagonal, que es la que la línea base compara y la única con módulos que la sirvan. De la de funciones el informe dice que existe, que deriva un producto que pasa su propia verificación y que ningún módulo la sirve todavía |

## 10. Las divergencias respecto del anteproyecto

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

## 11. Qué queda como trabajo futuro

De las recomendaciones cuyo destino queda fuera del alcance de este trabajo de grado. Con la primera llamada hecha son tres, y se consolidan en el índice de la fase al cerrarla.

| Qué | De dónde sale |
| :---- | :---- |
| **Una segunda vuelta de uso con el equipo que adopte**, que ejerza el reinicio con el dato, la actualización sobre un archivo ya editado, una operación de negocio escrita por el equipo y el analizador de la organización | La séptima recomendación, y el límite que `HE-11` declara |
| **Una operación que retire un producto derivado** | `HE-09`, que ningún requerimiento pide, así que ampliar el alcance es decisión del autor |
| **La medición de la plantilla de funciones**, incluido su arranque, que ninguna puerta del repositorio comprueba | La decisión de medir una sola plantilla |
