# Informe de evaluación

## 1. Qué informa, y en qué condiciones se evaluó

Es el resultado esperado 4 del anteproyecto, que pide el informe de evaluación del proceso de creación de proyectos y del mecanismo de módulos reutilizables, con los resultados obtenidos, la comparación contra el proceso actual y los hallazgos sobre su aplicación práctica. Interpreta lo que las sesiones establecieron y no vuelve a medir: cada resultado vive, con su evidencia, en el documento de resultados de la fase.

**El propósito quedó fijado antes de medir**, y es la viabilidad, la usabilidad, las oportunidades de mejora y las recomendaciones de adopción. Un resultado adverso es resultado, y pesa lo mismo que uno favorable.

| Qué | Valor |
| :---- | :---- |
| Qué se evaluó | La línea completa, con la herramienta, la plantilla y los dos módulos del catálogo, instalados del feed |
| Versión evaluada | Herramienta **`0.41.0`**, la misma en las tres sesiones |
| Quiénes participaron | El desarrollador interno, el desarrollador externo y el líder técnico, con el autor conduciendo |
| Cómo | Tres sesiones separadas, una por participante, con el uso de la herramienta adelante y la entrevista después, y el catálogo de preguntas cerradas respondido en escrito al cierre |
| Qué fue en lugar del caso de estudio | Una evaluación con las personas del contexto y en sus propios entornos, porque el autor salió del contexto de aplicación |

**Lo que depende del líder técnico sale de un registro provisional**, que el autor escribió para dejar el informe armado mientras esa sesión se agenda y que no contiene respuestas del participante. Todo lo marcado *(provisional)* se recalcula con el registro de la sesión real.

## 2. Los resultados frente al objetivo 4

| # | Criterio | Referencia | Resultado |
| :-- | :---- | :---- | :---- |
| 1 | Tiempo requerido para la creación de un proyecto | 8 a 15 días, o 52 a 98 horas-persona | **≈ 15 minutos** sobre las 23 tareas cubiertas, con el producto arrancando y respondiendo por HTTP |
| 2 | Correcta incorporación de un módulo reutilizable | Copia de carpetas sin vínculo con el origen | **Un comando por capacidad**, sin editar un archivo, con el registro del producto declarando cada módulo y su versión, y la remoción dejando el producto conforme otra vez |
| 3 | Inicio de implementación de lógica de negocio | El andamio del producto derivado | **La capacidad que el participante eligió de su trabajo real**, derivada y respondiendo, con el andamio atravesando las capas y trayendo su prueba |

**La comparación del criterio 1 se reporta sobre lo que la herramienta cubre**, que son 23 de las 31 tareas del inventario de arranque, con las 2 parciales y las 6 fuera de alcance al lado. Leer solo lo cubierto exagera, y leer solo el total esconde lo que la herramienta hace.

**La adopción y la usabilidad las mide el instrumento**, y las dos tienen respuesta: la viabilidad de adoptarla en el equipo queda en 5 de 5 del desarrollador interno y 4 de 5 *(provisional)* del líder técnico, y la confianza en el producto generado en 5 y 4, mientras la claridad de qué produce la herramienta queda en 3 del participante que la recorrió primero. **Lo derivado se entiende y el camino de entrada cuesta más de lo necesario**, y esa es la separación que las dos sesiones producen por vías distintas.

## 3. Recomendaciones

Salen de las preguntas abiertas del instrumento y de la conversación de cada sesión. Van priorizadas y con destinatario, porque una recomendación sin dueño no se ejecuta.

| # | Recomendación | Qué atiende | A quién le toca | Costo |
| :-- | :---- | :---- | :---- | :---- |
| 1 | **Documentación con un ejemplo guiado**, visual o en video, alcanzable desde el repositorio que el equipo abre | El tutorial que viaja en el paquete y no se encuentra | La línea de producto | Bajo. El contenido existe en el tutorial, y lo que falta es la forma y el lugar donde se tropieza con él |
| 2 | **Que cada pregunta del recorrido diga qué va a producir la respuesta**, con una guía corta dentro del propio comando, la tecla que retrocede anunciada en pantalla y la descripción de cada capacidad al lado de su nombre | El recorrido que se entiende después de ver el resultado | La línea de producto | Bajo a medio. Toca el texto de los puntos de variación y la forma de dos pantallas |
| 3 | **Un glosario mínimo del vocabulario**, con capacidad de negocio, dominio y agregado, ofrecido al abrir el recorrido y en la ayuda, con la distinción entre plantilla y módulo | El vocabulario del estándar y del modelado que la herramienta supone | La línea de producto | Bajo |
| 4 | **Escribir el camino de instalación desde el feed privado**, con el token y el archivo de configuración del registro paso a paso, al comienzo del tutorial | La fricción de los pasos preliminares del feed privado | La línea de producto | Bajo. Es la parte que el evaluador externo resolvió por experiencia previa y que un desarrollador nuevo no tiene |
| 5 | **Que la instalación traiga la versión vigente**, y que el piso del entorno de ejecución se diga antes de instalar | La versión que la instalación por defecto deja y el piso del entorno | La línea de producto | Bajo. Es un rango de versión y un mensaje previo |
| 6 | **La muestra de comparación de tiempos** como palanca de adopción | La condición que el participante puso para promoverla | El equipo que adopta | Bajo. El dato ya está medido |
| 7 | **Una segunda vuelta de uso con el equipo que adopte**, que ejerza el reinicio con el dato, la actualización sobre un archivo ya editado, una operación de negocio escrita por el equipo y el analizador de la organización | Lo que una sola sesión por rol no alcanzó a medir | El equipo que adopta | Medio. Es una sesión de uso real |
| 8 | **Repartir el README del producto** en un README base y una carpeta de documentación enlazada desde él, con el detalle de dónde va un caso de uso, los eventos y cómo agregar una operación propia | El README del producto en un solo archivo | La línea de producto | Medio. La plantilla ya escribe el contenido, y lo que cambia es en cuántos archivos lo escribe |
| 9 | **Mover la pregunta por las capacidades reutilizables** al bloque de qué va a hacer el producto, antes de los datos de identidad | El orden de los dos grupos de preguntas del recorrido | La línea de producto | Bajo. Es el orden de los pasos del cuestionario |
| 10 | **Dos ajustes del reporte de pasos**, con el paso que abre el README distinguido de los comandos y la salida de la derivación conservada al correrlos | La forma del reporte de pasos | La línea de producto | Bajo |
| 11 | **Que el módulo de persistencia nombre el motor** cuyo adaptador implementa | El nombre del módulo de persistencia, que no declara su motor | La línea de producto | Bajo. Es el nombre y la descripción de su entrada del catálogo |
| 12 | **Evaluar si lo que vive en la infraestructura de la raíz del producto pertenece a la plataforma**, dado que cada subdominio tiene la suya y allí hoy vive un solo archivo | La carpeta de infraestructura de la raíz, con un solo archivo | La línea de producto | Bajo a medio. Mueve un archivo y su punto de composición en las dos plantillas |
| 13 | **Una operación que retire un producto derivado** | La pieza que el participante buscó y la línea no ofrece | Trabajo futuro | Medio. Ningún requerimiento la pide |
| 14 | *(provisional)* **Asignar titular y tiempo al rol que sostiene el catálogo**, que es la condición real para que crezca | El rol del catálogo sin titular ni tiempo | El equipo que adopta | Medio. Es una decisión de organización y no de código |
| 15 | *(provisional)* **Que el procedimiento de incorporación comprometa un tiempo de respuesta** y lleve el registro de qué productos usan cada módulo | El procedimiento de incorporación sin tiempo de respuesta comprometido | La línea de producto | Bajo a medio. El registro se lee de lo que cada producto ya declara |
| 16 | *(provisional)* **Una pieza corta que muestre la comparación de tiempos** a quien aprueba la adopción | La ganancia que se entiende viendo la demostración | El equipo que adopta | Bajo. El dato ya está medido |

**La primera coincide con un compromiso del anteproyecto que este informe declara incumplido**, que es la documentación accesible orientada a distintos niveles de experiencia. Que el pedido haya salido de un desarrollador que usó la herramienta por primera vez, sin conocer ese compromiso, es la mejor evidencia de que la recomendación no es formal.

**Las dos primeras las pidieron los dos desarrolladores por separado**, con lenguajes distintos y sin que ninguno conociera la sesión del otro, y eso las lleva al encabezado de la lista.

**Los tres destinos se separan a propósito**, entre lo que la línea debe cambiar, lo que el equipo que adopta resuelve de su lado y lo que es trabajo futuro fuera del alcance de este trabajo de grado.

## 4. Viabilidad y adopción

Es lo que el autor pidió que esta fase respondiera, y no está en el objetivo 4 con esas palabras.

| Pregunta | Respuesta |
| :---- | :---- |
| ¿Es viable usarla en el equipo? | **5 de 5** del desarrollador interno, con un argumento de encaje, porque la arquitectura hexagonal es el lineamiento al que el equipo ya apunta. Pone además la condición del contexto, porque *«uno no inicia proyectos todos los días»*. **4 de 5** *(provisional)* del líder técnico, cuya reserva es quién la sostiene en el tiempo |
| ¿Qué habría que resolver antes de adoptarla? | **Tres cosas, en sus palabras**: aprenderla, con *«dos o tres días de práctica»* para que sea de uso diario; promoverla con el equipo; y mostrar la comparación de tiempos. Más las tres primeras recomendaciones, que atienden la fricción del primer uso |
| ¿Se entiende qué produce y qué no? | **3 de 5** del desarrollador interno, coherente con que entendió el resultado después de verlo. **4 de 5** del evaluador externo, que llegó con el vocabulario de otro entorno y pidió la distinción entre plantilla y módulo por escrito. **4 de 5** *(provisional)* del líder técnico, cuya respuesta libre distingue el habilitador técnico del producto de negocio |
| ¿Hay quien sostenga el catálogo? | *(provisional)* **El procedimiento sí y el titular no.** El custodio natural declara que podría aplicarlo, y señala que el rol no tiene titular ni tiempo asignado, que es la condición real para que el catálogo crezca |
| ¿Se sostiene fuera de este contexto? | **Sí.** El evaluador externo instaló del feed, derivó, levantó y compuso desde su propio entorno, y los supuestos que la línea hace del entorno existen igual allá, porque el registro de paquetes privado le resultó familiar por su trabajo anterior. Su juicio de la forma, *«siento que va muy de la mano una buena implementación de lo que es una arquitectura hexagonal»* |

> «El hecho de que estés implementando arquitectura hexagonal hace de plano que sí sea algo viable para implementar en los proyectos de banco, ya que es a lo que le apuntamos en cada uno de los desarrollos backend.»

## 5. Pertinencia del artefacto

Es la pregunta final del anteproyecto y la única que exige un juicio en lugar de una medición: **¿era este el artefacto que el problema pedía?** Se responde contra lo que la Fase 1 documentó.

| Qué documentó la Fase 1 | Qué dice la evaluación |
| :---- | :---- |
| El arranque es manual y recae en una sola persona | **Sigue siendo así, y el mismo informante lo volvió a describir cuatro meses después**, con alrededor de una semana entre definir arquitectura con el equipo, crear el repositorio y copiar estructuras. La herramienta llevó las 23 tareas cubiertas a quince minutos en su propia máquina |
| Reutilizar es copiar, porque no hay mecanismo formal | **Confirmado en esta sesión y con sus palabras**, con la estrategia de copiar lo que se pueda copiar *«que no es una estrategia para nada profesional»*. Frente a eso, dos capacidades llegaron a su producto con un comando cada una, sin editar un archivo y con el registro declarando su versión |
| Propagar un cambio es manual y el contrato es su punto frágil | **El costo percibido baja de 5 a 2 en el informante del contexto y de 3 a 1 en el evaluador externo**, y los dos leyeron el mecanismo donde está, porque cambiar el adaptador de persistencia no obliga a tocar el producto. Propagar de verdad, sobre varios productos, es lo que esta fase no mide |
| El costo técnico se paga en alcance de negocio | **Sin medir**, porque lo sostiene la mirada de producto y ningún participante la cubre. Lo que las sesiones aportan es el lado del desarrollador, porque lo que se ahorra del arranque es tiempo que queda para la lógica del producto |
| Adoptar exige ganancia real con uso mínimo | **La evaluación le da una medida y una condición.** La ganancia está medida, con minutos contra días sobre lo cubierto, y el uso mínimo lo estimó él en *«dos o tres días de práctica»*. La condición que puso es que la ganancia se **muestre** |

**El juicio.** Para el frente que el desarrollador interno representa, que es quien arranca el servicio y escribe su primera capacidad, el artefacto es el que el problema pedía: atacó el arranque manual con una medida de orden de magnitud y reemplazó la copia por una incorporación con vínculo. **Y el evaluador externo lo confirma desde afuera**, sin conocer la línea base ni los temas de la Fase 1: lo que juzgó favorablemente es la forma del producto y el mecanismo de los módulos, y lo que le objetó es el camino de entrada. Las dos sesiones separan lo mismo por dos vías distintas, que **lo derivado se sostiene y llegar hasta ello cuesta más de lo necesario**. Lo que falta juzgar con evidencia real es el frente de producto, que ningún participante cubre.

## 6. Los límites de este informe

| Límite | Qué significa |
| :---- | :---- |
| La tercera sesión aporta por registro provisional | Todo lo marcado *(provisional)* lo escribió el autor y se recalcula con la sesión real, de modo que el veredicto de RF-18, la mirada de negocio, las tres últimas recomendaciones y la columna de después del líder técnico no son definitivos |
| Las sesiones miden uso informado | Una vez y con acompañamiento, que no es adopción |
| Una persona por rol | Ningún dato admite promedio, dispersión ni generalización, y cada uno se reporta con el rol que lo produjo |
| El autor construyó, condujo y escribe | Lo que lo contiene es el diseño de la evaluación, con lo que sesga cada participación y el instrumento escrito e individual |
| Faltan el tester y el líder de producto | La consistencia entre productos y el costo en alcance de negocio quedan sin medir |
| La línea base es autoreporte de dos informantes | La comparación del primer criterio hereda esa debilidad |
| Se evaluó una versión | Lo que se corrija después no está evaluado |
| El estado de las cuarenta y dos lo declara el autor por inspección | Lo sostiene la inspección y no el uso; la sesión del desarrollador externo ya dejó una discrepancia, la propuesta 7.2 |
| Se evaluó una de las dos plantillas | Las sesiones miden la hexagonal, que es la que la línea base compara y la única con módulos que la sirvan. De la de funciones el informe dice que existe, que deriva un producto que pasa su propia verificación y que ningún módulo la sirve todavía |

## 7. Las divergencias respecto del anteproyecto

Un informe que reporta tres criterios cumplidos y calla que el piso de Node no era el prometido no es un informe honesto, así que las lleva. Ninguna invalida un requerimiento de la Fase 1, porque los 26 se miden contra su propio criterio de aceptación; lo que esta tabla reporta es el cumplimiento del anteproyecto, que es otra cosa.

| Qué promete el anteproyecto | Qué pasó |
| :---- | :---- |
| Objetivo general y alcance, con «entornos Node.js (v22–v24)» | **Cumplido desde el 2026-12-11.** El piso de la herramienta estuvo en 24 mientras llevó el piso del script de pruebas de un producto, y hoy es **22**, medido sobre v22.14.0 y v24.22.0 derivando el mismo producto archivo por archivo |
| Objetivo general y objetivo 1, «alineados con BIAN e **ISO 20022**» | ISO 20022 **no se cumple**, porque opera en la capa de mensajería que el artefacto no produce. BIAN sí, en **12 de las 46** capacidades extraídas, con una transcrita de su documento oficial |
| Alcance, «documentación openAPI **basada en los módulos**» | **Incumplible por diseño**, porque un módulo no aporta adaptadores de entrada. Lo que se cumple es la cláusula de la metodología del propio anteproyecto, que la pide basada en la estructura del proyecto generado |
| Alcance, «**desarrollo** de un sistema de almacenamiento de plantillas» | Cumplido **por adopción y no por desarrollo**, porque el almacén existe con su catálogo, su manifiesto por plantilla y su listado, y el servicio que guarda los bytes es el registro de la organización, ya que RF-17 pide que no haya canal propio de distribución |
| Objetivo 4, «en el contexto del laboratorio» | La evaluación se hizo **con las personas de ese contexto y en sus entornos**, y no como caso de estudio institucional, porque el autor salió del contexto de aplicación |
| Riesgo ético 3, «documentación accesible orientada a **distintos niveles de experiencia**» | **No se construyó.** Se rechazó en la Fase 3 por un argumento de oportunidad, sin ver que era un compromiso ético, y pasa a ser la primera recomendación de adopción |
| Riesgo ético 4, «modelo de gobernanza **distribuido** con procesos participativos» | **El mecanismo está y el ejercicio no**, con responsable por activo, `CODEOWNERS` y procedimiento de incorporación, y un solo participante. La documentación exhaustiva que el mismo compromiso pide sí está, con 222 decisiones registradas |
| Riesgo ético 2, revisiones especializadas para módulos con lógica financiera | **No se materializó**, porque ninguno de los módulos lleva lógica financiera, ya que el marco reparte lo técnico al módulo y el dominio al producto. Queda la condición de reactivación escrita |
| Riesgo ético 1, separación entre estructura y valores sensibles | **Cumplido y verificado por ejecución**, con configuración por variable validada por esquema, barrido de valores fijos en el circuito y redacción por nombre de clave en el log |

**Dos cláusulas se cerraron antes de medir.** El plural de «plantillas configurables» del objetivo 2 quedó cumplido con el almacén de plantillas, y el «compartidos entre proyectos» del objetivo 3 quedó comprobado **por ejecución** el mismo día. Las dos estaban incumplidas cuando esta fase se abrió.

**Y una divergencia del método.** Ninguna de estas la detectó el mecanismo de evolución del marco, ni los logs por fase, ni la tabla de pendientes, ni la auditoría de cierre, porque los cuatro comparan lo construido contra el **expediente** y ninguno contra el **compromiso original**. Queda como recomendación de método: una auditoría de cumplimiento del anteproyecto es un paso de cierre de **cada** fase.

## 8. Qué queda como trabajo futuro

De las recomendaciones cuyo destino queda fuera del alcance de este trabajo de grado.

| Qué | De dónde sale |
| :---- | :---- |
| **Una segunda vuelta de uso con el equipo que adopte**, que ejerza el reinicio con el dato, la actualización sobre un archivo ya editado, una operación de negocio escrita por el equipo y el analizador de la organización | La séptima recomendación, y lo que una sola sesión por rol no alcanzó a medir |
| **Una operación que retire un producto derivado** | Ningún requerimiento la pide, así que ampliar el alcance es decisión del autor |
| **La medición de la plantilla de funciones**, incluido su arranque, que ninguna puerta del repositorio comprueba | La decisión de medir una sola plantilla |
| **Un camino para que una capacidad declarada por un equipo llegue al catálogo común**, por la vía del ticket al equipo que mantiene la línea | La propuesta del evaluador externo, que describió cómo su propia organización lo resuelve hoy |
