# Guion de validación con el desarrollador interno

Sesión de noventa minutos, a solas con el autor y con la misma forma que las entrevistas de agosto de 2026: preguntas abiertas, la herramienta en sus manos y un conjunto reducido de preguntas cerradas al cierre. Las cerradas son las de agosto, así que esa respuesta es el antes y la de esta sesión el después. Es la sesión que mide los tres criterios del objetivo 4, y la única donde el participante teclea.

**Introduccion**

Hablamos en agosto sobre cómo se arranca un proyecto hoy. La herramienta ya existe y está publicada en el feed de la organización, y lo que necesito es que la uses tú y me digas qué sirve y qué no. Lo que se evalúa es la herramienta, no tu desempeño: si te trabas o algo no se entiende, eso es justo lo que necesito anotar. Es un habilitador técnico, genera la estructura de un servicio y no la lógica de negocio. Registro la sesión, y en el documento final apareces por tu rol y nunca por tu nombre.

**Parte A - Preguntas abiertas**

- ¿Arrancaste o viste arrancar algún proyecto backend nuevo en estos meses? ¿Cómo fue, paso a paso?
- Hoy, desde que se decide crear el servicio hasta que corre y queda desplegable en la rama principal, ¿cuánto toma?
- ¿Qué parte de ese arranque se lleva más tiempo?
- ¿Tuviste que incorporar a un proyecto en curso algo que otro ya tenía? ¿Cómo lo resolviste?
- ¿Qué cambió, si cambió algo, desde la última vez que hablamos?

**Parte B - La herramienta en sus manos**

Lo ejecuta él. Se cronometra cada tarea y se anota dónde se trabó.

- Instalar la herramienta desde el feed y ver qué plantillas hay.
- Derivar un proyecto con la plantilla hexagonal, respondiendo él las preguntas.
- Levantar el proyecto y comprobar que responde: sondas, documento OpenAPI y página de documentación.
- Incorporar el módulo de persistencia del catálogo.
- Reiniciar y comprobar que el dato sigue ahí.
- Elegir una capacidad que le tocaría construir de verdad y empezar su primera operación de negocio.

- ¿Tuviste que editar algún archivo a mano?
- ¿Fue el resultado que esperabas?
- ¿Qué diste por supuesto que estaría hecho y no estaba?
- ¿Qué tuviste que buscar, qué copiaste de otra parte y qué no supiste resolver?
- ¿Qué te sirvió y qué no?
- ¿Qué le falta para que lo adoptes?
- Si solo pudieras pedir un cambio, ¿cuál sería?

**Parte C - Preguntas cerradas**

- Dificultad de arrancar un proyecto con la herramienta. 1 fácil - 5 muy difícil
- Tiempo hasta que el proyecto corre, con la herramienta. horas / días
- Frecuencia con que habría que reutilizar por copia, teniendo el catálogo. 1 nunca - 5 siempre
- Costo de propagar un cambio de una capacidad compartida, con un módulo incorporado. 1 bajo - 5 muy alto
- Divergencia esperable entre proyectos generados por la herramienta. 1 ninguna - 5 mucha
- Utilidad comprobada de la herramienta, después de usarla. 1 nula - 5 muy alta
- Claridad de qué produce la herramienta y qué no. 1 confuso - 5 muy claro
- Facilidad de la instalación y del primer uso. 1 difícil - 5 muy fácil
- Confianza en el proyecto generado frente a uno hecho a mano. 1 ninguna - 5 mucha
- Suficiencia del andamio para empezar a escribir la lógica de negocio. 1 insuficiente - 5 suficiente
- Claridad del mantenimiento: cómo se actualiza y quién lo sostiene. 1 confuso - 5 muy claro
- Viabilidad de adoptarlo en el equipo. 1 inviable - 5 muy viable

**Parte D - Lo que reporta después de la sesión**

- Pasar el producto generado por el analizador estático de la organización, sin adaptarlo antes, y decir si pasó y qué reportó.
- Estimar las seis tareas que la herramienta no cubre: crear el repositorio y sus permisos, definir la integración continua, configurar el despliegue, crear la base de datos, enganchar las revisiones previas al push y resolver autenticación.
