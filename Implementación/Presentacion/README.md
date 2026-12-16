# Figuras de la presentación

Cuatro figuras dibujadas con la identidad de `Estandares/ESTANDAR-DE-DIAGRAMACION.md` y medidas
para el recuadro de su diapositiva. Cada una viaja en dos formatos, con el SVG como original y el
PNG al doble de densidad para insertarlo donde el SVG no se admita.

| Archivo | Diapositiva | Recuadro | Qué muestra |
| :---- | :---- | :---- | :---- |
| `ppt-01-origen-comun` | 5 | 1620 × 390 | La plantilla interna y las tres zonas que todo proyecto hereda al clonarla |
| `ppt-02-diseno-del-estudio` | 10 | 1620 × 340 | Los cuatro pasos del análisis del problema, de la caracterización a los requerimientos |
| `ppt-03-alcance-de-la-familia` | 17 | 780 × 560 | Qué es un producto de la línea y qué resuelve en sus bordes |
| `ppt-04-mecanismo-de-derivacion` | 23 | 1620 × 326 | Las seis etapas del ensamblaje, de resolver los activos a reportar los pasos |

**Cómo se regeneran.** `node generar-figuras.mjs` desde esta carpeta escribe los cuatro SVG, y el
PNG sale de abrir cada uno en un navegador headless al tamaño de su recuadro y con densidad doble.

**Por qué el dibujo mide menos que el recuadro.** El `viewBox` lleva el dibujo en su tamaño de
diseño y el `width` y el `height` lo escalan al recuadro de la diapositiva, de modo que el texto se
proyecte entre 19 y 22 píxeles en una diapositiva de 1920 de ancho. Cambiar el tamaño de diseño
cambia el tamaño del texto proyectado.

## Las capturas de evidencia

Cada una es la salida real de un comando o la pantalla real de un producto derivado, copiada de
`Insumos/Evidencias/` de su fase. Se insertan tal como están, porque una salida editada deja de ser
evidencia, y el manifiesto que declara con qué comando, versión y fecha se tomó cada una vive
junto al original, en la carpeta de evidencias de su fase.

| Archivo | Qué muestra |
| :---- | :---- |
| `MG-02_cap1_api_documentada` | La página de API que un producto derivado sirve en `/docs` |
| `MG-03_cap1_almacen_de_plantillas` | El listado del almacén, con el estado de cada plantilla |
| `MG-04_cap1_recorrido_interactivo` | La primera pantalla de `bsl new`, donde se elige la plantilla |
| `MG-04_cap2_derivacion_de_un_producto` | La derivación completa de un producto, con sus pasos siguientes |
