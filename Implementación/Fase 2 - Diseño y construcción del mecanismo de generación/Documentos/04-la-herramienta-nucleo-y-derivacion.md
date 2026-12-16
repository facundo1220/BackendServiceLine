# La herramienta: núcleo y derivación

## 1. El núcleo y las operaciones

La herramienta CLI se reparte en dos piezas, y de esa división sale todo lo demás que este documento describe.

**El núcleo** resuelve lo que cualquier operación necesita, sin saber qué hace ninguna. Sabe aplicar un cambio sobre un directorio sin saber qué dice ese cambio, y sabe traer un activo del catálogo sin saber qué se hará con él.

**Una operación** resuelve un acto sobre un producto derivado —crearlo, incorporarle una capacidad reutilizable, decir qué lleva— y declara como dato lo que necesita para ejecutarlo.

**El criterio del reparto** es que el núcleo decide cómo se hace algo que toda operación necesita, y la operación decide qué se hace.

| Pieza | Núcleo | Operación |
| :---- | :---- | :---- |
| Punto de entrada, análisis de argumentos y ayuda | Sí | Declara sus parámetros |
| Contrato de operación y el registro que las enumera | Sí | — |
| Resolución de la entrada por banderas, archivo y preguntas | El mecanismo | Declara qué puntos resuelve |
| Evaluación de las reglas del modelo de variabilidad | Sí | — |
| Normalización de nombres | Las funciones | Decide dónde se aplica cada forma |
| Catálogo, pin de versiones y obtención de un activo | Sí | Invoca el resolutor |
| Lectura del registro de un producto derivado | Lectura y validación | Escribe lo que corresponda |
| Plan de cambios y escritura transaccional | Sí | Produce el plan |
| Contenido de cada archivo generado | — | Sí |
| Errores y códigos de salida | Las clases | Usa las clases existentes |

## 2. Organización del paquete

La herramienta CLI se organiza por responsabilidad, en seis grupos. La estructura canónica rige a los productos de la familia, y de ella la herramienta adopta la disciplina de fondo, que es un centro puro y los efectos confinados en adaptadores detrás de puertos.

| Grupo | Qué contiene |
| :---- | :---- |
| `core/` | Lo común a toda operación, con el contrato, los puertos, la resolución de la entrada, el evaluador de reglas, los nombres del estándar, el motor de plantillas, los activos, la lectura del registro de un producto, el plan de cambios y las clases de error |
| `operations/` | Una carpeta por operación, y el registro que las enumera |
| `adapters/` | La realización de cada puerto contra el entorno donde corre la herramienta |
| `cli/` | La composición, con el análisis de argumentos, el despacho, la ayuda y la traducción de un error a su código de salida |
| `model/`, `domain-space/`, `assets/` | El modelo de variabilidad, el espacio de selección de dominio y el pin de versiones |
| `main.ts` | El punto de entrada, que comprueba la versión del entorno y despacha |

Los grupos, los puertos por los que el núcleo alcanza el exterior y los adaptadores que los satisfacen son lo que la vista de componentes muestra.

![][image2]

**El centro es puro.** El núcleo alcanza el sistema de archivos, el proceso, la ejecución de comandos y las preguntas únicamente por sus puertos, de modo que cada pieza se prueba con dobles escritos a mano, sin directorio temporal, sin red y sin terminal. La composición de rutas se admite, porque opera sobre cadenas. El analizador estático hace cumplir la regla acotada por ruta, y un adaptador sí alcanza esos módulos porque realizarlos es su función.

**El registro de operaciones vive en `operations/`.** Enumerarlas obliga a importarlas, y el núcleo conserva su independencia de ellas aportando el contrato de una operación en lugar de la lista de las que existen. El despacho vive en `cli`, que depende del núcleo, y recibe las operaciones en sus servicios, de modo que una prueba despacha contra un registro propio.

## 3. Qué declara una operación, y la ayuda que genera

Una operación es un objeto declarativo. Declara como dato su nombre, su resumen y sus parámetros, y expone una función de ejecución; con esa declaración el núcleo construye el análisis de argumentos, la validación y la ayuda.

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

**La declaración es dato y no código.** Agregar una operación cuesta escribir qué recibe y qué hace, porque el análisis de argumentos, la validación y la ayuda ya existen y tratan igual a todas.

**`required` y `asked` son dos campos.** El primero dice que la operación no corre sin el valor y el segundo que en una terminal se pregunta por él, de modo que la derivación puede exigir nueve valores y seguir siendo invocable sin una sola bandera.

**El punto de extensión es el arreglo del registro.** Una operación nueva se escribe en su carpeta y se nombra ahí con una línea, y lo que la herramienta hace queda determinado por su versión.

**Seis banderas globales las resuelve el núcleo**, y ninguna operación las declara.

| Bandera | Qué hace |
| :---- | :---- |
| `--help` | Muestra la ayuda general o la del comando |
| `--version` | Muestra la versión de la herramienta |
| `--dry-run` | Imprime el plan de cambios y deja el disco intacto |
| `--non-interactive` | Resuelve sin preguntar, y falla nombrando lo que falta |
| `--registry <url>` | Fija la dirección del registro de paquetes |
| `--asset-source <id>=<ruta>` | Resuelve un activo desde una ruta local, repetible y resuelta contra el directorio desde el que se invocó el comando |

El análisis de argumentos se apoya en la biblioteca estándar del entorno y valida cada valor contra la declaración de la operación, de modo que una bandera desconocida, una obligatoria ausente o un valor con el tipo equivocado producen un error de uso que la nombra.

**La ayuda se construye con esas declaraciones**, de modo que una operación nueva aparece documentada sin escribir un texto de ayuda.

```
$ bsl --help
 BACKEND SERVICE LINE · 0.40.0

Command-line tool of the backend service line.

Usage: bsl <command> [options]

Commands:
  new             Generates a product of the line from the base asset
  templates list  Lists the templates the organization offers
  templates show  Tells what a template offers and what a product of it is made of
  modules list    Lists the modules the line offers and what this product does with each one
  modules add     Incorporates a module of the catalog into a product
  modules update  Moves an incorporated module to another version
  modules remove  Takes an incorporated module out of a product
  status          Tells what a product carries and which of its modules are behind the catalog

Still working, use these instead:
  add             bsl modules add
  update          bsl modules update
  assets          bsl modules list

Global options:
  -h, --help                    Show this help, or the help of a command
  -v, --version                 Show the version of the tool
      --dry-run                 Show the change plan without writing anything
      --non-interactive         Never ask; fail naming what is missing
      --registry <url>          Override the registry address
      --asset-source <id=path>  Resolve an asset from a local path

Examples:
  bsl templates list            See what the organization offers to start from
  bsl new                       Create a project, answering what it asks
  bsl new term-deposit-api      The same, with the project already named
  bsl modules add persistence   Incorporate a module into the project here
  bsl status                    See what this project carries and what is behind
  bsl new --help                See everything a command accepts
```

La salida es la de la versión `0.40.0`, con el banner recortado. Cada pieza sale de un dato que la operación declara, y así es como cada una llega a la pantalla.

| Lo que la operación declara | Lo que produce en la ayuda |
| :---- | :---- |
| Un argumento sin bandera | La línea de invocación y su bloque, con el argumento entre ángulos si es obligatorio y entre corchetes si no |
| `required` y `asked` | La marca `(required)` o `(required; asked when omitted)` |
| `group` | El título bajo el cual se lista un parámetro, y lo que no declara grupo va al final |
| `examples` | El bloque con que cierra la ayuda |

La derivación llega así a una ayuda de **cuatro bloques**, con sus **nueve parámetros obligatorios** marcados y sus quince banderas repartidas por etapa del modelo, que es lo que vuelve legible una lista de ese tamaño.

## 4. Los puertos del núcleo

El núcleo alcanza el exterior por seis puertos, uno por clase de efecto, y cada puerto declara lo que el núcleo necesita en lugar de lo que la tecnología ofrece.

| Puerto | Qué hace su adaptador |
| :---- | :---- |
| Sistema de archivos | Lee y escribe sobre el sistema de archivos del entorno |
| Registro de paquetes | Consulta y descarga un paquete con el gestor de paquetes |
| Preguntas | Conduce el recorrido interactivo en la terminal |
| Reporte | Escribe en la salida estándar y en la de error, con color ANSI |
| Reloj | Entrega la fecha del sistema |
| Ejecutor de comandos | Inicia un proceso hijo y espera su resultado |

**El registro de paquetes se consulta con el gestor de paquetes.** Resuelve la autenticación contra el feed con la configuración de quien ejecuta, descarga el paquete y lo extrae, de modo que ninguna credencial se lee dentro de la herramienta.

**El ejecutor de comandos recibe el ejecutable y sus argumentos por separado**, en lugar de una línea de shell, de modo que cada argumento viaje tal como se escribió y un directorio con un espacio en el nombre llegue entero. Como puerto, una prueba comprueba con qué argumentos se habría invocado al gestor o a git sin ejecutar ninguno.

**El gestor de paquetes se inicia con el Node que corre la herramienta**, por la ruta absoluta de su punto de entrada, porque lo que el PATH ofrece bajo su nombre es un lanzador del sistema operativo y un lanzador de procesos inicia ejecutables. Un comando que es un ejecutable, como git, se inicia por su nombre, con lo que el PATH de quien ejecuta decide cuál responde. La resolución es la misma en los tres sistemas operativos, así que lo que una prueba ejercita en uno es lo que los otros ejecutan.

**El reloj es un puerto** porque el registro del producto declara el momento de la derivación, y con el reloj detrás de un puerto dos corridas de la misma prueba escriben el mismo archivo, que es lo que vuelve verificable el determinismo que RF-05 exige.

**La forma de la salida vive en el adaptador.** Una operación declara qué escribe, y el adaptador de consola decide el color, el ancho de las columnas y la alineación; aplica color cuando la salida va a una terminal, de modo que una canalización reciba texto limpio, y muestra el banner al abrir una operación en terminal interactiva.

**La forma de una pregunta también**, y el adaptador decide tres cosas.

- **Ninguna lista se enrolla**, y se muestra entera cuando la terminal tiene lugar. Es lo que vuelve legibles las dos preguntas más densas del recorrido, que son la revisión final, con una opción por respuesta dada y otras tres por cada capacidad que el producto realice, y la elección de las capacidades del estándar, que ofrece las doce del espacio más la declarada fuera del catálogo.
- **El rechazo ocurre en su sitio.** Una pregunta de texto viaja con la condición que su respuesta satisface y una selección múltiple con el mínimo que acepta, de modo que el adaptador refresca la pregunta en su lugar y conserva las respuestas anteriores, que es lo que RNF-01 pide. La condición la declara el modelo de variabilidad.
- **Las dos teclas con que se abandona una pregunta son de la terminal.** La tecla de escape retrocede una pregunta y la interrupción sale, y las dos llegan al núcleo como señales. La decodificación queda en la plataforma, que distingue un escape solo del escape que abre la secuencia de una flecha.

## 5. Cómo se resuelve la entrada

Una operación con variabilidad recibe sus valores por tres vías, y las tres alimentan la misma tubería, de modo que la ejecución asistida y la automatizada producen la misma entrada resuelta.

| Vía | Forma | Para qué |
| :---- | :---- | :---- |
| Banderas | `--project-name term-deposit-api` | Una línea reproducible en un script, sin archivo intermedio |
| Archivo | `--input product.json`, con el documento del modelo de variabilidad | Automatización y repetición de una derivación |
| Preguntas | Sin nada declarado, o para completar lo que falta | Uso asistido en terminal |

**La precedencia va de mayor a menor en cuatro escalones**, que son la bandera, el archivo, el valor por defecto del modelo y la pregunta. De ahí salen sus dos consecuencias de uso, porque `--input product.json --project-name otro-nombre` deriva con todo lo del archivo salvo el nombre, y `--project-name x` en una terminal pregunta solo lo que falta.

**La vía interactiva es el último paso de la tubería** y corre solo para los puntos que siguen sin valor, con lo que la validación y las reglas se mantienen una sola vez y el recorrido asistido admite exactamente lo mismo que el automático.

**La plantilla se decide antes de la primera pregunta del modelo**, de modo que un rechazo por plantilla inexistente o por catálogo ilegible llegue antes de que nadie escriba nada. Cuando el catálogo ofrece más de una y la invocación no la nombra, se pregunta, con una opción por plantilla ofrecida y lo que cada una deriva como pista.

![][cap1]

La captura es esa primera pantalla, con la herramienta instalada del feed. Es el camino que ninguna prueba automática recorre, porque los dos circuitos corren con banderas, y lo que muestra son las dos opciones, la descripción de la que está bajo el cursor y la línea de teclas.

**Cada punto se resuelve por separado**, y el núcleo aporta además una función que vuelve a preguntar uno. Es lo que permite que la derivación cierre con una revisión enmendable, en la que corregir una respuesta conserva todas las demás.

**La validación nombra la forma que el punto declara.** Aplica el patrón y la longitud máxima del modelo, y cuando el valor no la cumple, el mensaje da un ejemplo que la satisface y repite lo que llegó.

```
aggregateName must use PascalCase. Example: TermDeposit. Received: 'bolsillo'.
```

**Un punto se ofrece según su expresión de oferta**, y una invocación que trae un valor contra esa condición se rechaza. Los valores por defecto resuelven un literal o la lectura de un campo de una opción ya elegida, y la pregunta se elige según el tipo del punto, que es texto, confirmación, selección simple o selección múltiple.

**La resolución devuelve respuestas y registros.** Una selección deja el valor elegido y el registro completo de la opción, porque las reglas y las plantillas leen campos de ese registro y no solo su identificador.

**La operación aporta de dónde salen las opciones.** El núcleo recibe una función que las resuelve, que la derivación implementa contra el espacio de selección de dominio y la incorporación de una capacidad reutilizable contra el catálogo.

**La selección cierra con las capacidades reutilizables.** Resueltos los nueve puntos, la creación ofrece las del catálogo que sirven a la forma que la plantilla elegida deriva, y lo elegido se incorpora en cuanto el producto derivado está escrito. La oferta se filtra con las formas que el catálogo declara de cada módulo, de modo que una plantilla a la que ningún módulo sirve resuelve esa regla del modelo de características por ausencia de oferta. El tiempo de ligado se conserva, porque una capacidad liga al componer sobre un producto que ya existe.

**Y cierra comprobando el árbol.** Antes de construir el plan, la selección entera se comprueba contra el modelo de características, con toda característica obligatoria presente, cada cardinalidad respetada y las dos reglas entre ramas cumplidas, y la comprobación nombra la regla que rechaza. Las restricciones del modelo de variabilidad deciden qué se ofrece y rechazan en la pregunta que produjo la respuesta, y esta comprobación decide si la selección completa es una configuración que la línea admite, de modo que un producto se escribe cuando su configuración es válida.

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

**La expresión se lee y no se ejecuta.** Un archivo de datos sigue siendo datos, de modo que nada de lo que llegue al modelo corre con los permisos de quien deriva, y el precio es que una regla de una forma nueva se admite ampliando la gramática.

**Una regla mal escrita falla al verificar la herramienta.** Una prueba recorre todas las reglas del modelo real y comprueba que el evaluador las admita, así que una expresión fuera de la gramática rompe la verificación. El esquema valida la forma del archivo y la prueba valida la gramática de sus expresiones, porque un esquema no alcanza a expresar una gramática.

## 7. Cómo se resuelven los activos

El resolutor recibe el identificador de una entrada del catálogo y devuelve un directorio en disco con la versión que resolvió, igual para una plantilla, para el contrato y para un módulo.

**Un activo se obtiene en ejecución.** Así llega también un módulo publicado después de la herramienta, que es lo que la Fase 3 necesita incorporar y actualizar, con un solo mecanismo de obtención para los tres tipos. El determinismo lo sostiene el pin de versiones, y el acceso al registro ya lo necesita el producto derivado para instalar su contrato.

**La dirección del registro sale del entorno de quien ejecuta**, leída de la configuración del espacio de nombres de la línea y sobreescribible por bandera. Cuando no está configurada, la herramienta falla nombrando el dato que falta en lugar de escribir un producto que no se puede instalar. La consulta se pide sin espacios de trabajo, porque dentro de un paquete de un monorepo el gestor se niega a responderla y esa negativa se leería como un registro sin configurar.

**Pedirla al entorno es pedir lo que el entorno ya sabe**, porque quien deriva un producto resuelve su contrato desde el registro de todos modos, y con eso la dirección queda fuera del código de la herramienta, que es la agnosticidad de registro que el marco exige.

**El catálogo se resuelve con tres fuentes en orden.**

| Fuente | Cuándo responde |
| :---- | :---- |
| La ruta que da la invocación | Siempre que la invocación la nombre, que es el camino de desarrollo y de los circuitos |
| La última versión que sirve el registro | Cuando el registro responde, cacheada por versión |
| La copia instalada con la herramienta | Cuando el registro no responde, que es el piso que deja operar sin red |

Cuál de las tres respondió se informa en la salida. La dependencia que la herramienta declara sobre el catálogo es ese piso y no la fuente, de modo que el catálogo gana una entrada sin que la versión fijada se mueva. Lo que determina la estructura de un producto es el contenido de la plantilla, que sigue fijada por el pin, y lo que el catálogo decide es qué activos existen.

**Los artefactos declarativos viajan compilados.** El modelo, el espacio de selección y el pin se consultan en memoria porque la operación los necesita al declarar sus parámetros, antes de que exista contexto o puerto alguno, mientras que las plantillas se leen del disco y viajan como archivos.

## 8. Lo que el núcleo lee y escribe sobre un producto

Toda operación posterior a la derivación trabaja sobre un producto derivado que ya existe, y el núcleo aporta las dos piezas que ninguna de ellas reimplementa, que son la lectura de su registro y la escritura de un plan de cambios.

**La lectura localiza el registro desde un directorio hacia arriba**, lo valida y lo entrega, y deja el disco intacto.

**El repositorio de una plantilla se rechaza por el campo `kind` de su registro**, que es lo que distingue un producto derivado del activo de la línea, de modo que una operación corrida dentro de la plantilla no se aplique sobre ella.

**Dos campos del registro son opcionales**, el agregado y la entrada con que el producto se derivó, porque un producto escrito antes de que esos campos existieran se sigue leyendo.

**La versión del esquema se compara por su versión mayor**, en los tres lectores que la hacen, de modo que un campo agregado en una versión menor deja legible todo producto derivado hasta entonces. La comparación era por igualdad exacta mientras la prosa del propio archivo declaraba la regla por mayor, y quedaba latente porque nadie había subido el número.

**La escritura ocurre sobre un plan.** Una operación produce el plan y el núcleo lo aplica, que es lo que hace posibles la escritura transaccional, la vista previa y la prueba sin disco. El juego de clases de cambio es cerrado.

| Clase | Qué hace | Quién la introduce |
| :---- | :---- | :---- |
| `write` | Escribe un archivo nuevo con el contenido que la operación entrega | Fase 2 |
| `copy` | Copia los bytes del origen, sin leer el contenido | Fase 2 |
| `edit-at-marker` | Inserta texto en un marcador declarado de un archivo existente, o falla si el marcador no está | Fase 2 |
| `rewrite` | Reemplaza el contenido completo de un archivo que ya existe | Fase 3 |
| `replace-region` | Reemplaza lo que hay entre las marcas de apertura y cierre de una región | Fase 3 |
| `delete` | Retira un archivo generado del producto, y solo mientras conserve la huella que la herramienta registró | Fase 3 |
| `delete-region` | Retira una región generada entera, marcas incluidas, dejando el archivo sin rastro de ella | Fase 3 |

**El escritor decide cómo se materializa el plan**, con lo que un rechazo ocurre antes de abrir un archivo.

| Situación | Comportamiento del escritor |
| :---- | :---- |
| El plan solo crea archivos y el destino no existe o está vacío | Se materializa en un directorio temporal y se mueve al destino al terminar |
| El plan solo crea archivos y el destino tiene contenido | Falla antes de escribir, nombrando el destino. No sobrescribe ni fusiona |
| El plan edita un archivo existente | El archivo se lee del destino, se edita en el temporal y se reemplaza al final, cuando todas las ediciones tuvieron éxito |
| Falla cualquier cambio | No queda nada escrito en el destino |
| Vista previa | Se imprime el plan, ordenado por ruta, y no se escribe nada |

## 9. El motor de plantillas

Una plantilla es un archivo de texto con marcadores, y lo que puede decidir está enumerado en tres construcciones del motor y dos tablas cerradas. Esa enumeración es lo que mantiene a una plantilla como dato, en lugar de un lenguaje de programación escrito en JSON que terminaría corriendo código del activo dentro de la herramienta.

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

**Lo que vive en la herramienta es el mecanismo**, y queda nombrado pieza por pieza. La morfología del idioma se expone como el vocabulario de transforms, la cirugía sobre un JSON como la clase de cambio `json`, y las huellas, el reloj, la inicialización del repositorio, la instalación de dependencias, el respaldo, las preguntas, el registro, el catálogo y los códigos de salida quedan como parte de la herramienta porque producen el producto en lugar de formar parte de él.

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

**La derivación es un intérprete.** Lee el catálogo de archivos del manifiesto de la plantilla, arma el scope con las cuatro primitivas del vocabulario —`lists`, `groups`, `derived` y `picks`— y por cada entrada produce un cambio del plan según su clase, con una firma que no nombra framework, estándar ni carpeta de un producto. El catálogo de archivos de un producto es dato de la plantilla y no código de la herramienta, y el intérprete que lo recorre ocupa 242 líneas.

**Los nombres que el estándar impone son el último trozo de lógica de dominio en la herramienta**, y quedan declarados como punto de extensión.

| Elemento | Regla | Ejemplo |
| :---- | :---- | :---- |
| Directorio del subdominio | `src/contexts/<agregado en kebab>/` | `src/contexts/term-deposit/` |
| Clase del caso de uso | `{ActionTerm}{Agregado}{Calificador}UseCase` | `ExecuteTermDepositInterestUseCase` |
| Archivo del caso de uso | kebab de la clase, sin el sufijo de rol | `execute-term-deposit-interest.use-case.ts` |
| Clase del evento | `{Agregado}{Calificador}{TérminoEnParticipio}` | `TermDepositInterestExecuted` |
| Base de la ruta | agregado en kebab, en plural | `/term-deposits` |

El calificador es lo que queda del identificador de la operación después de quitar el término de acción, y la base de la ruta lo ignora, porque lo gana una operación que el equipo agrega con un nombre propio. **Límite asumido**, la pluralización cubre las terminaciones regulares del inglés, y un plural irregular se corrige editando el segmento de la ruta en el producto, que es del equipo que lo recibe y que RNF-02 admite editar.

![][image1]

**Tres reglas sostienen el determinismo que RF-05 exige.**

| Regla | Qué asegura |
| :---- | :---- |
| Las listas se ordenan por el orden en que la línea declara sus términos de acción | Que dos bases con los mismos términos en distinto orden escriban los mismos archivos |
| Los fragmentos se componen en orden fijo y se unen con un separador fijo | Que el orden de los métodos de un archivo sea el mismo en cada corrida |
| El renderizado trabaja solo con los valores de la entrada resuelta | Que el contenido no dependa del momento ni del entorno |

**El momento de la derivación es el único valor que difiere entre dos corridas**, y el registro del producto lo guarda para que se pueda auditar cuándo se derivó, así que la comparación de determinismo corre sobre el árbol completo con ese campo apartado.

**El producto de referencia es el oráculo del motor.** Rendir las plantillas con la entrada del agregado de referencia y comparar el resultado con los archivos del activo, byte a byte, es lo que mantiene unidos al activo y a sus plantillas, y es la prueba con la que se comprobó cada paso de la reescritura del motor.

**El reporte cierra la derivación con los pasos siguientes.** El comando deja las dependencias sin instalar, porque instalarlas tarda y exige acceso al registro, mientras que derivar corre sin red cuando el activo ya está en caché.

![][cap2]

La captura es la derivación completa de un producto de tres operaciones, con la herramienta instalada del feed, y el bloque de previsualización quedó recortado con su marca porque repite aplicado el que le sigue. Su último tramo es lo que esta sección describe, con cada paso llevando el comando que corre, el copiado nombrando el archivo que esta forma de producto tiene y la línea de cierre apuntando al readme.

**Todo paso se lee del plan aplicado.**

| Paso | De dónde sale |
| :---- | :---- |
| Instalar las dependencias | Aparece cuando el producto trae un manifiesto de paquete |
| Copiar el archivo de entorno | Del archivo que el plan creó terminado en `.example`, al mismo nombre sin el sufijo |
| Arrancar el producto | Del script de desarrollo del producto, y del de arranque cuando no declara el primero |
| Verificarlo | Aparece cuando el producto declara ese script |

**Un paso que corre un script muestra el comando que corre**, leído de los scripts del producto, de modo que la herramienta externa que una forma necesita se nombre antes de que el paso la pida.

**El producto escrito es la fuente de esos pasos.** Un manifiesto de plantilla puede declarar algo que su producto no cumple, mientras que el plan es el producto, y leerlo funciona además para la plantilla de un tercero que no declare nada. Lo que una forma necesita más allá de esos comandos lo escribe la plantilla en el README del producto, y el reporte cierra apuntando ahí.

**El comando inicializa el repositorio del producto** y deja un commit inicial con todo lo generado, salvo que se le pida omitirlo, porque ese commit es la línea de base contra la que se ve qué modificó el equipo, que es lo que RNF-02 protege y lo que la actualización de una capacidad reutilizable distingue. Cuando git falta, la herramienta avisa y termina con el producto escrito.

**El resumen nombra lo que la derivación dejó**, con la capacidad y el agregado, las operaciones cuyo efecto de negocio queda al equipo, dónde persiste el producto, qué hace con sus eventos de dominio y qué capacidades reutilizables se incorporan a continuación. La línea de persistencia dice lo que la derivación escribió, que es memoria, y cuando hay capacidades elegidas dice que es así antes de ellas, porque el producto compuesto persiste en una base de datos. La línea de los eventos sale de las características que el manifiesto de la plantilla declara realizar.

## 11. Errores y códigos de salida

Un comando que se usa en una canalización necesita que su código de salida distinga un error de quien lo usa de un fallo del entorno.

| Clase | Código | Qué agrupa |
| :---- | :---- | :---- |
| Éxito | 0 | La operación terminó |
| Error de uso | 1 | Bandera desconocida, valor que no cumple su patrón, regla del modelo incumplida, dato obligatorio ausente, directorio que no es un producto |
| Error de entorno | 2 | Registro sin configurar, activo inexistente o retirado, versión sin pin, destino con contenido, fallo al obtener un paquete |
| Cancelado | 130 | Quien corrió el comando pidió salir antes de que se escribiera algo |
| Error interno | 70 | Cualquier fallo no previsto. Se informa como defecto de la herramienta |

**La versión del entorno se comprueba antes de importar nada**, en el punto de entrada, porque el manifiesto declara el piso de Node y el gestor de paquetes se limita a advertirlo. Cuando la versión es anterior, la herramienta escribe cuál necesita y cuál encontró, y termina con el código de error de entorno.

**El reporte nombra el piso del producto derivado**, leído del `engines.node` que el plan acaba de escribir y comparado con la versión que corre, de modo que quien derivó lo lea antes del paso que lo necesita. El dato sale del producto por la misma razón que los demás pasos del reporte, y un rango que dice más que un piso queda nombrado en el manifiesto y en el readme del producto.

**El núcleo devuelve el código de salida** y la composición lo traduce a la terminación del proceso, con lo que una prueba invoca al despachador y lee su resultado sin morir con él.

[image1]: <../Insumos/Diagramas/MG-04_fig1_derivacion_de_una_operacion.svg>
[image2]: <../Insumos/Diagramas/MG-04_fig2_componentes_de_la_herramienta.svg>
[cap1]: <../Insumos/Evidencias/MG-04_cap1_recorrido_interactivo.png>
[cap2]: <../Insumos/Evidencias/MG-04_cap2_derivacion_de_un_producto.png>
