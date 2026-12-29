# Línea base de proyectos existentes

## 1. Por qué hace falta una referencia

El objetivo específico 4 compromete tres mediciones, y la primera es comparativa, porque pide el tiempo de configuración inicial **frente a la línea base de proyectos existentes**. Una comparación sin referencia no se puede hacer.

La referencia es cuánto cuesta hoy, sin la herramienta, llevar un proyecto backend nuevo desde la decisión de construirlo hasta que corre en local y queda desplegable en la rama principal.

**Lo que este documento fija** es la definición operacional de qué se mide y entre qué dos puntos, seis métricas con la fuente de cada una, el inventario de las tareas del arranque con la parte que la herramienta cubre, la banda de tiempo del contexto estudiado, el costo actual de reutilizar y propagar una capacidad compartida, y los límites de todo lo anterior.

## 2. Por qué la línea base es reconstruida

La referencia convenía tomarla **antes** de que la herramienta produjera proyectos, porque el dato es más creíble recogido antes de que exista el artefacto. Esa ventana se cerró, porque la herramienta deriva productos verificables desde octubre de 2026, y el riesgo quedó declarado al cerrar las dos fases que construyen.

**La ventana siguió abierta para una parte.** El autoreporte del costo del arranque ya estaba recogido en las preguntas cerradas de las entrevistas del 5 y 6 de agosto de 2026, anteriores a la primera línea de la herramienta, así que ninguna de esas respuestas pudo estar influida por el artefacto.

**Lo que se perdió fue la medición instrumentada del proceso en vivo**, y se descartaron por escrito los tres sustitutos que habrían parecido equivalentes.

| Sustituto descartado | Por qué |
| :---- | :---- |
| Autoreporte nuevo | El equipo ya conoce la herramienta, y una respuesta de hoy sobre el proceso anterior mediría el recuerdo |
| Reconstrucción desde el historial de los repositorios | No hay acceso institucional, y ese historial es material privado que el expediente no publica |
| Arranque manual cronometrado hoy | Quien lo hiciera ya conoce la estructura que la línea produce, y mediría un arranque informado |

Queda entonces una línea base **reconstruida**, sostenida en el autoreporte ya recogido y en un inventario de las tareas del arranque, con sus límites escritos. Una banda presentada como si fuera una medición instrumentada sería un dato peor que un dato con su límite declarado.

## 3. Definición operacional

Es la parte vinculante del documento, porque la medición de esta fase usa esta misma definición y de ahí depende que la comparación valga.

| Elemento | Definición |
| :---- | :---- |
| **Inicio** | La decisión de construir el proyecto, que es anterior al primer commit |
| **Fin** | El proyecto corre en local y queda desplegable en la rama principal, de modo que el equipo aporte cambios reales |
| **Sujeto** | Un servicio backend nuevo del tipo que la línea produce |
| **Unidad primaria** | Días, reportados como banda, porque con dos puntos de dato no hay promedio ni dispersión |
| **Unidad derivada** | Horas-persona, por conversión con los tres supuestos declarados |

**Qué incluye.** Todo el trabajo técnico del arranque, con el entorno y las herramientas, la arquitectura del servicio, las capacidades transversales, las pruebas y el tramo de repositorio, integración continua y despliegue que el fin declarado exige.

**Qué queda fuera, con su razón.**

| Fuera de la medición | Por qué |
| :---- | :---- |
| El análisis previo | Es anterior al inicio definido, y el líder técnico lo señala como el paso donde más reprocesos ocurren |
| El tiempo muerto del resto del equipo | Es un costo de oportunidad real y distinto del esfuerzo del arranque, y la línea base lo declara sin cuantificarlo |
| La implementación de la lógica de negocio | Es el tercer criterio del objetivo 4 y se mide en el documento de las mediciones |

**Los tres supuestos de la conversión**, derivados en el insumo de la definición operacional.

| | Supuesto | Valor | En qué se apoya |
| :-- | :---- | :---- | :---- |
| S-1 | Jornada efectiva | **6.5 h/día** | Jornada nominal de 8 h menos 7.5 h semanales de ceremonias |
| S-2 | Dedicación | Una persona, completa | T-01, y la prosa «si uno se enfoca en esa tarea» |
| S-3 | Lectura de «días» | **Hábiles**, con días calendario como piso | Lectura literal de una estimación de trabajo, reportada con sensibilidad |

## 4. Las seis métricas y su fuente

| Métrica | Qué mide | Fuente | Naturaleza |
| :---- | :---- | :---- | :---- |
| **M1** | Días desde el inicio hasta el fin | Preguntas cerradas de las entrevistas | Autoreporte, anterior al artefacto |
| **M2** | Horas-persona equivalentes | M1 convertido con los tres supuestos | Derivada |
| **M3** | Pasos manuales que el arranque exige | El inventario de tareas | Reconstruida de T-01 y del artefacto |
| **M4** | Superficie que hoy no hay que escribir | Los archivos que una derivación escribe | Objetiva, sobre artefacto propio |
| **M5** | Divergencia entre proyectos | Percepción declarada y T-04 | Cualitativa |
| **M6** | Costo de propagar un cambio de una capacidad compartida | Percepción declarada, T-04 y T-05 | Cualitativa, con escala |

**M4 es la única métrica enteramente objetiva**, y lo es porque mide un artefacto del proyecto y no uno de la organización. Son los **57 archivos** que una derivación escribe para un producto de una capacidad con dos operaciones, medidos el 2026-12-15 por el circuito de generación. Lo que M4 dice es qué superficie deja de escribirse a mano, y el tiempo lo aportan M1 y M2.

## 5. El inventario, y la regla de las tres cubetas

El fin declarado es **más ancho que el alcance de la herramienta**. La derivación deja un proyecto que corre y pasa su propia verificación, y el repositorio en el servidor corporativo, la integración continua, el despliegue y la base de datos siguen siendo trabajo del equipo.

Comparar el tiempo de una derivación contra el proceso completo sobreestimaría la ganancia, así que rige la regla de las tres cubetas: cada tarea se clasifica en **cubierta**, **parcialmente cubierta** o **fuera del alcance**, y la comparación principal se reporta sobre la primera, con el total al lado.

![][image1]

El tramo medido va del inicio al fin de la definición operacional, y las tres cubetas reparten lo que ocurre entre los dos extremos.

| Cubeta | Tareas | Qué agrupa |
| :---- | :--: | :---- |
| Cubierta | **23** | Entorno y herramientas, arquitectura del servicio, cuatro transversales y la verificación local |
| Parcialmente cubierta | **2** | Exportar las señales a un colector y persistir el agregado, que exigen incorporar un módulo |
| Fuera del alcance | **6** | Autenticación, y el tramo de repositorio, integración continua, despliegue y base de datos |
| **Total** | **31** | |

El inventario completo, con el archivo que resuelve cada fila, está en el insumo de las tareas del arranque.

**El recuento no es el beneficio.** Una tarea cubierta no pesa lo mismo que una fuera del alcance, y crear el repositorio, el pipeline y la base de datos puede costar más que varias cubiertas juntas. Lo que el recuento fija es sobre qué subconjunto se puede comparar sin inflar el resultado.

## 6. La línea base del arranque

Es la referencia del primer criterio del objetivo 4.

| | Contexto estudiado | Contraste externo |
| :---- | :---- | :---- |
| M1, días | **8 a 15**, con 15 del líder técnico y 8 del desarrollador interno | 2 semanas |
| M2, horas-persona, lectura principal | **52 a 98** | — |
| M2, horas-persona, piso | 37 a 70 | — |
| Dificultad percibida del arranque, de 1 a 5 | 3 y 5 | 4 |
| Quién lo ejecuta | Un solo desarrollador, con el resto del equipo a la espera | — |

**Cómo se lee.** El arranque de un proyecto backend en el contexto estudiado cuesta, declarado por quienes lo hacen, entre **una y dos semanas y media de trabajo efectivo de una sola persona**. La conclusión se sostiene en las dos lecturas de la unidad, porque en días calendario la banda baja a 37-70 horas y queda en el mismo orden. El dato del contexto externo coincide en magnitud y se reporta aparte.

**La expectativa contra la que se leerá el resultado** la fija el desarrollador interno, que espera que ese proceso se reduzca «a solo algunos minutos».

**El matiz que sostiene el problema** lo aporta el desarrollador externo. Incluso con librerías y módulos compartidos disponibles persiste un espacio de configuración desde cero, porque hay que comprobar que lo que viene hecho funcione, de modo que la línea base es el costo de dejar un servicio funcionando y desplegable aunque haya piezas reutilizables a mano.

**Una corroboración que no se publica.** El autor conoce el contexto y contrastó esta banda contra los registros con que ese contexto mide su propio trabajo, y es consistente con lo que las entrevistas declararon. Ese material es privado, así que no se transcribe ni se cita ninguna de sus cifras, y la corroboración **no cuenta como evidencia**: la banda se sostiene en el autoreporte.

## 7. La línea base de la reutilización y la propagación

Es la referencia del segundo criterio, que mide la incorporación de un módulo reutilizable.

| Qué | Estado actual |
| :---- | :---- |
| Mecanismo de reutilización | **Copia de carpetas entre proyectos**, con ajuste de variables, o reconstrucción tomando otro proyecto como referencia visual |
| Alcance del mecanismo | Solo código de aplicación |
| Organización de repositorios | Repositorios independientes por proyecto |
| Estándar arquitectónico | Sin documentar, y de aplicación parcial |
| Frecuencia de reutilización por copia, de 1 a 5 | 3 y 4 |
| Costo percibido de propagar un cambio, de 1 a 5 | **4 y 5** |
| Divergencia percibida entre proyectos, de 1 a 5 | 2 y 3 |
| Punto más frágil | El contrato del servicio consumido, que al cambiar desencadena ajustes en cascada en cada proyecto afectado |
| Cuántos repositorios hay que tocar | **Sin dato.** Las entrevistas dan el costo percibido |

**El efecto sobre el producto, desde el rol que lo gobierna.** La frecuencia con que un producto requiere integrar funcionalidades ya existentes en otros se califica 4, el impacto de esa integración sobre el cronograma cuando aparece a mitad de camino 4, y la frecuencia con que **se sacrifican funcionalidades de negocio** por esos impactos 5. Es el costo técnico pagado en alcance.

**Qué se compara.** Contra esta fila y no contra un tiempo, porque hoy incorporar una capacidad ya resuelta es copiar y ajustar a mano, sin vínculo con el origen y sin propagación, mientras que la herramienta ofrece una operación que la incorpora y otra que la actualiza preservando lo que el equipo cambió. La comparación es de mecanismo y de costo de propagación, que es lo que RF-08 y RF-13 piden.

## 8. Cómo se mide el otro lado

Para que la comparación sea válida, la medición de esta fase usa la misma definición y reporta con la regla de las tres cubetas.

| Regla | Qué exige |
| :---- | :---- |
| Mismo inicio y mismo fin | Desde la decisión de construir hasta un servicio que corre y queda desplegable. Si el equipo no despliega el producto, el fin se declara alcanzado parcialmente y se dice qué tramo faltó |
| Dos tiempos, no uno | El de la derivación y el de las tareas que quedan a cargo del equipo. La suma se compara contra M1 y M2, y el primero solo contra la cubeta cubierta |
| La misma unidad | Horas-persona con los dos primeros supuestos, para no comparar minutos contra días |
| El inventario como lista de verificación | Cada una de las 31 tareas se marca como resuelta por la herramienta, hecha por el equipo o no aplicable, y esa marca es la evidencia |

**El tiempo de la herramienta se mide en la sesión y no se estima acá**, porque una estimación en este punto contaminaría la medición. El dato de la derivación lo produce la herramienta, con su propio registro.

## 9. Los límites de esta línea base

| Límite | Qué significa |
| :---- | :---- |
| Es autoreporte y no medición instrumentada | M1 y M2 salen de lo que los entrevistados declararon, y M2 además es derivada |
| El contexto estudiado aporta dos puntos de dato | La banda es el resultado, y es lo máximo que estos datos sostienen |
| La corroboración del autor no es publicable | Es conocimiento sobre su contexto, declarado sin valor probatorio porque no se puede verificar leyendo el expediente |
| El conteo de propagación falta | Cuántos repositorios toca un cambio de capacidad compartida sigue sin dato |
| El fin es más ancho que el alcance de la herramienta | Seis de las treinta y una tareas siguen siendo trabajo del equipo, y la regla de las tres cubetas existe para que la banda completa no se lea como ahorro |
| El análisis previo y el tiempo muerto quedan fuera | Están declarados en la definición operacional |

Todos estos límites salen de la misma decisión, que es medir con la ventana cerrada, y son la razón por la que el índice de la fase pedía tomar el dato antes. Esa lección va al capítulo de lecciones aprendidas de la tesis.

## 10. Hacia dónde traza

| Elemento | Traza |
| :---- | :---- |
| El problema que la línea base cuantifica | T-01, T-02 y T-03, con el arranque manual, concentrado y pagado en alcance |
| El mecanismo de reutilización que describe | T-04 y T-05 |
| Lo que ninguna solución existente resuelve | Incorporar una capacidad a un proyecto en curso, y propagar el cambio de un módulo |
| Los requerimientos que se evalúan contra esta referencia | RF-01, RF-08 y RNF-01 |
| El compromiso del anteproyecto | Objetivo específico 4, criterios 1 y 2 |

[image1]: <../Insumos/Diagramas/EV-01_fig1_tramo_medido_del_arranque.svg>
