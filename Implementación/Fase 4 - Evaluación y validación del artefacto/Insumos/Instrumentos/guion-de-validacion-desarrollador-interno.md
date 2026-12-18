# Guion de validación con el desarrollador interno

Sesión a solas con el autor, con la misma forma que las entrevistas de agosto de 2026: la herramienta en sus manos, preguntas abiertas alrededor de lo que va haciendo y un conjunto reducido de preguntas cerradas al cierre. Las cerradas repiten las de agosto, así que esa respuesta es el antes y la de esta sesión el después. Es la sesión que mide los tres criterios del objetivo 4, y la única donde el participante teclea. **Esta hoja refleja la conducción de la sesión del 2026-12-10**, de 1 h 11 min.

**Introduccion**

Hablamos en agosto sobre cómo se arranca un proyecto hoy. La herramienta ya existe y está publicada en el feed de la organización, y lo que necesito es que la uses tú y me digas qué sirve y qué no. Lo que se evalúa es la herramienta, no tu desempeño: si te trabas o algo no se entiende, eso es justo lo que necesito anotar. Es un habilitador técnico, genera la estructura de un servicio y no la lógica de negocio. Registro la sesión, y en el documento final apareces por tu rol y nunca por tu nombre.

**Parte A - La metodología de la sesión**

Uso intuitivo y acompañado: el participante ejecuta cada paso en su propia máquina y va diciendo en voz alta qué entiende y qué no; el autor conduce, responde lo que le pregunten, explica el fundamento cuando hace falta, cronometra y anota dónde se traba. Lo que la sesión busca es el primer contacto real de alguien del contexto, de modo que lo que descubre lo descubre usándola.

El recorrido que la sesión sigue:

- Instalar la herramienta desde el feed de la organización y comprobar qué versión quedó.
- Leer la ayuda y el inventario de activos, para ver qué ofrece la organización.
- Derivar un proyecto con la plantilla hexagonal, respondiendo él cada pregunta del recorrido.
- Recorrer el código generado y decir qué es cada pieza, antes de que el autor la explique.
- Levantar el proyecto y comprobar que responde: sondas, documento OpenAPI y la página de documentación.
- Ejercer una operación de negocio de punta a punta contra el servidor, creando y consultando.
- Incorporar capacidades reutilizables del catálogo en vivo y revisar qué escribió cada una.
- Leer el estado del producto, con sus módulos, su forma y sus versiones.

**Parte B - Preguntas abiertas**

Las que la sesión recorrió, en el orden en que ocurrieron. Las primeras cuatro antes de tocar la herramienta y las demás sobre lo que acaba de hacer.

- ¿Cómo sentiste la instalación? ¿Tiene alguna complejidad o es sencilla?
- ¿Arrancaste algún proyecto nuevo en estos meses? ¿Cuánto te tomó dejarlo listo para empezar a desarrollar?
- ¿Tuviste que incorporar a ese proyecto algo que otro ya tenía? ¿Cómo lo resolviste?
- ¿Qué cambió desde la última vez que hablamos? ¿Se ha hecho algo para mejorar ese arranque?
- ¿Fue el resultado que esperabas?
- ¿Qué sería necesario para que se adopte una herramienta como esta en tu equipo?
- ¿Podría adaptarse a la estructura y al conocimiento que el equipo maneja hoy?
- Si solo pudieras pedir un cambio, ¿cuál sería? ¿Qué lo haría más amigable para alguien nuevo?

**Parte C - Preguntas cerradas**

Se envían por chat al cerrar la sesión y se responden aparte.

- Dificultad de arrancar un proyecto con la herramienta. 1 fácil - 5 muy difícil
- Tiempo hasta que el proyecto corre, con la herramienta. horas / días
- Costo de propagar un cambio de una capacidad compartida, con un módulo incorporado. 1 bajo - 5 muy alto
- Utilidad comprobada de la herramienta, después de usarla. 1 nula - 5 muy alta
- Claridad de qué produce la herramienta y qué no. 1 confuso - 5 muy claro
- Facilidad de la instalación y del primer uso. 1 difícil - 5 muy fácil
- Confianza en el proyecto generado frente a uno hecho a mano. 1 ninguna - 5 mucha
- Claridad del mantenimiento: cómo se actualiza y quién lo sostiene. 1 confuso - 5 muy claro
- Viabilidad de adoptarlo en el equipo. 1 inviable - 5 muy viable
