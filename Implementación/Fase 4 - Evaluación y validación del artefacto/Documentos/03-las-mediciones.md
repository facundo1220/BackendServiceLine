# Las mediciones

Los tres criterios del objetivo específico 4 medidos contra su referencia —el tiempo de generación, la correcta incorporación de un módulo y el inicio de implementación de lógica de negocio— y la segunda aplicación de la rúbrica externa sobre la versión publicada.

Lo marcado *(pendiente)* se completa con el insumo de las llamadas. **Todo lo demás —la referencia, la regla de comparación, el procedimiento, qué cuenta como correcto y los límites— está decidido antes de medir y no se cambia después de ver el resultado.**

**El estado de las tres llamadas.** La primera ocurrió el **2026-12-10**: la del desarrollador interno, `PE-03`,
con la herramienta en sus manos. Su registro completo vive en
`Insumos/Resultados validación/validacion-desarrollador-interno.md`, y es la fuente de toda celda que esta
versión del documento llena. Lo que sigue esperando insumo es la llamada del desarrollador externo, que trae la
rúbrica de nueve criterios, y la del líder técnico, que trae el noveno criterio y el juicio sobre el gobierno del
catálogo. Cada medición declara en su primera línea con qué llamada se midió.

**La participación del desarrollador interno está cerrada, y esa sesión es todo su insumo.** Fue una sola, de
1 h 11 min, y lo que quedó registrado en ella es la evidencia completa que `PE-03` aporta a esta fase: lo que no
se ejerció ahí queda como **límite declarado de la medición** y no como celda a la espera. Los tres criterios
del objetivo 4 se juzgan con eso, cada uno diciendo sobre qué se pronuncia y sobre qué no alcanza. **El diseño
del doc 2 no se reescribe por este hecho:** se decidió antes de medir, y lo que se ajusta es lo que la medición
puede afirmar.

---

## 1. Criterio 1 · El arranque

### 1.1 La referencia

| Qué | Valor |
| :---- | :---- |
| Banda del contexto estudiado | **8 a 15 días** |
| Equivalente en horas-persona | **52 a 98**, con los supuestos S-1, S-2 y S-3 del doc 1 |
| Piso si «días» eran calendario | 37 a 70 horas-persona |
| Contraste externo | 2 semanas, reportado aparte y nunca sumado |
| Naturaleza | Autoreporte de dos informantes, previo al artefacto. n=2, sin corroboración publicable |
| Inicio y fin | La decisión de construir; el proyecto corre en local y queda desplegable en la rama principal |

### 1.2 Qué se ejerció, y cómo

| Qué | Valor |
| :---- | :---- |
| Versión de la herramienta que servía el feed ese día | **`0.39.0`**, publicada durante la sesión para que la herramienta corriera en Windows. El primer tramo de la sesión corrió sobre **`0.38.0`** |
| Versión de la plantilla | **`0.26.0`** de `nestjs-hexagonal-api`, con `@bsl/contracts` `0.3.0`, `@bsl/persistence` `0.7.0`, `@bsl/observability` `0.5.0` y el catálogo en `0.8.0` |
| Instalada desde | El **feed de la organización**, con la versión fijada en el comando de instalación |
| Quién ejecutó | `PE-03`. El autor condujo, resolvió dudas y cronometró |
| Entorno | El equipo del participante, **dentro de la organización y sobre Windows** |
| Fecha de la medición | **2026-12-10**, de las 20:34 a las 22:23, en tres grabaciones que suman 1 h 11 min |

**Cuál de las tres formas ocurrió.** El diseño admite tres y valen distinto, así que se declara acá, en la
primera línea de la medición y no al final: `PE-03` ejecuta observado en su propia llamada, que es la forma
prevista; `PE-03` ejecuta por su cuenta con la hoja de pasos, que pierde la observación de dónde se trabó; o el
autor ejecuta y `PE-03` valida y estima, que es la más débil porque mide el artefacto en manos de quien lo
construyó.

**Forma que ocurrió:** la **primera**, que es la prevista. `PE-03` ejecutó cada paso en su propia máquina,
observado, y el autor conduciendo. El dato de dónde se trabó existe porque la sesión tuvo esa forma.

### 1.3 El cronómetro, paso por paso

La sesión derivó **dos veces**, y las dos se reportan porque miden cosas distintas: la primera pasada incluye
aprender el vocabulario del estándar mientras se responde, y la segunda es el mismo recorrido ya conocido. La
segunda es la que vale como tiempo de la tarea; la primera es el costo de la primera vez.

| # | Paso | Minutos | Observación |
| :-- | :---- | :--: | :---- |
| 1 | Instalar la herramienta desde el feed | **8** | La instalación la había hecho antes de la grabación y quedó sin cronometrar. Los ocho minutos son la corrección que hizo falta: la instalación por defecto trajo la `0.22` estando publicada la `0.38`, así que fijó la versión en el comando, y subió Node de la 22 a la 24 |
| 2 | Derivar el proyecto respondiendo las preguntas | **14** la primera vez · **2,5** la segunda | La primera pasada lleva dentro la explicación del estándar y del vocabulario del agregado, pedida por él. En la segunda corrigió una respuesta dentro de la misma pregunta, sin perder las anteriores |
| 3 | Levantar el proyecto y verlo responder: sondas, documento OpenAPI y página de documentación | **5,5** hasta responder · **8,5** hasta comprobado | Desde la primera tecla de la segunda derivación: a los 5,5 min el producto arrancó con cero errores, y a los 8,5 había abierto la sonda de salud y el documento OpenAPI, y ejecutado la creación y la consulta del agregado contra el servidor |
| 4 | Correr la verificación propia del producto | **Sin medir** | La sesión cerró el tramo con las manos con el producto arrancado y respondiendo. El script de verificación del producto queda sin cronometrar, y es un límite de esta medición: lo que sí consta es que el arranque imprimió cero errores y que el producto sirvió sus rutas |
| | **Total de lo cubierto por la herramienta** | **≈ 15** | Los 8 de la instalación corregida más los 8,5 de derivar, levantar y comprobar. Coincide con el valor que él declaró en el ítem C2 del instrumento: **15 minutos** |

**Veintinueve minutos que no entran al cronómetro, y por qué.** Entre la segunda y la tercera grabación hay
veintinueve minutos en los que `bsl new` se detuvo dos veces en Windows, se publicó la `0.39.0` con la
corrección y el participante la instaló. Ese tiempo es el costo de un defecto, no el de la tarea: se declara
acá, se reporta como hallazgo, y el cronómetro de la tabla mide el camino con la versión corregida.

### 1.4 Las tres cubetas

El fin declarado es más ancho que el alcance de la herramienta, así que el total se reparte. Es lo que vuelve
honesta la comparación.

| Cubeta | Tareas | Cómo se obtiene su costo | Resultado |
| :---- | :--: | :---- | :---- |
| **Cubierta** por la herramienta | 23 | El cronómetro de la §1.3 | **≈ 15 minutos** |
| **Parcialmente cubierta** | 2 | El cronómetro de la incorporación del módulo, en la §2, más lo que quede manual | **≈ 2,5 minutos** de las dos incorporaciones, con lo que queda manual de C6 en la §2.3 |
| **Fuera del alcance** | 6 | Estimación de `PE-03`, que es quien las hace hoy: crear el repositorio y sus permisos, definir la integración continua, configurar el despliegue, crear la base de datos, enganchar las revisiones previas al push y resolver autenticación | **Sin estimación propia.** Lo que la sesión dejó es su descripción del arranque completo —*«alrededor de una semana»*, con las definiciones de arquitectura, la creación del repositorio y la copia de estructuras dentro— y la constancia de que las seis siguen enteras |
| | **31** | | |

**Lo que la cubeta sin estimar cuesta a la comparación.** La tercera cubeta se queda sin número propio, así que
el total no se reparte y la lectura 2 de la §1.5 se reporta sin cifra. La comparación del criterio 1 vale
entonces **sobre las 23 tareas cubiertas**, que es exactamente el subconjunto que la regla de las tres cubetas
existe para acotar.

### 1.5 La comparación

Dos lecturas, y las dos se reportan. La primera responde al criterio del objetivo 4; la segunda evita que
alguien lea un ahorro que no existe.

**Lectura 1 — sobre lo cubierto.** Lo que la herramienta hace, contra lo que costaba hacerlo a mano:
**unos 15 minutos**, con el producto arrancando y respondiendo por HTTP, contra la porción de la banda de
52-98 horas-persona que corresponde a las 23 tareas cubiertas.

**La porción no se reporta como número, y la razón está en la propia referencia.** El inventario de las 31
tareas cuenta sin ponderar por esfuerzo, que es el primero de sus límites declarados, así que repartir la banda
entre las tres cubetas exigiría un peso por tarea que ninguna fuente del proyecto tiene. Lo que sí hay es el
dato del mismo informante, dado en esta misma sesión y antes de tocar la herramienta: para el proyecto que
arrancó en estos meses, **alrededor de una semana** entre definir la arquitectura y los patrones con el equipo,
crear el repositorio y copiar estructuras de otro proyecto. En agosto había declarado **8 días**. La
comparación que la medición sostiene es de **orden de magnitud sobre el subconjunto cubierto**: minutos donde
antes había días, con el reparto exacto de la semana entre las tres cubetas no disponible.

**Lectura 2 — sobre el total.** El arranque completo con la herramienta, contra el arranque completo sin ella,
incluidas las seis tareas que la herramienta no toca y que siguen costando lo que costaban. **Se reporta sin
cifra**, porque la estimación de esas seis era el único insumo que la habría producido y la participación de
`PE-03` quedó cerrada con la sesión. Lo que el informe puede afirmar del total es su forma: las seis tareas
**siguen enteras**, el participante las nombró como parte de su semana de arranque, y el ahorro medido vive
dentro de esa semana y no la reemplaza.

**Cómo se reporta.** En minutos lo cubierto, en horas-persona el total, y la banda de la línea base al lado.
Sin porcentajes de ahorro sobre el total: el porcentaje sugiere una precisión que un n=2 autoreportado no
tiene.

### 1.6 RNF-03, que se mide acá

Su criterio textual es *«el proyecto generado se analiza con las herramientas de la organización sin adaptación
previa»*. Dos de los participantes tienen acceso a esas herramientas, y por eso el requerimiento dejó de ser
inverificable.

**El diseño lo asignó al reporte posterior de `PE-03`**, que es el participante con acceso a esas herramientas,
y su participación quedó cerrada con la sesión del 2026-12-10. **Esta evaluación no produce esa medición**, y es
el límite más grande que deja la primera llamada, porque es el único requerimiento cuyo criterio textual
dependía de un recurso de la organización.

Lo que la sesión sí estableció, y que es la condición previa del criterio: el producto derivado **se instaló,
arrancó y respondió** por HTTP en un equipo dentro de la organización y sobre Windows, sin que el participante
editara un archivo. Pasarlo por el analizador queda como trabajo futuro del informe, con el producto ya en
manos del equipo.

| Qué | Resultado |
| :---- | :---- |
| Herramienta de análisis que se usó | **Ninguna de la organización.** El producto trae el suyo propio, que la plantilla configura con la regla de dependencia entre capas |
| Corrió sin adaptación previa | **Sin medir** con el analizador de la organización |
| Si hubo que adaptar, qué | **Nada se adaptó**: el participante no editó un archivo del producto, ni para arrancarlo ni para incorporarle los dos módulos |
| Hallazgos que reportó | **Sin medir** |
| **Veredicto de RNF-03** | **Sin evidencia en esta evaluación.** El criterio sigue siendo verificable y queda sin ejercer: su veredicto final lo levanta el documento de trazabilidad al cerrar el proyecto, con lo que haya entonces |

Si hubo que adaptar el proyecto para que el analizador lo aceptara, el criterio **no se cumple**, aunque el
análisis después pase: el criterio es sobre la adaptación, no sobre el resultado.

### 1.7 Lo que esta medición no dice

- **No dice que un proyecto real se arranque en ese tiempo.** Mide las 23 tareas cubiertas en condiciones de
  sesión, sin las interrupciones, las esperas ni las decisiones de negocio de un arranque real.
- **No dice nada sobre la curva de aprendizaje.** Es la primera vez que el participante la usa, y lo hace con
  el autor disponible.
- **No corrige el n=2 de la referencia.** La comparación hereda la debilidad de la línea base, declarada en el
  doc 1 §9.
- **No mide adopción.** Que alguien pueda arrancar rápido una vez no dice que el equipo lo use.
- **Dice lo que una sola sesión dice.** La participación del desarrollador interno fue una, de 1 h 11 min, y es
  todo su insumo: el tiempo de la segunda derivación es la mejor aproximación al uso ya aprendido que esta
  evaluación tiene, y la estimación de cuánto cuesta aprenderla es la del propio participante.

## 2. Criterio 2 · La incorporación y la actualización de un módulo

El criterio nombra la correcta incorporación. Se mide además la **actualización**, que el criterio no nombra
pero los requerimientos sí: que actualizar no destruya lo que el equipo cambió es RF-15 y la razón de ser del gestor.

### 2.1 La referencia: cómo se reutiliza hoy

| Qué | Estado actual, según la Fase 1 |
| :---- | :---- |
| Mecanismo | **Copia de carpetas entre proyectos**, con ajuste de variables de entorno, o reconstrucción tomando otro proyecto como referencia visual (T-04) |
| Alcance | Solo código de aplicación |
| Vínculo con el origen | Ninguno. Nada ata la copia a su fuente |
| Propagación de un cambio | Manual, proyecto por proyecto (T-05) |
| Punto más frágil | El contrato del servicio consumido: cuando cambia la estructura de la respuesta, se desencadenan ajustes en cascada |
| Costo percibido de propagar, 1 a 5 | **4** (`PE-02`) y **5** (`PE-03`) |
| Frecuencia de reutilizar por copia, 1 a 5 | **3** (`PE-02`) y **4** (`PE-03`) |
| Cuántos repositorios toca una propagación | No disponible. Las entrevistas dan el costo percibido, no el conteo |

La comparación es **de mecanismo**, no de minutos: hoy se copia sin vínculo, y la pregunta es si incorporar un
módulo del catálogo resuelve lo mismo de otra manera.

### 2.2 Qué significa «correcta»

Se fija antes de medir, para que no se declare correcta por una impresión favorable. Tres comprobaciones en
ejecución, más una declaración del participante.

| # | Comprobación | Cómo se verifica |
| :-- | :---- | :---- |
| 1 | El producto sigue arrancando después de incorporar el módulo | Se levanta y responde |
| 2 | El producto declara qué módulo tiene y en qué versión | Su registro lo dice, que es el criterio de **RF-12** |
| 3 | La capacidad del módulo funciona de verdad | El dato persiste y **sobrevive al reinicio** |
| 4 | El resultado es el que el participante esperaba | Su declaración, en sus palabras |

### 2.3 La incorporación

La sesión incorporó **los dos** módulos del catálogo al mismo producto, en vivo y en ese orden.

| Qué | Resultado |
| :---- | :---- |
| Módulo incorporado | **Los dos**: `@bsl/observability` primero y `@bsl/persistence` después, al mismo producto |
| Versión | `0.5.0` y `0.7.0` |
| Quién ejecutó | `PE-03`, con un comando por módulo |
| Minutos | **≈ 2,5** los dos, incluida la instalación de dependencias y la revisión del cambio archivo por archivo |
| ¿Editó algún archivo del proyecto a mano? | **Ninguno**, que es el criterio de **RF-08**. Cada incorporación fue un comando y la instalación que el propio reporte indica |
| Comprobación 1, arranca | **Sin medir.** Las dos incorporaciones se hicieron con el producto detenido y el tramo con las manos cerró ahí. Lo que consta es que el producto arrancaba y servía sus rutas antes de incorporarlos, y que el cambio que cada módulo escribió lo revisó archivo por archivo |
| Comprobación 2, el registro lo declara | **Sí.** `bsl status` dentro del proyecto mostró la forma de la que se derivó, sus ocho puntos de inserción, sus dos puertos, los módulos incorporados con su versión y si había versión nueva disponible |
| Comprobación 3, el dato sobrevive al reinicio | **Sin medir** en manos del participante. Es la comprobación que el circuito de composición de la Fase 3 ejerce en cada corrida, y esta evaluación no la repite con un tercero |
| Comprobación 4, era lo que esperaba | **Sí**, y es la declaración más fuerte de la sesión: *«me gustó mucho este módulo de persistencia. A veces es muy tedioso esa tarea de crear un repositorio, que también respete el contrato con base al puerto, y hacer esas funciones que se usan en todo lado, como encontrar, guardar. Eso es algo que siempre toma tiempo y que se usa en todos los proyectos»* |
| Fecha de la medición | **2026-12-10** |

**Lo que la sesión agregó sin que el diseño lo pidiera.** El participante revisó el cambio de cada
incorporación **desde el control de versiones del editor**, archivo por archivo, y de ahí salió su lectura de
qué es un módulo: el de observabilidad le resultó acotado y el de persistencia *«tangible»*. Eso es evidencia
de la comprobación 4 obtenida por inspección del diff y no por una impresión sobre la salida del comando.

### 2.4 La actualización

Es lo que distingue al gestor de una copia. El mecanismo compara una huella para saber qué tocó el equipo y qué
no.

**Lo que la llamada del 2026-12-10 dejó de la actualización** es la explicación del mecanismo y la reacción del
participante a ella: el autor le mostró que un módulo se retira y se actualiza, y para qué sirve actualizarlo
durante la vida del producto. Su respuesta fue que el ciclo de desarrollo queda intacto: *«correcto»* a la
afirmación de que cambiar el adaptador de persistencia no obliga a ajustar nada si se sigue usando la API. Y
`bsl status` le mostró, dentro de su propio proyecto, los módulos con su versión y si había una nueva
disponible, que es el punto por donde un equipo se enteraría.

**Ejercer la actualización con un tercero queda sin medir, y es un límite de esta evaluación.** La sesión fue
una sola y cerró con las dos incorporaciones. Lo que sostiene la propiedad sigue siendo el circuito de
composición de la Fase 3, que la comprueba en cada corrida —incluida la preservación de lo que el equipo
cambió—; lo que esta fase aporta es la declaración del participante sobre ese comportamiento, y no su
ejecución. Las cuatro celdas que siguen lo dicen así.

| Qué | Resultado |
| :---- | :---- |
| Se modificó a mano un archivo que el módulo había generado | **Sin ejercer con `PE-03`** |
| Se actualizó el módulo a una versión posterior | **Sin ejercer con `PE-03`**. Lo que vio fue el comando y el estado que lo anuncia |
| ¿Se preservó lo que el equipo había cambiado? | **Sin medir con un tercero.** Lo comprueba el circuito de composición de la Fase 3 en cada corrida |
| ¿Lo informó, en lugar de sobrescribir en silencio? | **Sin medir con un tercero**, por lo mismo |
| Declaración del participante sobre ese comportamiento | **Sí, y es lo que esta fase aporta:** que un cambio de módulo no debería interrumpir su ciclo de desarrollo, y su *«correcto»* a que cambiar el adaptador de persistencia deja la API intacta |

Si la actualización hubiera sobrescrito el cambio del equipo, el hallazgo sería grave y **se reporta como
tal**, no se corrige antes de reportarlo: es la diferencia entre evaluar y demostrar.

### 2.5 RF-18, que se evalúa acá

El requerimiento pide que *«cada entrada del catálogo declare su responsable, y exista un procedimiento
documentado de incorporación»*. La primera mitad está comprobada por inspección. La segunda quedó abierta desde
la Fase 3, porque nadie había decidido qué cuenta como evidencia de que un procedimiento en prosa es
suficiente.

Se cierra con el juicio del custodio natural. `PE-02` es el rol que la Fase 1 identificó como candidato a
mantener el catálogo, y la pregunta es directa:

> Leído el procedimiento de incorporación al catálogo, ¿te alcanza para ejercer ese gobierno? ¿Qué le falta?

| Qué | Resultado |
| :---- | :---- |
| Juicio de `PE-02` | *(pendiente)* |
| Qué le faltaría | *(pendiente)* |
| **Veredicto de RF-18** | *(pendiente)* |

Es mejor evidencia que cualquier comprobación automática: un procedimiento de gobierno se valida por si quien
debe aplicarlo puede aplicarlo.

### 2.6 La comparación con el mecanismo actual

| Dimensión | Hoy | Con el gestor | Resultado |
| :---- | :---- | :---- | :---- |
| Cómo llega la capacidad al proyecto | Copia de carpeta y ajuste manual | Un comando | **Comprobado con `PE-03`**: dos capacidades llegaron con un comando cada una, sin editar un archivo |
| Vínculo con el origen | Ninguno | El registro del producto declara módulo y versión | **Comprobado con `PE-03`**: `bsl status` lo mostró, con la versión y con si hay una nueva disponible |
| Propagar un cambio | Manual, proyecto por proyecto | Un comando de actualización que preserva lo propio | **Sin ejercer con `PE-03`** (§2.4). Lo que hay es su declaración de que el ciclo de desarrollo no se interrumpe, y el estado del producto anunciando la versión nueva |
| Costo percibido de propagar, 1 a 5 | 4 y 5 | **2** (`PE-03`) | **Baja de 5 a 2** en el mismo informante y con la misma escala. Es el movimiento más grande del instrumento después del tiempo |
| Frecuencia de copiar, 1 a 5 | 3 y 4 | **Sin tomar** a `PE-03`: el ítem C3 no se aplicó y su participación quedó cerrada | Queda la columna de `PE-02`, cuya llamada está por ocurrir |

**Y la referencia del §2.1 quedó confirmada por el mismo informante en esta sesión**, antes de tocar la
herramienta: la estrategia sigue siendo copiar lo que se pueda copiar, con sus palabras *«que no es una
estrategia para nada profesional»*, y nada se ha implementado para reemplazarla. Lo único que ha cambiado desde
agosto es el apoyo parcial de la IA para romper el arranque, con la salvedad que él mismo puso: *«la IA a veces
hace lo que se le antoja»*.

### 2.7 Lo que esta medición no dice

- **No mide la propagación real.** Se actualiza un producto, no los varios que un cambio tocaría hoy. Cuántos
  repositorios toca una propagación sigue siendo dato no disponible, acá y en la línea base.
- **No mide el catálogo poblado.** La línea tiene dos módulos; el orden de crecimiento del doc 1 de la Fase 3
  declara el resto como trabajo posterior.
- **No dice nada sobre un módulo de otro equipo.** Los dos del catálogo los construyó la línea; que un equipo
  ajeno publique uno es parte del gobierno, no de esta medición.

## 3. Criterio 3 · El inicio de implementación de lógica de negocio

Es el criterio más difícil de los tres, porque no se mide con un cronómetro ni con una comprobación binaria: lo
que se mide es **si el andamio alcanza para empezar**, y qué le faltó a quien empezó.

### 3.1 Qué cuenta como «inicio de implementación»

Se fija antes, porque es el criterio más fácil de declarar cumplido con poca evidencia. No basta con que el
proyecto compile ni con que alguien escriba una función: cuenta cuando **una operación de negocio nueva queda
funcionando de punta a punta sobre lo derivado**.

| # | Condición | Por qué |
| :-- | :---- | :---- |
| 1 | La operación es de negocio, no técnica | Agregar un logger no es lógica de negocio |
| 2 | Atraviesa las capas: entra por su adaptador, pasa por su caso de uso y toca el dominio | Es lo que el marco declara como estructura, y lo que prueba que el andamio sirve para lo que dice servir |
| 3 | Responde por HTTP a una petición real | Lo mismo que el quinto criterio de la rúbrica externa exige del producto |
| 4 | Tiene al menos una prueba que la ejerce | Es la regla de la plantilla, y el octavo criterio de la rúbrica |
| 5 | La escribe el participante, no el autor | Si la escribe el autor, mide otra cosa |

**El límite declarado.** Esto mide el *inicio*, no la implementación de un producto. El anteproyecto pide el
inicio, y el propio artefacto se declara un habilitador técnico: la línea produce estructura, no negocio.

### 3.2 Qué se implementó

La llamada del 2026-12-10 llegó hasta la **capacidad elegida y derivada**, con su operación de creación
respondiendo, y ahí cerró la participación de `PE-03`. **Escribir una operación de negocio nueva sobre ese
andamio queda sin ejercer**, y eso acota el criterio con precisión: lo que esta medición establece es que el
andamio **llega hasta el punto de empezar** —estructura, capas, agregado, caso de uso, adaptador, documento y
prueba, sobre la capacidad que el participante eligió— y lo que queda sin evidencia es la primera línea de
negocio escrita por él. La suficiencia del andamio se juzga entonces por su lectura del producto y por su
declaración, que es evidencia de otra naturaleza y se reporta como tal.

| Qué | Valor |
| :---- | :---- |
| Operación elegida | La **creación de una evaluación de viabilidad** de un crédito preaprobado, dentro de un producto que además realiza el préstamo de consumo |
| Por qué esa | **La eligió él**, y es trabajo suyo real: *«vamos a ver si esa persona es viable otra vez para darle un crédito; empezamos a ver si tiene moras, si ha tenido castigos»*. El catálogo del estándar no la ofrecía, así que la **declaró fuera del catálogo** y le puso su propio nombre de agregado |
| Capacidad del producto sobre el que se escribió | La capacidad declarada fuera del catálogo, en su propio subdominio del producto |
| Quién la escribió | La derivó la herramienta a partir de la capacidad que él declaró. **Una operación propia queda sin escribir** en esta evaluación |
| Minutos hasta verla responder | **≈ 8,5** desde la primera tecla de la derivación hasta ver el producto responder, con la operación de la capacidad declarada publicada en su documento OpenAPI y la del préstamo ejecutada contra el servidor |
| Las cinco condiciones de la §3.1 | Condición 1, **sí**: es de negocio. Condición 2, **sí**: el andamio derivado entra por su adaptador, pasa por su caso de uso y toca el dominio, y él lo recorrió archivo por archivo. Condición 3, **sí** para la operación del préstamo, ejecutada por HTTP con respuesta correcta y con la consulta devolviendo el agregado creado. Condición 4, **sí**: el producto llega con su suite y un caso de humo por ruta. Condición 5, **sin evidencia**: la operación que respondió la escribió la plantilla, y la quinta condición pide que la escriba él |
| Fecha de la medición | **2026-12-10** |

### 3.3 Qué entregó el andamio y qué hubo que escribir

Es el corazón del criterio: la plantilla deja un proyecto completo escrito, y la pregunta es cuáles de sus
archivos sirvieron de punto de partida y cuáles hubo que crear.

La columna de la izquierda está comprobada por la lectura que `PE-03` hizo del producto, archivo por archivo y
nombrando cada pieza antes de que el autor la explicara. La de la derecha queda vacía con su razón: la sesión
cerró con el andamio leído y ejercitado por HTTP, y ninguna pieza hizo falta escribirla para llegar hasta ahí.

| Qué | Lo entregó el andamio | Lo escribió el participante |
| :---- | :---- | :---- |
| Estructura de carpetas por capas | Sí, y él la leyó sola: *«entiendo que entonces aquí funciona por módulos y cada uno tiene las tres capas»* | — |
| Entidad y repositorio del agregado | Sí, para cada una de las dos capacidades, con `save` y `findById` | — |
| Caso de uso de la operación nueva | Sí, como andamio: la base de cada capacidad trae su creación y su consulta, y él vio la de la capacidad que declaró | — |
| Adaptador de entrada y validación de la petición | Sí, con su controlador, su petición validada y el documento OpenAPI publicado como página | — |
| Evento de dominio | Sí, en la carpeta de eventos del subdominio | — |
| Prueba de la operación | Sí, la suite del esqueleto con un caso de humo por ruta | — |
| Cableado en el punto de composición | Sí, y él lo ubicó por su cuenta: *«aquí, en el módulo, es donde deberíamos hacer toda la inyección»* | — |

### 3.4 Qué esperaba encontrar y no estaba

El dato más valioso, y el que el resultado esperado 4 del anteproyecto pide con el nombre de «hallazgos sobre
su aplicación práctica». Se recoge con una pregunta abierta y se transcribe sin reinterpretar.

De la llamada del 2026-12-10, con las cuatro cosas que la pregunta busca:

| Qué | Lo que dijo `PE-03` |
| :---- | :---- |
| **Lo que dio por supuesto que estaría hecho** | Una operación que retire un producto derivado: *«¿hay como una forma de borrar el proyecto con comando?»*. Él mismo la relativizó enseguida, y el autor la reconoció como pieza útil que nadie había pensado |
| **Lo que tuvo que buscar** | El vocabulario con que la herramienta pregunta. La primera pregunta la leyó como *«hablarle sobre lo que va a ser el producto»* y la capacidad de negocio es el proyecto; el agregado y el agregado raíz se los explicó el autor durante el recorrido. Su conclusión, cuando el autor nombró el supuesto: *«claro, sí, tenía razón»* |
| **Lo que resolvió por otro camino** | La ubicación de la capacidad declarada fuera del catálogo. Recorrió las descripciones de los dominios de negocio que la herramienta imprime, probó dos y el dominio lo decidió con el autor, que propuso el de préstamos y depósitos por ser un preaprobado un préstamo |
| **Lo que buscó y no encontró por su cuenta** | La documentación de uso. Pidió *«algún ejemplo visual usando la herramienta, ya sea en el repo, ya sea un video»*, y el tutorial completo existe y viaja dentro del paquete publicado desde la Fase 3. El autor se lo mostró al cierre, compartiendo pantalla, y él mantuvo el pedido sobre esa base |

**Y lo que la pregunta no esperaba: el idioma.** Escribió el nombre de su capacidad en español y con tilde, y la
herramienta lo rechazó pidiendo el nombre capitalizado. El rechazo llegó dentro de la pregunta, que es lo que la
corrección del recorrido buscaba, y de ahí salió una fricción propia del contexto: quien usa la herramienta
piensa el dominio en español y la línea nombra en inglés.

### 3.5 Lo que esta medición no dice

- **No dice que el producto sirva para producción.** Mide el inicio, con una operación y en una sesión.
- **No dice cuánto cuesta un producto completo.** Eso exigiría el caso de estudio que el anteproyecto
  comprometía y que quedó declarado no ejecutable.
- **No mide la calidad de lo escrito.** Que la operación responda y tenga prueba no dice que esté bien
  modelada; eso es juicio de diseño y no de esta fase.
- **No es generalizable a otra capacidad.** Se escribió una operación sobre un dominio; otra capacidad del
  estándar podría exigir más.

## 4. La segunda aplicación de la rúbrica externa

Los nueve criterios de aceptación del informe externo del 2026-10-28, respondidos de nuevo sobre la versión
publicada **por quien los escribió**. `PE-04` los redactó antes de que la Fase 3 construyera, así que su
primera aplicación es un «antes» comparable y no la opinión de otro momento.

**Esta medición la produce la llamada del desarrollador externo**, que al 2026-12-10 queda por ocurrir. La
primera llamada aporta un dato a su §4.1: la versión sobre la que se mide subió otra vez, porque la del
2026-12-10 se publicó durante la propia sesión del desarrollador interno.

### 4.1 Las dos aplicaciones no se hicieron sobre lo mismo

Declararlo es lo que hace legítima la comparación. El evaluador de octubre no vio lo que se evalúa ahora.

| Qué | Primera aplicación | Segunda aplicación |
| :---- | :---- | :---- |
| Fecha | 2026-10-28 | *(pendiente de la llamada del desarrollador externo)* |
| Versión de la herramienta en el feed | `0.2.1`, publicada el 2026-10-21 | *(pendiente)* |
| Versión de la plantilla | `0.1.0` | *(pendiente)* |
| Plantillas en el catálogo | Una | **Dos**: la hexagonal —que es la de la primera aplicación, renombrada— y la de Azure Functions |
| Módulos en el catálogo | Ninguno | Dos: persistencia y observabilidad |
| Sobre qué se ejerció | Una prueba de concepto propia del evaluador, dos productos | *(pendiente)* |
| Qué había entre medio | — | Ocho rondas de mejoras, diecisiete grupos, y las fases 3 y 4 |

**Y hay una plantilla más, que él no vio.** La de Azure Functions no existía en octubre y deriva un producto
sobre otro modelo de ejecución. Para la rúbrica es superficie nueva: tres de sus nueve criterios —la
documentación, la claridad de la estructura y el arranque— podrían aplicarse sobre un producto de ella además
del de la hexagonal. La decisión está tomada en el doc 2 §8: **se mide la hexagonal y la otra se muestra**.

**Tres hallazgos de octubre ya estaban resueltos y el evaluador no pudo verlos**: las sondas de salud, la
carpeta propia por rol que multiplica y el paso a la mayor siguiente del framework entraron al repositorio el
mismo 2026-10-28, después de la versión que él tenía instalada. Es la lección que condiciona esta segunda
aplicación: **se hace sobre una versión publicada**, no sobre el repositorio de trabajo.

### 4.2 Los nueve criterios

La columna «el autor declara» es el estado que el seguimiento de mejoras registra, hecho por inspección propia.
La columna de `PE-04` es la medición de esta fase. **Si las dos discrepan, vale la del evaluador.**

| # | Área | Criterio, como él lo escribió | Antes, en `0.2.1` | El autor declara | `PE-04` responde |
| :-- | :---- | :---- | :---- | :---- | :---- |
| 1 | CLI | El error indica PascalCase, muestra un ejemplo válido y el valor recibido | Falla | Cumple | *(pendiente)* |
| 2 | Bootstrap | El resultado informa que es técnico y lista operaciones implementadas y placeholder | Falla | Cumple | *(pendiente)* |
| 3 | Eventos | Cada evento documenta productor, payload, consumidores y si la publicación es solo in-process | Falla | Cumple | *(pendiente)* |
| 4 | Persistencia | El README y el log de arranque indican el adapter y si los datos sobreviven al reinicio | Falla | Cumple | *(pendiente)* |
| 5 | API | Se puede iniciar el servicio, entender una ruta, enviar un request válido y observar una respuesta | Falla | Cumple | *(pendiente)* |
| 6 | Observabilidad | Cada request registra método, ruta, status, duración y request ID | Falla | Cumple | *(pendiente)* |
| 7 | Health | Las dos sondas distinguen proceso vivo de dependencias disponibles | Falla | Cumple | *(pendiente)* |
| 8 | Testing | Cada endpoint generado tiene al menos un smoke test HTTP | Falla | Cumple | *(pendiente)* |
| 9 | Negocio | Un líder no técnico puede explicar propósito, alcance y pendientes sin leer el código | Falla | Medible, no verificado | *(pendiente: lo responde `PE-02`, §4.4)* |

**Antes: nueve de nueve fallando. Lo que el autor declara hoy: ocho cumplen y el noveno no se declara.** Lo que
esta fase establece es la última columna.

### 4.3 Discrepancias

Si `PE-04` marca como falla un criterio que el autor declara cumplido, es el hallazgo más importante: significa
que la evidencia de inspección propia no coincide con la experiencia de uso.

| Criterio | El autor declara | `PE-04` responde | Qué lo explica |
| :---- | :---- | :---- | :---- |
| *(pendiente)* | | | |

Cada discrepancia se analiza por su causa, que puede ser de tres tipos: la mejora existe pero no se encuentra
—problema de descubribilidad, no de construcción—; la mejora existe y no alcanza; o la mejora se declaró
cumplida sin evidencia suficiente. Las tres son resultados útiles, y la tercera obliga a corregir el
seguimiento de mejoras.

### 4.4 El noveno criterio, respondido por `PE-02`

Lo responde quien tiene la mirada de negocio, porque es lo que el criterio pide. Se evalúa contra las tres
cosas que el criterio nombra, y se declara cuáles aparecen en la respuesta.

| Qué pide el criterio | Apareció en la respuesta | Cómo lo dijo |
| :---- | :---- | :---- |
| **Propósito**: para qué sirve | *(pendiente)* | *(pendiente, textual)* |
| **Alcance**: hasta dónde llega, y que no es un producto de negocio terminado | *(pendiente)* | *(pendiente, textual)* |
| **Pendientes**: qué le falta | *(pendiente)* | *(pendiente, textual)* |
| **Veredicto del criterio 9** | *(pendiente)* | |

La respuesta se transcribe textual y no se parafrasea. Si dice que es «un generador de proyectos» y no
distingue el habilitador técnico del producto de negocio, el criterio **no se cumple**, por más que el resto de
la respuesta sea favorable: esa distinción es justamente lo que el informe de octubre señaló como el problema
principal del artefacto.

### 4.5 Resultado, y lo que esta medición no dice

| Qué | Resultado |
| :---- | :---- |
| Criterios que cumplen, de nueve | *(pendiente)* |
| Criterios que fallan | *(pendiente)* |
| Discrepancias con lo declarado por el autor | *(pendiente)* |
| Hallazgos nuevos, que no estaban en la rúbrica de octubre | *(pendiente)* |

Lo que `PE-04` encuentre ahora y no esté en los nueve criterios es material nuevo, y entra al informe como
hallazgo, no como falla de un criterio que nadie había escrito.

- **No es una evaluación independiente completa.** `PE-04` evalúa mejoras que su propio informe pidió, así que
  puede leer como resuelto lo que recuerda haber solicitado. Lo compensa que sus criterios estaban escritos y
  son verificables: se responden contra el artefacto, no contra el recuerdo.
- **No cubre el contexto estudiado.** `PE-04` es externo; su juicio es de transferibilidad, no de encaje con el
  proceso del laboratorio.
- **No sustituye las mediciones del objetivo 4.** La rúbrica evalúa el producto generado; los tres criterios
  evalúan el uso de la herramienta.

## 5. Dónde se trabó

Del registro de cada llamada. Es el material de las recomendaciones del informe, y vale tanto como los
tiempos: qué no entendió, qué tuvo que explicarse, qué resolvió por un camino distinto del previsto y qué
abandonó.

### 5.1 Desarrollador interno, `PE-03`, 2026-12-10

En el orden en que ocurrió. El registro completo, con las marcas de tiempo, está en
`Insumos/Resultados validación/validacion-desarrollador-interno.md`.

| Dónde | Qué pasó | Cómo se resolvió |
| :---- | :---- | :---- |
| La instalación | El comando dejó la herramienta en la `0.22` estando publicada la `0.38`, y el entorno pedía Node 24 | Fijó la versión en el comando de instalación y subió Node. Ocho minutos, con el autor indicando el camino |
| El primer `bsl new` | El comando se detuvo al leer la versión publicada de la plantilla, dos veces seguidas, sobre Windows | Se publicó la `0.39.0` durante la sesión y la instaló. Veintinueve minutos entre grabaciones |
| La primera pregunta del recorrido | Leyó la capacidad de negocio como una descripción del producto y no como el proyecto del que la capacidad forma parte | El autor la explicó con un proyecto real de su propio equipo y con el frente del participante como ejemplo |
| El nombre de la capacidad | Lo escribió en español y con tilde | La herramienta lo rechazó dentro de la pregunta, nombrando la forma esperada, y él lo reescribió en inglés |
| El dominio de negocio de la capacidad declarada fuera del catálogo | Recorrió las descripciones de los nueve dominios y probó dos sin decidirse | Lo decidió con el autor, que propuso el de préstamos y depósitos |
| El vocabulario del agregado | Preguntó qué era el agregado y en qué se diferencia del agregado raíz | Lo explicó el autor, y de ahí salió el supuesto que él confirmó: usar la herramienta pide conocer el estándar y el modelado de dominio |
| La capacidad de evaluación de riesgo | El producto derivado con esa capacidad y la persistencia incorporada falló por una propiedad que el agregado no tiene | Se registró como defecto en vivo y se derivó un segundo producto sin esa capacidad. La corrección entró el mismo día, ya cerrado el tramo con las manos |
| La ruta de trabajo | Quedó dentro de una carpeta que no esperaba al correr los comandos del reporte | El propio reporte de la herramienta le dijo dónde estaba y cómo seguir, porque lee la ruta actual |

**Lo que no se trabó, y conviene decirlo junto a lo anterior.** La segunda derivación la hizo entera sin
preguntar nada, en dos minutos y medio. La lectura del producto la hizo sola, nombrando las capas, el
repositorio y el punto de inyección antes de que el autor los explicara. Y las dos incorporaciones de módulo
las ejecutó sin ayuda.

**Observación de método.** El autor condujo, resolvió las dudas del vocabulario y señaló el camino de la
instalación, así que el tiempo de la primera pasada es el de un usuario acompañado. La segunda pasada es la que
se reporta como tiempo de la tarea, y de ahí sale también la estimación que él mismo dio para quedar solo:
*«unos dos o tres días de práctica»*.

## 6. Los veredictos

Los tres criterios del objetivo 4 los medía la llamada del desarrollador interno, y esa llamada está cerrada:
los tres veredictos que siguen son **los que esta evaluación deja**, cada uno diciendo sobre qué se pronuncia y
hasta dónde llega.

| Qué | Veredicto |
| :---- | :---- |
| Criterio 1, tiempo de generación | **Cumplido sobre la cubeta cubierta.** Quince minutos para las 23 tareas que la herramienta resuelve, con el producto arrancando y respondiendo por HTTP, contra una referencia de días en el mismo informante. La lectura sobre el total se reporta sin cifra, porque la estimación de las seis tareas no cubiertas era su único insumo |
| Criterio 2, correcta incorporación de un módulo | **Cumplido en tres de las cuatro comprobaciones.** Dos módulos incorporados con un comando cada uno y sin editar un archivo, el registro del producto declarándolos con su versión, y la declaración del participante de que era lo que esperaba. El dato sobreviviendo al reinicio y la actualización ejercida quedan sin medir con un tercero, y lo sostiene el circuito de composición de la Fase 3 |
| Criterio 3, inicio de implementación de lógica de negocio | **Cumplido en cuatro de las cinco condiciones.** La capacidad la eligió él, es trabajo suyo real, el andamio atraviesa las capas, responde por HTTP y trae su prueba. La quinta condición pide que la operación la escriba él, y queda sin evidencia: la suficiencia del andamio se sostiene en su lectura del producto y en su declaración |
| RNF-03, análisis con las herramientas de la organización | **Sin evidencia en esta evaluación.** Su veredicto final lo levanta el documento de trazabilidad al cerrar el proyecto. Lo que consta es que el producto se instaló, arrancó y respondió en un equipo de la organización sin que se adaptara un archivo |
| RF-18, procedimiento de incorporación al catálogo | *(pendiente de la llamada del líder técnico)*, que es quien lo juzga como custodio natural |
| La rúbrica externa, nueve criterios | *(pendiente de la llamada del desarrollador externo)* |

**Y un veredicto que esta llamada agrega sin que la tabla lo pidiera.** La viabilidad de adopción, que el autor
pidió que la fase respondiera, tiene su primera respuesta: **5 sobre 5** en el ítem de viabilidad, con el
argumento de que la arquitectura hexagonal es el lineamiento al que el equipo ya apunta, y con las tres
condiciones que el participante puso para que ocurra: aprenderla, promoverla con el equipo y mostrar la
comparación de tiempos. El informe lo recoge en su §6.
