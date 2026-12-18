# Mejoras a partir del feedback de un desarrollador del equipo

La revisión del 2026-10-28 la escribió un desarrollador del equipo que usó la herramienta y el
producto que deriva, y llegó por escrito. Señala cinco riesgos principales y los desarrolla en
catorce temas, cada uno con tres propuestas. Acá va una fila por propuesta, agrupadas por su tema,
con lo único que importa: si se hizo, si no se hizo o si no aplica, y por qué.

## 1. Estructura inicial demasiado plana

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 1.1 | Mantener capas y documentar un umbral de transición | **Hecha** |  |
| 1.2 | Agrupar operaciones complejas en subcarpetas | **Hecha** |  |
| 1.3 | Evolucionar hacia una estructura por feature | **Hecha** |  |

## 2. Feedback insuficiente del CLI

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 2.1 | Mejorar mensajes con formato y ejemplo válido | **Hecha** |  |
| 2.2 | Mostrar restricciones contextuales en prompts y `--help` | **Hecha** |  |
| 2.3 | Sugerir o corregir automáticamente valores seguros | **No aplica** | El rechazo llega dentro de la pregunta, y elegir el valor es de quien responde |

## 3. Catálogo ligado a productos

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 3.1 | Separar estándar, capability, producto local, aggregate y servicio | **Hecha** |  |
| 3.2 | Presentar capabilities en lenguaje natural | **Hecha** |  |
| 3.3 | Permitir una capability personalizada | **Hecha** |  |

## 4. Desalineación entre capability y negocio local

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 4.1 | Pedir confirmación cuando el nombre local difiera | **Hecha** |  |
| 4.2 | Registrar por separado referencia estándar, capability local, producto y aggregate | **Hecha** |  |
| 4.3 | Generar una explicación del mapeo en README | **Hecha** |  |

## 5. Aggregate demasiado genérico

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 5.1 | Mantener una semilla mínima explícita | **Hecha** |  |
| 5.2 | Ofrecer perfiles de dominio enriquecidos | **No aplica** | Exige los atributos del control record, que salen del documento oficial de cada capacidad |
| 5.3 | Añadir un wizard de atributos e invariantes | **No aplica** | Convertiría la herramienta en un modelador de dominio, y el dominio lo escribe el equipo |

## 6. Bootstrap habilitador versus producto terminado

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 6.1 | Mostrar antes de generar que el resultado es un bootstrap | **Hecha** |  |
| 6.2 | Registrar estado por operación y evento | **Hecha** |  |
| 6.3 | Documentar productor, consumidores, payload y evolución | **Hecha en parte** | El productor, el payload y los consumidores están en la tabla de eventos; la evolución no aplica, porque un producto recién derivado no tiene historia que contar |

## 7. Documentación insuficiente del producto generado

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 7.1 | Enriquecer README con propósito, alcance, estado y límites | **Hecha** |  |
| 7.2 | Generar documentos separados para backend, consumidor y negocio | **Sin hacer** | Queda pendiente, y otro desarrollador la volvió a pedir en diciembre de 2026 |
| 7.3 | Añadir guía de eventos, diagramas e índice de evolución | **No aplica** | Un diagrama generado queda vencido al primer cambio del equipo, y el documento OpenAPI cumple ese papel |

## 8. Falta de Swagger y prueba inmediata

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 8.1 | Generar ejemplos `curl` por defecto | **Hecha** |  |
| 8.2 | Generar OpenAPI/Swagger opcional | **Hecha** |  |
| 8.3 | Generar colección Postman o Bruno | **No aplica** | Se genera en el momento desde el documento OpenAPI, con la herramienta que cada quien use |

## 9. Observabilidad y logging insuficientes

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 9.1 | Añadir logging HTTP con método, ruta, status, duración y error | **Hecha** |  |
| 9.2 | Añadir startup log, correlation ID y métricas mínimas | **Hecha** |  |
| 9.3 | Preguntar nivel de verbosidad y ofrecer integración corporativa como módulo | **Hecha en parte** | La integración entra con el módulo de observabilidad; preguntar la verbosidad no aplica, porque es una variable de entorno y pertenece al despliegue |

## 10. Falta de health y readiness

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 10.1 | Generar `/health` siempre | **Hecha** |  |
| 10.2 | Generar `/ready` con checks configurables | **Sin hacer** | La ruta existe y deja el punto donde un módulo registra su check; hacerlos configurables queda pendiente |
| 10.3 | Integrarlos en un módulo operativo con métricas y diagnóstico | **Hecha** |  |

## 11. Persistencia en memoria poco visible

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 11.1 | Mostrar warning en startup y README | **Hecha** |  |
| 11.2 | Preguntar durante `bsl new` si se desea memoria o persistencia | **Hecha** |  |
| 11.3 | Ofrecer ORM con SQLite u otros motores como perfiles posteriores | **Hecha** |  |

## 12. Scaffold versus funcionalidad real

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 12.1 | Marcar operaciones como `scaffold`, `sample` o `implemented` | **Hecha** |  |
| 12.2 | Usar `501 Not Implemented` cuando no exista comportamiento de negocio | **No aplica** | La operación de andamio responde y deja escrito qué falta, en lugar de simular |
| 12.3 | Generar TODOs estructurados y lista de pendientes por operación | **Hecha** |  |

## 13. Tests planos y poca correspondencia con src

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 13.1 | Mantener `test/` separado y documentar una convención | **Hecha** |  |
| 13.2 | Reflejar `domain`, `application` e `infrastructure` dentro de `test/` | **Hecha** |  |
| 13.3 | Organizar por feature e incluir cobertura por capability | **Hecha en parte** | Las pruebas van por subdominio; la cobertura por capacidad queda sin hacer |

## 14. Falta de pruebas de integración HTTP

| # | Propuesta | Estado | Por qué |
| :-- | :---- | :---- | :---- |
| 14.1 | Generar un smoke test por endpoint | **Hecha** |  |
| 14.2 | Añadir tests e2e completos como opción | **No aplica** | El producto trae un caso de humo por ruta, y el resto es del equipo que lo desarrolla |
| 14.3 | Generar colecciones o scripts de verificación local | **Hecha** |  |
