# Validación: sesión con el desarrollador externo

**Entrevistador:** Jorge Andrés Facundo Solarte
**Participante:** el desarrollador externo
**Fecha:** 17 de diciembre de 2026
**Duración:** 1 h 13 min, de las 15:32 a las 16:46
**Modo:** remota, con el participante compartiendo pantalla y ejecutando él la herramienta en su propia máquina
**Versión:** `0.40.0`, instalada del feed de la organización

La sesión tiene dos mitades. En la primera el participante instala la herramienta del feed de la
organización, recorre su superficie de comandos, deriva un producto respondiendo él el recorrido, lo
levanta, lee lo que quedó escrito e incorpora y retira los dos módulos del catálogo; el autor conduce,
explica el fundamento cuando se lo preguntan y anota su juicio. En la segunda se aplica el conjunto
reducido de preguntas cerradas, enviado por chat y respondido aparte.

Su lectura es la de un par técnico de otro entorno, y lo que aporta es el juicio sobre la superficie y
sobre la forma del producto: dónde la herramienta se explica sola y dónde hace falta que alguien
explique. El registro conserva textuales las frases que sostienen un juicio y restituye desde el
contexto los pasajes que la transcripción automática devolvió en inglés o con palabras mal
reconocidas.

---

## Parte A - La herramienta en sus manos

### La instalación (0:03)

**¿Cómo fue el proceso de instalación? ¿Qué generó fricción?**

- No le resultó difícil, y la razón es su experiencia previa: ya había trabajado con artefactos de
  Azure DevOps que exigen un `.npmrc` apuntando a la fuente privada de la empresa.
- **Dónde pone la fricción, que es lo que aporta:** *«la fricción más grande podría estar en esos
  pasos preliminares, que son más de cómo se usa un artefacto o una fuente de repositorio»* — crear el
  token de acceso, crear el `.npmrc` y configurarlo.
- Y lo sostiene con lo que vio en su propia organización: a los desarrolladores nuevos que no habían
  trabajado así *«a veces les costaba entender cómo crear su token de acceso, cómo crear su `.npmrc` o
  cómo configurarlo»*.
- De ahí su conclusión: ese comportamiento tiene que quedar claro por escrito, y es trabajo de la
  documentación más que del propio comando.

### La superficie de comandos (2:28 a 10:27)

El autor le muestra `bsl --help` y las dos familias de comandos. El participante lo recorre y deja
cuatro juicios.

**Lo que le falta a la ayuda principal** (5:23 a 8:04)

- *«De pronto así a primera vista, todos están como comandos que existen… pero no necesariamente
  cuándo uso el template y cuándo uso el módulo.»*
- Lo que pide es la distinción entre los dos niveles —qué es una plantilla y qué es un módulo— y
  cuándo se usa cada uno. Lo acota él mismo: podría ir en la ayuda o en la documentación, *«siento que
  es más que todo documentación, al ser una herramienta interna»*.
- Y lo resume como el feedback central de este tramo: *«para uno externo, de pronto saber qué es un
  template y qué es un módulo»*.

**Lo que sí funciona, en sus palabras** (7:21 a 8:42)

- `bsl templates show`: *«lo que me gustó bastante es esto de next steps, porque entonces digo: ah
  bueno, esta es una plantilla que me permite crear una API con arquitectura hexagonal usando NestJS,
  ¿y cuál es mi siguiente paso para usarla? `bsl new`… esa parte me parece que es muy diciente»*.
- `bsl` a secas imprimiendo lo mismo que la ayuda: *«creo que es útil por si alguien no le da
  `bsl help` sino que le da `bsl` solito»*.

**Dos cosas que propone** (6:18 y 8:47)

- Una descripción corta por entrada en `bsl templates list`: *«no muy larga, simplemente una plantilla
  es tal cosa, cortico, no dar mucho detalle, porque finalmente es un CLI y no una documentación»*.
- Un comando `man` que complemente la ayuda: *«el help es quizá de uso y el man es el manual, con el
  detalle del mismo»*.

### El recorrido de `bsl new` (10:42 a 27:00)

Elige la plantilla hexagonal por estar más familiarizado con ese stack.

**La primera pregunta, que es donde se detuvo** (11:59 a 13:38)

- *«Me queda la duda de qué es una capability.»* Y precisa cuándo: *«es la primera vez, digamos, que
  para mí como usuario externo estoy escuchando el término capability»*.
- El costo que eso tiene: *«me queda la duda de qué exactamente debo diligenciar, porque al final
  simplemente me dices el nombre de una capability, y al ser un nombre quizás yo puedo poner cualquier
  cosa… puede que me pase que le asigne el nombre que no es»*.
- **Y dice qué lo resolvió, que es el dato fino:** la segunda pregunta. *«Ya en este segundo prompt es
  capabilities del producto estándar, y de aquí sí me habla de que si es un crédito de consumo o una
  cuenta corriente… entonces ya digo: ah bueno, una capability es como un dominio de negocio. Ya de
  aquí para abajo quizás tenga más idea de qué seleccionar. Pero en ese primer paso es en el que más
  me quedé pensando: bueno, ¿qué escribo?»*

**La tecla que retrocede, que no estaba a la vista** (14:20 a 15:29)

- El autor le dice que puede volver con la tecla de escape, y él responde que eso debería estar
  escrito en pantalla: *«hasta antes de que me dijeras que le podía dar escape, pensé que me iba a
  tocar salirme y volver a empezar desde cero»*.
- Lo encuadra junto a lo que sí ve: la guía de cómo navegar la lista está impresa, y la tecla que
  retrocede no aparece en el espacio entre una pregunta y otra.

**La descripción de cada capacidad, que está donde no se ve** (20:17 a 22:42)

- *«Yo después de un rato fue que me di cuenta de que abajo va saliendo una descripción… pero está
  como muy escondido. De cierto modo, yo hasta pensaba al inicio que era parte de esa guía de cómo
  navegar.»*
- El costo, medido por él mismo: *«si uno está pasando usándola rápido, ni siquiera se da cuenta de
  que allá abajo le están ofreciendo más detalle… cuando leí lo de acá abajo me dio más claridad: ah,
  pues sí, un loan es cuando el banco presta la plata, y así mismo pude ir guiándome en cuáles me
  servían. Pero está muy abajo, entonces si no lo leo quizá pase por alto cosas que me hubieran
  servido.»*
- Lo que propone: una tercera columna o una tabla tabulada, *«este es el nombre, acá otra cosa y el
  detalle, como para leerlo mejor»*.

**Las dos columnas del nombre** (22:49 a 23:21)

- El autor explica que la primera es el nombre coloquial y la segunda el nombre oficial del estándar.
  El participante lo había intuido solo al leer la lista, y es lo que el diseño de esa pantalla busca.

**El orden de las preguntas, que es su hallazgo más estructural** (24:37 a 25:48)

- *«Este `bsl new` me hace dos grupos de preguntas: unas enfocadas a qué voy a hacer, y otro enfocado
  a quién lo está haciendo o dónde lo estoy haciendo.»*
- Y ubica la pregunta de las capacidades reutilizables en el grupo equivocado: *«siento que debería ir
  en el grupo de qué voy a hacer, porque cuando yo estaba llenando mi contacto y mi información del
  proyecto, pensé que era porque ya no iba a llenar más información asociada a lo que quería hacer con
  él»*.
- Su resumen: *«haber acabado capability, luego irme al proyecto y luego volver a terminar con
  capabilities, como más un tema de orden»*.

**La revisión que cierra el recorrido** (26:17 a 27:00)

- Deriva **sin capacidades reutilizables**, a pedido del autor, para incorporarlas después en vivo.
- Lee el resumen de lo que la derivación va a producir y la opción de corregir, y al llegar a esa
  pantalla había detectado solo un error de escritura propio.

### El producto levantado (28:19 a 36:01)

Corre los pasos que el reporte imprime y el producto arranca.

- **Dos observaciones sobre el reporte de pasos** (29:38 a 29:50): la indentación hace que el último
  paso —abrir el README— se lea como un comando más. Propone quitarle la indentación o distinguirlo
  con el color que la herramienta ya usa para otra cosa.
- **Y una del entorno** (42:16): al correr los pasos *«se borró todo lo de arriba»* de la terminal, de
  modo que la salida de la derivación dejó de estar a la vista.
- Recorre la sonda de salud, el documento OpenAPI servido como página y el README que la plantilla
  escribió.

**El README, que es su crítica más desarrollada** (36:01 a 39:40)

- *«Creo que está bien… pero creo que es muy extenso.»*
- Y la razón que da es doble, con la segunda siendo la que no estaba prevista: *«siento que es extenso
  tanto para el ser humano como para la IA, por lo que recomiendan en contextos de IA: no tener que
  llenar de una sola toda la ventana de contexto del LLM»*.
- Lo que propone: que el README de la raíz lleve lo básico y que el detalle —dónde va un caso de uso,
  los eventos, cómo agregar una operación por cuenta propia— viva en una carpeta `docs/` enlazada
  desde él. *«Cuando la IA diga: necesito agregar un nuevo proyecto, tengo que irme a leer la guía de
  agregar proyecto nuevo.»*
- Y señala el mecanismo: los enlaces entre archivos Markdown funcionan en el repositorio y en el
  editor, así que la navegación no se pierde al repartirlo.

### La estructura del producto (41:02 a 55:52)

Recorre `src/` y lee la separación por subdominio y por capa.

- **Lo que entendió solo, y acertó:** *«el contexto supongo que es más enfocado al negocio, la
  aplicación como tal; la plataforma, lo que desde el punto de vista técnico se requiere hacer para que
  el negocio corra, pero no necesariamente es parte concreta del negocio»*. El autor lo confirma.
- **Lo que preguntó y abrió un hallazgo:** por qué `infrastructure/` y `platform/` son carpetas
  distintas en la raíz del producto. Al oír que hoy en `infrastructure/` vive únicamente el documento
  OpenAPI, propone: *«si al final es solo el de OpenAPI, quizá eso pueda englobarse como algo de
  plataforma… así como está logueo y observabilidad, quizá no sea documentación»*. Y lo sostiene con el
  argumento de la forma: *«internamente, dentro de los contextos, cada uno tiene infraestructura.
  Entonces quizá no exista el caso en el que necesites esta infraestructura a nivel global.»* El autor
  reconoce que lo pensó solo para OpenAPI y que la validación tiene sentido.
- **La observabilidad mínima** (41:32 a 43:07): pregunta si un producto cuenta con un mínimo de
  observabilidad aunque no se elija el módulo, y confirma lo mismo de la persistencia al leer que es
  en memoria. El autor explica que la plantilla trae el mínimo para arrancar sin edición y que un
  módulo cambia el adaptador.
- **Y la consecuencia que saca de eso** (43:26): *«me gusta eso que me acabaste de decir… es
  consistente con el template que seleccioné, que es arquitectura hexagonal: tener desacoplado lo que
  estoy haciendo de la infraestructura, o del con qué lo implemento»*.
- **Los contextos con sus tres capas** (46:54 a 50:04): *«siento que va muy de la mano una buena
  implementación de lo que es una arquitectura hexagonal… tener separada la infraestructura del
  dominio y de la aplicación. Siento que está chévere.»*

**Los comentarios en el código, con su razón** (44:11 a 46:54)

- Abre reconociendo la postura contraria: hay quien defiende que el código debe ser autodocumentado y
  no llevar comentarios.
- Y declara por qué acá no aplica: *«esa premisa es válida cuando en verdad es uno el que está
  construyendo el código… para este caso de uso, que es una herramienta que hace la parte inicial de
  construcción del proyecto, sí son bien útiles estos comentarios de cabecera, ayudan a entender más el
  proceso»*, porque *«este código no lo está desarrollando alguien desde cero per se, sino que ya están
  aprovechando la plataforma»*. Prevé que el equipo los borre al extender el producto, y aun así los
  considera importantes en el primer momento.
- El ejemplo que le gustó: el módulo de configuración que **falla al arrancar** si una variable de
  entorno falta o es inválida. *«Hay veces que uno interactúa con herramientas que no le explican nada
  a uno, entonces a veces uno no logra ponerlas a funcionar sino hasta después de un buen rato.»*

### Los módulos del catálogo (56:04 a 1:08:17)

Recorre `bsl status`, incorpora los dos módulos, los retira y mira el cambio archivo por archivo desde
el control de versiones del editor.

- Incorpora **observabilidad** y después **persistencia**, en ese orden, y ve que cada uno escribe lo
  suyo: *«agregó el de observabilidad, que lo que está haciendo es modificando el README, que está
  chévere, me gustó: al final yo uso la herramienta, pues chévere que actualice lo que la documenta»*.
  Nota también que toca el archivo de ejemplo del entorno.
- Distingue las dos naturalezas al verlas: el de observabilidad **edita** regiones marcadas y el de
  persistencia **escribe archivos**, que es el que implementa un adaptador.
- **Los marcadores**, dichos en la sesión: si se mueven, la composición no encuentra dónde escribir. El
  autor lo nombra como algo que debería quedar escrito en la documentación.
- Retira los dos y vuelve a recorrer el producto. Su veredicto: *«funciona re bien agregar y quitar
  módulos»*.
- **La actualización** quedó explicada y sin ejercer: el autor le muestra el comando y declara que
  funciona cuando el equipo responsable del módulo publica una versión nueva, y hoy no hay una
  posterior.

**Dos cosas que la sesión dejó dichas por el autor y que el participante registró**

- El nombre del módulo de persistencia no dice el motor que implementa, y lo que implementa es el
  adaptador de SQLite. El autor lo nombra como algo que hace falta agregar.
- La regla de dependencia entre capas la comprueba el analizador estático del producto, de modo que un
  import que la cruce falla. *«No, así está muy bueno.»*

### Dos preguntas suyas sobre el gobierno (17:26 a 20:17)

- **¿Una capacidad declarada fuera del catálogo queda disponible para otros equipos?** El autor
  responde que es local al producto, y que quien mantiene la herramienta es el que lleva una capacidad
  al catálogo.
- **Y él propone el camino que su propia organización usa**, que es lo que aporta: *«de pronto una
  solución parte en un solo desarrollador o en un solo equipo, y así está bien, que es como lo tienes
  en este momento. Pero después sí se identifica que otros equipos están requiriendo lo mismo, entonces
  ahí se le puede llevar la petición o el ticket al equipo maintainer de esta solución, y ahí ellos lo
  agregan como solución estándar o como versión nueva de la herramienta.»* Y lo cierra con la
  precisión de que eso es un proceso de evolución de la plataforma y no necesariamente una pieza que la
  herramienta resuelva.

### El cierre (1:11:39 a 1:13:23)

- Su juicio general del demo: *«no, pero está chévere, qué bueno»*.
- El autor le entrega por chat el conjunto de preguntas cerradas, declarando que se responde aparte y
  que el reporte es anónimo por el consentimiento informado.

---

## Parte B - Preguntas cerradas

Las ocho preguntas aplicadas al cierre de la sesión, enviadas por chat y respondidas por el
participante.

| Pregunta | Escala | Respuesta |
| :-- | :-- | :-- |
| Dificultad de arrancar un proyecto con la herramienta | 1 fácil - 5 muy difícil | 2 |
| Tiempo hasta que el proyecto corre, con la herramienta | horas / días | 1 hora |
| Costo de propagar un cambio de una capacidad compartida, con un módulo incorporado | 1 bajo - 5 muy alto | 1 |
| Utilidad comprobada de la herramienta, después de usarla | 1 nula - 5 muy alta | 4 |
| Claridad de qué produce la herramienta y qué no | 1 confuso - 5 muy claro | 4 |
| Facilidad de la instalación y del primer uso | 1 difícil - 5 muy fácil | 4 |
| Confianza en el proyecto generado frente a uno hecho a mano | 1 ninguna - 5 mucha | 4 |
| Claridad del mantenimiento: cómo se actualiza y quién lo sostiene | 1 confuso - 5 muy claro | 4 |

---

## Hallazgos que produjo la sesión

Lo que el uso dejó registrado, en el orden en que apareció.

| Hallazgo | Dónde apareció |
| :-- | :-- |
| La fricción de la instalación vive en los pasos preliminares del feed privado —crear el token y el `.npmrc`—, y es donde se traba quien no ha trabajado así | 0:39 |
| La ayuda principal lista los comandos y la distinción entre plantilla y módulo queda para que alguien la explique | 5:23 a 10:20 |
| La primera pregunta del recorrido usa un término que el usuario conoce recién en la segunda, de modo que corre el riesgo de nombrar lo que no es | 11:59 a 13:38 |
| La tecla que retrocede una pregunta queda sin anunciarse en pantalla, y la lectura por defecto es que corregir cuesta empezar de cero | 14:43 a 15:29 |
| La descripción de cada capacidad se imprime debajo de la lista, donde se lee tarde o no se lee | 20:17 a 22:42 |
| La pregunta por las capacidades reutilizables llega después de los datos de identidad del producto, rompiendo el orden de los dos grupos de preguntas | 24:43 a 25:48 |
| La indentación del reporte de pasos hace que el paso que abre el README se lea como un comando | 29:38 |
| Correr los pasos del reporte limpia la terminal y se lleva la salida de la derivación | 42:16 |
| El README del producto es extenso para una persona y llena la ventana de contexto de un modelo, con el detalle y lo básico en un solo archivo | 36:19 a 39:40 |
| La carpeta `infrastructure/` de la raíz del producto aloja únicamente el documento OpenAPI, mientras cada subdominio ya tiene la suya | 52:33 a 55:52 |
| El nombre del módulo de persistencia no declara el motor cuyo adaptador implementa | 1:05:49 |

**Lo que la sesión dejó probado, y conviene decirlo junto a lo anterior.** El participante instaló del
feed, recorrió la superficie, derivó un producto, lo levantó, lo leyó archivo por archivo, incorporó
los dos módulos y los retiró, con un solo acompañamiento: la explicación del fundamento cuando la
pidió. Las dos frases que lo resumen son *«funciona re bien agregar y quitar módulos»* y, sobre la
forma del producto, *«siento que va muy de la mano una buena implementación de lo que es una
arquitectura hexagonal»*.

---

## El alcance de este registro

**Esta sesión es la participación del desarrollador externo en la evaluación**, en una llamada de
1 h 13 min, y lo que quedó registrado acá es su insumo.

Lo que el guion asignaba a esta llamada y queda para resolverse aparte:

- **La rúbrica de los nueve criterios, respondida de nuevo.** Es lo que convierte su informe del
  2026-10-28 en un «antes» comparable, y la sesión se ocupó del recorrido de la herramienta. Los
  criterios se responden en escrito, contra el producto que él mismo derivó.
- **Las cuatro preguntas de transferibilidad**, que la conversación tocó de costado: habló de cómo su
  organización lleva una solución de un equipo al catálogo común, y de los artefactos privados de Azure
  DevOps como un supuesto del entorno que en su contexto existe igual.
- **Las cuatro preguntas abiertas de cierre**, que el guion entrega al terminar la llamada.

Y **cuatro de los doce ítems cerrados** quedan sin tomar: la frecuencia con que habría que reutilizar
por copia, la divergencia esperable entre productos generados, la suficiencia del andamio para empezar
la lógica de negocio y la viabilidad de adoptarlo en el equipo.
