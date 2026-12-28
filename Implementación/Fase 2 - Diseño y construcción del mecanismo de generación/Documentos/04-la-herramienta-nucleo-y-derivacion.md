# La herramienta: núcleo y derivación

## 1. El núcleo y las operaciones

La herramienta CLI se reparte en dos piezas, que son el núcleo y las operaciones que corren sobre él.

**El núcleo** resuelve lo que cualquier operación necesita, sin saber qué hace ninguna. Sabe aplicar un cambio sobre un directorio sin saber qué dice ese cambio, y sabe traer un activo del catálogo sin saber qué se hará con él.

**Una operación** resuelve un acto sobre un producto derivado, como crearlo o incorporarle una capacidad reutilizable, y declara como dato lo que necesita para ejecutarlo.

**Hoy son ocho comandos**, y cubren cuatro frentes: crear un producto, consultar el almacén de plantillas, operar sobre las capacidades reutilizables de un producto que ya existe y preguntar en qué estado está.

![][cap5]

| Pieza | Núcleo | Operación |
| :---- | :---- | :---- |
| Punto de entrada, argumentos y ayuda | Sí | Declara sus parámetros |
| Contrato de operación y su registro | Sí | — |
| Resolución de la entrada | El mecanismo | Declara qué puntos resuelve |
| Reglas del modelo de variabilidad | Sí | — |
| Normalización de nombres | Las funciones | Dónde se aplica cada forma |
| Catálogo, pin y obtención de un activo | Sí | Invoca el resolutor |
| Registro de un producto derivado | Lo lee y lo valida | Escribe lo que corresponda |
| Plan de cambios y escritura | Lo aplica | Lo produce |
| Contenido de cada archivo generado | — | Sí |
| Errores y códigos de salida | Las clases | Usa las existentes |

## 2. Organización del paquete

La herramienta CLI se organiza por responsabilidad, en seis grupos. La estructura canónica rige a los productos de la familia, y de ella la herramienta adopta la disciplina de fondo, que es un centro puro y los efectos confinados en adaptadores detrás de puertos.

![][image4]

El árbol es el del paquete publicado, con `bin/bsl.mjs` como el comando que el gestor instala y `scripts/` con los circuitos de verificación, que viven en el repositorio y quedan fuera del paquete.

| Grupo | Qué contiene |
| :---- | :---- |
| `core/` | El contrato, los puertos, la resolución de la entrada, el evaluador, los nombres del estándar, el motor de plantillas, los activos y el plan de cambios |
| `operations/` | Una carpeta por operación, y el registro que las enumera |
| `adapters/` | Un adaptador por puerto |
| `cli/` | Argumentos, despacho, ayuda y código de salida |
| `model/`, `domain-space/`, `assets/` | El modelo de variabilidad, el espacio de selección y el pin de versiones |
| `main.ts` | El punto de entrada, que comprueba la versión del entorno |

La vista de arquitectura muestra lo mismo un nivel más arriba, sin nombrar una carpeta. Sigue a una operación cualquiera: resuelve la entrada, arma el plan y lo aplica, y en esos tres pasos consume las piezas del núcleo; esas piezas alcanzan el exterior por los seis puertos y cada puerto lo realiza el adaptador que queda debajo. La contención dice de quién es cada parte y la dirección de las flechas dice que la dependencia apunta siempre hacia adentro.

![][image2]

**El núcleo no importa ninguna operación.** Enumerarlas obliga a importarlas, así que el registro vive en `operations/` y el despacho en `cli`, que depende del núcleo y recibe las operaciones al invocarlo. El analizador estático hace cumplir esa dirección de dependencia, acotada por ruta.

## 3. Qué declara una operación, y la ayuda que genera

Una operación declara como dato su nombre, su resumen y sus parámetros, y expone una función de ejecución. Con esa declaración el núcleo construye el análisis de argumentos, la validación y la ayuda.

*Archivo: `src/core/operation.ts` - la declaración de un parámetro y la de una operación*

```ts
export interface ParameterDeclaration {
  readonly name: string;
  readonly type: ParameterType;
  readonly description: string;
  // La operación no corre sin el valor
  readonly required?: boolean;
  // En una terminal se pregunta por él
  readonly asked?: boolean;
  readonly defaultValue?: ParameterValue;
  // Título bajo el cual la ayuda lo lista
  readonly group?: string;
}

export interface Operation {
  readonly name: string;
  readonly summary: string;
  // Lo que el núcleo necesita para analizar la invocación y escribir la ayuda
  readonly parameters: readonly ParameterDeclaration[];
  readonly positionals?: readonly PositionalDeclaration[];
  readonly examples?: readonly string[];
  execute(input: OperationInput, context: OperationContext): Promise<void>;
}
```

**`required` y `asked` son dos campos.** El primero dice que la operación no corre sin el valor y el segundo que en una terminal se pregunta por él, de modo que la derivación puede exigir nueve valores y seguir siendo invocable sin una sola bandera.

**El punto de extensión es el arreglo del registro.** Una operación nueva se escribe en su carpeta y se nombra ahí con una línea, y lo que la herramienta hace queda determinado por su versión.

**Seis banderas globales las resuelve el núcleo**, y ninguna operación las declara.

| Bandera | Qué hace |
| :---- | :---- |
| `--help` | La ayuda general, o la de un comando |
| `--version` | La versión de la herramienta |
| `--dry-run` | Imprime el plan y deja el disco intacto |
| `--non-interactive` | Resuelve sin preguntar, y falla nombrando lo que falta |
| `--registry <url>` | Fija la dirección del registro |
| `--asset-source <id>=<ruta>` | Toma un activo de una ruta local, repetible y relativa al directorio de la invocación |

El análisis de argumentos se apoya en la biblioteca estándar del entorno y valida cada valor contra la declaración de la operación, de modo que una bandera desconocida, una obligatoria ausente o un valor con el tipo equivocado producen un error de uso que la nombra.

**La ayuda se construye con esas declaraciones**, de modo que una operación nueva aparece documentada sin escribir un texto de ayuda.

![][cap4]

La salida es la de la versión `0.40.0`, con las seis banderas globales recortadas porque la tabla anterior las declara. Cada pieza de ella sale de un dato que la operación declara.

| Lo que la operación declara | Lo que produce en la ayuda |
| :---- | :---- |
| Un argumento sin bandera | La línea de invocación, con el argumento entre ángulos si es obligatorio |
| `required` y `asked` | La marca `(required)` o `(required; asked when omitted)` |
| `group` | El título bajo el cual se lista un parámetro |
| `examples` | El bloque con que cierra la ayuda |

La ayuda de la derivación queda así en cuatro bloques, con sus nueve parámetros obligatorios marcados y sus quince banderas repartidas por etapa del modelo.

## 4. Los puertos del núcleo

El núcleo alcanza el exterior por seis puertos, uno por clase de efecto, y cada puerto declara lo que el núcleo necesita en lugar de lo que la tecnología ofrece.

| Puerto | Qué hace su adaptador |
| :---- | :---- |
| Sistema de archivos | Lee y escribe archivos |
| Registro de paquetes | Consulta y descarga un paquete con el gestor, que ya resuelve la autenticación |
| Preguntas | Conduce el recorrido en la terminal |
| Reporte | Escribe la salida estándar y la de error |
| Reloj | Entrega la fecha del sistema |
| Ejecutor de comandos | Inicia un proceso hijo |

**El ejecutor de comandos recibe el ejecutable y sus argumentos por separado**, en lugar de una línea de shell, de modo que cada argumento viaje tal como se escribió y un directorio con un espacio en el nombre llegue entero. Como puerto, una prueba comprueba con qué argumentos se habría invocado al gestor o a git sin ejecutar ninguno.

**El gestor de paquetes se inicia con el Node que corre la herramienta**, por la ruta absoluta de su punto de entrada, porque lo que el PATH ofrece bajo su nombre es un lanzador del sistema operativo y un lanzador de procesos inicia ejecutables. Un comando que es un ejecutable, como git, se inicia por su nombre, con lo que el PATH de quien ejecuta decide cuál responde. La resolución es la misma en los tres sistemas operativos, así que lo que una prueba ejercita en uno es lo que los otros ejecutan.

**El reloj es un puerto** porque el registro del producto declara el momento de la derivación, y con el reloj detrás de un puerto dos corridas de la misma prueba escriben el mismo archivo, que es lo que vuelve verificable el determinismo que RF-05 exige.

**La forma de la salida vive en el adaptador.** Una operación declara qué escribe, y el adaptador de consola decide el color, el ancho de las columnas y la alineación. Aplica color cuando la salida va a una terminal, de modo que una canalización reciba texto limpio, y muestra el banner al abrir una operación en terminal interactiva.

**El adaptador de preguntas decide tres cosas.**

- **Ninguna lista se enrolla**, y se muestra entera cuando la terminal tiene lugar. Las dos preguntas más densas del recorrido son la elección de las capacidades del estándar, que ofrece trece opciones, y la revisión final, que ofrece una por respuesta dada.
- **El rechazo ocurre en su sitio.** Una pregunta de texto viaja con la condición que su respuesta satisface y una selección múltiple con el mínimo que acepta, de modo que el adaptador refresca la pregunta en su lugar y conserva las respuestas anteriores, que es lo que RNF-01 pide. La condición la declara el modelo de variabilidad.
- **Las dos teclas con que se abandona una pregunta son de la terminal.** La tecla de escape retrocede una pregunta y la interrupción sale, y las dos llegan al núcleo como señales. La decodificación queda en la plataforma, que distingue un escape solo del escape que abre la secuencia de una flecha.

## 5. Cómo se resuelve la entrada

Una operación con variabilidad recibe sus valores por tres vías, y las tres alimentan la misma tubería, de modo que la ejecución asistida y la automatizada producen la misma entrada resuelta.

| Vía | Forma | Para qué |
| :---- | :---- | :---- |
| Banderas | `--project-name term-deposit-api` | Una línea reproducible en un script |
| Archivo | `--input product.json` | Repetir una derivación |
| Preguntas | El recorrido en la terminal | Uso asistido, y lo que falta |

**La precedencia va de mayor a menor en cuatro escalones**, que son la bandera, el archivo, el valor por defecto del modelo y la pregunta. Con eso `--input product.json --project-name otro-nombre` deriva con todo lo del archivo salvo el nombre, y `--project-name x` en una terminal pregunta solo lo que falta.

**La pregunta es el último paso de esa tubería** y corre solo para los puntos que siguen sin valor, de modo que el recorrido asistido admite lo mismo que el automático. Cada punto se pregunta cuando su expresión de oferta se cumple, y la forma de la pregunta sale de su tipo, que es texto, confirmación, selección simple o selección múltiple.

**La plantilla se decide antes de la primera pregunta del modelo**, de modo que un rechazo por plantilla inexistente o por catálogo ilegible llegue antes de que nadie escriba nada. Cuando el catálogo ofrece más de una y la invocación no la nombra, se pregunta, con una opción por plantilla ofrecida y lo que cada una deriva como pista.

![][cap1]

La captura es esa primera pantalla, con la herramienta instalada del feed, y muestra las dos opciones, la descripción de la que está bajo el cursor y la línea de teclas. Es el camino que ninguna prueba automática recorre, porque los dos circuitos corren con banderas.

**Cada punto se resuelve por separado**, y el núcleo aporta además una función que vuelve a preguntar uno. Es lo que permite que la derivación cierre con una revisión enmendable, en la que corregir una respuesta conserva todas las demás.

![][cap3]

La revisión con los nueve puntos ya resueltos, que es la última pantalla del recorrido. Lo que muestra es lo que la derivación va a escribir, con la capacidad del estándar y su grupo, el agregado y las capacidades reutilizables a incorporar, y una opción por respuesta para corregirla sin perder las demás.

**La validación nombra la forma que el punto declara.** Aplica el patrón y la longitud máxima del modelo, y cuando el valor no la cumple, el mensaje da un ejemplo que la satisface y repite lo que llegó.

```
aggregateName must use PascalCase. Example: TermDeposit. Received: 'bolsillo'.
```

**Una selección devuelve el valor elegido y el registro completo de la opción**, porque las reglas y las plantillas leen campos de ese registro y no solo su identificador. De dónde salen las opciones lo aporta la operación, con una función que la derivación implementa contra el espacio de selección de dominio y la incorporación de una capacidad reutilizable contra el catálogo.

![][cap6]

La pregunta que ofrece las doce capacidades del espacio de selección, con la capacidad de negocio ya contestada arriba, el nombre de negocio al lado del nombre del estándar, el grupo y la definición de la que está bajo el cursor, el mínimo de una que la restricción del modelo impone, y la última opción, que abre el camino de declarar una capacidad fuera del catálogo.

**Elegidas las capacidades, el recorrido abre un bloque de preguntas por cada una**, de modo que un producto que realiza dos lo recorre dos veces.

![][cap7]

El bloque de una capacidad del catálogo, donde la única decisión es el nombre del agregado, precargado con la contracción que sugiere su entrada.

![][cap8]

El bloque de una capacidad declarada fuera del catálogo, que crece con lo que el estándar ya no aporta, que es el dominio de negocio entre los nueve y el nombre de la capacidad. El área de negocio se deriva del dominio elegido.

![][cap9]

Las decisiones del proyecto, que se preguntan después de las de cada capacidad y de las que salen el directorio que se escribe y los metadatos con que el producto se publica.

**Resueltos los nueve puntos, la creación ofrece las capacidades reutilizables** del catálogo que sirven a la forma que la plantilla elegida deriva, y lo elegido se incorpora en cuanto el producto derivado está escrito. Con una plantilla a la que ningún módulo sirve, la pregunta no se hace.

![][cap10]

La última pregunta del recorrido, con las dos capacidades que hoy sirven a la forma hexagonal y la definición de la que está bajo el cursor.

**La selección completa se comprueba contra el modelo de características antes de construir el plan**, con toda característica obligatoria presente, cada cardinalidad respetada y las dos reglas entre ramas cumplidas, y la comprobación nombra la regla que rechaza. Un producto se escribe cuando su configuración es válida.

## 6. El evaluador de las reglas

El modelo de variabilidad declara sus reglas como texto, y el núcleo las lee con un intérprete de **gramática cerrada**. Es el mismo que lee la condición de un bloque dentro de una plantilla, de modo que la línea tiene una sola gramática y un solo lugar donde ampliarla.

| Forma admitida | Qué afirma | Ejemplo |
| :---- | :---- | :---- |
| `<id>` | La respuesta es verdadera o trae valor | `publishes` |
| `!<expr>` | Lo contrario de la expresión | `!takesBody` |
| `<expr> => <expr>` | Si se cumple la primera, se cumple la segunda | `businessDomain => capability.some(s => s.declared)` |
| `<id>.length <op> <entero>` | Cuántos valores trae una selección múltiple | `serviceDomains.length >= 1` |
| `<id>.unique` | Ningún valor de la lista se repite | `aggregateNames.unique` |
| `<id>.some(o => o.<campo>)` | Alguna opción elegida tiene ese campo en verdadero | `capability.some(s => s.declared)` |
| `<id>.some(o => o.<campo> == '<valor>')` | Alguna opción elegida lleva ese valor en ese campo | `operations.some(o => o.actionTerm != 'Retrieve')` |
| `<id> == '<valor>'` | La respuesta es igual a ese valor, y `!=` lo inverso | `qualifierPascal == ''` |
| `<id> == <id>` | Dos respuestas son iguales, y `!=` lo inverso | `aggregateName == capabilityName` |
| `<id>.includes('<valor>')` | La selección contiene ese valor | `serviceDomains.includes('Term Deposit')` |

**La expresión se lee y no se ejecuta**, de modo que nada de lo que llegue al modelo corra con los permisos de quien deriva, y una regla de una forma nueva se admite ampliando la gramática.

**Una regla mal escrita falla al verificar la herramienta.** Una prueba recorre todas las reglas del modelo real y comprueba que el evaluador las admita, así que una expresión fuera de la gramática rompe la verificación. El esquema valida la forma del archivo y la prueba valida la gramática de sus expresiones, porque un esquema no alcanza a expresar una gramática.

## 7. Cómo se resuelven los activos

El resolutor recibe el identificador de una entrada del catálogo y devuelve un directorio en disco con la versión que resolvió, igual para una plantilla, para el contrato y para un módulo.

**Un activo se obtiene en ejecución**, con lo que un módulo publicado después de la herramienta llega por el mismo mecanismo que una plantilla. El determinismo lo sostiene el pin de versiones.

**La dirección del registro sale del entorno de quien ejecuta**, leída de la configuración del espacio de nombres de la línea y sobreescribible por bandera. Cuando no está configurada, la herramienta falla nombrando el dato que falta en lugar de escribir un producto que no se puede instalar. La consulta se pide sin espacios de trabajo, porque dentro de un paquete de un monorepo el gestor se niega a responderla y esa negativa se leería como un registro sin configurar.

**El catálogo se resuelve con tres fuentes en orden.**

| Fuente | Cuándo responde |
| :---- | :---- |
| La ruta que da la invocación | Cuando la invocación la nombra |
| La última versión que sirve el registro | Cuando el registro responde, cacheada por versión |
| La copia instalada con la herramienta | Cuando el registro no responde |

Cuál de las tres respondió se informa en la salida. La dependencia que la herramienta declara sobre el catálogo es ese piso y no la fuente, de modo que el catálogo gana una entrada sin que la versión fijada se mueva. Lo que determina la estructura de un producto es el contenido de la plantilla, que sigue fijada por el pin, y lo que el catálogo decide es qué activos existen.

**Los artefactos declarativos viajan compilados.** El modelo, el espacio de selección y el pin se consultan en memoria porque la operación los necesita al declarar sus parámetros, antes de que exista contexto o puerto alguno, mientras que las plantillas se leen del disco y viajan como archivos.

## 8. Lo que el núcleo lee y escribe sobre un producto

Toda operación posterior a la derivación trabaja sobre un producto derivado que ya existe, y el núcleo aporta las dos piezas que ninguna de ellas reimplementa, que son la lectura de su registro y la escritura de un plan de cambios.

**La lectura localiza el registro desde un directorio hacia arriba**, lo valida y lo entrega, y deja el disco intacto.

**El repositorio de una plantilla se rechaza por el campo `kind` de su registro**, que es lo que distingue un producto derivado del activo de la línea, de modo que una operación corrida dentro de la plantilla no se aplique sobre ella.

**Dos campos del registro son opcionales**, el agregado y la entrada con que el producto se derivó, porque un producto escrito antes de que esos campos existieran se sigue leyendo.

**La versión del esquema se compara por su versión mayor**, en los tres lectores que la hacen, de modo que un campo agregado en una versión menor deja legible todo producto derivado hasta entonces.

**La escritura ocurre sobre un plan.** Una operación produce el plan y el núcleo lo aplica, que es lo que hace posibles la escritura transaccional, la vista previa y la prueba sin disco. El juego de clases de cambio es cerrado.

| Clase | Qué hace | Quién la introduce |
| :---- | :---- | :---- |
| `write` | Escribe un archivo nuevo | Fase 2 |
| `copy` | Copia los bytes del origen | Fase 2 |
| `edit-at-marker` | Inserta texto en un marcador declarado, o falla si falta | Fase 2 |
| `rewrite` | Reemplaza el contenido de un archivo existente | Fase 3 |
| `replace-region` | Reemplaza lo que hay entre las dos marcas de una región | Fase 3 |
| `delete` | Retira un archivo generado que conserva su huella | Fase 3 |
| `delete-region` | Retira una región generada, marcas incluidas | Fase 3 |

**El escritor decide cómo se materializa el plan**, con lo que un rechazo ocurre antes de abrir un archivo.

| Situación | Comportamiento del escritor |
| :---- | :---- |
| Crea archivos sobre un destino vacío | Se materializa en un temporal y se mueve al destino al terminar |
| Crea archivos sobre un destino con contenido | Falla antes de escribir, nombrando el destino |
| Edita un archivo existente | Se edita en el temporal y se reemplaza cuando todas las ediciones tuvieron éxito |
| Falla cualquier cambio | El destino queda intacto |
| Vista previa | Imprime el plan ordenado por ruta |

## 9. El motor de plantillas

Una plantilla es un archivo de texto con marcadores, y lo que puede decidir está enumerado en tres construcciones del motor y dos tablas cerradas. Esa enumeración es lo que mantiene a una plantilla como dato, en lugar de código del activo que la herramienta ejecutaría.

```
{{nombre}}  {{nombre|transform}}
{{#when <expresión>}} … {{:else}} … {{/when}}
{{#each <lista>}} … {{/each}}        {{#each <lista> between="\n\n"}} … {{/each}}
```

| Tabla cerrada | Contenido |
| :-- | :-- |
| Transforms | `pascal` `camel` `kebab` `snake` `upperSnake` `words` `title` `plural` `lowerFirst` `compact` `tsLiteral` |
| Formas de la condición | Las diez que el evaluador de reglas admite |

**La condición la lee el evaluador de reglas**, que es el mismo que lee una restricción del modelo, de modo que una plantilla se expresa dentro de una gramática que ya existe y no nombra ninguna función.

**Un marcador sin valor es un error**, igual que un transform o una etiqueta que el motor no reconoce, y los tres aparecen como defecto del activo en la verificación del paquete que lo posee.

**La vista previa muestra el plan entero**, porque la evaluación de un marcador, de una condición y de una repetición ocurre al construirlo.

**El mecanismo vive en la herramienta.** La morfología del idioma llega a la plantilla como el vocabulario de transforms y la cirugía sobre un JSON como la clase de cambio `json`, mientras que las huellas, el reloj, el repositorio, la instalación, el respaldo, las preguntas, el registro y el catálogo son de la herramienta porque producen el producto en lugar de formar parte de él.

**Dos piezas siguen en la herramienta como punto de extensión**, que son los nombres que el estándar impone sobre una operación y el modelo de variabilidad. Llevarlas a dato exige transforms encadenados en el motor.

**La incorporación de una capacidad reutilizable usa un motor que solo sustituye marcadores.** Un módulo escribe líneas de cableado, y con eso alcanza para todo lo que las reglas de composición necesitan.

*Archivo: `src/core/templates/render.ts` - el motor que usa la composición de un módulo*

```ts
import { UsageError } from '../errors';

/** Values a template is rendered with, by marker name. */
export type RenderContext = Readonly<Record<string, string>>;

const TOKEN = /\{\{([a-zA-Z][a-zA-Z0-9]*)\}\}/g;

export function render(template: string, context: RenderContext): string {
  return template.replace(TOKEN, (_match, name: string) => {
    const value = context[name];
    // Un marcador sin valor es un error, y no se sustituye por vacío
    if (value === undefined) {
      throw new UsageError(`Template marker '${name}' has no value.`);
    }
    return value;
  });
}
```

## 10. La derivación de un producto

El activo de una plantilla contiene un agregado real con sus operaciones, y un producto derivado puede pedir otro agregado con operaciones que el activo no trae. Derivar es entonces interpretar la plantilla con los valores de la entrada resuelta, de modo que el producto salga de la misma fuente que el activo.

El ensamblaje recorre seis etapas, de resolver los activos del catálogo a reportar los pasos que siguen.

| Etapa | Qué hace |
| :---- | :---- |
| Resolver la plantilla | Traduce el identificador de la entrada del catálogo a un directorio en disco con la versión resuelta, y lee de ahí su manifiesto |
| Comprobar la selección | Contrasta lo elegido con las reglas de la línea, y un rechazo las nombra antes de que exista un archivo |
| Armar el ámbito | Convierte las respuestas en los valores que las plantillas leen, con un ámbito del producto, uno por capacidad y uno por operación, y los nombres del estándar ya derivados |
| Resolver el vocabulario | Aplica las cuatro primitivas en el orden que se necesitan, porque una lista se declara primero, un grupo lee una lista, un plegado lee cualquiera de las dos y un elemento se elige al final |
| Construir el plan | Recorre el catálogo de archivos entrada por entrada, evalúa su condición, la expande sobre lo que repite y produce un cambio según su clase, con la ruta y el contenido renderizados |
| Aplicar y reportar | El escritor materializa el plan completo en un solo paso, y el reporte nombra lo que el producto quedó declarando y los pasos que siguen |

**La derivación es un intérprete.** Lee el catálogo de archivos del manifiesto de la plantilla, arma el scope con las cuatro primitivas del vocabulario, que son `lists`, `groups`, `derived` y `picks`, y por cada entrada produce un cambio del plan según su clase, con una firma que no nombra framework, estándar ni carpeta de un producto. El catálogo de archivos de un producto es dato de la plantilla y no código de la herramienta, y el intérprete que lo recorre ocupa 242 líneas.

**Los nombres que el estándar impone son el último trozo de lógica de dominio en la herramienta**, y quedan declarados como punto de extensión.

| Elemento | Regla | Ejemplo |
| :---- | :---- | :---- |
| Directorio del módulo | `src/contexts/<agregado en kebab>/` | `src/contexts/term-deposit/` |
| Clase del caso de uso | `{ActionTerm}{Agregado}{Calificador}UseCase` | `ExecuteTermDepositInterestUseCase` |
| Archivo del caso de uso | kebab de la clase, sin el sufijo de rol | `execute-term-deposit-interest.use-case.ts` |
| Clase del evento | `{Agregado}{Calificador}{TérminoEnParticipio}` | `TermDepositInterestExecuted` |
| Base de la ruta | agregado en kebab, en plural | `/term-deposits` |

El calificador es lo que queda del identificador de la operación después de quitar el término de acción, y la base de la ruta lo ignora, porque lo gana una operación que el equipo agrega con un nombre propio. **Límite asumido**, la pluralización cubre las terminaciones regulares del inglés, y un plural irregular se corrige editando el segmento de la ruta en el producto, que es del equipo que lo recibe y que RNF-02 admite editar.

**Tres reglas sostienen el determinismo que RF-05 exige.**

| Regla | Qué asegura |
| :---- | :---- |
| Las listas se ordenan por los términos de acción de la línea | Que el orden en que se eligieron no cambie los archivos |
| Los fragmentos se unen en orden fijo con un separador fijo | Que el orden dentro de un archivo sea el mismo en cada corrida |
| El renderizado usa solo los valores de la entrada resuelta | Que el contenido no dependa del momento ni del entorno |

**El momento de la derivación es el único valor que difiere entre dos corridas**, y el registro del producto lo guarda para que se pueda auditar cuándo se derivó, así que la comparación de determinismo corre sobre el árbol completo con ese campo apartado.

**El producto de referencia es el oráculo del motor.** Rendir las plantillas con la entrada del agregado de referencia y comparar el resultado con los archivos del activo, byte a byte, es lo que mantiene unidos al activo y a sus plantillas.

**El reporte cierra la derivación con los pasos siguientes.** El comando deja las dependencias sin instalar, porque instalarlas tarda y exige acceso al registro, mientras que derivar corre sin red cuando el activo ya está en caché.

![][cap2]

La captura es la derivación completa de un producto de tres operaciones, con la herramienta instalada del feed, y el bloque de previsualización quedó recortado con su marca porque repite aplicado el que le sigue. Su último tramo es lo que esta sección describe, con cada paso llevando el comando que corre, el copiado nombrando el archivo que esta forma de producto tiene y la línea de cierre apuntando al readme.

**Todo paso se lee del plan aplicado.**

| Paso | De dónde sale |
| :---- | :---- |
| Instalar las dependencias | Cuando el producto trae un manifiesto de paquete |
| Copiar el archivo de entorno | Del archivo creado terminado en `.example`, al mismo nombre sin el sufijo |
| Arrancar el producto | Del script de desarrollo, y del de arranque cuando no declara el primero |
| Verificarlo | Cuando el producto declara ese script |

**Un paso que corre un script muestra el comando que corre**, leído de los scripts del producto, de modo que la herramienta externa que una forma necesita se nombre antes de que el paso la pida.

**El plan aplicado es la fuente y no el manifiesto de la plantilla**, que puede declarar algo que su producto no cumple, y leer el plan funciona también para la plantilla de un tercero que no declare nada. Lo que una forma necesita más allá de esos comandos lo escribe la plantilla en el README del producto, y el reporte cierra apuntando ahí.

**El comando inicializa el repositorio del producto** y deja un commit inicial con todo lo generado, salvo que se le pida omitirlo, porque ese commit es la línea de base contra la que se ve qué modificó el equipo, que es lo que RNF-02 protege y lo que la actualización de una capacidad reutilizable distingue. Cuando git falta, la herramienta avisa y termina con el producto escrito.

**Los pasos que el reporte indica dejan el producto corriendo.**

![][cap11]

El producto recién derivado arrancado con su script de desarrollo, sin que nadie haya escrito una línea: compila sin errores, mapea las dos rutas de su capacidad junto a las de salud, documento de API y página, y atiende en su puerto. Los dos archivos del visor y el apagado que provoca el cierre de la captura quedaron recortados con su marca.

**El resumen nombra lo que la derivación dejó**, con la capacidad y el agregado, las operaciones cuyo efecto de negocio queda al equipo, dónde persiste el producto, qué hace con sus eventos de dominio y qué capacidades reutilizables se incorporan a continuación. La línea de persistencia dice lo que la derivación escribió, que es memoria, y cuando hay capacidades elegidas dice que es así antes de ellas, porque el producto compuesto persiste en una base de datos. La línea de los eventos sale de las características que el manifiesto de la plantilla declara realizar.

## 11. Errores y códigos de salida

Un comando que se usa en una canalización necesita que su código de salida distinga un error de quien lo usa de un fallo del entorno.

| Clase | Código | Qué agrupa |
| :---- | :---- | :---- |
| Éxito | 0 | La operación terminó |
| Error de uso | 1 | Bandera desconocida, valor fuera de su patrón, regla incumplida, dato obligatorio ausente, directorio que no es un producto |
| Error de entorno | 2 | Registro sin configurar, activo inexistente, versión sin pin, destino con contenido, fallo al obtener un paquete |
| Cancelado | 130 | Quien lo corrió pidió salir antes de que se escribiera algo |
| Error interno | 70 | Un fallo no previsto, informado como defecto de la herramienta |

**La versión del entorno se comprueba antes de importar nada**, en el punto de entrada, porque el manifiesto declara el piso de Node y el gestor de paquetes se limita a advertirlo. Cuando la versión es anterior, la herramienta escribe cuál necesita y cuál encontró, y termina con el código de error de entorno.

**El reporte nombra el piso del producto derivado**, leído del `engines.node` que el plan acaba de escribir y comparado con la versión que corre, de modo que quien derivó lo lea antes del paso que lo necesita. El dato sale del producto por la misma razón que los demás pasos del reporte, y un rango que dice más que un piso queda nombrado en el manifiesto y en el readme del producto.

**El núcleo devuelve el código de salida** y la composición lo traduce a la terminación del proceso, con lo que una prueba invoca al despachador y lee su resultado sin morir con él.

[image2]: <../Insumos/Diagramas/MG-04_fig2_componentes_de_la_herramienta.svg>
[image4]: <../Insumos/Diagramas/MG-04_fig4_estructura_de_la_herramienta.svg>
[cap4]: <../Insumos/Evidencias/MG-04_cap4_ayuda_de_la_herramienta.png>
[cap5]: <../Insumos/Evidencias/MG-04_cap5_comandos_de_la_herramienta.png>
[cap1]: <../Insumos/Evidencias/MG-04_cap1_recorrido_interactivo.png>
[cap2]: <../Insumos/Evidencias/MG-04_cap2_derivacion_de_un_producto.png>
[cap3]: <../Insumos/Evidencias/MG-04_cap3_revision_enmendable.png>
[cap6]: <../Insumos/Evidencias/MG-04_cap6_seleccion_de_capacidades.png>
[cap7]: <../Insumos/Evidencias/MG-04_cap7_decisiones_de_la_capacidad.png>
[cap8]: <../Insumos/Evidencias/MG-04_cap8_capacidad_declarada.png>
[cap9]: <../Insumos/Evidencias/MG-04_cap9_decisiones_del_proyecto.png>
[cap10]: <../Insumos/Evidencias/MG-04_cap10_capacidades_reutilizables.png>
[cap11]: <../Insumos/Evidencias/MG-04_cap11_producto_en_ejecucion.png>
