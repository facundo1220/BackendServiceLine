# Guion de validación con el evaluador externo

Sesión a solas con el autor, con la herramienta en sus manos. Es la segunda vez que el mismo evaluador mira la línea —escribió la revisión de octubre sobre la versión `0.2.1`, cuando había una sola plantilla y el gestor de módulos todavía no existía—, y eso es lo que convierte aquella revisión en un antes comparable. Su lectura es la de un par técnico de otro entorno regulado, así que lo que sostiene es la transferibilidad: si el artefacto se sostiene con otro stack y otras convenciones. **Esta hoja refleja la conducción de la sesión del 2026-12-17**, de 1 h 13 min.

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

**Parte D - La rúbrica de los nueve criterios**

Los criterios que él mismo escribió el 2026-10-28, respondidos de nuevo con su propia escala —cumple o falla, con una línea de por qué— **en escrito y sobre el producto que derivó en la sesión**, que quedó en su máquina. El noveno lo responde el líder técnico en su propia sesión, porque pide un rol no técnico.

| # | Área | Criterio verificable |
| :-- | :---- | :---- |
| 1 | CLI | Dado `aggregateName=bolsillo`, el error indica PascalCase, muestra un ejemplo válido y muestra el valor recibido |
| 2 | Bootstrap | El resultado informa que es técnico y lista operaciones implementadas y placeholder |
| 3 | Eventos | Cada evento documenta productor, payload, consumidores y si la publicación es solo in-process |
| 4 | Persistencia | El README y el startup log indican el adapter y si los datos sobreviven al reinicio |
| 5 | API | Se puede iniciar el servicio, entender una ruta, enviar un request válido y observar una respuesta |
| 6 | Observabilidad | Cada request registra método, ruta, status, duración y request ID |
| 7 | Health | `/health` y `/ready` distinguen proceso vivo de dependencias disponibles |
| 8 | Testing | Cada endpoint generado tiene al menos un smoke test HTTP |
| 9 | Negocio | Un líder no técnico puede explicar propósito, alcance y pendientes sin leer el código |

Y el décimo enunciado de su informe, que no es un criterio de área: que el usuario entiende en menos de cinco minutos qué generó la herramienta.
