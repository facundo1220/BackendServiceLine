# Participantes y proceso de evaluación

## 1. Cómo se clasifica a un participante

Participa quien puede sostener algo que la evaluación necesita, y la clasificación es por **distancia respecto del artefacto**, que es el mismo criterio de la Fase 1: esa distancia decide el valor de una respuesta, porque cuanto más cerca, más confiable lo que la persona dice sobre el funcionamiento y menos confiable lo que dice sobre la claridad.

Lo que cada participación ejerce sobre el artefacto es lo que fija hasta dónde llega su juicio.

| Distancia | Qué ejerce sobre el artefacto | Qué puede afirmar con autoridad | Hasta dónde llega |
| :---- | :---- | :---- | :---- |
| **Constructor** | Conduce la sesión, muestra, cronometra y anota | Qué hace el artefacto, cuánto tarda y qué pasos exige | Su juicio sobre claridad y adopción queda fuera |
| **Usuario del contexto** | Instala, ejecuta y produce con la herramienta | Si le sirve, si lo adoptaría, qué le costó y qué le faltó | Habla de su contexto |
| **Par técnico externo** | Instala y ejecuta, y valora sin haberlo construido | Si el artefacto se sostiene fuera del contexto que lo originó | La comparación contra la línea base es de otro contexto |
| **Mirada de negocio** | Observa la demostración y reacciona, sin leer código | Si el propósito, el alcance y los pendientes se entienden sin leer código | Habla del producto y no del código |

**El uso con las manos es el único aporte que mide los tres criterios del objetivo 4**, porque los tres preguntan por el uso.

## 2. Los cuatro participantes

**Y una quinta persona que no participa de la evaluación**: el desarrollador del equipo que escribió la
revisión del 2026-10-28, cuyas cuarenta y dos propuestas gobernaron la primera iteración de mejoras.
Su aporte es anterior a esta fase y vive en el seguimiento de mejoras.

| | Rol | Distancia | Qué hace en la evaluación |
| :---- | :---- | :---- | :---- |
| `PE-01` | Autor del artefacto | Constructor | Conduce las tres llamadas, muestra, cronometra y registra |
| `PE-02` | Líder técnico, con mirada de producto | Mirada de negocio | Observa la demostración, reacciona y responde el instrumento |
| `PE-03` | Desarrollador interno | Usuario del contexto | Usa la herramienta con las manos y escribe la primera operación |
| `PE-04` | Desarrollador externo | Par técnico externo | Usa la herramienta y vuelve a mirar lo que su informe pidió |

**`PE-01`, el autor.** Construyó la línea completa, con el marco, el mecanismo, el gestor y los dos módulos. Lo que sostiene es la medición instrumentada, con tiempos, pasos, conteos y comandos con su salida, que es todo lo que un tercero podría repetir leyendo el registro. **Lo que lo sesga** es que conoce la respuesta antes de la pregunta, así que cualquier medición suya de usabilidad, de claridad o de tiempo de aprendizaje está contaminada de origen, y su presencia conduciendo condiciona lo que los demás dicen, que se anota como observación de método en el registro de cada sesión. Ninguno de los tres criterios del objetivo 4 se sostiene en él, porque los tres preguntan por el uso.

**`PE-02`, el líder técnico.** Informante de la Fase 1 el 2026-08-05, es el único rol con visión horizontal sobre el conjunto de productos y la Fase 1 lo identificó como el **custodio natural del catálogo**, función que no tiene titular. Sostiene la mirada de negocio, que es lo que el informe externo señaló como el problema principal del artefacto, porque su respuesta textual **es** esa medición; sostiene además la adoptabilidad y el antes y después de sus propios ítems cerrados de agosto. **Lo que lo sesga** es que declaró la banda de 15 días que forma parte de la línea base, de modo que es juez y parte de la referencia, y conoce el proyecto desde su inicio.

**`PE-03`, el desarrollador interno.** Informante de la Fase 1 el 2026-08-05, **es quien ejecuta hoy el proceso que la solución quiere reemplazar** y quien usaría la herramienta a diario. Es el único participante cuya ejecución mide los tres criterios del objetivo 4.

| Criterio | Qué aporta |
| :---- | :---- |
| Tiempo de generación | Lo que tarda él desde instalar hasta que el proyecto corre, y la estimación de las seis tareas que la herramienta no cubre |
| Incorporación de un módulo | La ejecuta, y dice si el resultado es lo que esperaba |
| Inicio de lógica de negocio | Escribe la primera operación y dice qué le faltó para empezar |

Aporta además el antes y después más directo del proyecto, con sus seis ítems de agosto, incluidos los **8 días hasta que el proyecto corre** y la **dificultad 5 de 5** del arranque de hoy. **Lo que lo sesga** es que conoce el proyecto y al autor, que su tiempo de agosto es parte de la línea base, y que sabe que mide el trabajo de alguien cercano, lo que presiona hacia la cortesía; el instrumento escrito e individual existe para bajar esa presión.

**`PE-04`, el desarrollador externo.** Informante de la Fase 1, y **la única mirada de fuera del contexto de aplicación**: un par técnico de otro entorno regulado, con otro stack y otras convenciones. Es la primera vez que usa la herramienta, así que lo que ve lo descubre usándola, y lo que sostiene es la **transferibilidad**, que es si el artefacto se sostiene fuera del equipo que lo produjo. Aporta además su antes de agosto en tres de los ítems cerrados. **Lo que lo sesga** es que conoce al autor y que su juicio es de forma y no de encaje, porque no trabaja en el contexto donde la línea se adopta.

## 3. Qué sostiene cada participante, y qué queda sin fuente

Ninguna pregunta de la fase queda sin fuente, y ninguna participación existe sin propósito.

| Qué hay que establecer | Quién lo sostiene |
| :---- | :---- |
| Tiempo de generación frente a la línea base | `PE-03`, con el registro de `PE-01` |
| Correcta incorporación de un módulo | `PE-03`, con el registro de `PE-01` |
| Inicio de implementación de lógica de negocio | `PE-03` |
| El estado de las cuarenta y dos propuestas de la revisión del equipo | `PE-01`, por inspección declarada como tal |
| La mirada de negocio, explicar el producto sin leer código | `PE-02` |
| Adoptabilidad en el equipo y gobierno del catálogo | `PE-02`, con la opinión de `PE-03` |
| Transferibilidad fuera del contexto | `PE-04` |
| Conformidad técnica y reproducibilidad | `PE-01` |
| El análisis con las herramientas de la organización que RNF-03 pide | `PE-03`, por tener acceso a ellas |
| Oportunidades de mejora y recomendaciones | Los cuatro, cada uno desde su distancia |

**Tres perspectivas quedan sin participante**, y se declaran para que su ausencia no se lea como olvido.

| Perspectiva ausente | Qué queda sin medir |
| :---- | :---- |
| El tester | La consistencia entre productos desde la perspectiva de cliente |
| El líder de producto | El costo en alcance de negocio, que la Fase 1 documentó con un 5 de 5 en frecuencia |
| La función de arquitectura | El cumplimiento de sus definiciones, más allá de lo que el análisis estático comprueba |

**Hay una sola persona por rol**, así que ningún dato de esta fase admite promedio ni dispersión, y cada uno se reporta con el rol que lo produjo.

## 4. Confidencialidad y consentimiento

Rige lo mismo que en la Fase 1, que es la regla de confidencialidad del proyecto.

| Regla | Qué exige |
| :---- | :---- |
| Qué se dice al abrir | Para qué es la sesión, que se registra, qué se publica —el rol y no el nombre— y que puede pedir que algo no quede registrado |
| Cómo se cita | El registro de la sesión puede nombrar a la persona, los documentos la citan por su identificador y su rol, y la tesis solo por el rol |
| Qué no entra al expediente | Ningún dato privado de la organización, y lo que haya que nombrar se describe por su propiedad |

## 5. Qué se mide, con qué forma y con qué definición

Se miden los tres criterios del objetivo específico 4, el estado de las propuestas de la revisión del equipo y las recomendaciones.

**La forma se hereda del protocolo de la Fase 1**, que es conversación abierta más un conjunto reducido de ítems cerrados al final. Se usa por una razón que ninguna otra forma da: al repetir los ítems cerrados, el dato de agosto de 2026 es el antes y el de estas llamadas es el después, en la misma escala y con las mismas personas, de modo que la mitad de la medición ya está tomada. Lo abierto produce las recomendaciones y lo cerrado produce la comparación.

**La definición operacional se hereda del documento de la línea base sin modificarla**, porque con otro inicio, otro fin u otra unidad la comparación no valdría.

| Elemento | Definición |
| :---- | :---- |
| **Inicio** | La decisión de construir el proyecto |
| **Fin** | El proyecto corre en local y queda desplegable en la rama principal |
| **Unidad primaria** | Días, y en esta fase además minutos para la parte que la herramienta ejecuta |
| **Unidad derivada** | Horas-persona, con los tres supuestos de la línea base |
| **Regla de las tres clases de cobertura** | La comparación principal se reporta sobre las **23 tareas cubiertas**, con las **2 parciales** y las **6 fuera de alcance** al lado, estimadas con `PE-03` |

La línea base contra la que se compara es de **8 a 15 días**, equivalentes a 52 a 98 horas-persona, con dos puntos de dato y sin corroboración publicable.

## 6. Qué superficie usa la sesión

Es una decisión que la sesión no puede improvisar, porque la herramienta tiene dos plantillas y una cambió de nombre desde la última vez que un participante la vio.

| Qué | Lo que la sesión usa |
| :---- | :---- |
| Plantilla de la demostración y de la medición | **`nestjs-hexagonal-api`**, que es la que la línea base compara, la que la revisión del equipo miró y la única con módulos que la sirvan |
| `azure-functions-api` | **Se muestra y no se mide**, para que el participante vea que el almacén es plural y que agregar una plantilla no cuesta una versión de la herramienta |
| El nombre que el evaluador instaló en octubre | Se le dice antes de empezar que el paquete cambió de nombre y que lo que deriva es lo mismo |
| Los comandos | La superficie agrupada, y se dice que los nombres anteriores siguen vivos, porque un guion escrito contra el nombre viejo sigue corriendo |

**Se decide acá y no en la llamada**, porque qué plantilla se mide y qué se le cuenta al participante antes de empezar cambian el resultado, y decidirlo después de medir sería elegir la lectura que convenga.

**La consecuencia que se acepta** es que la forma de producto de la plantilla de funciones queda sin medir, incluido su arranque, que ninguna puerta del repositorio comprueba porque exige una herramienta externa. Queda declarado como límite del informe y como trabajo futuro.

## 7. El proceso de evaluación

El proceso es una **entrevista semiestructurada por participante**, con la forma del protocolo de la Fase 1, y lo que la precede dentro de la misma sesión es el **uso de la herramienta**: se instala, se deriva un proyecto, se levanta y se le incorpora una capacidad del catálogo. La conversación se da sobre lo que el participante acaba de hacer o de ver, y no sobre una descripción de lo que la herramienta haría.

| Tramo | Qué ocurre |
| :---- | :---- |
| Apertura | Para qué es la sesión, qué se registra y qué se publica, con el consentimiento, y qué es la línea en dos frases |
| El arranque de hoy | Cómo se arranca un proyecto sin la herramienta, con las palabras del participante y antes de tocarla |
| La herramienta | La instalación, la derivación de un proyecto, su arranque y las operaciones del gestor sobre el producto derivado |
| Preguntas abiertas | Qué dio por supuesto, qué tuvo que buscar, qué no supo resolver y cuál sería el único cambio que pediría |
| Preguntas cerradas | El catálogo de ítems, que cada participante completa por separado y en escrito al cerrar |

**El tramo de la herramienta es el que cambia entre participantes**, porque de qué manos pasa decide qué mide la sesión: con las manos del participante mide el uso, y conducida por el autor mide qué entiende quien mira.

| Participante | Duración | El tramo de la herramienta |
| :---- | :---- | :---- |
| Desarrollador interno, `PE-03` | 90 min | **En sus manos y cronometrado paso por paso.** Es la sesión que mide el objetivo 4, y es **la primera que recorre la herramienta**, porque ver antes el camino hecho convertiría la medición de usabilidad en una copia de lo que acaba de mirar |
| Desarrollador externo, `PE-04` | 60 min | **En sus manos**, sin cronómetro, con las preguntas de transferibilidad agregadas al instrumento |
| Líder técnico, `PE-02` | 60 min | **Conducido por el autor**, con la lista de plantillas, la derivación, lo que queda escrito y las tres operaciones sobre un módulo |

**Cada sesión es a solas con el autor, y separarlas es lo que hace que cada dato tenga una sola fuente.** En una sesión compartida la respuesta del primero sería el marco en que el segundo escucha la pregunta, y con roles de distancia distinta el efecto es asimétrico, porque el líder técnico mide la claridad de lo que ve y lo que ve incluiría las reacciones del desarrollador que trabaja a su lado.

**Los pasos del tramo con las manos**, en el orden en que se ejecutan y con lo que se cronometra de cada uno.

| # | Paso con las manos | Qué se cronometra |
| :-- | :---- | :---- |
| 1 | Instala la herramienta desde el feed de la organización | Minutos, y si hizo falta ayuda |
| 2 | Deriva un proyecto respondiendo las preguntas, sin que el autor dicte las respuestas | Minutos, y cuántas respuestas corrigió en la revisión |
| 3 | Levanta el proyecto y comprueba que responde, con sus sondas, su documento OpenAPI y su página | Minutos hasta la primera respuesta correcta |
| 4 | Incorpora un módulo del catálogo | Minutos, y si el producto siguió arrancando |
| 5 | Reinicia y comprueba que el dato sobrevive | Sí o no |
| 6 | Escribe la primera operación de negocio sobre lo derivado | Minutos, y qué le faltó para empezar |

**Dos cosas se reportan después de la sesión**, porque dependen de recursos de la organización y ninguna gana con el cronómetro corriendo: pasar el producto por **el analizador estático de la organización** sin adaptarlo antes, que es el criterio textual de RNF-03, y **estimar las seis tareas que la herramienta no cubre**. El último paso también admite terminarse así, declarando cuánto llevaba hecho al cerrar la llamada.

**Si la sesión del desarrollador interno no ocurre**, los reemplazos están decididos de antemano y hay que declarar cuál se usó. El primero es la misma tarea de forma asincrónica, entregándole la hoja de pasos para que reporte sus tiempos, y pierde la observación de dónde se trabó. El segundo es que la ejecute el autor y `PE-03` revise el resultado, y es el más débil, porque mide el artefacto en manos de quien lo construyó, de modo que la medición lo dirá en su primera línea.

## 8. El instrumento de cierre

Lo completa cada participante **por separado, en escrito y después de la llamada**. Son quince ítems, doce cerrados y tres abiertos, más los añadidos por rol, para que se complete en pocos minutos, porque un instrumento largo se responde con prisa.

**Los seis ítems de agosto se repiten** con la misma escala y la misma redacción, ahora sobre el artefacto. La columna del antes ya está tomada y se cita.

| # | Ítem, ahora sobre la herramienta | Escala | Antes · `PE-02` | Antes · `PE-03` | Antes · `PE-04` |
| :-- | :---- | :---- | :--: | :--: | :--: |
| C1 | Dificultad de arrancar un proyecto **con la herramienta** | 1 a 5 | 3 | 5 | 4 |
| C2 | Tiempo hasta que el proyecto corre, **con la herramienta** | horas o días | 15 días | 8 días | 2 semanas |
| C3 | Frecuencia con que habría que reutilizar por copia, **teniendo el catálogo** | 1 a 5 | 3 | 4 | 4 |
| C4 | Costo de propagar un cambio, **con un módulo incorporado** | 1 a 5 | 4 | 5 | 3 |
| C5 | Divergencia esperable entre proyectos **generados por la herramienta** | 1 a 5 | 2 | 3 | — |
| C6 | Utilidad **comprobada**, después de verla funcionar | 1 a 5 | 5 | 5 | — |

En C6 el antes era la utilidad esperada y el después es la comprobada, que es el único enunciado que cambia, y cambia a propósito porque una expectativa y una comprobación no son lo mismo.

**Seis ítems nuevos miden el artefacto**, en escala de 1 a 5, y la columna de la derecha dice quién puede responder cada uno.

| # | Ítem | Quién responde |
| :-- | :---- | :---- |
| N1 | Claridad de qué produce la herramienta, como habilitador técnico y no producto de negocio | Los tres |
| N2 | Facilidad de la instalación y del primer uso | `PE-03`, `PE-04` |
| N3 | Confianza en el proyecto generado frente a uno hecho a mano | Los tres |
| N4 | Suficiencia del andamio para empezar a escribir la lógica de negocio | `PE-03`, `PE-04` |
| N5 | Claridad del mantenimiento, con cómo se actualiza y quién lo sostiene | Los tres |
| N6 | Viabilidad de adoptarlo en el equipo | Los tres |

Dos ítems propuestos quedaron fuera por solaparse con N2 y N6, porque un instrumento con ítems redundantes mide dos veces lo mismo y cansa a quien responde.

**Tres preguntas abiertas cierran el instrumento**, que son qué te sirvió y qué no, qué le falta para que lo adoptes, y cuál sería el único cambio que pedirías. La tercera está así a propósito, porque forzar la prioridad produce mejor dato que pedir una lista.

**A `PE-02` se le agrega una pregunta de respuesta libre**, y su respuesta textual es la medición de la mirada de negocio.

> Con tus palabras, y sin leer código: ¿qué es esto, hasta dónde llega y qué le falta?

El criterio pide que un líder no técnico explique propósito, alcance y pendientes sin leer el código, así que se evalúa contra esas tres cosas y se declara cuáles aparecen en la respuesta.

**A `PE-04` se le agregan las preguntas de transferibilidad**, que es lo que su mirada sostiene: si un producto derivado pasaría las puertas de su organización, qué pieza adoptaría tal cual y si los supuestos que la línea hace del entorno existen igual en el suyo. Lo demás del instrumento es el mismo de los otros, y si algo que el seguimiento declara cumplido él lo marca como falla, **el dato que vale es el suyo**.

## 9. Qué cuenta como evidencia

Un criterio se declara cumplido con evidencia y no con una impresión favorable, y qué cuenta como evidencia queda fijado acá, antes de medir. Los tres criterios del objetivo específico 4 se miden sobre lo que el participante ejecuta en su sesión.

| Criterio del objetivo 4 | Cómo se mide | Qué cuenta como cumplido |
| :---- | :---- | :---- |
| **Tiempo de creación de un proyecto** | El cronómetro de la sesión, paso por paso, en minutos sobre las tareas que la herramienta cubre y en horas-persona sobre el arranque completo | El proyecto corre y responde por HTTP, y su tiempo se compara contra la banda de la línea base |
| **Correcta incorporación de un módulo reutilizable** | La incorporación y la remoción ejecutadas sobre el producto derivado, y el registro del producto leído después | La capacidad llega con un comando y sin que el participante edite un archivo, y el registro del producto declara el módulo con su versión |
| **Inicio de implementación de lógica de negocio** | La lectura del producto derivado y la capacidad que el participante elige de su propio trabajo | El andamio atraviesa las capas, responde por HTTP y trae su prueba, y el participante declara qué le faltó para empezar |

Cuatro cosas más establece la evaluación, cada una con su fuente.

| Qué | Cómo se mide |
| :---- | :---- |
| **La adopción** | El ítem de viabilidad del instrumento y las condiciones que cada participante pone para adoptarla |
| **La usabilidad** | Los ítems de claridad, de facilidad del primer uso y de confianza en lo generado, más lo que cada participante pide en las preguntas abiertas |
| **RNF-03** | El producto generado pasa por el analizador de la organización **sin adaptación previa**, y si hubo que adaptarlo se declara qué y el criterio se reporta como no cumplido |
| **RF-18** | El juicio del custodio natural del catálogo sobre el procedimiento de incorporación, porque un procedimiento de gobierno se valida por si quien debe aplicarlo puede aplicarlo |

## 10. Amenazas a la validez, y los límites del diseño

| Amenaza | Qué la contiene |
| :---- | :---- |
| Dos participantes del mismo equipo comparten lo que vieron | Cada uno tiene su llamada y completa su instrumento al cerrarla, antes de la siguiente, y el orden se declara con su fecha |
| El autor conduce y condiciona | Se registra como observación de método en el registro de cada sesión, y el autor no responde ningún ítem |
| Cortesía hacia el autor | El instrumento es escrito e individual, y la tercera pregunta abierta obliga a nombrar un cambio |
| Los participantes conocen el proyecto | Declarado participante por participante, y es el costo de que sean los mismos informantes de la Fase 1, que es lo que hace válido el antes y después |
| Una hora alcanza para ver y no para usar | La llamada del desarrollador interno dura noventa minutos y tiene la herramienta en sus manos |
| El artefacto se corrige después de evaluarlo | La medición declara qué versión servía el feed el día de cada llamada, y corregir es otra ronda |

**Cinco cosas quedan fuera del alcance de esta evaluación**, que son la adopción en el tiempo, la consistencia entre productos desde la perspectiva de cliente, el costo en alcance de negocio, el cumplimiento de las definiciones de arquitectura más allá del análisis estático, y cualquier lectura con promedio o dispersión, porque hay una persona por rol.

