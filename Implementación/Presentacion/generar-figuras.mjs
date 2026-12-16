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

const cerrar = (c, archivo) => {
  c.out.push('</svg>');
  writeFileSync(archivo, c.out.join('\n') + '\n');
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
  const c = lienzo(780, 560, 470);
  const M = 32;
  const N_W = c.w - M * 2;
  const a = {
    t: 'Un producto de la línea',
    l: ['Un servicio backend sobre Node y TypeScript', 'Un solo bounded context', 'Al menos una API HTTP documentada']
  };
  const b = {
    t: 'Resuelve en sus bordes',
    l: ['Transporte, persistencia y mensajería', 'Servicios externos y observabilidad', 'cada uno detrás de un puerto']
  };
  const hA = altoNodo(a.t, a.l);
  const hB = altoNodo(b.t, b.l);
  const GAP = 26;
  const Y = Math.round((c.h - hA - hB - GAP) / 2);
  nodo(c, M, Y, N_W, a.t, a.l, SOLIDO, 2.6);
  nodo(c, M, Y + hA + GAP, N_W, b.t, b.l);
  flecha(c, [
    [M + N_W / 2, Y + hA],
    [M + N_W / 2, Y + hA + GAP]
  ]);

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
  const c = lienzo(1620, 390, 1080);
  const M = 32;
  const GAP = 28;
  const W1 = 280;
  const W2 = c.w - M * 2 - GAP * 2 - W1 * 2;

  const momentos = [
    {
      t: 'Antes de derivar',
      w: W1,
      l: ['Una pieza', 'La plantilla de la que', 'deriva el producto']
    },
    {
      t: 'Al derivar',
      w: W2,
      l: [
        'Nueve piezas',
        'Del producto: su capacidad, las que realiza,',
        'nombre, descripción, responsable y correo',
        'De cada capacidad: grupo, nombre y agregado'
      ]
    },
    {
      t: 'Al componer',
      w: W1,
      l: ['Una pieza', 'Las capacidades reutilizables', 'que el producto incorpora']
    }
  ];

  const alturas = momentos.map((m) => altoNodo(m.t, m.l));
  const eje = Math.round(c.h / 2);
  let x = M;
  momentos.forEach((m, i) => {
    const y = eje - alturas[i] / 2;
    nodo(c, x, y, m.w, m.t, m.l, i === 1 ? SOLIDO : SUB, i === 1 ? 2.6 : 1.4);
    if (i > 0) {
      flecha(c, [
        [x - GAP, eje],
        [x, eje]
      ]);
    }
    x += m.w + GAP;
  });

  cerrar(c, 'ppt-07-modelo-de-variabilidad.svg');
}
