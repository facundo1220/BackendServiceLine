# Informe de análisis cualitativo

## 1. Temas identificados

**T-01 El arranque es manual y recae en una sola persona**

- **Todo se hace a mano en cada proyecto nuevo.** El levantamiento de entornos, la configuración de la arquitectura, los componentes de infraestructura, el despliegue del repositorio, el despliegue del servicio en la nube y la creación de bases de datos.
- **El trabajo lo ejecuta un solo desarrollador.** Una segunda persona entra solo cuando el proyecto es especialmente robusto, y el resto del equipo asigna su tiempo a otras iniciativas en curso.
- **Ámbito.** Arranque.
- **Roles que lo evidencian.** Desarrollador interno, Líder Técnico, Desarrollador externo.

**T-02 Un proyecto en blanco genera una incertidumbre inicial costosa**

- **El desarrollador sabe qué quiere lograr y busca por dónde empezar.** Un proyecto desde cero llega sin archivo inicial ni estructura de referencia.
- **Se resuelve con lo que haya a mano.** Asistentes de inteligencia artificial para las primeras líneas, o la estructura de otro proyecto a la vista mientras se construye la propia.
- **El costo es cognitivo.** Se agrava cuando el desarrollador aún no domina el patrón arquitectónico de la organización.
- **Ámbito.** Arranque.
- **Roles que lo evidencian.** Desarrollador interno, Desarrollador externo.

**T-03 El costo del arranque afecta el alcance del negocio y suele ser imperceptible**

- **Se paga en alcance.** El tiempo que consume montar bases técnicas e integrar capacidades no previstas se compensa recortando funcionalidades del producto hasta llegar a un mínimo viable.
- **El negocio valora que la aplicación corra.** Lo que hubo que configurar para lograrlo queda fuera de su vista, y por eso resulta difícil justificar el tiempo invertido.
- **Ámbito.** Transversal.
- **Roles que lo evidencian.** Líder de Producto, Desarrollador externo.

**T-04 Copiar código es el mecanismo de reutilización cuando no existe uno formal**

- **Se replica la carpeta y se ajustan sus variables de entorno.** Es lo que ocurre cuando un proyecto necesita una capacidad que otro ya resolvió y tiene a mano ni librería ni módulo compartido.
- **La otra forma es reconstruir con un proyecto a la vista.** Se levanta la estructura tomando otro proyecto como referencia visual.
- **Ámbito.** Integración de módulos.
- **Roles que lo evidencian.** Desarrollador interno, Desarrollador externo.

**T-05 Propagar un cambio es manual, y el contrato del servicio es su punto más frágil**

- **El cambio se replica a mano en cada proyecto.** Cuando una funcionalidad compartida cambia, hay que entrar a cada proyecto donde fue copiada.
- **Lo más costoso es el contrato del servicio consumido.** Cuando la estructura de su respuesta cambia, se desencadena una cadena de ajustes en cascada en la lógica de cada proyecto afectado.
- **Ámbito.** Integración de módulos.
- **Roles que lo evidencian.** Desarrollador interno, Arquitectura.

**T-06 Los proyectos divergen porque nada propaga las mejoras ni refuerza el estándar**

- **Las mejoras se quedan donde nacieron.** Lo que un producto incorpora llega solo a los que nazcan después.
- **La divergencia aparece incluso con un estándar declarado.** Un patrón arquitectónico define conceptos y deja abierto cómo materializarlos, así que cada equipo lo interpreta a su manera.
- **El resultado se paga al entrar al código de otro equipo.** Sigue siendo costoso pese a compartir el mismo estándar.
- **Ámbito.** Causa estructural.
- **Roles que lo evidencian.** Líder de Producto, Desarrollador externo.

**T-07 Lo que queda fijo en el código impide utilizarlo después**

- **Se diseña para el alcance inmediato.** Los equipos atienden lo que el proyecto pide hoy, y qué podrá reutilizarse o necesitará crecer queda para después.
- **El mecanismo es dejar valores y referencias fijos en el código.** Eso ata la solución a un contexto específico y obliga a intervenciones forzadas para expandirla.
- **Ámbito.** Transversal.
- **Roles que lo evidencian.** Líder de Producto.

**T-08 Lo transversal y lo institucional se descubre tarde**

- **La observabilidad se echa de menos en producción.** Los errores aparecen sin visibilidad, y construir después el registro de trazas genera retrabajo.
- **Las reglas institucionales se manifiestan al desplegar.** Las de integración y permisos llegan sin alerta temprana.
- **Ámbito.** Arranque y causa estructural.
- **Roles que lo evidencian.** Desarrollador interno, Líder Técnico, Arquitectura.

**T-09 Existe un núcleo reconocido de funcionalidades transversales**

- **Un conjunto acotado se repite en la mayoría de los productos.** Hoy se rehace o se copia en cada uno.
- **La más recurrente es la autenticación y autorización.** Le siguen la observabilidad, la trazabilidad de procesos, las notificaciones al usuario, la validación de identidad y las capacidades de recaudo.
- **Ámbito.** Integración de módulos.
- **Roles que lo evidencian.** Desarrollador interno, Líder de Producto, Líder Técnico, Desarrollador externo.

**T-10 La estandarización se acepta si su rigidez está justificada**

- **Todos los roles apoyan estandarizar.** Y todos condicionan ese apoyo a poder adaptar el resultado.
- **La rigidez se acepta cuando está justificada.** Ajustarse a la estructura que la herramienta imponga resulta aceptable siempre que siga buenas prácticas y ahorre tiempo.
- **El riesgo mayor es estandarizar algo mal concebido.** El error se propaga a todos sus adoptantes.
- **Ámbito.** Condición de diseño y gobernanza.
- **Roles que lo evidencian.** Desarrollador interno, Líder Técnico, Desarrollador externo, Arquitectura, Líder de Producto.

**T-11 La configuración externa separa lo fijo de lo variable**

- **Lo que puede variar se configura fuera del código.** Lo estable se queda en él, porque externalizar todo llena la solución de parámetros innecesarios.
- **El negocio pide ajustar sin desarrollo.** Rangos, plazos y reglas de producto.
- **Ámbito.** Condición de diseño.
- **Roles que lo evidencian.** Arquitectura, Líder de Producto.

**T-12 La evolución por versiones permite cambiar sin romper**

- **Versionar permite que la adopción sea gradual.** Alcanza a las capacidades compartidas y a la propia herramienta.
- **La versión anterior sigue activa hasta que todos migren.** Es la condición para que un cambio no rompa a quien todavía no lo tomó.
- **Una capacidad central versionada es más sostenible** que replicar la misma lógica en cada solución.
- **Ámbito.** Condición de diseño.
- **Roles que lo evidencian.** Arquitectura, Desarrollador externo.

**T-13 La confianza depende de poder verificar la herramienta y lo que produce**

- **Automatizar deja la pregunta de qué hizo la herramienta por dentro.** La confianza se recupera sometiendo lo generado a análisis estático y pudiendo modificarlo en lugar de recibir una caja cerrada.
- **En sectores vigilados la exigencia alcanza a la herramienta misma.** Debe poder auditarse en dependencias y vulnerabilidades, y presentar esos resultados a las áreas técnicas y de riesgo.
- **Ámbito.** Condición de diseño y de adopción.
- **Roles que lo evidencian.** Arquitectura, Desarrollador interno, Desarrollador externo.

**T-14 La adopción depende de agilidad real y facilidad de uso**

- **El valor se juzga por la ganancia efectiva de tiempo** y por lo sencillo que resulte usarla.
- **El umbral esperado es un comando o pocos comandos.** Si exige aprender y ejecutar diez o doce, el desarrollador lo hace manualmente o busca otra alternativa.
- **Ámbito.** Condición de adopción.
- **Roles que lo evidencian.** Desarrollador interno, Líder Técnico, Arquitectura, Desarrollador externo.

**T-15 La permanencia exige capacidad de evolución y un responsable definido**

- **Un estándar vive con revisión periódica y un responsable que convoque al equipo.** Cuando la tarea queda en manos de varios, casi nunca se hace.
- **La adopción y la permanencia son problemas distintos.** La primera se resuelve con facilidad de uso y respaldo de quienes deciden; la segunda, con la capacidad de evolucionar al ritmo de la arquitectura de la organización.
- **Ámbito.** Gobernanza y permanencia.
- **Roles que lo evidencian.** Líder Técnico, Arquitectura, Desarrollador externo.

## 2. Agrupación de temas

| Grupo temático | Temas | Idea que sintetiza el grupo |
| :---- | :---- | :---- |
| G1- El costo del arranque | T-01, T-02, T-03 | Arrancar un proyecto es un proceso manual, concentrado en una persona, que impone un costo cognitivo inicial, se paga en alcance de negocio y resulta invisible para el negocio |
| G2 - La reutilización y su propagación | T-04, T-05, T-09 | Existe un núcleo reconocido de funcionalidades que se repite entre productos, pero sin un mecanismo formal para utilizarlo se recurre a copiarlo, y con el contrato del servicio como punto más frágil |
| G3 - Causas estructurales de la divergencia | T-06, T-07, T-08 | Los proyectos divergen porque nada propaga las mejoras ni refuerza el estándar, porque se diseña para el alcance inmediato acoplando lo que debería ser configurable, y porque el conocimiento transversal e institucional llega tarde |
| G4 - Condiciones de diseño | T-10, T-11, T-12, T-13 | La solución debe estandarizar con rigidez justificada, separar lo fijo de lo variable por susceptibilidad al cambio, evolucionar por versiones y ser verificable |
| G5 - Condiciones de adopción y permanencia | T-14, T-15 | Adoptar requiere agilidad real y uso sencillo; permanecer requiere capacidad de evolución y un responsable definido |

## 3. Análisis del rol de arquitectura

| Lineamiento | Qué señaló | Qué exige de la solución |
| :---- | :---- | :---- |
| Diseño para el uso futuro | La capacidad que hoy sirve a un producto será demandada por otros | Generar estructuras que dejen la lógica suelta de un contexto específico |
| Separación de lo fijo y lo variable | Lo susceptible de cambiar vive fuera del código, con los endpoints como caso explícito, y lo estable se queda en él | Dejar configurable lo que puede variar, en lugar de fijarlo en el código |
| El componente compartido es punto único de integración | Lleva un riesgo inherente, que se respalda con pruebas de carga y de estrés, escalado horizontal ante concurrencia y seguridad en tokens, certificados, desarrollo seguro y control de acceso | Tratar los componentes compartidos como piezas con garantías de disponibilidad, escalabilidad y seguridad |
| Evolución por versionamiento | Convivencia de versiones y migración gradual de los consumidores | Incorporar versionamiento como mecanismo de evolución |
| Verificación de lo construido | La confianza se apoya en poder someter el resultado a análisis estático | Permitir verificar lo generado, sobre su corrección y sobre las prácticas de seguridad |
| Vigencia del estándar | Un estándar equivocado propaga el error a todos sus adoptantes, y uno que se deja sin revisar envejece hasta volverse vulnerable | Prever la revisión periódica del estándar que la herramienta materialice |

## 4. Contraste entre Desarrolladores internos vs Desarrolladores Externos

La diferencia estructural entre los dos entornos es el mecanismo formal de reutilización, que las organizaciones externas tienen y el contexto estudiado resuelve copiando.

|  | Contexto estudiado | Organizaciones externas |
| :---- | :---- | :---- |
| Mecanismo de reutilización | Copia de carpetas entre proyectos | Librería compartida o módulo común en monorepo |
| Unidad que se reutiliza | La carpeta de integraciones, copiada en cuatro proyectos | El módulo común y las especificaciones de infraestructura |
| Alcance del mecanismo | Solo código de aplicación | Código de aplicación e infraestructura como código |
| Organización de repositorios | Repositorios independientes por proyecto | Monorepo |
| Estándar arquitectónico | No documentado y de aplicación parcial | Adoptado formalmente en toda la organización (DDD) |
| Ayuda para levantar la estructura | Asistentes de inteligencia artificial para las primeras líneas | El CLI del framework en una organización, y otro proyecto a la vista en la otra |
| Garantía de lo reutilizado | Lo copiado se ajusta y se prueba en el destino | Lo compartido llega configurado y en uso en otros proyectos |
| Tiempo de arranque reportado | 8 días | 15 días |
| Qué condiciona la adopción | Poder modificar lo generado y que la herramienta pida poco | El respaldo de quienes deciden y la auditoría de la herramienta |