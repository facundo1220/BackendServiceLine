# Informe de evaluación

El resultado esperado 4 del anteproyecto: el informe de evaluación del proceso de creación de
proyectos y del mecanismo de módulos reutilizables, con los resultados obtenidos, la comparación
contra el proceso actual y **los hallazgos sobre su aplicación práctica**. Interpreta lo que midieron
el doc 3; no vuelve a medir.

No es un veredicto de éxito ni una defensa del artefacto. El propósito quedó fijado antes de
medir: viabilidad, usabilidad, oportunidades de mejora y recomendaciones de adopción. Un resultado
adverso es resultado, y acá pesa lo mismo que uno favorable.

**Convención.** Lo marcado *(pendiente)* se completa cuando existan las mediciones. La estructura, las escalas
y las reglas de interpretación están decididas antes, para que el resultado no elija cómo se lo mide.

**Con qué se escribe esta versión.** Con la **primera de las tres llamadas**: la del desarrollador interno,
`PE-03`, del **2026-12-10**, que es la que carga los tres criterios del objetivo 4. Cada afirmación de este
informe dice de qué participante sale, y lo que depende del desarrollador externo o del líder técnico espera su
llamada. Un informe de una sola fuente no es el informe de la fase: es su primer tercio, y se lee así.

**La participación del desarrollador interno está cerrada.** Fue una sesión, de 1 h 11 min, y lo que quedó
registrado en ella es su insumo completo. Los tres criterios del objetivo 4 se juzgan con eso, con el alcance
que el doc 3 declara criterio por criterio, y lo que esa sesión no ejerció es **límite del informe** y no una
medición en camino.

---

## 1. En qué condiciones se evaluó

Se dice primero, porque condiciona todo lo que sigue.

| Qué | Valor |
| :---- | :---- |
| Qué se evaluó | La línea de producto: la herramienta, el activo base y los dos módulos del catálogo, instalados del feed |
| Versiones | En la llamada del 2026-12-10: herramienta **`0.39.0`** —publicada durante la propia sesión, con el primer tramo sobre `0.38.0`—, plantilla `nestjs-hexagonal-api` **`0.26.0`**, `@bsl/contracts` `0.3.0`, `@bsl/persistence` `0.7.0`, `@bsl/observability` `0.5.0` y catálogo `0.8.0`. Las dos llamadas que siguen declararán las suyas |
| Quiénes participaron | Cuatro `PE-xx`, caracterizados en el doc 2 §2: el autor, el desarrollador interno, el líder técnico con mirada de negocio y el desarrollador externo autor de la rúbrica |
| Cómo | Tres llamadas separadas, una por participante y a solas con el autor, conversadas y con instrumento escrito al cierre. La del desarrollador interno tiene la herramienta en sus manos y dura noventa minutos |
| Qué **no** fue | El caso de estudio en el contexto de aplicación que el anteproyecto comprometía. El doc 2 declara por qué y qué se perdió con eso |

## 2. Los tres criterios del objetivo 4

| # | Criterio | Referencia | Resultado | Dónde está la evidencia |
| :-- | :---- | :---- | :---- | :---- |
| 1 | Tiempo requerido para la generación de un proyecto | 8 a 15 días · 52 a 98 horas-persona | **≈ 15 minutos** sobre las 23 tareas cubiertas, con el producto arrancando y respondiendo por HTTP. Cumplido sobre la cubeta cubierta; la lectura sobre el total se reporta sin cifra, porque la estimación de las seis tareas no cubiertas era su único insumo | Doc 3 §1 |
| 2 | Correcta incorporación de un módulo reutilizable | Copia de carpetas sin vínculo con el origen | **Tres de las cuatro comprobaciones**: dos módulos incorporados con un comando cada uno y sin editar un archivo, el registro del producto declarándolos con su versión, y la declaración del participante de que era lo que esperaba. El dato sobreviviendo al reinicio y la actualización ejercida quedan sin medir con un tercero, y lo sostiene el circuito de composición de la Fase 3 | Doc 3 §2 |
| 3 | Inicio de implementación de lógica de negocio | El andamio del producto derivado | **Cuatro de las cinco condiciones**: capacidad elegida por él y de su trabajo real, andamio que atraviesa las capas, responde por HTTP y trae su prueba. La operación escrita por él queda sin evidencia, así que la suficiencia del andamio se sostiene en su lectura del producto y en su declaración | Doc 3 §3 |

**La comparación del criterio 1 se reporta en dos lecturas**, como lo exige la regla de las tres cubetas
del doc 1: sobre las 23 tareas que la herramienta cubre, y sobre el arranque completo, que incluye las 6 que no
cubre. Leer solo la primera exagera; leer solo la segunda esconde lo que la herramienta hace.

## 3. La rúbrica externa

| Qué | Antes, `0.2.1` | Después | Dónde |
| :---- | :---- | :---- | :---- |
| Criterios que cumplen, de nueve | 0 | *(pendiente)* | Doc 3 §4.2 |
| Discrepancias con lo que el autor declaraba | — | *(pendiente)* | Doc 3 §4.3 |
| El noveno criterio, respondido por la mirada de negocio | Falla | *(pendiente)* | Doc 3 §4.4 |

## 4. Hallazgos

Un hallazgo es algo que la evaluación encontró y que nadie había anotado: un defecto, una fricción, una
expectativa incumplida o un supuesto equivocado. Se identifican con **`HE-xx`**, serie propia de esta fase, para
no confundirlos con los `H-xx` del informe externo de octubre.

**Escala de severidad**, fijada antes de tener hallazgos:

| Severidad | Qué significa |
| :---- | :---- |
| **Bloquea** | Sin resolverlo, el equipo no puede adoptar la línea |
| **Encarece** | Se puede adoptar, pero el costo de uso es mayor que el previsto |
| **Molesta** | No impide nada; empeora la experiencia o la claridad |
| **Hallazgo de método** | No es del artefacto: es de cómo se evaluó, y afecta a lo que esta fase puede concluir |

Once hallazgos de la primera llamada, ordenados por severidad.

| ID | Hallazgo | Severidad | De quién salió | Qué lo evidencia |
| :-- | :---- | :---- | :---- | :---- |
| `HE-01` | La herramienta se detuvo al derivar sobre Windows, por nombrar el gestor de paquetes por su nombre en lugar de resolverlo | **Bloquea** | `PE-03`, al primer `bsl new` de su sesión | Dos intentos seguidos fallidos en su equipo. Es el primer uso de la línea desde otro sistema operativo |
| `HE-02` | Un producto que realiza la capacidad de evaluación de riesgo con la persistencia incorporada falla al compilar, porque el módulo nombraba la creación del agregado con una palabra escrita a mano | **Bloquea** | `PE-03`, con el primer producto que derivó | El error apareció al levantarlo, sobre una capacidad que había entrado al espacio de selección ese mismo día |
| `HE-03` | La instalación por defecto trae una versión muy anterior a la publicada, y hay que fijarla en el comando para obtener la vigente | **Encarece** | `PE-03`, al instalar | Quedó en la `0.22` estando publicada la `0.38`, dieciséis versiones después |
| `HE-04` | El piso de Node obliga a mover el entorno de quien la instala | **Encarece** | `PE-03`, al instalar | Subió de la 22 a la 24 para poder correrla. Es la primera divergencia del anteproyecto que aparece en manos de un tercero |
| `HE-05` | El recorrido de preguntas se entiende después de ver el resultado, y antes produce incertidumbre | **Encarece** | `PE-03`, y es el cambio que pidió cuando se le obligó a elegir uno | *«No sabía qué iba a realizar… ¿por qué me está preguntando todo esto? ¿Qué le respondo? Como que quiero ya ver algo»*. Y después: *«una vez ves el resultado, entiendes por qué tantas preguntas»* |
| `HE-06` | Usar la herramienta supone el vocabulario del estándar bancario y del modelado de dominio | **Encarece** | `PE-03`, confirmando el supuesto que el autor nombró en la sesión | Preguntó qué era la capacidad de negocio, el agregado y el agregado raíz, y el dominio de su capacidad lo decidió con el autor. Su respuesta al supuesto: *«claro, sí, tenía razón»* |
| `HE-07` | Quien usa la herramienta piensa el dominio en el idioma del negocio y la línea nombra en inglés | **Molesta** | `PE-03`, al nombrar su capacidad | Escribió el nombre en español y con tilde, y lo reescribió en inglés tras el rechazo, que llegó dentro de la pregunta |
| `HE-08` | El tutorial de la herramienta viaja en el paquete publicado y no se encuentra sin que alguien lo señale | **Molesta** | `PE-03`, al cierre de la llamada | Pidió *«algún ejemplo visual usando la herramienta, ya sea en el repo, ya sea un video»* sobre un tutorial completo que existe desde la Fase 3 |
| `HE-09` | La línea tiene operación para incorporar, actualizar y retirar un módulo, y quien deriva busca además una que retire el producto | **Molesta** | `PE-03`, sin que se le preguntara | *«¿Hay como una forma de borrar el proyecto con comando?»*, relativizada por él mismo enseguida |
| `HE-10` | El autor condujo la sesión y resolvió las dudas del vocabulario dentro del tramo cronometrado | **Hallazgo de método** | El registro de la llamada | La primera derivación lleva dentro la explicación del estándar, por eso el tiempo de la tarea se reporta sobre la segunda |
| `HE-11` | La participación del participante que carga los tres criterios fue una sola sesión, que aplicó nueve de los doce ítems cerrados y ejerció cuatro de los seis pasos con las manos | **Hallazgo de método** | El registro de la llamada, y el cierre de su participación | Tres ítems quedan sin su «después» pese a tener «antes» de agosto; el reinicio con el dato, la actualización ejercida, la operación de negocio escrita por él y el analizador de la organización quedan sin evidencia de uso por un tercero. Es el límite que más acota lo que esta fase puede concluir |

**Qué pasó con los dos que bloquean.** Los dos se corrigieron el mismo 2026-12-10, cada uno con su decisión en
el log de la fase cuyo artefacto toca, y **este informe sigue diciendo que la medición se hizo con el defecto
presente**: `HE-01` se corrigió durante la sesión, con la versión publicada y reinstalada en el equipo del
participante, y `HE-02` con el tramo con las manos ya cerrado. La corrección de los dos **no está evaluada** por
esta llamada.

**Y el valor propio de `HE-02`.** Lo encontró el único camino que ninguna puerta del repositorio recorre: un
producto de una capacidad nueva, con un módulo incorporado y compilado en la máquina de un tercero. Es la misma
clase de defecto que el proyecto ya había registrado dos veces, y la primera vez que lo encuentra alguien que no
construyó la línea.

**Regla de interpretación.** Un hallazgo no es un fracaso de la fase: es su producto. Y no se corrige antes de
reportarlo. Si alguno se corrige después, la corrección es otra ronda con su ADR, y este informe seguirá
diciendo que la medición se hizo sobre la versión anterior.

## 5. Recomendaciones

Priorizadas, con destinatario. Salen de los hallazgos, del bloque 3 del instrumento —*«¿qué le falta para que
lo adoptes?»* y *«si solo pudieras pedir un cambio, ¿cuál sería?»*— y de la conversación de cada llamada.

Siete de la primera llamada, en orden de prioridad.

| # | Recomendación | Qué hallazgo atiende | A quién le toca | Costo estimado |
| :-- | :---- | :---- | :---- | :---- |
| 1 | **Documentación con un ejemplo guiado**, visual o en video, que muestre el recorrido y lo que queda escrito, alcanzable desde el repositorio que el equipo abre | `HE-08`, `HE-05` | La línea | Bajo. El contenido existe en el tutorial; lo que falta es la forma y el lugar donde se tropieza con él |
| 2 | **Que cada pregunta del recorrido diga qué va a producir la respuesta**, con una guía corta dentro del propio CLI. Es el cambio que el participante pidió cuando se le obligó a elegir uno, y descartó la interfaz gráfica con un argumento propio | `HE-05` | La línea | Bajo a medio. Toca el texto de los puntos de variación, no su mecanismo |
| 3 | **Un glosario mínimo del vocabulario** —capacidad de negocio, dominio, agregado— ofrecido al abrir el recorrido y en el tutorial | `HE-06` | La línea | Bajo |
| 4 | **Que la instalación traiga la versión vigente sin que haya que fijarla**, y que el piso de Node se diga antes de instalar y no al fallar | `HE-03`, `HE-04` | La línea | Bajo. Es un rango de versión y un mensaje previo |
| 5 | **La muestra de comparación de tiempos** como palanca de adopción: cuánto cuesta el arranque sin la herramienta y cuánto con ella, con el dato de esta evaluación | Lo que el participante puso como condición de adopción | El equipo que adopta, con el dato de la línea | Bajo. El dato ya está medido |
| 6 | **Una operación que retire un producto derivado** | `HE-09` | Trabajo futuro | Medio. Ningún requerimiento la pide, así que ampliar el alcance es decisión del autor |
| 7 | **Una segunda vuelta de uso con el equipo que adopte**, que ejerza lo que esta evaluación dejó sin medir: el reinicio con el dato, la actualización de un módulo sobre un archivo ya editado, una operación de negocio escrita por el equipo y el analizador de la organización sobre el producto derivado | `HE-11` | El equipo que adopta, y trabajo futuro | Medio. Es una sesión de uso real, no de demostración |

**La primera coincide con un compromiso del anteproyecto que la §9.1 declara incumplido**: la documentación
accesible orientada a distintos niveles de experiencia. Que el pedido haya salido de un desarrollador que usó
la herramienta por primera vez, sin conocer ese compromiso, es la mejor evidencia de que la recomendación no es
formal.

Se separan tres destinos, porque confundirlos es lo que deja una recomendación sin dueño: lo que **la línea**
debe cambiar, lo que **el equipo que adopta** debe resolver de su lado, y lo que es **trabajo futuro** fuera
del alcance de este trabajo de grado.

## 6. Viabilidad y adopción

Es lo que el autor pidió que esta fase respondiera, y no está en el objetivo 4 con esas palabras.

| Pregunta | Respuesta | De dónde sale |
| :---- | :---- | :---- |
| ¿Es viable usarla en el equipo? | **`PE-03`: 5 de 5.** Su argumento es de encaje: *«el hecho de que estés implementando arquitectura hexagonal hace de plano que sí sea algo viable para implementar en los proyectos de banco, ya que es a lo que le apuntamos en cada uno de los desarrollos backend»*. Y pone la condición del contexto: *«uno no inicia proyectos todos los días»*, con el contexto de aplicación como el lugar donde sí, porque *«solemos sacar proyectos constantemente»*. *(faltan `PE-02` y `PE-04`)* | Ítem N6 del instrumento, de los tres participantes |
| ¿Qué habría que resolver antes de adoptarla? | **Tres cosas, en sus palabras:** aprenderla —estima *«dos o tres días de práctica»* para que sea de uso diario—, promoverla con el equipo, y mostrar la comparación de tiempos como argumento. Más las dos primeras recomendaciones de la §5, que atienden la fricción del primer uso | Hallazgos que **bloquean**, y la pregunta 2 del bloque 3 |
| ¿Se entiende qué produce y qué no? | **`PE-03`: 3 de 5** en claridad, que es el valor más bajo que dio junto con el del mantenimiento. Es coherente con `HE-05`: entendió el resultado después de verlo, no al responder las preguntas. *(el noveno criterio lo responde `PE-02`)* | Ítem N1 y el noveno criterio de la rúbrica |
| ¿Hay quien sostenga el catálogo? | *(pendiente de la llamada del líder técnico)* | El juicio de `PE-02` sobre RF-18, en el doc 3 §2.5 |
| ¿Se sostiene fuera de este contexto? | *(pendiente de la llamada del desarrollador externo)* | `PE-04`, y su ítem de transferibilidad |

**Dos valores de 3 que el informe no suaviza.** `PE-03` puntuó con 3 la claridad de qué produce la herramienta y
con 3 la claridad del mantenimiento, frente a 4 y 5 en el resto de los ítems. Los dos apuntan al mismo lugar:
lo que la herramienta hace se entiende usándola, y lo que la sostiene en el tiempo se le explicó en la sesión en
lugar de descubrirlo él. Las recomendaciones 1 a 3 atienden exactamente eso.

## 7. El antes y el después, en una tabla

Los seis ítems que las entrevistas de agosto de 2026 ya habían tomado, ahora sobre el artefacto. Es la
comparación más directa del proyecto, porque es la misma escala y las mismas personas.

| Ítem | `PE-02` antes | `PE-02` después | `PE-03` antes | `PE-03` después |
| :---- | :--: | :--: | :--: | :--: |
| Dificultad del arranque | 3 | *(pendiente)* | 5 | **2** |
| Tiempo hasta que el proyecto corre | 15 días | *(pendiente)* | 8 días | **15 minutos** |
| Frecuencia de reutilizar por copia | 3 | *(pendiente)* | 4 | **sin tomar** |
| Costo de propagar un cambio | 4 | *(pendiente)* | 5 | **2** |
| Divergencia entre proyectos | 2 | *(pendiente)* | 3 | **sin tomar** |
| Utilidad: esperada antes, comprobada después | 5 | *(pendiente)* | 5 | **4** |

**Los tres movimientos de `PE-03`, y el que baja.** La dificultad del arranque pasa de 5 a 2, el tiempo de 8
días a 15 minutos y el costo de propagar de 5 a 2. Y la utilidad pasa de **5 esperada a 4 comprobada**: el único
movimiento a la baja del instrumento, y el informe lo reporta como lo que es. Es consistente con lo que dijo en
la conversación —que la herramienta tiene *«más cosas de las que esperaba»* y que necesita práctica— y con los
dos ítems de claridad en 3: el valor que descontó no es del resultado, es del camino hasta el resultado.

**Tres ítems de los doce quedaron sin aplicar**, y los tres tienen «antes» de agosto, así que sus pares quedan
abiertos para siempre en la columna de `PE-03`: su participación está cerrada. Está registrado como hallazgo de
método, y es la razón de que esta tabla se lea por los tres movimientos que sí tiene.

### 7.1 Los ítems nuevos, sobre el artefacto

Los seis que no existían en agosto, y por eso no tienen «antes».

| Ítem | `PE-03` |
| :---- | :--: |
| N1 · Claridad de qué produce la herramienta y qué no | **3** |
| N2 · Facilidad de la instalación y del primer uso | **4** |
| N3 · Confianza en el proyecto generado frente a uno hecho a mano | **5** |
| N4 · Suficiencia del andamio para empezar la lógica de negocio | **sin tomar** |
| N5 · Claridad del mantenimiento: cómo se actualiza y quién lo sostiene | **3** |
| N6 · Viabilidad de adoptarlo en el equipo | **5** |

**El valor más alto es la confianza en el producto generado**, con 5 de 5, y lo sostiene lo que dijo al leerlo:
que la forma en que el producto aplica el modelado de dominio sobre el framework *«es muy fácil de entender»* y
que tener las tres capas en cada subdominio *«permite que se vuelva muy escalable y más entendible el
proyecto»*. Es el ítem que mide si confiaría en lo derivado frente a lo hecho a mano, y lo respondió después de
recorrer el producto archivo por archivo.

**Advertencia de lectura.** Son dos personas. No hay promedio, no hay dispersión y no hay significancia: se
reporta cada uno con su rol. Un movimiento en estos valores es indicio, no prueba. Y esta versión del informe
trae **una sola** de las tres columnas de después.

## 8. Pertinencia del artefacto

La pregunta final del anteproyecto, y la única que exige un juicio y no una medición: **¿era este el artefacto
que el problema pedía?**

Se responde contra lo que la Fase 1 documentó, no contra lo que el artefacto hace:

| Qué documentó la Fase 1 | Qué dice la evaluación |
| :---- | :---- |
| El arranque es manual y recae en una sola persona (T-01) | **Sigue siendo así, y el mismo informante lo volvió a describir cuatro meses después**: alrededor de una semana entre definir arquitectura y patrones con el equipo, crear el repositorio y copiar estructuras. La herramienta llevó las 23 tareas cubiertas a quince minutos en su propia máquina. Lo que el arranque conserva son las seis tareas fuera del alcance |
| Reutilizar es copiar, porque no hay mecanismo formal (T-04) | **Confirmado en esta sesión y con sus palabras**: *«la estrategia es esa de empezar a copiar lo que se pueda copiar… que no es una estrategia para nada profesional»*, y nada se ha implementado desde agosto. Frente a eso, dos capacidades llegaron a su producto con un comando cada una, sin editar un archivo y con el registro declarando su versión |
| Propagar un cambio es manual y el contrato es su punto frágil (T-05) | **El costo percibido baja de 5 a 2** en el mismo informante. Y el mecanismo lo leyó donde está: que cambiar el adaptador de persistencia no obliga a tocar el producto si se sigue usando la API. Propagar de verdad, sobre varios productos, sigue siendo lo que esta fase no mide |
| El costo técnico se paga en alcance de negocio (T-03) | *(pendiente: lo sostiene la mirada de producto, que ningún participante de esta evaluación cubre)*. Lo que esta llamada aporta es el lado del desarrollador: lo que se ahorra del arranque es tiempo que queda para la lógica del producto, y él lo nombró como valor del día a día y no solo del primer día |
| Adoptar exige ganancia real con uso mínimo (T-14) | **La evaluación le da una medida y una condición.** La ganancia está medida —minutos contra días sobre lo cubierto— y el uso mínimo lo estimó él: *«unos dos o tres días de práctica»* para que sea de uso diario. La condición que puso es que la ganancia se **muestre**, con la comparación de tiempos delante del equipo |

**El juicio, con el alcance que una sola llamada permite.** Para el frente que el desarrollador interno
representa —quien arranca el servicio y escribe su primera capacidad—, el artefacto es el que el problema pedía:
atacó el arranque manual con una medida de orden de magnitud y reemplazó la copia por una incorporación con
vínculo. Lo que esta llamada no puede juzgar es el frente de producto y el de gobierno, y los dos tienen su
participante asignado. El juicio completo se escribe con las tres llamadas.

## 9. Límites de este informe

- **Tres llamadas en sesión no miden adopción.** Miden uso informado, una vez y con acompañamiento.
- **Una persona por rol.** Ningún dato admite generalización.
- **El autor construyó, condujo y escribe.** Lo que lo contiene está en el doc 2 —qué sesga cada
  participación, y el instrumento escrito e individual—, no en la buena voluntad de quien redacta.
- **No hubo tester ni líder de producto.** La consistencia entre productos y el costo en alcance de negocio no
  se midieron.
- **La línea base es autoreporte con n=2.** La comparación del criterio 1 hereda esa debilidad, declarada en el
  doc 1 §9.
- **Se evaluó una versión.** Lo que se corrija después no está evaluado.
- **El participante que carga los tres criterios aportó una sesión.** La del 2026-12-10, de 1 h 11 min, es su
  insumo completo. De ahí que el criterio 1 se reporte sobre la cubeta cubierta y sin cifra para el total, que
  el criterio 2 traiga tres de sus cuatro comprobaciones, que el criterio 3 se sostenga en su lectura del
  producto en lugar de en una operación escrita por él, y que **RNF-03 quede sin evidencia**: el analizador de
  la organización estaba asignado a su reporte posterior.
- **Se evaluó una de las dos plantillas.** Agregado el 2026-11-09. La sesión mide
  `nestjs-hexagonal-api`, que es la que la línea base compara y la única con módulos que la sirvan.
  **`azure-functions-api` se muestra y no se mide**, y su arranque no lo comprueba ninguna puerta del
  repositorio, porque exige las Azure Functions Core Tools. Lo que el informe puede decir de ella es
  que existe, que deriva un producto que pasa su propia verificación y que **ningún módulo del
  catálogo la sirve todavía**; nada sobre su uso.

### 9.1 Las divergencias respecto del anteproyecto, declaradas

Agregada el 2026-11-09. Un informe que reporta tres criterios cumplidos y calla que el piso de
Node no es el prometido no es un informe honesto, así que el informe las lleva. Ninguna invalida un
requerimiento de la Fase 1: los 26 se miden contra su propio criterio de aceptación y ese veredicto no se toca.
Lo que esta tabla reporta es el **cumplimiento del anteproyecto**, que es otra cosa.

| Qué promete el anteproyecto | Qué pasó |
| :---- | :---- |
| Objetivo general y alcance: «entornos Node.js (v22–v24)» | **Cumplido desde el 2026-12-11.** El piso de la herramienta estuvo en 24 mientras llevó el piso del script de pruebas de un producto; hoy es **22**, medido sobre v22.14.0 y v24.22.0 derivando el mismo producto archivo por archivo, con el producto pasando su lint, su typecheck, su build y una ida y vuelta en los dos. Lo que pide 24.9 es un solo script del producto de la forma hexagonal, y el reporte de la derivación lo nombra leyéndolo de ese producto |
| Objetivo general y objetivo 1: «alineados con … BIAN e **ISO 20022**» | ISO 20022 **no se cumple**: opera en la capa de mensajería, que el artefacto no produce. BIAN sí, en **5 de las 46** capacidades extraídas, y solo `Term Deposit` transcrita de su documento oficial |
| Alcance: «documentación openAPI **basada en los módulos**» | **Incumplible por diseño**, porque un módulo no aporta adaptadores de entrada. Lo que se cumple es la cláusula de la metodología del propio anteproyecto: «basada en la estructura del proyecto generado» |
| Alcance: «**desarrollo** de un sistema de almacenamiento de plantillas» | Cumplido **por adopción y no por desarrollo**: el almacén existe —catálogo con tipo `template`, manifiesto por plantilla, `bsl templates list`— y el servicio que guarda los bytes es el registro de la organización, porque RF-17 pide que no haya canal propio de distribución |
| Objetivo 4: «en el contexto del **Laboratorio Digital del Banco W**» | La evaluación se hizo **con las personas de ese contexto y en sus entornos**, no como caso de estudio institucional, porque el autor salió del contexto de aplicación |
| Riesgo ético 3: «documentación accesible orientada a **distintos niveles de experiencia**» | **No se construyó.** Se rechazó en la Fase 3 por un argumento de oportunidad, sin ver que era un compromiso ético. Pasa a ser la primera recomendación de adopción de §5 |
| Riesgo ético 4: «modelo de gobernanza **distribuido** con procesos participativos» | **El mecanismo está, el ejercicio no**: responsable por activo, `CODEOWNERS`, procedimiento de incorporación con condiciones verificables… y un solo participante. La documentación exhaustiva que el mismo compromiso pide **sí** está: 190 decisiones registradas |
| Riesgo ético 2: revisiones especializadas para módulos con lógica financiera | **No se materializó**: ninguno de los dos módulos lleva lógica financiera, porque el marco reparte lo técnico al módulo y el dominio al producto. Queda la condición de reactivación escrita |
| Riesgo ético 1: separación entre estructura y valores sensibles | **Cumplido y verificado por ejecución**: configuración por variable de entorno validada por esquema, barrido de valores fijos en el circuito, redacción por nombre de clave en el log |

**Dos cláusulas que **sí** se cerraron, y conviene decirlo junto a las demás.** El plural de «plantillas
configurables» del objetivo 2 quedó cumplido el 2026-11-09 con el almacén de plantillas, y el «compartidos entre proyectos»
del objetivo 3 y del resultado 3 quedó comprobado **por ejecución** el mismo día. Las dos
estaban incumplidas cuando esta fase se abrió, y las dos se cerraron antes de medir.

**Y una del método, que el informe también declara.** Ninguna de estas divergencias la detectó el mecanismo de
evolución del marco, ni los logs por fase, ni la tabla de pendientes, ni la auditoría de cierre: los cuatro
comparan lo construido contra el **expediente** y ninguno contra el **compromiso original**. La causa mecánica
estaba en el índice de la fase de esta fase, que medía contra una lista de objetivos reescrita. Queda como recomendación
de método: una auditoría de cumplimiento del anteproyecto es un paso de cierre de **cada** fase.

## 10. Qué queda como trabajo futuro

De las recomendaciones cuyo destino queda fuera del alcance de este trabajo de grado. Con la primera llamada
hecha son tres, y se consolidan en el índice de la fase al cerrarla.

| Qué | De dónde sale |
| :---- | :---- |
| **Una segunda vuelta de uso con el equipo que adopte**, que ejerza el reinicio con el dato, la actualización de un módulo sobre un archivo ya editado, una operación de negocio escrita por el equipo y el analizador de la organización sobre el producto derivado | Recomendación 7, y el límite que `HE-11` declara |
| **Una operación que retire un producto derivado** | `HE-09`. Ningún requerimiento la pide, así que ampliar el alcance de la línea es decisión del autor |
| **La medición de la plantilla de funciones**, incluido su arranque, que ninguna puerta del repositorio comprueba | La decisión de medir una sola plantilla, declarada en la §9 |
