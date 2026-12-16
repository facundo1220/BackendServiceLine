// Cuatro figuras para la presentación, con la identidad del estándar de diagramación.
// El viewBox lleva el dibujo en su tamaño de diseño y el width/height lo escala al
// recuadro de la diapositiva, de modo que el texto se lea proyectado.
import { writeFileSync } from 'node:fs';

const BORDE = '#323232';
const SOLIDO = '#dcdcdc';
const SUB = '#f0f0f0';
const TINTA = '#1a1a1a';
const FAM = 'Inter, Segoe UI, Helvetica Neue, Arial, sans-serif';

const lienzo = (anchoCaja, altoCaja, anchoDiseno) => {
  const out = [];
  const altoDiseno = Math.round((anchoDiseno * altoCaja) / anchoCaja);
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${anchoCaja}" height="${altoCaja}" viewBox="0 0 ${anchoDiseno} ${altoDiseno}" font-family="${FAM}">`
  );
  out.push(`<rect width="${anchoDiseno}" height="${altoDiseno}" fill="#ffffff"/>`);
  out.push(
    `<defs><marker id="p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="${BORDE}"/></marker></defs>`
  );
  return { out, w: anchoDiseno, h: altoDiseno };
};

const texto = (c, x, y, s, o = {}) => {
  const { size = 13, weight = 400, fill = BORDE } = o;
  c.out.push(
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="middle">${s}</text>`
  );
};

const altoNodo = (titulo, lineas) =>
  (titulo ? 48 : 28) + (lineas.length - 1) * 18 + 24;

const nodo = (c, x, y, w, titulo, lineas, relleno = SUB, grosor = 1.4) => {
  const h = altoNodo(titulo, lineas);
  c.out.push(
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${relleno}" stroke="${BORDE}" stroke-width="${grosor}"/>`
  );
  if (titulo) texto(c, x + w / 2, y + 26, titulo, { size: 14, weight: 700, fill: TINTA });
  const base = titulo ? 48 : 28;
  lineas.forEach((l, i) => texto(c, x + w / 2, y + base + i * 18, l));
  return h;
};

const flecha = (c, pts) =>
  c.out.push(
    `<polyline points="${pts.map(([a, b]) => `${a},${b}`).join(' ')}" fill="none" stroke="${BORDE}" stroke-width="1.6" marker-end="url(#p)"/>`
  );

const contenedor = (c, x, y, w, h, titulo) => {
  c.out.push(
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${BORDE}" stroke-width="1.6" stroke-dasharray="7 5"/>`
  );
  if (titulo) texto(c, x + w / 2, y + 26, titulo, { size: 13, weight: 700, fill: TINTA });
};

/** Una ficha compacta: una línea de texto dentro de un recuadro de 36 de alto. */
const ficha = (c, x, y, w, s, relleno = SUB, grosor = 1.4) => {
  c.out.push(
    `<rect x="${x}" y="${y}" width="${w}" height="46" rx="6" fill="${relleno}" stroke="${BORDE}" stroke-width="${grosor}"/>`
  );
  texto(c, x + w / 2, y + 28, s);
  return 46;
};

const rotulo = (c, x, y, s) => texto(c, x, y, s, { size: 13, weight: 700, fill: TINTA });

const etiqueta = (c, x, y, s, interrumpe = true) => {
  if (interrumpe) {
    const w = s.length * 6.1 + 14;
    c.out.push(
      `<rect x="${(x - w / 2).toFixed(1)}" y="${y - 16}" width="${w.toFixed(1)}" height="22" fill="#ffffff" stroke="none"/>`
    );
  }
  texto(c, x, y, s);
};

/** La cruz que marca una relación prohibida, sobre el tramo de su flecha. */
const cruz = (c, x, y) => {
  const r = 9;
  c.out.push(
    `<rect x="${x - r - 3}" y="${y - r - 3}" width="${(r + 3) * 2}" height="${(r + 3) * 2}" fill="#ffffff" stroke="none"/>`
  );
  c.out.push(
    `<path d="M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}" stroke="${BORDE}" stroke-width="2.4" fill="none"/>`
  );
};

const cerrar = (c, archivo) => {
  c.out.push('</svg>');
  writeFileSync(new URL(`img/${archivo}`, import.meta.url), c.out.join('\n') + '\n');
  console.log('escrito', archivo);
};

// ---------------------------------------------------------------- 1. Origen común
{
  const c = lienzo(1620, 390, 1080);
  const M = 32;
  const RAIZ_W = 214;
  const GAP = 30;
  const HIJO_W = (c.w - M * 2 - RAIZ_W - GAP * 3) / 3;
  const X0 = M + RAIZ_W + GAP * 2;

  const raiz = { t: 'La plantilla interna', l: ['Todo proyecto del equipo', 'nace al clonarla'] };
  const hijos = [
    {
      t: 'Módulos de negocio',
      l: ['Uno por funcionalidad, con su', 'módulo, controlador y sus', 'servicios, modelos, entidades']
    },
    {
      t: 'Lo transversal',
      l: ['Guards, interceptores y pipes', 'en un lugar común, con el', 'logger y la conexión']
    },
    {
      t: 'El entorno de trabajo',
      l: ['Analizador, formateador,', 'hooks de commit, compilador,', 'pruebas y pipelines']
    }
  ];

  const hHijo = altoNodo(hijos[0].t, hijos[0].l);
  const hRaiz = altoNodo(raiz.t, raiz.l);
  const ESPINA = 26;
  const Y = Math.round((c.h - hHijo - ESPINA) / 2) + ESPINA;
  const yEspina = Y - ESPINA;

  nodo(c, M, Y + (hHijo - hRaiz) / 2, RAIZ_W, raiz.t, raiz.l, SOLIDO, 2.6);
  hijos.forEach((n, i) => nodo(c, X0 + i * (HIJO_W + GAP), Y, HIJO_W, n.t, n.l));

  const xTronco = M + RAIZ_W + GAP;
  const yRaiz = Y + hHijo / 2;
  hijos.forEach((_, i) => {
    const cx = X0 + i * (HIJO_W + GAP) + HIJO_W / 2;
    flecha(c, [
      [M + RAIZ_W, yRaiz],
      [xTronco, yRaiz],
      [xTronco, yEspina],
      [cx, yEspina],
      [cx, Y]
    ]);
  });

  cerrar(c, 'ppt-01-origen-comun.svg');
}

// ---------------------------------------------------------------- 2. Diseño del estudio
{
  const c = lienzo(1620, 340, 1040);
  const M = 32;
  const GAP = 58;
  const N_W = (c.w - M * 2 - GAP * 3) / 4;
  const pasos = [
    { t: 'Caracterización', l: ['El entorno regulado, el', 'equipo y lo que cuesta', 'reutilizar hoy'] },
    { t: 'Stakeholders', l: ['Ocho roles, con lo que', 'cada uno exige y lo que', 'su perspectiva sostiene'] },
    { t: 'Entrevistas', l: ['Nueve, con su guion por', 'rol y el análisis de sus', 'quince temas'] },
    { t: 'Requerimientos', l: ['Veintiséis, con su', 'prioridad y su criterio', 'de aceptación'] }
  ];
  const h = altoNodo(pasos[0].t, pasos[0].l);
  const Y = Math.round((c.h - h) / 2);

  pasos.forEach((p, i) => {
    const x = M + i * (N_W + GAP);
    nodo(c, x, Y, N_W, p.t, p.l, i === pasos.length - 1 ? SOLIDO : SUB, i === pasos.length - 1 ? 2.6 : 1.4);
    if (i > 0) {
      flecha(c, [
        [x - GAP, Y + h / 2],
        [x, Y + h / 2]
      ]);
    }
  });

  cerrar(c, 'ppt-02-diseno-del-estudio.svg');
}

// ---------------------------------------------------------------- 3. Alcance de la familia
{
  const c = lienzo(780, 560, 500);
  const M = 32;
  const CONT_W = c.w - M * 2;
  const PAD = 16;
  const GAP = 20;
  const N_W = (CONT_W - PAD * 2 - GAP) / 2;

  const productos = [
    { t: 'Term Deposit', l: ['term-deposit-api', 'Agregado TermDeposit'] },
    { t: 'Consumer Loan', l: ['consumer-loan-api', 'Agregado Loan'] }
  ];
  const hP = altoNodo(productos[0].t, productos[0].l);
  const CONT_H = 46 + hP + 20;
  contenedor(c, M, M, CONT_W, CONT_H, 'Dos productos de la familia');
  productos.forEach((n, i) =>
    nodo(c, M + PAD + i * (N_W + GAP), M + 46, N_W, n.t, n.l)
  );

  const activo = {
    t: '@bsl/persistence',
    l: ['Un activo del catálogo que', 'realiza DatabasePort', 'para los dos productos']
  };
  const hA = altoNodo(activo.t, activo.l);
  const yA = c.h - M - hA;
  nodo(c, M + PAD, yA, CONT_W - PAD * 2, activo.t, activo.l, SOLIDO, 2.6);

  productos.forEach((_, i) => {
    const cx = M + PAD + i * (N_W + GAP) + N_W / 2;
    flecha(c, [
      [cx, M + 46 + hP],
      [cx, yA]
    ]);
  });

  cerrar(c, 'ppt-03-alcance-de-la-familia.svg');
}

// ---------------------------------------------------------------- 4. Mecanismo de derivación
{
  const c = lienzo(1620, 326, 1080);
  const M = 32;
  const GAP = 26;
  const N_W = (c.w - M * 2 - GAP * 5) / 6;
  const etapas = [
    ['Resolver', 'los activos', 'del catálogo'],
    ['Armar', 'el scope', 'con la entrada'],
    ['Armar el plan', 'de cambios', 'por cada archivo'],
    ['Aplicar', 'el plan', 'en un temporal'],
    ['Incorporar', 'los módulos', 'elegidos'],
    ['Reportar', 'los pasos', 'del producto']
  ];
  const h = altoNodo(null, etapas[0]);
  const Y = Math.round((c.h - h) / 2);

  etapas.forEach((l, i) => {
    const x = M + i * (N_W + GAP);
    nodo(c, x, Y, N_W, null, l, i === etapas.length - 1 ? SOLIDO : SUB, i === etapas.length - 1 ? 2.6 : 1.4);
    if (i > 0) {
      flecha(c, [
        [x - GAP, Y + h / 2],
        [x, Y + h / 2]
      ]);
    }
  });

  cerrar(c, 'ppt-04-mecanismo-de-derivacion.svg');
}

// ---------------------------------------------------------------- 5. Modelo de variabilidad
{
  const c = lienzo(1620, 470, 1080);
  const M = 32;
  const GAP = 44;
  const N_W = (c.w - M * 2 - GAP * 2) / 3;

  const momentos = [
    {
      t: 'Antes de derivar',
      pieza: ['Una pieza: la plantilla'],
      costo: ['Cambiarla pide derivar', 'un producto nuevo']
    },
    {
      t: 'Al derivar',
      pieza: ['Nueve piezas: el producto', 'y cada capacidad'],
      costo: ['Se cambian editando el archivo', 'de entrada y derivando otra vez']
    },
    {
      t: 'Al componer',
      pieza: ['Una pieza: los módulos'],
      costo: ['Un comando sobre el', 'producto que ya vive']
    }
  ];

  const EJE_Y = 54;
  flecha(c, [
    [M, EJE_Y],
    [c.w - M, EJE_Y]
  ]);
  texto(c, M + 92, EJE_Y - 12, 'ligado temprano');
  texto(c, c.w - M - 84, EJE_Y - 12, 'ligado tardío');

  const Y1 = EJE_Y + 26;
  const hPieza = Math.max(...momentos.map((m) => altoNodo(m.t, m.pieza)));
  const Y2 = Y1 + hPieza + 26;

  momentos.forEach((m, i) => {
    const x = M + i * (N_W + GAP);
    nodo(c, x, Y1, N_W, m.t, m.pieza, SOLIDO, 2.6);
    nodo(c, x, Y2, N_W, null, m.costo);
    flecha(c, [
      [x + N_W / 2, Y1 + altoNodo(m.t, m.pieza)],
      [x + N_W / 2, Y2]
    ]);
  });
  rotulo(c, c.w / 2, Y2 + altoNodo(null, momentos[1].costo) + 24, 'Lo que cuesta cambiarla después');

  cerrar(c, 'ppt-07-modelo-de-variabilidad.svg');
}

// ---------------------------------------------------------------- 6. Módulos reutilizables
{
  const c = lienzo(1620, 390, 1080);
  const M = 32;
  const GAP = 73;
  const N_W = (c.w - M * 2 - GAP * 2) / 3;

  const izq = {
    t: 'Producto derivado',
    l: ['Pide el puerto por su símbolo', 'y declara la versión mayor']
  };
  const centro = { t: '@bsl/contracts', l: ['DatabasePort', 'y su símbolo'] };
  const der = {
    t: '@bsl/persistence',
    l: ['Realiza el puerto y declara', 'la misma versión mayor']
  };

  const h = altoNodo(izq.t, izq.l);
  const Y = 40;
  nodo(c, M, Y, N_W, izq.t, izq.l);
  nodo(c, M + N_W + GAP, Y, N_W, centro.t, centro.l, SOLIDO, 2.6);
  nodo(c, M + (N_W + GAP) * 2, Y, N_W, der.t, der.l);

  flecha(c, [
    [M + N_W, Y + h / 2],
    [M + N_W + GAP, Y + h / 2]
  ]);
  etiqueta(c, M + N_W + GAP / 2, Y + h / 2 - 10, 'consume', false);
  flecha(c, [
    [M + (N_W + GAP) * 2, Y + h / 2],
    [M + N_W + GAP + N_W, Y + h / 2]
  ]);
  etiqueta(c, M + N_W + GAP + N_W + GAP / 2, Y + h / 2 - 10, 'implementa', false);

  const YP = Y + h + 40;
  rotulo(c, c.w / 2, YP, 'Lo que el marco deja fuera');
  const YF = YP + 18;
  const CH_W = 200;
  const SALTO = 86;
  const grupos = [
    { a: 'Un módulo', b: 'Otro módulo' },
    { a: 'Un módulo', b: 'El dominio del producto' }
  ];
  const ANCHO = CH_W * 2 + SALTO;
  const SEP = (c.w - M * 2 - ANCHO * 2) ;
  grupos.forEach((g, i) => {
    const x = M + i * (ANCHO + SEP);
    ficha(c, x, YF, CH_W, g.a);
    ficha(c, x + CH_W + SALTO, YF, CH_W, g.b);
    flecha(c, [
      [x + CH_W, YF + 23],
      [x + CH_W + SALTO, YF + 23]
    ]);
    cruz(c, x + CH_W + SALTO / 2, YF + 23);
  });

  cerrar(c, 'ppt-09-modulos-reutilizables.svg');
}

// ---------------------------------------------------------------- 7. Composición de módulos
{
  const ANCHO = 760;
  const c = lienzo(1400, Math.round((1400 * 543) / ANCHO), ANCHO);
  const M = 32;
  const CONT_W = c.w - M * 2;
  const PAD = 16;
  const GAP = 20;
  const N_W = (CONT_W - PAD * 2 - GAP * 2) / 3;

  const clases = [
    { t: 'Del equipo', l: ['Lo que el equipo', 'escribió en el producto'] },
    { t: 'Generados', l: ['Con la huella que la', 'herramienta guardó'] },
    { t: 'De cableado', l: ['Las regiones que el', 'módulo reemplaza'] }
  ];
  const hC = altoNodo(clases[0].t, clases[0].l);
  contenedor(c, M, M, CONT_W, 46 + hC + 20, 'El producto derivado');
  clases.forEach((n, i) => nodo(c, M + PAD + i * (N_W + GAP), M + 46, N_W, n.t, n.l));
  const yClases = M + 46 + hC;

  const Y_UP = yClases + 86;
  const hUp = nodo(c, M, Y_UP, CONT_W, 'bsl modules update', ['Reescribe lo que la herramienta escribió'], SOLIDO, 2.6);

  const dice = ['los conserva', 'los reescribe', 'los reemplaza'];
  clases.forEach((_, i) => {
    const cx = M + PAD + i * (N_W + GAP) + N_W / 2;
    flecha(c, [
      [cx, Y_UP],
      [cx, yClases]
    ]);
    etiqueta(c, cx, (Y_UP + yClases) / 2 + 5, dice[i]);
  });

  const Y_SAL = Y_UP + hUp + 68;
  const S_W = (CONT_W - GAP) / 2;
  const salidas = [
    { t: 'Un rechazo', l: ['El producto queda idéntico,', 'antes de escribir nada'] },
    { t: 'La vista previa', l: ['Imprime el plan y deja', 'el disco intacto'] }
  ];
  salidas.forEach((n, i) => {
    const x = M + i * (S_W + GAP);
    nodo(c, x, Y_SAL, S_W, n.t, n.l);
    flecha(c, [
      [x + S_W / 2, Y_UP + hUp],
      [x + S_W / 2, Y_SAL]
    ]);
  });

  cerrar(c, 'ppt-10-composicion-de-modulos.svg');
}

// ---------------------------------------------------------------- 8. Arquitectura de la herramienta
// Vista de componentes: los grupos que invocan, el núcleo con sus puertos en el borde,
// y un adaptador por puerto contra el entorno.
{
  const ANCHO = 1080;
  const M = 30;
  const USABLE = ANCHO - M * 2;
  const PAD = 20;

  const invocan = [
    { t: 'main.ts y cli/', l: ['Entrada, argumentos y despacho'] },
    { t: 'operations/', l: ['Una por acto, con lo que declara'] },
    { t: 'Lo declarativo', l: ['model/, domain-space/ y assets/'] }
  ];
  const piezas = [
    { t: 'Contrato y entrada', l: ['Analiza, pregunta y valida'] },
    { t: 'Reglas y nombres', l: ['El evaluador y el estándar'] },
    { t: 'Activos, motor y plan', l: ['Trae, renderiza y aplica'] }
  ];
  const puertos = ['Archivos', 'Paquetes', 'Preguntas', 'Reporte', 'Reloj', 'Comandos'];
  const adaptadores = ['El disco', 'El gestor npm', 'La terminal', 'La consola', 'La fecha', 'Proceso hijo'];

  const GAP3 = 22;
  const W3 = (USABLE - GAP3 * 2) / 3;
  const GAP_IN = 18;
  const W_IN = (USABLE - PAD * 2 - GAP_IN * 2) / 3;
  const GAP6 = 12;
  const W6 = (USABLE - PAD * 2 - GAP6 * 5) / 6;

  const hArriba = altoNodo(invocan[0].t, invocan[0].l);
  const hPieza = altoNodo(piezas[0].t, piezas[0].l);

  const Y_ARR = 24;
  const Y_CORE = Y_ARR + hArriba + 40;
  const H_CORE = 46 + hPieza + 18 + 46 + 16;
  const Y_ADAP = Y_CORE + H_CORE + 36;
  const H_ADAP = 42 + 46 + 14;
  const ALTO = Y_ADAP + H_ADAP + 24;

  const c = lienzo(1620, Math.round((1620 * ALTO) / ANCHO), ANCHO);

  invocan.forEach((n, i) => nodo(c, M + i * (W3 + GAP3), Y_ARR, W3, n.t, n.l));

  contenedor(c, M, Y_CORE, USABLE, H_CORE, 'core/');
  c.out.push(
    `<rect x="${M + 4}" y="${Y_CORE + 4}" width="${USABLE - 8}" height="${H_CORE - 8}" rx="6" fill="none" stroke="${BORDE}" stroke-width="1.2" stroke-dasharray="7 5"/>`
  );
  piezas.forEach((n, i) =>
    nodo(c, M + PAD + i * (W_IN + GAP_IN), Y_CORE + 46, W_IN, n.t, n.l)
  );
  const xCol = (i) => M + PAD + i * (W6 + GAP6);
  const Y_PUERTOS = Y_CORE + 46 + hPieza + 18;
  puertos.forEach((s, i) => ficha(c, xCol(i), Y_PUERTOS, W6, s, SOLIDO, 1.6));

  contenedor(c, M, Y_ADAP, USABLE, H_ADAP, 'adapters/ · uno por puerto');
  adaptadores.forEach((s, i) => ficha(c, xCol(i), Y_ADAP + 42, W6, s));

  // Lo que invoca y lo que se lee entran al núcleo por arriba.
  const rotulos = ['despacha', 'usa el núcleo', 'los lee el núcleo'];
  invocan.forEach((_, i) => {
    const x = M + i * (W3 + GAP3) + W3 / 2;
    flecha(c, [
      [x, Y_ARR + hArriba],
      [x, Y_CORE]
    ]);
    etiqueta(c, x, (Y_ARR + hArriba + Y_CORE) / 2 + 5, rotulos[i]);
  });

  // Cada puerto encuentra su adaptador justo debajo.
  adaptadores.forEach((_, i) => {
    const x = xCol(i) + W6 / 2;
    flecha(c, [
      [x, Y_CORE + H_CORE],
      [x, Y_ADAP]
    ]);
  });

  cerrar(c, 'ppt-11-arquitectura-de-la-herramienta.svg');
}

// ---------------------------------------------------------------- 9. Anatomía de una plantilla
{
  const ANCHO = 1080;
  const c = lienzo(1620, Math.round((1620 * 690) / ANCHO), ANCHO);
  const M = 32;
  const ROTULO_W = 150;
  const X = M + ROTULO_W + 18;
  const CONT_W = c.w - M - X;
  const PAD = 22;
  const GAP = 18;

  const tres = (CONT_W - PAD * 2 - GAP * 2) / 3;
  const dos = (CONT_W - PAD * 2 - GAP) / 2;

  const declara = [
    {
      t: 'La forma del producto',
      l: ['nestjs-hexagonal@4, con ocho', 'puntos de inserción, dos', 'puertos y una ranura']
    },
    {
      t: 'El catálogo de archivos',
      l: ['Sesenta entradas, cada una con', 'su clase y su destino en el', 'producto']
    },
    {
      t: 'Vocabulario y contrato',
      l: ['Las primitivas que arman el', 'scope, y la versión mayor del', 'contrato que implementa']
    }
  ];
  const lleva = [
    { t: 'templates/', l: ['Veintiún plantillas que el motor', 'completa con las respuestas'] },
    { t: 'template/', l: ['El producto de referencia, de donde', 'salen las copias y el oráculo'] }
  ];
  const escribe = [
    { t: 'src/contexts/', l: ['Un subdominio por capacidad,', 'con sus tres capas'] },
    { t: 'platform/ y test/', l: ['Lo transversal, la', 'configuración y las pruebas'] },
    { t: 'project.json', l: ['La plantilla, su versión', 'y la entrada resuelta'] }
  ];

  const hDeclara = altoNodo(declara[0].t, declara[0].l);
  const hLleva = altoNodo(lleva[0].t, lleva[0].l);
  const hEscribe = altoNodo(escribe[0].t, escribe[0].l);

  const Y1 = M;
  const H1 = 46 + hDeclara + 20;
  const Y2 = Y1 + H1 + 70;
  const H2 = 46 + hLleva + 20;
  const Y3 = Y2 + H2 + 70;
  const H3 = 46 + hEscribe + 20;

  const fila = (y, h, titulo, nodos, ancho, rotulo) => {
    contenedor(c, X, y, CONT_W, h, titulo);
    nodos.forEach((n, i) => nodo(c, X + PAD + i * (ancho + GAP), y + 46, ancho, n.t, n.l));
    texto(c, M + ROTULO_W / 2, y + h / 2, rotulo, { size: 13, weight: 700, fill: TINTA });
  };

  fila(Y1, H1, 'El manifiesto de la plantilla', declara, tres, 'Declara');
  fila(Y2, H2, 'El paquete publicado', lleva, dos, 'Lleva');
  fila(Y3, H3, 'El producto derivado', escribe, tres, 'Escribe');

  // El manifiesto gobierna lo que el paquete lleva.
  const cxCont = X + CONT_W / 2;
  flecha(c, [
    [cxCont, Y1 + H1],
    [cxCont, Y2]
  ]);
  etiqueta(c, cxCont, (Y1 + H1 + Y2) / 2 + 5, 'declara qué es cada archivo');

  // Las dos clases con que cada pieza del paquete llega al producto.
  const cx1 = X + PAD + dos / 2;
  const cx2 = X + PAD + dos + GAP + dos / 2;
  flecha(c, [
    [cx1, Y2 + H2],
    [cx1, Y3]
  ]);
  etiqueta(c, cx1, (Y2 + H2 + Y3) / 2 + 5, 'render · 21 archivos');
  flecha(c, [
    [cx2, Y2 + H2],
    [cx2, Y3]
  ]);
  etiqueta(c, cx2, (Y2 + H2 + Y3) / 2 + 5, 'copy · 38 y json · 1');

  cerrar(c, 'ppt-12-anatomia-de-una-plantilla.svg');
}

// ------------------------------------------- 13. Los activos reutilizables y el catálogo
{
  const ANCHO = 660;
  const M = 24;
  const CONT_W = ANCHO - M * 2;
  const ASSETS_W = 380;
  const GAP = 24;
  const CAT_W = CONT_W - ASSETS_W - GAP;
  const PAD = 16;
  const COL = (ASSETS_W - PAD * 2 - 14) / 2;

  const Y_GOB = M;
  const H_GOB = 54;
  const Y_CONT = Y_GOB + H_GOB + 46;
  const H_CONT = 40 + 90 + 14 + 90 + 16;
  const Y_REG = Y_CONT + H_CONT + 48;
  const H_REG = 72;
  const Y_PROD = Y_REG + H_REG + 44;
  const H_PROD = 72;
  const ALTO = Y_PROD + H_PROD + M;

  const c = lienzo(930, Math.round((930 * ALTO) / ANCHO), ANCHO);
  const xAssets = M;
  const xCat = M + ASSETS_W + GAP;
  const cxAssets = xAssets + ASSETS_W / 2;
  const cxCat = xCat + CAT_W / 2;

  nodo(c, xCat, Y_GOB, CAT_W, 'Gobierno de la línea', []);

  contenedor(c, xAssets, Y_CONT, ASSETS_W, H_CONT, 'bsl-assets');
  const activos = [
    { t: 'Contrato', l: ['@bsl/contracts', 'Los puertos comunes'] },
    { t: 'Plantillas', l: ['packages/templates/', 'Cada una, una forma'] },
    { t: 'Módulos', l: ['packages/modules/', 'Capacidad transversal'] },
    { t: 'Herramienta', l: ['@bsl/cli', 'Deriva y compone'] }
  ];
  activos.forEach((a, i) =>
    nodo(
      c,
      xAssets + PAD + (i % 2) * (COL + 14),
      Y_CONT + 40 + Math.floor(i / 2) * 104,
      COL,
      a.t,
      a.l
    )
  );

  contenedor(c, xCat, Y_CONT, CAT_W, H_CONT, 'bsl-catalog');
  nodo(c, xCat + PAD, Y_CONT + (H_CONT - 90) / 2 + 12, CAT_W - PAD * 2, 'Manifiesto', [
    '@bsl/catalog',
    'Qué existe y su estado'
  ]);

  nodo(c, M, Y_REG, CONT_W, 'Registro de paquetes privado', ['Sirve cada activo publicado'], SOLIDO);
  nodo(c, M, Y_PROD, CONT_W, 'Producto derivado', ['Copia la plantilla e instala lo que incorpora'], SOLIDO);

  flecha(c, [
    [cxCat, Y_GOB + H_GOB],
    [cxCat, Y_CONT]
  ]);
  etiqueta(c, cxCat, (Y_GOB + H_GOB + Y_CONT) / 2 + 5, 'aprueba la entrada');

  flecha(c, [
    [cxAssets, Y_CONT + H_CONT],
    [cxAssets, Y_REG]
  ]);
  etiqueta(c, cxAssets, (Y_CONT + H_CONT + Y_REG) / 2 + 5, 'publica, si supera su verificación');
  flecha(c, [
    [cxCat, Y_CONT + H_CONT],
    [cxCat, Y_REG]
  ]);
  etiqueta(c, cxCat, (Y_CONT + H_CONT + Y_REG) / 2 + 5, 'publica');

  flecha(c, [
    [ANCHO / 2, Y_REG + H_REG],
    [ANCHO / 2, Y_PROD]
  ]);
  etiqueta(c, ANCHO / 2, (Y_REG + H_REG + Y_PROD) / 2 + 5, 'entrega los activos');

  cerrar(c, 'ppt-13-activos-y-catalogo.svg');
}
