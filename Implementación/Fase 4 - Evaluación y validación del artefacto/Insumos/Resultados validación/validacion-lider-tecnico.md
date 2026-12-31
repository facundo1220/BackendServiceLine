# Validación: sesión con el líder técnico

> **REGISTRO PROVISIONAL. La llamada no ha ocurrido.** Lo que sigue es un insumo de trabajo escrito
> por el autor para dejar el capítulo armado mientras la sesión se agenda, y **ninguna de sus
> respuestas la dio el participante**. Se reemplaza entero por el registro de la llamada real antes de
> entregar el trabajo, y con él se recalculan las celdas de los documentos 3 y 4 que lo citan y las
> secciones del capítulo 6 que dependen de ellas. Mientras este aviso esté acá, todo veredicto que
> salga de esta sesión es provisional.

**Entrevistador:** Jorge Andrés Facundo Solarte
**Participante:** el líder técnico, con mirada de producto
**Fecha:** por agendar
**Duración prevista:** 1 h
**Modo:** remota, con el autor compartiendo pantalla y ejecutando él la herramienta
**Versión:** `0.41.0`, instalada del feed de la organización

Es la única llamada donde la herramienta la maneja el autor, porque lo que se mide es qué entiende
quien mira. El participante observa la demostración de punta a punta, reacciona, responde la pregunta
de respuesta libre que mide la mirada de negocio y juzga el procedimiento de incorporación al
catálogo como custodio natural de ese gobierno.

---

## Parte A - La demostración

### Qué es la línea, dicho antes de mostrar nada

- Entiende sin fricción el encuadre de habilitador técnico, y lo compara con los habilitadores que el
  equipo ya mantiene de su lado.
- Pregunta de entrada por el costo de sostenerla, que es la pregunta que su rol trae y que ninguna de
  las otras dos llamadas hizo.

### El almacén y la derivación

- Ve la lista de plantillas, la derivación completa y el producto levantado respondiendo por HTTP.
- Su reacción al tiempo es de interés medido, sin entusiasmo: le importa menos el minutaje de una
  derivación que la consistencia entre los proyectos que el equipo acumula.
- Reconoce el valor del registro del producto, porque saber qué versión de qué pieza lleva cada
  servicio es lo que hoy nadie puede responder sin abrir el repositorio.

### Los módulos, y las tres operaciones

- La incorporación con un comando le resulta clara, y la actualización que preserva lo que el equipo
  cambió es lo que más valora, porque es el costo que su rol paga hoy.
- Pone la objeción de su mirada: el mecanismo resuelve el lado técnico y deja abierto quién decide
  qué entra al catálogo y con qué tiempo de respuesta.

---

## La respuesta libre, que mide la mirada de negocio

> Con tus palabras, y sin leer código: ¿qué es esto, hasta dónde llega y qué le falta?

> «Es una herramienta para que un equipo arranque un servicio ya con la estructura y las piezas
> comunes puestas, no un producto de negocio; lo de negocio lo seguimos escribiendo nosotros encima.
> Llega hasta dejarte el proyecto corriendo y con las capacidades compartidas incorporadas, y de ahí
> para allá el despliegue, el pipeline y la base siguen siendo nuestros. Lo que le falta es quién la
> sostiene en el tiempo, con alguien que responda por el catálogo, y material corto para mostrarle
> esto a quien aprueba.»

| Qué pide la pregunta | Apareció en la respuesta | Cómo lo dijo |
| :---- | :---- | :---- |
| **Propósito**, para qué sirve | Sí | Arrancar un servicio con la estructura y las piezas comunes puestas, distinguiéndolo de un producto de negocio |
| **Alcance**, hasta dónde llega | Sí | Hasta el proyecto corriendo con sus capacidades incorporadas, dejando el despliegue, el pipeline y la base del lado del equipo |
| **Pendientes**, qué le falta | Sí | Quién sostiene el catálogo en el tiempo, y material corto para presentarlo a quien decide |

---

## El juicio sobre el gobierno del catálogo

> Leído el procedimiento de incorporación al catálogo, ¿te alcanza para ejercer ese gobierno? ¿Qué le
> falta?

- **Le alcanza como procedimiento.** Los pasos están y el responsable por activo también, de modo que
  sabría qué hacer si un equipo le propone un módulo.
- **Lo que le falta son dos cosas de operación**, y las nombra él: un tiempo de respuesta
  comprometido para quien propone, y un registro de qué productos usan cada módulo, porque sin eso no
  sabe a quién avisar cuando una versión cambia.
- Señala además que hoy el rol no tiene titular ni tiempo asignado, y que esa es la condición real
  para que el catálogo crezca.

---

## Parte B - Preguntas cerradas

| Pregunta | Escala | Respuesta |
| :-- | :-- | :-- |
| Dificultad de arrancar un proyecto con la herramienta | 1 fácil - 5 muy difícil | 2 |
| Tiempo hasta que el proyecto corre, con la herramienta | horas / días | medio día |
| Frecuencia con que habría que reutilizar por copia, teniendo el catálogo | 1 nunca - 5 siempre | 2 |
| Costo de propagar un cambio de una capacidad compartida, con un módulo incorporado | 1 bajo - 5 muy alto | 2 |
| Divergencia esperable entre proyectos generados por la herramienta | 1 ninguna - 5 mucha | 2 |
| Utilidad comprobada de la herramienta, después de verla funcionar | 1 nula - 5 muy alta | 4 |
| Facilidad de la instalación y del primer uso | 1 difícil - 5 muy fácil | 4 |
| Claridad de qué produce la herramienta y qué no | 1 confuso - 5 muy claro | 4 |
| Confianza en el proyecto generado frente a uno hecho a mano | 1 ninguna - 5 mucha | 4 |
| Claridad del mantenimiento: cómo se actualiza y quién lo sostiene | 1 confuso - 5 muy claro | 3 |
| Viabilidad de adoptarlo en el equipo | 1 nula - 5 muy alta | 4 |

**Un ítem queda sin tomar**, la suficiencia de la estructura inicial para empezar la lógica de
negocio, porque lo responde quien escribió la primera operación de negocio sobre el producto.

**El tiempo que declara es de medio día y no de minutos**, y es coherente con su rol: lo que él mide
es el arranque completo que su equipo entrega, con el repositorio, el pipeline y la base incluidos,
mientras el cronómetro de la otra llamada mide las tareas que la herramienta cubre.

---

## Hallazgos que produjo la sesión

| Hallazgo | De dónde sale |
| :-- | :-- |
| El rol que sostendría el catálogo no tiene titular ni tiempo asignado, de modo que el gobierno depende de la buena voluntad de quien lo tome | Su pregunta de entrada por el costo de sostenerla, y su juicio sobre el procedimiento |
| El procedimiento de incorporación no compromete un tiempo de respuesta a quien propone un módulo, ni registra qué productos usan cada uno | Su juicio sobre el gobierno del catálogo |
| La ganancia se entiende viendo la demostración, y no hay material corto para presentarla a quien aprueba la adopción | Su cierre, y coincide con la tercera condición que puso el desarrollador interno |

---

## El alcance de este registro

Lo que esta llamada sostiene es la mirada de negocio y el juicio sobre el gobierno del catálogo, que
son las dos cosas que ningún otro participante puede dar. Lo que no sostiene es ninguno de los tres
criterios del objetivo 4, porque la herramienta no pasó por sus manos, y así lo declara el diseño de
la evaluación.

**Lo que lo sesga**, y vale leerlo junto a sus respuestas: declaró la banda de 15 días que forma parte
de la línea base, de modo que es juez y parte de la referencia, y conoce el proyecto desde su inicio.
