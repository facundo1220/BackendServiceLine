# Estudio comparativo de soluciones existentes

## 1. Soluciones analizadas

| Solución | Categoría | Estado |
| :---- | :---- | :---- |
| Yeoman | Generador de scaffolding agnóstico | Activo en modo mantenimiento |
| Cookiecutter | Generador de proyectos desde plantillas | Activo y ampliamente adoptado |
| CLI de NestJS | Generador integrado a un framework |  Activo, herramienta actual del equipo |
| Copier | Generador con actualización de proyectos | Activo y en desarrollo |
| Cruft | Complemento de actualización sobre Cookiecutter | Activo y mantenido |
| Nx | Plataforma de monorepo con generadores | Activo y en desarrollo |
| Backstage | Plataforma de desarrollo interno | Activo, proyecto de la CNCF |
| Port | Portal de desarrollo interno gestionado | Activo, producto comercial |

## 2. Marco de evaluación

La comparación se hace contra los cinco grupos temáticos del análisis cualitativo, y el criterio de cada uno es la idea que lo sintetiza. Los grupos se ordenan por el momento en que se miden: al generar el proyecto, a lo largo de su vida, y al adoptar y sostener la herramienta.

| Momento | Grupo | Qué se busca |
| :---- | :---- | :---- |
| Generación | G1 El costo del arranque | Llegar a un proyecto ejecutable desde una plantilla parametrizable, sin trabajo manual y sin la incertidumbre del proyecto en blanco |
| Ciclo de vida | G2 La reutilización y su propagación | Incorporar una capacidad a un proyecto en curso de forma desacoplada, y que un cambio en ella alcance a los proyectos que la usan |
| Ciclo de vida | G3 Causas estructurales de la divergencia | Que el proyecto nazca con lo transversal y lo institucional ya resuelto, y que la desviación entre proyectos se detecte y se corrija |
| Adopción y gobernanza | G4 Condiciones de diseño | Separar lo fijo de lo variable, evolucionar por versiones, dejar modificar lo generado y poder verificar el resultado |
| Adopción y gobernanza | G5 Condiciones de adopción y permanencia | Que usar la herramienta cueste un comando o pocos, y que el catálogo tenga propiedad, control de acceso y reglas de incorporación |

## 3. Evaluación comparativa

**Escala de valoración**

| Símbolo | Significado |
| :---- | :---- |
| ● | Cubre lo que el grupo busca |
| ◐ | Cubre una parte, con limitaciones que dejan el resto en manos del equipo |
| ○ | Lo resuelve por otra vía ajena al grupo |

| Grupo | Yeoman | Cookiecutter | CLI NestJS | Copier | Cruft | Nx | Backstage | Port |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| G1 El costo del arranque | ● | ● | ◐ | ● | ● | ● | ● | ◐ |
| G2 La reutilización y su propagación | ◐ | ○ | ◐ | ◐ | ◐ | ◐ | ◐ | ○ |
| G3 Causas estructurales de la divergencia | ○ | ◐ | ○ | ◐ | ◐ | ◐ | ◐ | ◐ |
| G4 Condiciones de diseño | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |
| G5 Condiciones de adopción y permanencia | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ |

## 4. Patrones de referencia

Siete mecanismos de las soluciones analizadas entraron al diseño y viven hoy en la línea.

| Solución | Patrón adoptado | Dónde vive en la línea |
| :---- | :---- | :---- |
| Copier | Archivo de respuestas versionado dentro del proyecto, que registra la versión de plantilla usada | El registro del producto, que declara la plantilla con su versión y cada módulo incorporado con la suya |
| Copier | Actualización que reaplica lo nuevo conservando lo que el equipo cambió | La actualización de un módulo compara una huella `sha256` de lo que la línea escribió y conserva lo editado |
| Nx | Generadores que operan sobre un árbol virtual y modifican código existente | El plan de composición, que además de crear archivos modifica los que ya existen por puntos de inserción |
| Cookiecutter | Plantilla parametrizada con lógica condicional | El motor de plantillas de gramática cerrada, con condición y repetición sobre los datos de la selección |
| CLI de NestJS | Generación que modifica el código que referencia lo generado | El cableado que un módulo escribe en el producto al incorporarse |
| Backstage | Catálogo con modelo de propiedad | El manifiesto del catálogo, donde cada entrada nombra el paquete y su responsable sin contener el activo |
| Port | Reglas de incorporación al catálogo | El `CODEOWNERS` del repositorio del catálogo, que exige aprobación del rol de gobierno para cambiar una entrada |

## 5. Lo que ninguna solución resuelve

Del cruce entre las ocho soluciones y los cinco grupos surgen tres capacidades que el contexto necesita y que ninguna herramienta del mercado resuelve.

**Incorporar un módulo a un proyecto en curso**

- **En qué consiste.** Cuando meses después ese proyecto necesita autenticación, observabilidad o el consumo de un servicio compartido, incorporarlo se hace a mano.
- **Solución más cercana.** Nx. Sus generadores operan sobre un árbol virtual del sistema de archivos y modifican código existente, así que añaden capacidades a un proyecto ya creado.
- **Hasta dónde llega.** Su modelo exige que todos los proyectos convivan en un mismo repositorio, y el contexto estudiado trabaja con repositorios independientes por proyecto.

**Propagar el cambio de un módulo**

- **En qué consiste.** Cuando una capacidad compartida cambia, el cambio debe llegar a los proyectos que la usan sin intervenir cada uno. Es el costo que la caracterización documenta en la migración del servicio de identidad.
- **Solución más cercana.** Copier y Cruft. Registran en el proyecto la versión de plantilla que usó, detectan cuáles quedaron desactualizados y aplican los cambios preservando las modificaciones locales.
- **Hasta dónde llega.** Su unidad es la plantilla completa del proyecto, y lo que cambió en el caso documentado fue una capacidad puntual, así que actualizar la plantilla entera deja el cambio del módulo donde estaba.

**Catálogo con reglas y bajo costo de uso**

- **En qué consiste.** Sostener un catálogo de plantillas y módulos exige propiedad definida, control de acceso y reglas de incorporación, con el uso diario de la herramienta igual de barato.
- **Solución más cercana.** Backstage y Port. Ofrecen catálogo con metadatos, modelo de propiedad, control de acceso por roles, aprobaciones y evaluaciones de cumplimiento.
- **Hasta dónde llega.** Exigen desplegar, configurar y operar una aplicación propia antes de generar el primer proyecto, costo desproporcionado para un equipo de cuatro desarrolladores. En el extremo opuesto, las herramientas de un comando dejan el catálogo al equipo.