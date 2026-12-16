# Caracterización como Línea de Producto de Software

## 1. Enfoque adoptado

Una línea de producto de software es un conjunto de sistemas intensivos en software que comparten un conjunto común y gestionado de características. Esos sistemas satisfacen las necesidades de un segmento determinado y se desarrollan a partir de un conjunto común de activos, siguiendo un procedimiento establecido (Clements y Northrop, 2001).

De la definición se desprenden los cuatro elementos que definen una línea de producto.

| Elemento | Qué exige |
| :---- | :---- |
| Alcance declarado | Qué productos pertenecen a la familia |
| Arquitectura común | La estructura que comparten, y que permite que un activo sirva a varios |
| Core assets | Los activos reutilizables, con arquitectura, contratos y modelos |
| Mecanismo de derivación | El procedimiento que produce un producto desde los activos y una selección |

## 2. Por qué el enfoque aplica al problema

La práctica actual del contexto corresponde a lo que la literatura denomina clone-and-own, que es construir un producto nuevo copiando uno existente.

Es una estrategia con un bajo costo inicial, cuyo problema parte de que los productos se separan con el tiempo. Al no existir un mecanismo que propague los cambios, cada copia evoluciona por su cuenta y la divergencia crece con el número de productos (Dubinsky et al., 2013).

En el contexto investigado, los cuatro elementos que una línea de producto exige ya están presentes de forma informal.

- **La familia existe sin estar declarada.** Los productos comparten propósito, plataforma, organización y vocabulario por descender de la misma plantilla.
- **La arquitectura común vive en la plantilla.** Fija el orden de arranque, las tres zonas del árbol y la nomenclatura por rol.
- **El núcleo común está resuelto una vez.** La plantilla trae lo transversal, la persistencia y el entorno de trabajo, que es lo que hoy se reutiliza por copia.
- **El mecanismo de derivación opera sin estar formalizado.** Clonar la plantilla y ajustarla produce un producto desde un origen común.

Lo que una línea de producto de software aborda es un conjunto de productos que comparten características, se construyen a partir de activos comunes y se derivan siguiendo un procedimiento establecido, y eso describe la situación del contexto. Sus cuatro elementos ya operan de forma informal, de modo que el enfoque formaliza y gobierna una práctica existente en lugar de introducir una distinta. Esa correspondencia es la razón de adoptarlo.

## 3. Organización general de la línea

Para articular esos cuatro elementos entre sí se adopta el modelo de referencia de Apel, Batory, Kästner y Saake (2013), que cruza dos ejes. Uno opone el espacio del problema al espacio de la solución, distinción que viene de Czarnecki y Eisenecker (2000), y el otro la ingeniería de dominio a la ingeniería de aplicación.

![][image1]

Los cuatro cuadrantes que ese cruce produce quedan ocupados por el trabajo de esta línea, con los artefactos que fluyen de uno a otro.

![][image2]

| Cuadrante | Qué contiene |
| :---- | :---- |
| Análisis del dominio | El alcance de la familia, el modelo de dominio y el de variabilidad |
| Implementación del dominio | La arquitectura de referencia, la plantilla, los módulos, los contratos y el catálogo |
| Análisis de requerimientos | La selección de características al generar o al componer |
| Derivación del producto | El ensamblaje y la producción del proyecto |

**Para qué se adopta.** Para ubicar las actividades del trabajo y los artefactos que fluyen entre ellas, que es el uso que sus autores le dan. Escriben de su modelo de proceso que el propósito es estructurar la exposición y no definir el proceso de desarrollo de una organización.

## 4. Alcance de la familia de productos

La familia la integran los servicios backend sobre Node.js y TypeScript que exponen al menos una API HTTP documentada bajo el estándar OpenAPI.

Cada producto es responsable de un único bounded context, que es una capacidad de producto que realiza una o más capacidades del estándar, y resuelve en sus bordes todo lo exterior a su lógica de negocio.

Esa exposición es la condición mínima de pertenencia, y es la que garantiza que todos los productos comparten la misma superficie de entrada.

Dos productos de la familia realizan capacidades distintas del estándar y reciben el mismo activo del catálogo por el mismo puerto, que es lo que esa condición hace posible.

![][image3]

**Hasta dónde llega el gobierno de la línea.** Un producto derivado pertenece al equipo que lo recibe, que conserva autonomía para modificarlo (RNF-02).

Lo que la línea conserva sobre él es el **vínculo**. El registro que el producto lleva dice de qué activos nació, las operaciones del gestor propagan una versión nueva preservando lo que el equipo cambió, y aceptar esa propagación es del equipo.

Esa es la diferencia con clone-and-own, donde la copia pierde todo rastro de su origen, y es también el límite de lo que la línea promete.

## 5. Hasta dónde llega el modelo adoptado

El modelo de cuatro cuadrantes se adopta como **marco conceptual** del trabajo. Con él cada actividad queda ubicada en un cuadrante, y cada artefacto con el cuadrante del que sale y aquel al que entra.

- **Análisis del dominio.** Declarar el alcance de la familia y modelar su variabilidad.
- **Implementación del dominio.** Construir la arquitectura común y los activos que la realizan.
- **Análisis de requerimientos.** Elegir las características del producto que un equipo necesita.
- **Derivación del producto.** Ensamblar ese producto y comprobar que es conforme.

El esquema ubica, y sobre esa ubicación este trabajo aborda dos aspectos propios.

**La vida del producto después de derivado.** El esquema entrega el producto y su alcance termina ahí. Acá el producto pertenece al equipo que lo recibe, la línea conserva el vínculo que propaga una versión nueva, y aceptarla es del equipo (RNF-02).

**La selección completada en varias etapas.** El esquema dibuja la selección una vez. Acá ocurre al crear el producto, en el cuadrante que el modelo le asigna, y **puede repetirse** sobre un producto ya derivado para incorporar o retirar una capacidad reutilizable (RF-08).

[image1]: <../Insumos/Diagramas/MR-01_fig1_modelo_de_referencia.svg>
[image2]: <../Insumos/Diagramas/MR-01_fig2_cuadrantes_de_la_linea.svg>
[image3]: <../Insumos/Diagramas/MR-01_fig3_alcance_de_la_familia.svg>
