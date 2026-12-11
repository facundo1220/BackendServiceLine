# Guion de validación con el evaluador externo

Sesión de una hora, a solas con el autor. Usa la herramienta durante la llamada y vuelve a aplicar la rúbrica de nueve criterios que él mismo escribió el 2026-10-28, sobre la versión que el feed sirve hoy. Es la segunda aplicación por la misma persona, y eso es lo que convierte la primera en un antes comparable. Su lectura es la de un par técnico de otro entorno regulado, así que lo que sostiene es la transferibilidad: si el artefacto se sostiene con otro stack y otras convenciones.

**Introduccion**

Escribiste la revisión de octubre sobre la versión `0.2.1`, cuando la línea tenía una sola plantilla y el gestor de módulos todavía no existía. Esos nueve criterios gobernaron el trabajo de dos meses y hoy te pido que los vuelvas a responder sobre lo que el feed sirve, usándola vos. Antes de empezar, dos cosas que cambiaron de nombre: el paquete de la plantilla se llama ahora `@bsl/nestjs-hexagonal-api`, y lo que deriva es lo mismo; y los comandos se agruparon en `bsl new`, `bsl templates list|show` y `bsl modules list|add|update|remove`, con los nombres anteriores vivos como alias. Registro la sesión, y en el documento final apareces por tu rol y nunca por tu nombre. Si algún criterio que el seguimiento declara cumplido lo marcás como falla, el dato que vale es el tuyo.

**Parte A - Preguntas abiertas, antes de volver a la herramienta**

- ¿Qué recordás de lo que te frenó en octubre, antes de que te muestre qué cambió?
- De los nueve criterios que escribiste, ¿cuál te importaba más y por qué?
- En tu entorno, ¿cómo se arranca hoy un servicio nuevo y cuánto toma?
- ¿Qué de esta línea no se podría trasladar a tu stack?

**Parte B - La herramienta en sus manos**

La ejecuta él. No se cronometra: lo que se anota es su juicio y dónde se traba.

- Instalar la herramienta desde el feed y ver qué plantillas hay.
- Derivar un proyecto con la plantilla hexagonal, respondiendo él las preguntas.
- Levantar el proyecto y recorrer su superficie: sondas, documento OpenAPI y página de documentación.
- Enviar un request válido a una ruta y leer la respuesta.
- Incorporar el módulo de persistencia del catálogo, reiniciar y comprobar que el dato sigue ahí.
- Quitar el módulo y ver qué queda en el producto.

- ¿Esto responde a lo que pediste en octubre, o responde a otra cosa?
- ¿Qué tuviste que buscar, y dónde lo buscaste?
- ¿Qué harías distinto si esto fuera tu línea?
- ¿Qué de lo que ves te parece exceso de la línea sobre un equipo?

**Parte C - Transferibilidad**

- ¿Un producto derivado pasaría las puertas de tu organización sin adaptarlo antes?
- ¿Qué pieza de esta línea adoptarías tal cual, y cuál reescribirías?
- Lo que la línea da por supuesto del entorno —el registro de paquetes privado, el analizador estático, el colector de telemetría—, ¿existe igual en tu contexto?
- ¿A qué tipo de equipo le serviría esto, y a cuál le estorbaría?

**Parte D - Preguntas cerradas**

Las seis primeras son las de agosto, con la misma escala. Las dos últimas de ese grupo no tienen antes suyo, así que se reportan sin comparación.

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

**Parte E - La rúbrica de los nueve criterios, respondida de nuevo**

Con la escala con que los escribió: cumple o falla, cada uno con una línea de por qué. El octavo lo responde contra el producto que acaba de derivar, y el noveno lo responde el líder técnico en su propia sesión, porque pide un rol no técnico.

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

Y el décimo enunciado de su informe, que no es un criterio de área: que el usuario entiende en menos de cinco minutos qué generó la herramienta. Se responde con el tiempo que él tardó en decirlo.

**Parte F - Lo que responde en escrito después de la sesión**

Se entrega al cerrar la llamada y se completa aparte.

- ¿Qué te sirvió y qué no?
- ¿Qué le falta para que lo adoptes?
- Si solo pudieras pedir un cambio, ¿cuál sería?
- ¿Cómo percibís la herramienta hoy, comparada con la que revisaste en octubre?
