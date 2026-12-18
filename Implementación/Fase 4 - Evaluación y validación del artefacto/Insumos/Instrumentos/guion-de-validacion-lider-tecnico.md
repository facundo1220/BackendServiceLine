# Guion de validación con el líder técnico

Sesión de una hora, a solas con el autor. La herramienta la maneja el autor y lo que se mide es qué entiende quien mira: el propósito, el alcance y los pendientes, dichos con las palabras de quien no leyó una línea de código. Es la única sesión cuya evidencia principal es una respuesta textual, y la única que evalúa la adoptabilidad y el gobierno del catálogo, que es la función que este rol tiene naturalmente y que hoy no tiene titular.

**Introduccion**

Hablamos en agosto sobre cómo se arrancan los proyectos y sobre qué tanto divergen entre sí. La herramienta ya existe, está publicada en el feed de la organización y hoy te la voy a mostrar funcionando de punta a punta. No la vas a usar vos: lo que necesito es tu lectura desde producto, si esto sirve al equipo y si se puede sostener en el tiempo. Es un habilitador técnico, genera la estructura de un servicio y no la lógica de negocio. Registro la sesión, y en el documento final apareces por tu rol y nunca por tu nombre. Si algo no querés que quede registrado, lo decís y no queda.

**Parte A - Preguntas abiertas, antes de ver la herramienta**

Se preguntan primero para que la demostración no sea la que instale el vocabulario.

- ¿Cuántos servicios backend nuevos arrancó el equipo en estos meses, y quién los arrancó?
- Mirando el conjunto de productos del equipo, ¿qué tanto se parecen entre sí y dónde se separan?
- Cuando una capacidad compartida cambia, ¿cómo llega ese cambio a los proyectos que ya existen?
- ¿Qué pasó desde la última vez que hablamos, si pasó algo?
- ¿Qué tendría que resolver una herramienta así para que valga la pena pedirle al equipo que la adopte?

**Parte B - La demostración, y qué se anota mientras mira**

La corre el autor, en este orden: instalación, la lista de plantillas para que vea que el almacén es plural, derivación de un proyecto con la plantilla hexagonal, lo que queda escrito, cómo se incorpora un módulo, cómo se actualiza y cómo se quita.

Lo que se anota de él, no de la herramienta:

- En qué paso pregunta, y qué pregunta.
- Qué palabra usa él para nombrar lo que ve, y si coincide con la que usa la línea.
- Qué parte da por entendida sin que se la expliquen.
- Dónde dice que eso no le sirve, o que le serviría de otra forma.
- Qué pide que la herramienta haga y hoy no hace.

Preguntas de reacción, al cierre de cada tramo:

- ¿Qué acabo de generar, con tus palabras?
- ¿Eso se parece a lo que tu equipo entrega hoy?
- Si un desarrollador tuyo arranca así, ¿qué cambia para vos?

**Parte C - Adopción y gobierno del catálogo**

Es la conversación que solo este rol puede sostener, porque es quien tiene visión horizontal sobre el conjunto de productos.

- ¿La estandarización que esto propone es la que el equipo necesita, o es otra?
- ¿Qué resistencia esperarías al pedir que un proyecto nuevo nazca de acá?
- Alguien tiene que decidir qué entra al catálogo, con qué versión y quién responde por cada módulo. ¿Quién debería ser, y con qué proceso?
- ¿El procedimiento de incorporación al catálogo te alcanza para ejercer ese gobierno, o te falta algo para poder decidir?
- Si el equipo adopta esto, ¿qué dejaría de hacer?
- ¿Qué tendría que pasar para que lo dejaran de usar a los seis meses?

**Parte D - Preguntas cerradas**

Las cuatro primeras son las de agosto, con la misma escala, así que esa respuesta es el antes y la de esta sesión el después.

- Frecuencia con que habría que reutilizar por copia, teniendo el catálogo. 1 nunca - 5 siempre
- Costo de propagar un cambio de una capacidad compartida, con un módulo incorporado. 1 bajo - 5 muy alto
- Divergencia esperable entre proyectos generados por la herramienta. 1 ninguna - 5 mucha
- Utilidad comprobada de la herramienta, después de verla funcionar. 1 nula - 5 muy alta
- Claridad de qué produce la herramienta y qué no. 1 confuso - 5 muy claro
- Confianza en el proyecto generado frente a uno hecho a mano. 1 ninguna - 5 mucha
- Claridad del mantenimiento: cómo se actualiza y quién lo sostiene. 1 confuso - 5 muy claro
- Viabilidad de adoptarlo en el equipo. 1 inviable - 5 muy viable

**Parte E - Lo que responde en escrito después de la sesión**

Se entrega al cerrar la llamada y se completa aparte, para que la conversación no condicione la respuesta.

- ¿Qué te sirvió y qué no?
- ¿Qué le falta para que lo adoptes?
- Si solo pudieras pedir un cambio, ¿cuál sería?

Y la pregunta cuya respuesta **es** la medición de la mirada de negocio, que es lo que el informe externo señaló como el problema principal del artefacto. Se transcribe textual y no se parafrasea, y se evalúa contra las tres cosas que nombra, declarando cuáles aparecen.

> Con tus palabras, y sin leer código: ¿qué es esto, hasta dónde llega y qué le falta?
