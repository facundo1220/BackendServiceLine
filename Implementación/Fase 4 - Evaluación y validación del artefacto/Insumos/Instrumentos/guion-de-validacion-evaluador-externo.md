# Guion de validación con el desarrollador externo

Sesión a solas con el autor, con la herramienta en sus manos. Es la primera vez que la usa, y su lectura es la de un par técnico de otro entorno regulado, así que lo que sostiene es la transferibilidad: si el artefacto se sostiene con otro stack y otras convenciones. **Esta hoja refleja la conducción de la sesión del 2026-12-17**, de 1 h 13 min.

**Introduccion**

Lo que te pido es que la instales, la uses vos y me digas qué sirve y qué no, con la mirada de alguien que viene de afuera. Lo que se evalúa es la herramienta: si algo no se entiende o te traba, eso es justo lo que necesito anotar. Es un habilitador técnico, genera la estructura de un servicio y no la lógica de negocio. Registro la sesión, y en el documento final apareces por tu rol y nunca por tu nombre. Si algo que el seguimiento declara resuelto a vos no te lo parece, el dato que vale es el tuyo.

**Parte A - La metodología de la sesión**

Uso intuitivo y acompañado, sin cronómetro: el participante ejecuta cada paso en su propia máquina y va diciendo en voz alta qué observa, qué le gusta y qué cambiaría; el autor conduce, explica el fundamento cada vez que se lo preguntan y anota el juicio y dónde se detiene. Lo que la sesión busca es el juicio de un par sobre lo que ve, de modo que las observaciones se recogen a medida que aparecen y no al final.

El recorrido que la sesión sigue:

- Instalar la herramienta desde el feed de la organización, con el acceso al registro privado resuelto por él.
- Leer la ayuda y el almacén de plantillas, y decidir con qué plantilla derivar.
- Derivar un proyecto con la plantilla hexagonal, respondiendo él cada pregunta del recorrido.
- Correr los pasos que el reporte imprime y levantar el proyecto.
- Recorrer la superficie del producto: sondas, documento OpenAPI y página de documentación.
- Leer lo que quedó escrito: el README, la estructura por subdominio y por capa, y la configuración.
- Incorporar y retirar las capacidades reutilizables del catálogo, revisando el cambio archivo por archivo.
- Leer el estado del producto, con sus módulos, su forma y sus versiones.

**Parte B - Preguntas abiertas**

Las que la sesión recorrió. La primera abre la llamada y las demás se preguntan sobre lo que acaba de hacer, a medida que avanza.

- ¿Cómo fue el proceso de instalación? ¿Qué generó fricción y qué no?
- De lo que estás viendo, ¿qué te sirve y qué cambiarías?
- ¿Qué mejorarías de la superficie de comandos y del recorrido de preguntas?
- Lo que quedó escrito en el producto, ¿se entiende sin que yo lo explique?
- ¿Qué harías distinto si esto fuera tu línea, y qué adoptarías tal cual?
- Lo que la línea da por supuesto del entorno —el registro de paquetes privado—, ¿existe igual en tu contexto?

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

**Parte D - Lo que responde en escrito después de la sesión**

Se entrega al cerrar la llamada y se completa aparte.

- ¿Qué te sirvió y qué no?
- ¿Qué le falta para que lo adoptes?
- Si solo pudieras pedir un cambio, ¿cuál sería?
- ¿Un producto derivado pasaría las puertas de tu organización sin adaptarlo antes?
