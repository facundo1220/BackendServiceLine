# Especificación de requerimientos

## 1. Alcance de la solución

La solución es una herramienta de línea de comandos que genera proyectos backend a partir de plantillas y permite incorporar y actualizar módulos reutilizables a lo largo del ciclo de vida de esos proyectos.

Su naturaleza:

- **Es una CLI**, y toda su operación corre en la máquina de quien la ejecuta.
- **El catálogo de plantillas y módulos se resuelve de forma declarativa**, con un manifiesto versionado, y la distribución se apoya en el registro de paquetes existente en la organización.

Lo que la herramienta resuelve:

- **Generación de proyectos backend** sobre Node.js y TypeScript, con NestJS como framework de referencia.
- **Incorporación de módulos transversales** a proyectos nuevos y a proyectos ya en curso.
- **Propagación de cambios de un módulo** hacia los proyectos que lo consumen.
- **Documentación de API** generada bajo el estándar OpenAPI.
- **Catálogo declarativo** de plantillas y módulos, con su versión y su distribución sobre el registro de paquetes de la organización.
- **Configuración externalizada** en los proyectos generados.

## 2. Criterios de priorización

Se adopta la escala MoSCoW.

| Nivel | Significado |
| :---- | :---- |
| M - Must have | Imprescindible |
| S - Should have | Importante |
| C - Could have | Deseable |
| W - Won't have | Diferido a una fase posterior |

## 3. Requerimientos funcionales

La columna Origen nombra la fuente de cada requerimiento, y la fecha es la de la entrevista que aporta su evidencia. La fuente habitual es el tema del análisis cualitativo; dos requerimientos nacen de otra y la declaran: el alcance del anteproyecto, que no lleva fecha de entrevista, y la función de arquitectura, que fija los lineamientos a los que el desarrollo se subordina. La columna Estado registra lo medido contra el código el 12 de diciembre de 2026.

**Generación de proyectos**

| ID | Título | Requerimiento | Prioridad | Origen | Fecha | Estado |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| RF-01 | Proyecto ejecutable | La herramienta debe generar un proyecto backend ejecutable a partir de una plantilla | M | T-01, T-02 | 2026-08-05 | Cumplido |
| RF-02 | Generación parametrizada | La herramienta debe parametrizar la generación mediante valores proporcionados por el usuario, aplicables al contenido, los nombres de archivo y la estructura | M | T-01, T-02, T-11 | 2026-08-05 | Cumplido |
| RF-03 | Estructura y entorno de origen | El proyecto generado debe incorporar de origen la estructura modular, las convenciones del marco de referencia y el entorno de análisis de código y de ejecución de pruebas ya configurado | M | T-07, T-08 | 2026-08-05 | Cumplido |
| RF-04 | Documentación de API | El proyecto generado debe producir su documentación de API bajo el estándar OpenAPI de forma automática | S | T-07, T-08 | 2026-08-05 | Cumplido |
| RF-05 | Determinismo | La herramienta debe producir el mismo resultado ante la misma entrada, de forma determinista | M | T-06 | 2026-08-06 | Cumplido |
| RF-06 | Registro y traza | El proyecto generado debe registrar sus eventos de ejecución y la traza de cada request | M | T-08, T-09 | 2026-08-05 | Cumplido |
| RF-07 | Comprobación de la estructura | El proyecto generado debe traer la comprobación de la estructura y las convenciones del marco | S | T-06, T-10 | 2026-08-05 | Cumplido |

**Composición de módulos**

| ID | Título | Requerimiento | Prioridad | Origen | Fecha | Estado |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| RF-08 | Incorporación de un módulo | La herramienta debe incorporar un módulo transversal a un proyecto ya existente, sin que el usuario edite manualmente archivos del proyecto | M | T-04, T-09 | 2026-08-05 | Cumplido |
| RF-09 | Cableado sin sobrescribir | La incorporación de un módulo debe modificar los archivos del proyecto que deban referenciarlo, conservando el código propio del desarrollador | M | T-04, T-09 | 2026-08-05 | Cumplido |
| RF-10 | Consulta de módulos | La herramienta debe permitir consultar qué módulos están disponibles y cuáles están incorporados en un proyecto | S | T-04, T-09, T-15 | 2026-08-05 | Cumplido |
| RF-11 | Módulo en el catálogo | El catálogo debe disponer de al menos un módulo transversal construido conforme al marco de referencia, que permita validar la composición y la actualización | S | T-04, T-09 | 2026-08-05 | Cumplido |

**Actualización y propagación**

| ID | Título | Requerimiento | Prioridad | Origen | Fecha | Estado |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| RF-12 | Registro de lo incorporado | El proyecto debe registrar qué módulos tiene incorporados y en qué versión | M | T-05, T-06 | 2026-08-05 | Cumplido |
| RF-13 | Actualización de un módulo | La herramienta debe actualizar un módulo incorporado a una versión posterior, sin intervención manual sobre el proyecto | M | T-05, T-06 | 2026-08-05 | Cumplido |
| RF-14 | Aviso de desactualización | La herramienta debe informar si un proyecto tiene módulos desactualizados respecto del catálogo | M | T-06 | 2026-08-06 | Cumplido |
| RF-15 | Preservación del código propio | La actualización de un módulo debe preservar el código propio del proyecto que lo consume | M | T-10 | 2026-08-05 | Cumplido |

**Catálogo y distribución**

| ID | Título | Requerimiento | Prioridad | Origen | Fecha | Estado |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| RF-16 | Catálogo declarativo | El catálogo de plantillas y módulos debe definirse de forma declarativa y versionada, sin requerir componentes de servidor | M | T-14, T-15 | 2026-08-05 | Cumplido |
| RF-17 | Distribución por el registro | Los módulos y plantillas deben distribuirse mediante el registro de paquetes existente en la organización | M | T-12 | 2026-08-12 | Cumplido |
| RF-18 | Propiedad y reglas del catálogo | El catálogo debe registrar la propiedad de cada módulo y las condiciones para incorporar uno nuevo | S | T-15 | 2026-08-05 | Cumplido |
| RF-19 | Varias plantillas | El catálogo debe admitir más de una plantilla, publicadas y mantenidas por equipos distintos | M | Alcance del anteproyecto | — | Cumplido |

## 4. Requerimientos no funcionales

| ID | Título | Requerimiento | Atributo | Prioridad | Origen | Fecha | Estado |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| RNF-01 | Un comando por operación | Las operaciones de la herramienta deben ejecutarse con un comando cada una | Usabilidad | M | T-14 | 2026-08-05 | Cumplido |
| RNF-02 | Código modificable | El código generado debe ser modificable conservando el uso de la herramienta sobre el proyecto | Adaptabilidad | M | T-10 | 2026-08-05 | Cumplido |
| RNF-03 | Análisis estático de lo generado | Lo generado debe poder someterse a análisis estático de código, incluidos aspectos de seguridad | Verificabilidad | S | T-13 | 2026-08-05 | Parcial, con el análisis de la línea corriendo sobre el proyecto y el de las herramientas de la organización por ejercitar |
| RNF-04 | Auditoría de la herramienta | La herramienta debe poder someterse a auditoría de dependencias y vulnerabilidades, con resultado consultable | Verificabilidad | S | T-13 | 2026-08-05 | Cumplido |
| RNF-05 | Configuración fuera del código | El proyecto generado debe mantener fuera del código los valores susceptibles de cambio, en particular direcciones de servicios y parámetros de negocio | Configurabilidad | M | T-11 | 2026-08-06 | Cumplido |
| RNF-06 | Convivencia de versiones | La herramienta y sus módulos deben evolucionar por versiones, admitiendo la convivencia de versiones distintas entre proyectos | Evolución | M | T-12 | 2026-08-12 | Cumplido |
| RNF-07 | Módulo con pruebas y contrato | Un módulo del catálogo debe incluir sus pruebas automatizadas y declarar el contrato por el que el proyecto lo consume | Fiabilidad | M | Arquitectura | 2026-08-12 | Cumplido |
