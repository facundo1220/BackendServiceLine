# Capacidades transversales y la capacidad elegida

## 1. De dónde sale el inventario

Cuatro fuentes, todas anteriores a esta fase, de modo que el inventario recoge capacidades que alguien enunció.

| Fuente | Qué aporta |
| :-- | :-- |
| La caracterización del contexto | Las funcionalidades que se repiten entre soluciones, del consumo del core a la conexión con la base de datos |
| El análisis cualitativo | El orden de recurrencia según los entrevistados, con la autenticación primero |
| El marco de referencia | La agrupación que adoptó para el catálogo, con registro de eventos, observabilidad, cifrado, identidad, persistencia y servicios corporativos |
| El artefacto construido | Qué de todo eso ya resuelve la plantilla, con sus puertos, sus adaptadores y sus sondas |

**El artefacto es una fuente porque una capacidad que la plantilla ya cubre no necesita módulo.** El registro estructurado de eventos es el caso que lo muestra, con su puerto y su adaptador desde la Fase 2.

## 2. Con qué ejes se categoriza

Cuatro ejes, y cada uno decide algo distinto sobre si la capacidad puede ser un módulo y cuánto trabajo deja del lado del equipo.

| Eje | Valores | Qué decide |
| :-- | :-- | :-- |
| Clase de puerto | Técnico · De dominio | Un puerto técnico lo declara el contrato y lo realiza un módulo; un puerto de dominio es del producto |
| Reparto de la realización | Todo el módulo · Módulo más adaptador del producto | Cuánto trabajo queda del lado del equipo |
| Infraestructura externa | Ninguna · Servicio institucional · Proveedor externo | Si la capacidad se puede verificar por comando fuera del entorno corporativo |
| Estado en el artefacto | Cubierta por la plantilla · Mínimo cubierto · Por cubrir | Dónde el producto derivado tiene hoy un hueco |

## 3. Las doce capacidades transversales

El inventario completo, con el estado medido sobre el artefacto de hoy. La evidencia de cada una va entre paréntesis.

| Capacidad | Realización | Infraestructura | Estado |
| :-- | :-- | :-- | :-- |
| C-01 Registro de eventos de aplicación (T-08) | Todo el módulo | Ninguna | Cubierta por la plantilla, con sus líneas JSON y el registro de cada request |
| C-02 Observabilidad, con correlación, métricas y exportación (T-08, T-09) | Todo el módulo | Una dirección en la configuración | **Cubierta**, con la traza en la plantilla y la exportación en `@bsl/observability` |
| C-03 Publicación y consumo de eventos entre servicios (T-09) | Todo el módulo | Bus institucional | Mínimo cubierto, con el adaptador en proceso que la plantilla trae |
| C-04 Configuración externalizada y validada (T-07) | Todo el módulo | Ninguna | Cubierta por la plantilla, con validación al arranque |
| C-05 Verificación de estado del servicio (T-08) | Todo el módulo | Ninguna | Cubierta por la plantilla, con sus dos sondas |
| C-06 Persistencia de datos del producto (revisión externa) | Módulo más adaptador del producto | Ninguna, con un motor en proceso | **Cubierta** por el módulo que esta fase construye |
| C-07 Autenticación y autorización (T-09) | Todo el módulo, con política por producto | Proveedor de identidad institucional | Por cubrir |
| C-08 Validación de identidad de personas (T-09) | Todo el módulo | Proveedor externo | Por cubrir |
| C-09 Cifrado y manejo de tokens y secretos (caracterización) | Todo el módulo | Custodia de claves institucional | Por cubrir |
| C-10 Consumo de servicios corporativos (T-05) | Módulo más tipos del producto | Servicio institucional | Por cubrir |
| C-11 Notificaciones al usuario (T-09) | Todo el módulo | Proveedor externo | Por cubrir |
| C-12 Forma uniforme de respuesta y de error (caracterización) | De la plantilla | Ninguna | Cubierta por la plantilla, y es forma del producto en lugar de un puerto |

**Dos capacidades del análisis cualitativo son de negocio bancario**, que son la trazabilidad de procesos y el recaudo. El marco las sitúa como módulos de dominio alineados al estándar y las deja como trabajo futuro.

## 4. Por qué la categorización no se apoya en el estándar bancario

El anteproyecto enuncia la actividad tomando como referencia los dominios funcionales del estándar, y la categorización se apoya en los cuatro ejes propios. La razón quedó decidida desde la Fase 1 y se registra acá como divergencia con su fundamento.

**El estándar modela capacidades de negocio bancario.** Las doce de arriba son capacidades técnicas de aplicación, de modo que su gobierno corresponde al marco de referencia propio y forzar una correspondencia produciría etiquetas vacías, porque ningún Service Domain significa persistencia o cifrado.

**Donde sí se cumple la referencia al estándar es en el eje de dominio del producto.** La derivación sitúa cada producto en un Business Domain y en una capacidad del estándar, y ese metadato queda en su registro, así que la alineación es del producto derivado y no del catálogo técnico que lo compone.

## 5. Cómo se elige el módulo de la fase

La fase construye un módulo, y lo elige con cinco criterios en orden de peso.

| # | Criterio | Por qué pesa |
| :-- | :-- | :-- |
| 1 | Verificable por comando sin infraestructura corporativa | La condición de llegada exige evidencia ejecutable, con incorporar, arrancar y actualizar |
| 2 | Ejercita la composición en su caso más exigente | El objeto de la fase es el mecanismo, así que vale más la capacidad que reparte trabajo entre el paquete y el producto |
| 3 | Cierra un hueco que el artefacto exhibe hoy | Un módulo que resuelve algo que el producto ya tiene resuelto no agrega evidencia para la evaluación |
| 4 | Deja a la organización el contrato que es suyo | Las reglas de integración y de permisos son institucionales, y un trabajo de grado que las fije impone una decisión ajena |
| 5 | Admite una segunda versión publicable con un cambio real | La actualización de un módulo incorporado se prueba entre dos versiones con sentido |

**Ocho candidatas entran a la evaluación**, que son las seis por cubrir y las dos cubiertas en su mínimo que podían crecer como módulo.

| Candidata | Qué dice la evaluación | Veredicto |
| :-- | :-- | :-- |
| C-06 Persistencia | Cumple los cinco, y es el caso más exigente de la composición, con puerto técnico del contrato, puerto de dominio del producto y adaptador escrito por el equipo | **Elegida** |
| C-02 Observabilidad | Cumple los cinco y agrega el caso del módulo que recibe lo que el producto ya produce | Construida después |
| C-10 Servicios corporativos | Su valor está en contratos reales que son privados, y el contrato del servicio es de la organización | Crecimiento |
| C-07 Autenticación | Exige el proveedor de identidad institucional, y su contrato lo fija la organización | Crecimiento |
| C-09 Cifrado y tokens | El módulo aporta el adaptador y el producto no escribe nada, y la custodia de claves es institucional | Crecimiento |
| C-03 Mensajería | Exige el bus institucional, y el mínimo en proceso ya está cubierto | Crecimiento |
| C-08 Validación de identidad | Exige un proveedor externo y su contrato | Crecimiento |
| C-11 Notificaciones | Exige un proveedor externo y la política de canales | Crecimiento |

**La capacidad más recurrente queda como crecimiento, y es la autenticación.** El análisis cualitativo la pone primero, y la detiene el cuarto criterio, porque su contrato lo fija la organización y sin el proveedor de identidad ningún comando puede comprobar que un producto compuesto arranca y responde. Una versión simulada daría un módulo que nadie incorporaría.

## 6. La capacidad elegida, que es la persistencia

La fase construye el módulo de persistencia de datos del producto, sobre un motor relacional en proceso.

| Elemento | Valor |
| :-- | :-- |
| Identificador en el catálogo | `persistence` |
| Paquete | `@bsl/persistence` |
| Capacidad que aporta | La conexión al almacén y la ejecución de sentencias dentro de una transacción |
| Lo que escribe el equipo | El adaptador del repositorio de su agregado, sobre esa capacidad |

**Ejercita las dos clases de puerto a la vez**, que es lo que ninguna otra candidata hace. El repositorio del agregado es un puerto de dominio del producto, la conexión y la transacción son puertos técnicos del contrato, y el adaptador que los une lo escribe el equipo. Con eso el dominio del producto desconoce el motor, y cambiarlo deja intacta toda declaración de la capa de dominio.

**Cierra el hueco que el producto derivado exhibe.** Persiste en memoria y los datos se pierden al reiniciar, que es lo que la Fase 2 dejó dicho en el resumen de la derivación y en el README del producto.

**El motor es un adaptador interno del módulo.** Un producto que necesite otro motor relacional recibe una versión posterior del mismo módulo con ese adaptador y lo elige por configuración, de modo que el catálogo guarda una entrada por capacidad. Una entrada por motor multiplicaría el catálogo y obligaría al producto a cambiar de dependencia cuando cambia de infraestructura, que es justo lo que el puerto técnico evita.

**Límite asumido.** Un producto que necesite un motor que el módulo todavía no trae espera una versión del módulo, o escribe su propio adaptador del puerto técnico y lo registra en lugar del que el módulo provee, que es una operación que la escala de adaptación admite.

## 7. Qué queda como crecimiento del catálogo

Seis capacidades quedan con su categorización escrita, en el orden que los criterios sugieren, y cada una espera algo concreto.

| Orden | Capacidad | Qué espera |
| :-- | :-- | :-- |
| 1 | C-10 Consumo de servicios corporativos | Los contratos reales de los servicios, que son privados, y un cliente HTTP en la plantilla |
| 2 | C-07 Autenticación y autorización | Que la organización fije el contrato de integración y permisos, y acceso al proveedor para verificar |
| 3 | C-09 Cifrado y manejo de tokens | Decidir dónde viven las claves, porque las primitivas son locales y la custodia es institucional |
| 4 | C-03 Mensajería entre servicios | El bus institucional, con el puerto y el adaptador en proceso ya construidos |
| 5 | C-08 Validación de identidad | El proveedor externo y su contrato |
| 6 | C-11 Notificaciones al usuario | El proveedor externo y la política de canales |

**C-02 salió de esta lista construida.** Releídos los cinco criterios contra el artefacto, los cumplía todos y agregaba un caso de composición que la persistencia no da, que es el de un módulo que recibe lo que el producto ya produce. **C-12 crece con la plantilla** y no con el catálogo, porque es forma del producto.
