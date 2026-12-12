# Caracterización organizacional y tecnológica

## 1. Cómo opera el entorno

El contexto es el de una entidad financiera regulada. En esta organización el desarrollo de software se rige por una separación característica entre dos planos:

- **Una autoridad institucional de tecnología.** Define las reglas bajo las cuales se construye y se despliega, y el equipo de desarrollo las acata.
- **Una unidad de desarrollo.** Construye soluciones propias sobre los servicios ya existentes, con foco en agilidad y en velocidad de salida al mercado.

La propiedad relevante para el proyecto es que el equipo acata ese marco institucional y **conserva autonomía plena sobre la construcción interna de sus soluciones**.

## 2. Marco impuesto y dominio de control

La distinción entre lo que el equipo decide y lo que acata es lo que da sentido a cada hallazgo posterior.

Lo define la autoridad institucional:

- **Seguridad.** Las políticas de seguridad y de manejo de información.
- **Arquitectura institucional.** Las definiciones que todo proyecto acata.
- **Despliegue.** La autorización y la ejecución en los entornos productivos.

Lo define el equipo de desarrollo:

- **Estructura del proyecto.** Cómo se organiza cada solución por dentro.
- **Convenciones.** El código, la nomenclatura y la organización modular.
- **Arquitectura interna.** Los patrones y principios que aplica.
- **Ciclo de trabajo.** La organización de sus repositorios y su forma de trabajar.

## 3. Propiedades del equipo de desarrollo

**Equipo reducido y estable.** Cada desarrollador sostiene más de un producto de forma simultánea, lo que hace costoso cualquier esfuerzo repetitivo de configuración o mantenimiento manual.

La metodología es dual-track sobre Scrum:

- **Descubrimiento.** Valida qué construir, con experiencia de usuario y producto.
- **Entrega.** Construye lo que ya quedó validado.
- **Cadencia.** Scrum sincroniza los dos tracks, con sprints de duración fija, un backlog priorizado por producto y las ceremonias de planeación, daily, revisión y retrospectiva.
- **Enlace entre los dos.** Lo que el descubrimiento valida en un sprint entra al backlog del siguiente, así que un proyecto nuevo llega al equipo técnico ya enmarcado por producto.

Los roles son los de un equipo de desarrollo tradicional que trabaja con Scrum:

- **Líder técnico**, transversal. Fija los criterios técnicos y acompaña a los proyectos.
- **Product owner**, uno por línea de producto. Prioriza el backlog y decide el alcance.
- **Desarrolladores backend.** Construyen los servicios.
- **Testers**, transversales. Verifican lo construido.
- **Experiencia de usuario.** Conduce el track de descubrimiento.

## 4. Entorno tecnológico

Descrito por propiedades, sin proveedor concreto:

- **Plataforma cloud corporativa.** Es el entorno de despliegue.
- **Node.js con TypeScript.** Es el entorno de desarrollo, con NestJS como framework backend de referencia para los servicios con servidor propio.
- **Herramientas estándar del ecosistema.** Resuelven la persistencia relacional, el análisis estático de código, la ejecución de pruebas y la documentación de API.
- **Configuración externalizada.** Se resuelve con variables de entorno.
- **Repositorios corporativos y un registro de paquetes privado.** El registro es el canal de distribución de librerías de la organización.

## 5. Reutilización actual y su costo

Las funcionalidades que se repiten entre soluciones:

- El consumo del core de servicios.
- El manejo de errores, el *logging* y los eventos.
- La autenticación, la validación de identidad, el manejo de tokens y el cifrado.
- La integración con almacenamiento y con el proveedor de identidad.
- Las notificaciones.
- La conexión a la base de datos del proyecto.

El mecanismo actual de reutilización tiene dos formas:

- **El arranque de un proyecto nuevo.** Se clona una plantilla interna, de la que descienden los productos del equipo.
- **El resto de funcionalidades.** Se copian y se pegan: una funcionalidad nueva se desarrolla para su proyecto, y el siguiente que la necesita la copia desde ahí.

La evidencia del costo de propagación es que ese costo se paga cada vez que cambia algo que varios proyectos comparten:

- **El contrato de un servicio consumido cambia.** La estructura de su respuesta se mueve y desencadena una cadena de ajustes en la lógica de cada proyecto que lo consume, que es el punto más costoso de todos.
- **Un componente compartido se corrige o se mejora.** El cambio vive en el proyecto donde se hizo, y llevarlo a los demás es volver a copiarlo en cada uno.

La propagación es manual en los tres casos, así que cualquier cambio transversal se paga tantas veces como proyectos lo incorporen.

## 6. Estructura de los proyectos existentes

Los proyectos del equipo nacen clonando una **plantilla interna**, de modo que su forma es la que todo proyecto tiene el día que arranca.

### La forma que la plantilla impone

```
plantilla/
├── src/
│   ├── main.ts                         compone el servicio en un orden fijo y escucha
│   ├── app/
│   │   ├── app.module.ts               registra los módulos de negocio
│   │   └── <funcionalidad>/            un módulo por funcionalidad de negocio
│   │       ├── <f>.module.ts           declara y cablea
│   │       ├── <f>.controller.ts       expone la superficie HTTP
│   │       ├── services/               orquesta la operación
│   │       ├── models/                 declara la tabla con decoradores del ORM
│   │       ├── entities/               traduce lo persistido a la forma de salida
│   │       └── interfaces/             fija los contratos de datos
│   ├── common/
│   │   ├── guards/                     autorización por token del encabezado
│   │   ├── decorators/                 marca de ruta pública
│   │   ├── interceptors/transform/     forma común de toda respuesta
│   │   ├── pipes/                      validación de la entrada
│   │   ├── middlewares/                conexión de datos y traducción de todo fallo
│   │   └── loggers/                    el logger de la aplicación
│   ├── settings/core/                  servidor, enrutador raíz, claves y documentación de API
│   ├── integrations/<proveedor>/       una carpeta por proveedor externo, con sus interfaces y sus claves
│   ├── db/                             la conexión al motor relacional
│   └── utils/                          utilidades, con sus pruebas unitarias al lado
├── test/                               pruebas extremo a extremo
├── .env.example                        el juego de claves, sin valores
└── <raíz del repositorio>              analizador, formateador, hooks de commit, compilador y pipelines
```

### Lo que todo proyecto hereda

Las propiedades que un proyecto recibe el día que se clona la plantilla, y que por eso son comunes a los productos del equipo:

- **Plataforma y framework.** Node con TypeScript, un framework backend de referencia y la documentación de API generada desde decoradores.
- **Organización por funcionalidad.** Una carpeta por módulo de negocio, de modo que la estructura expresa el negocio antes que la tecnología.
- **Carpeta transversal.** Guards, interceptores, pipes, decoradores y middlewares en un lugar común.
- **Integraciones agrupadas.** Una carpeta por proveedor externo, todas bajo un mismo directorio.
- **Persistencia.** Un ORM sobre motor relacional, con los modelos declarados por decoradores.
- **Registro de eventos.** Un logger de aplicación y el registro de cada request.
- **Configuración.** Variables de entorno, con el juego de claves declarado en un archivo de ejemplo versionado.
- **Entorno de trabajo.** Analizador estático, formateador, validador de mensajes de confirmación, ejecutor de pruebas, compilador, versión de Node fijada y los pipelines de integración continua con su reporte de cobertura.
