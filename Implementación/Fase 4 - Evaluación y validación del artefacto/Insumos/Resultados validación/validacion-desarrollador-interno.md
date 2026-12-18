# Validación: sesión con el desarrollador interno

**Entrevistador:** Jorge Andrés Facundo Solarte
**Participante:** el desarrollador interno
**Fecha:** 10 de diciembre de 2026
**Duración:** 1 h 49 min, de las 20:34 a las 22:23
**Modo:** remota, con el participante compartiendo pantalla y ejecutando él la herramienta en su propia máquina (Windows)
**Versión:** `0.40.0`, instalada del feed de la organización

La sesión tiene dos mitades. En la primera el participante instala la herramienta del feed de la
organización, deriva un producto respondiendo él el recorrido, lo levanta, lo consulta y le incorpora
dos capacidades del catálogo; el autor conduce, resuelve dudas y anota dónde se traba. En la segunda
se aplican las preguntas abiertas y el conjunto reducido de preguntas cerradas.

La fuente es la transcripción automática de la reunión, que produjo pasajes en inglés y palabras
sueltas mal reconocidas. Este registro restituye el sentido desde el contexto de la conversación y
conserva textuales las frases del participante que sostienen un juicio. Las marcas de tiempo
remiten al minuto de la llamada.

---

## Parte A - La herramienta en sus manos

### Instalación y primer contacto

**¿Cómo sentiste la instalación de la herramienta? ¿Tiene alguna complejidad o es relativamente
sencillo?** (0:04)

- "Realmente siento que es sencillo." Basta ejecutar el comando de instalación que se comparte desde
  el comienzo, y eso "agiliza mucho el proceso". No ve mayor problema en instalarla.
- Sobre compartirla dentro de un equipo de desarrollo: "mucho más sencillo, sí, sí, realmente es muy
  sencillo" (0:53).
- Corre `bsl --help` y reconoce la superficie de comandos (1:11).
- El autor le indica correr `bsl assets` para confirmar qué versiones tiene instaladas, y después
  `bsl --version` (1:29 a 1:54).

### La versión instalada y el piso de Node

Hallazgo registrado al volver sobre la instalación (11:22):

- La instalación por defecto dejó la herramienta **dieciséis versiones por detrás** de la publicada.
- La salida fue **fijar la versión explícitamente** al instalar, nombrando qué versión de la
  herramienta instalar.
- Fue necesario además **subir Node de la 22 a la 24**.

### El almacén de activos

El autor recorre `bsl assets` y explica qué ofrece la línea (11:49 a 12:23):

- Los contratos, que son los puertos que después se ven en el producto.
- La plantilla `nestjs-hexagonal-api`, para derivar proyectos NestJS en arquitectura hexagonal.
- La plantilla `azure-functions-api`.
- Que la herramienta busca que un desarrollador pueda crear sus propias plantillas, y que crear una
  es trabajo de quien sostiene la herramienta, con acceso al repositorio.

El participante responde "de acuerdo" al plan de la sesión: probarla como un desarrollador en su día
a día, dejando la lectura del código interno de la herramienta para después (12:44 a 12:59).

### Primer intento de derivación

- Elige derivar un proyecto NestJS hexagonal (13:12).
- El comando se detiene al leer la versión publicada de la plantilla. Lo intenta una segunda vez y
  tampoco corre (13:33 a 13:48).

Este es el reporte de uso desde Windows que abrió la ronda del mismo día: el gestor de paquetes se
nombraba por su nombre y el PATH ofrece bajo ese nombre un lanzador del sistema operativo, de modo
que un lanzador de procesos responde que falta.

### Soporte de Windows y la versión corregida

La llamada se retoma con el remedio ya publicado (43:05):

- "Se hizo una modificación debido a que la herramienta no estaba soportando Windows. Por lo que se
  expuso y se publicó la versión para ya poder mitigar este cambio." El participante la instala y con
  ella corre el resto de la sesión.
- El participante vuelve a elegir la plantilla hexagonal y el recorrido arranca (43:32).

### El recorrido de preguntas de `bsl new`

**La capacidad de negocio** (43:51 a 45:33)

- Primera lectura del participante: "aquí la idea es hablarle sobre lo que va a ser el producto, lo
  que necesito, lo que necesita el producto".
- El autor precisa que la capacidad de negocio es el proyecto: "en mi equipo nosotros somos dueños
  del proyecto que se llama buy now pay later", y le propone el ejemplo de su propio frente, el
  proyecto de perfilamiento.
- El participante propone primero un proyecto de venta de carros; el autor aclara que el caso de
  aplicación es un entorno bancario y que los proyectos son bancarios.
- Queda en un proyecto de **créditos preaprobados**.

**El idioma y la forma del nombre** (45:46 a 46:23)

- El participante escribe el nombre con tilde y en español, y la herramienta lo rechaza pidiendo el
  nombre capitalizado.
- El autor explica que la herramienta espera el nombre en inglés, y de ahí "trae las vainas".
- Queda como `CreditPreApproved`.

**El catálogo de capacidades del estándar** (46:23 a 47:52)

- El participante observa que "ya hay como capacidades preestablecidas".
- El autor explica de dónde vienen: el proyecto se basa en BIAN, un estándar bancario de cómo se
  construyen capacidades bancarias de forma estandarizada, y en el mundo bancario uno suele
  encontrarse con capacidades similares. Nombra `Customer Loan`, `Current Account`, `General Loan` y
  `Savings Account` como ejemplos de la lista.
- Y le muestra la última entrada del espacio de selección: declarar una capacidad que el catálogo no
  ofrece.
- El autor usa su propio producto para explicar el nivel: dentro de buy now pay later viven el
  préstamo, la transacción y el onboarding, de modo que el proyecto grande es uno y las capacidades
  que realiza son varias (47:54).

**Qué capacidades realiza su proyecto** (48:13 a 50:16)

- El participante busca cómo nombrar una **evaluación de viabilidad**: "vamos a ver si esa persona es
  viable otra vez para darle un crédito; empezamos a ver si tiene moras, si ha tenido castigos".
- Pregunta qué pasa si pone una capacidad que no esté en la lista. El autor responde que la
  herramienta la agrega como un contexto propio del producto.
- Declara entonces una capacidad fuera del catálogo, y la herramienta le pide el dominio de negocio
  que la contiene. Recorre las descripciones que la herramienta imprime de cada dominio
  —administración de clientes, ventas y servicio, canales— y el autor le propone ubicarla en el
  dominio de préstamos y depósitos, con el argumento de que un preaprobado es al final un préstamo
  (52:34 a 53:04).
- Selecciona además `Consumer Loan`, `Savings Account` y una capacidad de evaluación de riesgo.

**Lo que ese tramo deja dicho sobre el papel del estándar** (53:04 a 53:50)

- El autor aclara que esas capacidades son las que el estándar ofrece, y que "ahí hay como un mini
  spoiler de que usar la herramienta depende de entender un poco sobre Domain Driven Design y
  entender un poco sobre BIAN".
- El participante: "claro, sí, tenía razón".

**El agregado de cada capacidad** (49:43 a 54:51)

- Por cada capacidad la herramienta pregunta el nombre del agregado, con un valor por defecto si
  responde con enter.
- El autor explica el vocabulario: el agregado es la entidad que agrupa objetos de valor y entidades,
  y se accede a sus capacidades por la raíz del agregado.
- El participante nombra `Viability` la capacidad declarada fuera del catálogo y le deja el mismo
  nombre a su agregado.

**Identidad del producto** (55:20 a 57:31)

- Nombre del proyecto, en kebab case.
- Descripción. El participante pregunta si tiene que ser en inglés; el autor responde que el idioma
  ahí no lo valida, y que la descripción sirve para documentar.
- Equipo responsable y correo de quien lo genera. El autor explica para qué: "sirve para relacionar
  cada proyecto con el team que lo generó y con el responsable de su generación".
- Capacidades reutilizables del catálogo: elige **las dos**, persistencia y observabilidad.

**La revisión y la creación** (57:37 a 58:07)

- Lee la pantalla de revisión: "aquí puedo hacer cambios, sí, estoy bien". Crea el proyecto.

### Lectura del código generado (58:08 a 1:02:29)

El participante recorre el árbol del producto mientras corren los comandos de arranque, y va
nombrando lo que ve: la carpeta de pruebas, la de infraestructura, las capas.

- Pregunta por el archivo del documento OpenAPI. El autor explica que es el controlador que se
  encarga de la documentación de la API, y que expone el documento para que se pueda leer el
  proyecto.
- "Entiendo que entonces aquí funciona por módulos y cada uno tiene las tres capas." El autor
  confirma: infraestructura, dominio y aplicación, con los casos de uso de ejemplo ya creados para
  orquestar.
- Recorre el dominio —eventos, modelos, la entidad del modelo— y el repositorio con `save` y
  `findById`.
- Reconoce dónde quedó el cableado de los módulos que incorporó.

Su juicio al terminar la lectura (1:02:02):

- "Está súper interesante. Creo que ahorraba de verdad, te ahorraba bastante tiempo. Cuando inicias
  un proyecto está como ese abismo: ¿cómo empiezo?"
- Y, sobre el recorrido: "creo que requiere algo de práctica, estaba un poco confundido con las
  preguntas, con la inicialización. Al comienzo se abruma un poco porque no sabes qué estás haciendo,
  no sabes qué va a hacer con las cosas que le estás respondiendo. Creo que va un poco en la
  adaptación."

### El fallo al compilar la capacidad de evaluación de riesgo (1:03:15 a 1:04:52)

Hallazgo registrado en vivo, con el producto ya derivado:

- Al arrancar el producto, la capacidad de evaluación de riesgo falla por una propiedad que el
  agregado no tiene.
- El autor lo reconoce en el momento: "ahí quedó, hay un error en la generación. Ese módulo no lo
  había probado. ¿Me puedes mandar ese error, como para agregarle esa propiedad en el agregado?"
- Y precisa el origen: "ese la verdad no lo había probado hasta el momento, eso lo agregué hoy, que
  era una capacidad nueva. Es la primera vez que se prueba, justo lo probaste en vivo."
- El participante ofrece volver a grabar desde cero; el autor decide conservar la transcripción y
  derivar un segundo producto sin esa capacidad.

Es el hueco que el pase del mismo día cerró: la plantilla del adaptador del módulo llevaba escrita a
mano la palabra de la creación del agregado, y la capacidad de evaluación de riesgo es la que el
estándar evalúa en lugar de iniciar.

### Por qué esa es la base que la herramienta escribe (1:06:02 a 1:09:17)

Antes de volver a derivar, el participante pide analizar el producto un poco más y pregunta cómo se
definió la base de cada capacidad: "¿cómo definiste que esa fuera la base?"

Respuesta del autor:

- El estándar lista para cada capacidad bancaria muchas operaciones ya preestablecidas, y
  preguntarlas al derivar era una capa adicional de fricción para el desarrollador.
- "El proyecto o la tesis aborda a BIAN no como capacidades usables, sino como la identidad del
  proyecto": lo que el recorrido pregunta del estándar sirve para estructurar y nombrar los
  archivos, el lenguaje del proyecto.
- De ahí el criterio de la base: "lo mínimo que pide esa capacidad. Para un préstamo, lo mínimo que
  necesito es crearlo. Para una validación de riesgo yo no creo una validación de riesgo, sino que
  ejecuto una validación de riesgo."

El participante: "okay, genial".

### Dónde entra la observabilidad (1:09:17 a 1:10:03)

- El participante pregunta en qué parte se aplica la capacidad de observabilidad si la elige.
- El autor responde que se aplica en la parte de configuración, que es un archivo, y propone
  derivar el segundo producto **sin capacidades reutilizables** e incorporarlas después en vivo, para
  que vea qué agrega cada una. El participante acepta.

### Una pieza que el participante echó de menos (1:10:36)

- "¿Hay como una forma de borrar el proyecto con comando?"
- El autor: "no lo había pensado. La verdad no se me había venido a la mente, pero sí, útil."
- El propio participante relativiza enseguida: "no creo que alguien quiera borrar un proyecto solo".

### Segunda derivación (1:11:11 a 1:13:43)

- Repite el recorrido con el mismo proyecto de créditos preaprobados, dos capacidades —`Consumer
  Loan` y la de viabilidad— y sin capacidades reutilizables.
- Nota una vez que borró de más al corregir una respuesta y volvió a escribirla dentro de la misma
  pregunta.
- La herramienta imprime los pasos siguientes leídos del producto, y el participante los sigue
  (1:13:43 a 1:15:13). El autor señala la propiedad: "ese sí te va a funcionar, porque él lee la ruta
  actual en la que estés y te dice cómo deberías".

### Arranque y comprobación en ejecución (1:15:33 a 1:19:29)

- El producto arranca: "cero errores, todo bien, persistencia en memoria".
- Abre la sonda de salud desde el navegador. "El clásico health."
- Abre el documento OpenAPI: "ya tenemos el swagger. Súper bien."
- Ejecuta la operación de creación del préstamo contra el servidor y recibe respuesta; repite y
  vuelve a responder.
- Ejecuta la consulta por identificador: "ahí lo devuelve; si yo le pongo cualquier cosa, no lo
  encuentro".
- Revisa que la capacidad declarada fuera del catálogo derivó su propia operación de creación:
  "¿entonces qué hizo en viabilidad? Inicializa `Viability`. Ya entiendo qué hizo ahí."
- Confirma el sentido de lo que acaba de ejercitar: "entonces esto estamos simulando que se crea un
  préstamo, ¿cierto?"

### Incorporación de las capacidades del catálogo en vivo (1:19:37 a 1:22:56)

- Detiene la ejecución y recorre `bsl --help`, `bsl templates list` y `bsl modules list`.
- Incorpora **observabilidad** y revisa el cambio desde el control de versiones del editor.
- Nota de paso que el producto llega con su repositorio Git inicializado: "eso no lo había anotado:
  de una vez también crea el Git, genial". El autor confirma que lo crea para que el repositorio
  quede listo.
- El autor describe el alcance de ese módulo: es transversal, agrega seguimiento y observabilidad al
  proyecto, y es acotado.
- Incorpora **persistencia**, que agrega más archivos: "mira que ella te agregó más cosas".

### Qué es un módulo, dicho en la sesión (1:22:56 a 1:27:00)

- "Un módulo en el proyecto es un adaptador." El producto venía guardando el estado del préstamo en
  memoria, y el módulo de persistencia le agrega el adaptador que lo guarda en una base de datos
  embebida.
- El participante pregunta: "¿en qué punto defino la base de datos que voy a usar, o simplemente
  cambiaría el módulo? Era como módulo persistencia Postgres, por ejemplo". El autor confirma que es
  así: un módulo específico por motor.
- El autor usa como ejemplo de módulo grande la integración con un proveedor externo de validación
  de identidad con el que trabajó su equipo: "al final esa capacidad era un adaptador gigante que
  tenía toda la lógica". Mientras sea un adaptador, un módulo puede llevar toda la lógica que
  necesite.
- Ambos coinciden en que agregar módulos al catálogo es trabajo de quien sostiene la herramienta:
  "sí, los desarrolladores de la herramienta, sí".
- El autor muestra que un módulo también se retira y se actualiza, y para qué sirve actualizarlo
  durante la vida del producto: cuando el módulo cambia de versión, el desarrollador lo actualiza y
  recibe los contratos y las funciones nuevas.

### El estado del producto (1:27:04 a 1:28:40)

- `bsl status` dentro del proyecto: de qué forma se derivó, sus ocho puntos de inserción, sus dos
  puertos, qué módulos tiene incorporados y en qué versión, y si hay versión nueva disponible.
- El autor nombra la propiedad que eso sostiene: "las cosas que son externas a vos, como los
  módulos, vos solo deberías encargarte de actualizarlos, pero no deberían interrumpir tu ciclo de
  desarrollo. Vos ahorita cambiaste el módulo de persistencia, pero si seguís utilizando la API no
  debería haber efecto para vos."
- El participante: "correcto. Okay, súper bien."

### Lo que dijo al cerrar el uso (1:28:49 a 1:30:29)

- Sobre la persistencia: "me gustó mucho este módulo de persistencia. A veces es muy tedioso esa
  tarea de crear un repositorio, que también respete el contrato con base al puerto, y hacer esas
  funciones que se usan en todo lado, como encontrar, guardar. Eso es algo que siempre toma tiempo y
  que se usa en todos los proyectos."
- Sobre la forma del producto: "está interesante la forma en que aplican el DDD en NestJS,
  entendiendo que ya es un framework que está pensado para trabajar con su estructura de
  controladores y módulos. Son temas muy ambiguos, como método hexagonal en un framework como Nest, y
  creo que la forma en que se aplicó en esta ocasión es muy interesante, además de ser muy fácil de
  entender. Que en cada módulo tengas tus tres capas me parece que permite que se vuelva muy
  escalable y más entendible el proyecto."

### Las seis tareas del guion y lo que la sesión dejó

| Tarea del guion | Lo que quedó registrado |
| :-- | :-- |
| Instalar la herramienta del feed y ver qué plantillas hay | Hecho por el participante, con la versión fijada explícitamente y Node subido a la 24. Las dos plantillas listadas |
| Derivar un proyecto con la plantilla hexagonal, respondiendo él las preguntas | Hecho dos veces: la primera con cinco capacidades, una de ellas declarada fuera del catálogo y otra que falló al compilar; la segunda con dos capacidades |
| Levantar el proyecto y comprobar que responde: sondas, documento OpenAPI y página de documentación | Hecho. Sonda de salud y documento OpenAPI abiertos en el navegador, más la creación y la consulta del agregado ejecutadas contra el servidor |
| Incorporar el módulo de persistencia del catálogo | Hecho en vivo, con el cambio revisado desde el control de versiones, y antes el de observabilidad |
| Reiniciar y comprobar que el dato sigue ahí | Sin ejercer. La sesión cerró el tramo con las manos con las dos incorporaciones hechas y el producto detenido |
| Elegir una capacidad que le tocaría construir de verdad y empezar su primera operación de negocio | Eligió la capacidad —la evaluación de viabilidad de un crédito preaprobado, declarada fuera del catálogo— y la derivó, con su operación de creación publicada y la del préstamo ejecutada contra el servidor. Escribir una operación propia queda sin ejercer |

---

## Parte B - Preguntas abiertas

### ¿En estos cuatro o cinco meses arrancaste algún proyecto nuevo en el laboratorio? (1:31:41)

- Sí: una ramificación del proyecto de perfilamiento, que es el proyecto que mencionó en la primera
  entrevista.

### ¿Cuánto te tomó dejarlo listo para empezar a desarrollar? (1:32:37)

- "Realmente sí es un poco tardío el tema de tener un proyecto en blanco y empezar a definir las
  arquitecturas que vas a usar, los patrones de diseño. Empieza a volverse un tema que toma tiempo:
  toca sentarse, toca hablar con el equipo, definir, y empezar a que todos estemos en la misma
  sintonía para que el desarrollo siga un lineamiento."
- Su estimado: **alrededor de una semana**, entre hacer definiciones y crear el repositorio. "Sí te
  podría decir que alrededor de una semana."

### ¿Tuviste que incorporar a ese proyecto algo que otro ya tenía? (1:34:12)

- Sí. Servicios que ya se usaban en el otro proyecto se empezaron a usar también ahí, y se conectó a
  las mismas bases de datos.
- La razón: "compartían muchas similitudes. Entonces sí, persistimos la misma base de datos,
  aprovechando que era como una ramificación del proyecto anterior."

### ¿Qué cambió desde la última vez que hablamos? ¿Lo abordas de una manera más fácil ahora? (1:35:06)

- Haber inicializado proyectos antes en la misma organización da una guía: "entrar al proyecto
  anterior, ver qué carpetas se generaron, hacer como una copia en estructuras".
- "Entonces no te digo que no es tan tardío como el primer proyecto que se desarrolló. Sin embargo,
  también requiere tiempo: requiere tiempo de entrar a comparar con otros proyectos, cómo se
  realizó, empezar a copiar estructuras de carpetas, estructuras en los nombres."
- "No es tan tardío como el primero, pero igual sí toma su tiempo."

### ¿Se ha hecho algo para mejorar esto? (1:36:47)

- "No se ha hecho nada. Realmente la estrategia es esa de empezar a copiar lo que se pueda copiar. Es
  como lo único que agiliza el proceso. Pero que haya una solución que nos haya permitido empezar el
  proyecto sin usar estas estrategias de copiar, **que no es una estrategia para nada profesional**,
  no, no hay nada implementado."
- Lo único que sí ayuda: "creo que el uso de la IA sí ayuda un poco a veces a iniciar un proyecto, y
  eso es una realidad. Entonces, como 'tengo esta estructura de carpetas, ayúdame a iniciar este
  proyecto'. Y la IA a veces hace lo que se le antoja, pero de cierta forma se te agiliza un poco el
  proceso."

### ¿Fue el resultado que esperabas? (1:38:19)

- "Realmente sí. De hecho, tiene más cosas de las que esperaba: pensaba algo mucho más sencillo."
- "Me sorprendió gratamente. Yo soy muy fan de tener carpetas ordenadas, del desarrollo por módulos,
  que cada cosa te diga qué va a hacer y todo esté en su mundo. Creo que se implementó de una muy
  buena forma en esta iniciativa."
- "El hecho de que se haga mediante comandos de la terminal, para mí agiliza bastante el proceso y se
  me hace muy sencillo de usar."
- "Sí, creo que necesita práctica, al igual que todas las tecnologías nuevas. Sin embargo, después de
  **unos dos o tres días de práctica**, creo que puede volverse una herramienta de uso diario que
  agiliza el desarrollo de cualquier nueva feature de un proyecto, además de iniciar un proyecto
  desde cero."
- Y señala como valor propio lo que sirve después de derivar: "ya con un proyecto inicializado, el
  hecho de que puedas agregar módulos, de que puedas agregar contexts, como se llaman aquí, para
  nuevas funcionalidades. Me parece un gran valor agregado."

### ¿Qué sería necesario para que se adopte en tu equipo o en el laboratorio? (1:40:21)

- "En primer lugar, aprenderlo a usar. Una vez aprendí a usarlo, promoverla con el equipo."
- Declara una condición del contexto: "algo que sí veo es que igual uno no inicia proyectos todos los
  días". Y enseguida dónde esa condición sí se cumple: "creo que sí agiliza bastante el proceso para
  cuando estás desde un punto cero, algo que es muy normal en el laboratorio, donde solemos sacar
  proyectos constantemente por la parte de innovación. Entonces, para todos esos líderes de proyecto,
  esta adopción de la herramienta luego de una promoción ayudaría en gran forma a cada uno de los
  desarrolladores."
- Y pide una medida como palanca de adopción: "además de eso, como una muestra de por qué usarla:
  cuánto me tardo haciéndolo sin esto, cuánto me tardo con el uso de la herramienta. Creo que esa
  comparación puede incitarlos a que la quieran seguir usando."

### ¿Podría adaptarse a la estructura y al conocimiento que maneja el equipo? (1:42:03)

- "El hecho de que estés implementando arquitectura hexagonal hace de plano que sí sea algo viable
  para implementar en los proyectos de banco, ya que es a lo que le apuntamos en cada uno de los
  desarrollos backend."
- "La respuesta es sí: la adopción de la herramienta sí va con los lineamientos que tenemos en
  laboratorio."

### Si solo pudieras pedir un cambio, ¿cuál sería? (1:43:02)

- "La verdad, sí me costó un poco al comienzo entender qué se me estaba pidiendo, porque no sabía qué
  iba a realizar. Son varias preguntas para inicializar el proyecto, y de pronto no sé si puede
  volverse algo abrumador para ciertos usuarios, que a veces quieren solo darle empezar y que ya se
  cree mágicamente."
- "Es también como ese miedo al desconocimiento que hay al momento de usar una herramienta nueva.
  Creo que simplemente sería eso: hacerlo un poco más amigable para los nuevos usuarios. De resto, ya
  una vez ves el resultado, entiendes por qué tantas preguntas. Pero está como esa incertidumbre: ¿por
  qué me está preguntando todo esto? ¿Qué le respondo? Como que quiero ya ver algo."

**¿Sentís que con una interfaz la experiencia sería más amena?** (1:44:25)

- "No sabría si decirte que una interfaz sea necesaria." Pone como medida el propio arranque de
  NestJS: "aunque sea algo muy completo, realmente inicializarlo no tiene muchos pasos, y las cosas
  que te pide son muy puntuales. Ya más adelante puedes ir agregando las funcionalidades que
  necesites. Y todo lo hace por CLI, no es necesario tampoco una interfaz."
- Lo que pide en su lugar: "simplemente sería tema de copys, o de guías en el mismo CLI. No se me
  ocurrió ahorita una solución concreta, pero sí es como el único dolor que tuve como usuario nuevo."

**Lo que agregó sobre la documentación** (1:45:52)

- "No sé si el repo tenga una documentación guiada mostrando algún ejemplo. Creo que eso sería de
  ayuda: algún ejemplo visual usando la herramienta, ya sea en el repo, ya sea un video, algo que
  facilite a los usuarios primerizos entender la herramienta."
- El autor responde que el tutorial completo existe y viaja con la herramienta, y que no se lo había
  compartido antes de la sesión. Comparte pantalla y lo recorre: cómo instalarla, cómo configurar el
  acceso al feed de la organización, cómo ver qué ofrece la organización y qué plantillas hay, qué va
  a preguntar el recorrido, cómo crear un servicio, cuáles son las capacidades, cómo correrlo y cómo
  incorporar una capacidad nueva (1:46:21 a 1:47:42).
- El participante mantiene el pedido sobre esa base: "sí, gustó un video que simplemente muestre
  inicializando y luego lo que crea, o algo así" (1:48:11).

---

## Parte C - Preguntas cerradas

Las nueve preguntas aplicadas al cierre de la sesión, enviadas por chat y respondidas por el
participante.

| Pregunta | Escala | Respuesta |
| :-- | :-- | :-- |
| Dificultad de arrancar un proyecto con la herramienta | 1 fácil - 5 muy difícil | 2 |
| Tiempo hasta que el proyecto corre, con la herramienta | horas / días | 15 minutos |
| Costo de propagar un cambio de una capacidad compartida, con un módulo incorporado | 1 bajo - 5 muy alto | 2 |
| Utilidad comprobada de la herramienta, después de usarla | 1 nula - 5 muy alta | 4 |
| Claridad de qué produce la herramienta y qué no | 1 confuso - 5 muy claro | 3 |
| Facilidad de la instalación y del primer uso | 1 difícil - 5 muy fácil | 4 |
| Confianza en el proyecto generado frente a uno hecho a mano | 1 ninguna - 5 mucha | 5 |
| Claridad del mantenimiento: cómo se actualiza y quién lo sostiene | 1 confuso - 5 muy claro | 3 |
| Viabilidad de adoptarlo en el equipo | 1 inviable - 5 muy viable | 5 |

---

## Hallazgos que produjo la sesión

Lo que el uso en vivo dejó registrado, en el orden en que apareció.

| Hallazgo | Dónde apareció |
| :-- | :-- |
| La instalación por defecto trajo una versión muy anterior a la publicada, y el camino fue fijar la versión explícitamente | 11:22 |
| El piso de Node obligó a subir el entorno del participante de la 22 a la 24 | 11:22 |
| `bsl new` se detuvo al leer la versión publicada de la plantilla, en Windows, dos veces seguidas | 13:12 a 13:48 |
| La capacidad de evaluación de riesgo derivó un producto que no compila, por el término con que nombra la creación del agregado | 1:03:15 a 1:04:52 |
| El recorrido de preguntas se entiende después de ver el resultado, y el participante pide copys y guías dentro del propio CLI | 1:02:29 y 1:43:17 |
| El tutorial de la herramienta no llegó al participante antes de la sesión, y él pide además un ejemplo visual o un video | 1:45:52 |
| Un comando que retire un producto derivado es una pieza que el participante buscó | 1:10:36 |

Los dos primeros hallazgos los resolvió el participante dentro de la sesión. El tercero lo resolvió
el pase del mismo día que publicó la corrección, con el gestor de paquetes iniciado por la ruta
absoluta del Node que corre la herramienta. El cuarto lo resolvió el pase del mismo día que hizo que
el wiring de un módulo lea el término de la creación del registro del producto.

---

## El alcance de este registro

**Esta sesión es la participación completa del desarrollador interno.** Fue una, de 1 h 49 min, y lo
que quedó registrado acá es todo el insumo que aporta a la evaluación.

Dos cosas que el guion le asignaba fuera de la sesión conducida quedan, por eso, sin ejercer, y las
dos están declaradas como límite en las mediciones de la fase:

- Pasar el producto generado por el analizador estático de la organización sin adaptarlo antes, que
  es el criterio textual de RNF-03.
- Estimar las seis tareas que la herramienta no cubre: crear el repositorio y sus permisos, definir
  la integración continua, configurar el despliegue, crear la base de datos, enganchar las revisiones
  previas al push y resolver autenticación.

Y tres de los doce ítems cerrados del guion quedan con su respuesta de agosto sin par: la frecuencia
con que habría que reutilizar por copia, la divergencia esperable entre productos generados y la
suficiencia del andamio para empezar la lógica de negocio.
