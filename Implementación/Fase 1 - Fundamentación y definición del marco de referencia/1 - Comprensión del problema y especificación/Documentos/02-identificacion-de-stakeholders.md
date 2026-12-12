# Identificación de stakeholders

## 1. Criterio de identificación

- **Uso:** Interactúa directamente con la herramienta.
- **Definición:** Establece reglas, lineamientos o restricciones que la solución debe respetar.
- **Autorización:** Habilita, bloquea la adopción o el acceso al contexto.
- **Afectación:** Su trabajo, o lo que recibe, cambia como consecuencia de la solución, aunque no la use directamente.

## 2. Marco de clasificación

Se adopta el modelo de capas (onion model) de Alexander para ingeniería de requerimientos, que organiza a los stakeholders por su distancia respecto del artefacto.

| Capa | Contenido |
| :---- | :---- |
| **Núcleo** Operadores y beneficiarios directos | Quienes usan la herramienta y quienes trabajan sobre lo que genera |
| **Sistema contenedor** Equipo de desarrollo | Quienes deciden, priorizan y se benefician dentro del equipo |
| **Entorno** Arquitectura | La función que establece las reglas a las que se subordina la forma de lo generado |
| **Latentes** | Actores que aún no existen o no participan, pero condicionan el diseño |

## 3. Núcleo - Operadores y beneficiarios directos

**ST-01 Desarrolladores backend**

- **Operan la herramienta.** Son los únicos que la usarían, y hoy ejecutan el proceso que la solución busca transformar.
- **Arrancan un proyecto de a uno.** Una sola persona del grupo lo pone en marcha, y las funcionalidades transversales se reutilizan copiando y pegando entre proyectos.
- **Aporte esperado.** El arranque paso a paso, los puntos de dolor concretos, el criterio sobre qué estandarizar y la validación de las convenciones propuestas.

**ST-02 Testers**

- **Reciben lo que la herramienta produce.** Todo producto generado pasa por su trabajo, que es lo que los sitúa como beneficiarios funcionales.
- **Prueban en caja negra, en dos formas.** Sobre las interfaces de frontend como usuario real, y sobre las APIs como cliente que verifica su funcionamiento.
- **Aporte esperado.** Los requerimientos de consistencia externa de las APIs y las interfaces, y la evidencia de las diferencias que hoy hay entre productos, vistas desde un cliente.

## 4. Sistema contenedor - Equipo de desarrollo

**ST-03 Líder Técnico**

- **Es el único rol con visión horizontal.** Ve el conjunto de los productos del equipo, lo que lo vuelve la fuente más completa sobre la divergencia entre proyectos y sobre qué tendría sentido estandarizar.
- **Gestiona las prioridades del equipo técnico.** Participa en la definición de proyectos e iniciativas con la dirección del equipo y con producto, y traslada ese contexto a quienes construyen.
- **Aporte esperado.** La visión consolidada de la divergencia entre proyectos, el criterio sobre qué estandarizar y las consideraciones para el modelo de gobernanza del catálogo.

**ST-04 Líderes de Producto**

- **Disparan el inicio de un proyecto** y gestionan los productos de su línea.
- **Perciben el costo de oportunidad de forma directa.** El del tiempo de arranque y el de incorporar funcionalidades transversales sobre productos en curso, y los dos pesan sobre la planeación.
- **Aporte esperado.** El impacto del tiempo de arranque y de la integración de funcionalidades a lo largo del ciclo de vida sobre la planeación de productos, y las expectativas sobre el valor de reducir ambos.

## 5. Entorno: la función que define las restricciones

**ST-05 Arquitectura**

- **Define el marco al que el desarrollo se subordina.** Las definiciones arquitectónicas, la taxonomía de dominios y la frontera de integración.
- **Establece la forma de consumir el core de servicios.** Sus reglas, sus protocolos y su seguridad.
- **Aporte esperado.** Qué condiciona, desde su función y sus principios, el diseño de un módulo de integración y la organización de dominios en una herramienta de generación de proyectos.

## 6. Stakeholders latentes

**ST-06 Mantenedor del catálogo de plantillas y módulos**

- **Custodia el catálogo de plantillas y módulos.** La función hoy espera titular, y su definición pertenece al modelo de gobernanza del marco de referencia, que es una de las condiciones para que los activos sigan vigentes después de publicarse.

**ST-07 Desarrolladores que se incorporen al equipo**

- **Reciben el arranque ya estandarizado.** Toda solución que lo estandarice y lo documente actúa como mecanismo de incorporación, así que las convenciones quedan expresadas de forma explícita y transferible además de ejecutable.

**ST-08 Otras organizaciones o equipos adoptantes**

- **Adoptan el artefacto en otra organización.** Tendrían su propia función de arquitectura, de seguridad y de despliegue, con reglas distintas, porque la solución busca ser replicable más allá del contexto de aplicación.
- **Deciden qué elementos quedan configurables.** Los contratos de integración, los catálogos de dependencias y las plantillas de empaquetado se dejan configurables, y el resto se ata al contexto observado.
