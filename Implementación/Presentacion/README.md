# Figuras de la presentación

Diez figuras dibujadas con la identidad de `Estandares/ESTANDAR-DE-DIAGRAMACION.md` y medidas
para el recuadro de su diapositiva. Viajan en SVG, que es vectorial y se inserta en la diapositiva
a cualquier tamaño sin perder definición.

| Archivo | Diapositiva | Recuadro | Qué muestra |
| :---- | :---- | :---- | :---- |
| `ppt-01-origen-comun` | 5 | 1620 × 390 | La plantilla interna y las tres zonas que todo proyecto hereda al clonarla |
| `ppt-02-diseno-del-estudio` | 10 | 1620 × 340 | Los cuatro pasos del análisis del problema, de la caracterización a los requerimientos |
| `ppt-03-alcance-de-la-familia` | 17 | 780 × 560 | Qué es un producto de la línea y qué resuelve en sus bordes |
| `ppt-04-mecanismo-de-derivacion` | 23 | 1620 × 326 | Las seis etapas del ensamblaje, de resolver los activos a reportar los pasos |
| `ppt-07-modelo-de-variabilidad` | — | 1620 × 470 | Las once piezas sobre el eje de ligado, y lo que cuesta cambiar cada una después |
| `ppt-09-modulos-reutilizables` | — | 1620 × 390 | El contrato en el centro, con las dos flechas que apuntan a él y las dos relaciones que el marco deja fuera |
| `ppt-10-composicion-de-modulos` | — | 1400 × 1000 | Las tres clases de archivo del producto, qué hace la actualización con cada una y sus dos salidas |
| `ppt-11-arquitectura-de-la-herramienta` | — | 1620 × 744 | La vista de componentes: lo que invoca al núcleo, sus piezas con los seis puertos en el borde, y un adaptador por puerto |
| `ppt-12-anatomia-de-una-plantilla` | — | 1620 × 1035 | Lo que una plantilla declara, lo que lleva dentro del paquete y lo que escribe en el producto |
| `ppt-13-activos-y-catalogo` | — | 930 × 893 | Los dos repositorios, el registro privado del que se sirven y el producto que los recibe |

**Cómo se regeneran.** `node generar-figuras.mjs` desde esta carpeta escribe los diez SVG en `img/`.

**Por qué el dibujo mide menos que el recuadro.** El `viewBox` lleva el dibujo en su tamaño de
diseño y el `width` y el `height` lo escalan al recuadro de la diapositiva, de modo que el texto se
proyecte entre 19 y 22 píxeles en una diapositiva de 1920 de ancho. Cambiar el tamaño de diseño
cambia el tamaño del texto proyectado.

## Las capturas de evidencia

Cada una es la salida real de un comando o la pantalla real de un producto derivado, copiada de
`Insumos/Evidencias/` de su fase. Se insertan tal como están, porque una salida editada deja de ser
evidencia, y el manifiesto que declara con qué comando, versión y fecha se tomó cada una vive
junto al original, en la carpeta de evidencias de su fase.

| Archivo | Recuadro | Qué muestra |
| :---- | :---- | :---- |
| `ppt-05-recorrido-interactivo` | 1968 × 386 | La primera pantalla de `bsl new`, donde se elige la plantilla |
| `ppt-06-rechazo-composicion` | 1968 × 342 | El rechazo de un módulo que no sirve a la forma del producto |
| `ppt-08-espacio-de-seleccion` | 1776 × 1398 | La revisión que cierra el recorrido, con los nueve puntos resueltos |
| `MG-02_cap1_api_documentada` | — | La página de API que un producto derivado sirve en `/docs` |
| `MG-03_cap1_almacen_de_plantillas` | — | El listado del almacén, con el estado de cada plantilla |
| `MG-04_cap2_derivacion_de_un_producto` | — | La derivación completa de un producto, con sus pasos siguientes |

Las dos que llevan el prefijo de la presentación están recortadas para la diapositiva, con el banner
de la herramienta fuera y el resto de la salida intacto.
