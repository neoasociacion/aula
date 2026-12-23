/* Aula NEO · Gestión NEO (solo directiva)
   Personal, socios, nóminas y contratos. Nadie más entra: ni trabajadoras ni gestoría.
   - Nóminas: se sube el PDF de la gestoría, se separa por persona (DNI o nombre), se guarda en su ficha
     y, si se quiere, se envía a cada persona por correo.
   - Contratos, LOPD y confidencialidad: se suben en PDF y a la persona le llega un enlace a su correo (sin cuenta).
     Dos formas de firmar: con certificado digital (AutoFirma o Adobe; NEO firma primero con el suyo y la persona
     sube el PDF con su firma añadida) o con el dedo en el móvil. La copia firmada vuelve aquí.
   En esta versión de prueba todo se guarda en este navegador (datos en localStorage, PDF en IndexedDB)
   y no sale ningún correo. Con Firebase: permisos en la base de datos, PDF en Storage (UE) y correos automáticos. */
(function () {
'use strict';
let A = null;
const G = window.GESTION = {};
G.init = api => { A = api; escuchar(); };
const VERSION = 7;

/* ---------- utilidades ---------- */
const h = s => A.h(s);
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fCorta = t => { if (!t) return '—'; const d = new Date(t); return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };
const fHora = t => { const d = new Date(t); return `${fCorta(t)} a las ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const fISO = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const deISO = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
const periodoTxt = p => { if (!p) return ''; const [y, m] = p.split('-').map(Number); return m ? `${MESES[m - 1]} ${y}` : p; };
const mesActual = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
const nuevoId = p => p + '-' + Math.random().toString(36).slice(2, 8);
const limpio = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
const telWa = t => { const n = String(t || '').replace(/\D/g, ''); return n.length === 9 ? '34' + n : n; };
const TIPOS = { nomina: 'Nómina', contrato: 'Contrato', lopd: 'Recogida de datos (LOPD)', confidencialidad: 'Confidencialidad', imagen: 'Cesión de derechos de imagen', otro: 'Documento', anexo: 'Documento anexo', anexofirma: 'Anexo', anexoinfo: 'Anexo' };
/* documentos de alta de NEO (PDF rellenables, en la carpeta plantillas): se preparan solos para cada trabajadora nueva */
const PLANTILLAS = [['lopd', 'plantillas/lopd.pdf'], ['confidencialidad', 'plantillas/confidencialidad.pdf'], ['imagen', 'plantillas/imagen.pdf']];
const SE_FIRMA = t => t === 'contrato' || t === 'anexofirma' || t === 'lopd' || t === 'confidencialidad' || t === 'imagen' || t === 'nomina'; /* nómina: «recibí» con certificado de la persona (decisión dic 2026) */
/* documentos que también firma NEO, después de la persona (llevan «Fdo. Asociación NEO») */
const neoDespues = d => d.tipo === 'confidencialidad' || d.tipo === 'imagen';
const ESTADOS = { 'firma-neo': ['Falta la firma de NEO', 'e-revisa'], guardado: ['Guardado', 'e-guardado'], enviado: ['Enviado por correo', 'e-enviado'], firma: ['Pendiente de firma', 'e-enviado'], visto: ['Abierto, sin firmar', 'e-revisa'], firmado: ['Firmado', 'e-firmado'] };
const pill = d => { const [t, c] = ESTADOS[d.estado] || ['—', '']; return `<span class="g-estado ${c}">${t}</span>`; };

/* ---------- datos ---------- */
const VERSION_APP = '27 · 23/12';
const NUBE = () => window.NUBE && window.NUBE.activo ? window.NUBE : null;
const D = () => {
  const m = A.leer();
  if (NUBE()) { if (!m.gestion) m.gestion = G.vacia(); return m.gestion; } /* con Firebase no hay datos de ejemplo */
  if (!m.gestion || m.gestion.v !== VERSION) G.sembrar(m); return m.gestion;
};
G.VERSION = VERSION;
G.vacia = () => ({ v: VERSION, config: { firmante: 'Juan Muñoz Galeote', cargo: 'Presidente', firmaNEO: null }, personal: [], socios: [], cuota: { importe: 20, nota: 'Cuota anual' }, docs: [], lotes: [], correos: [], envios: [], registro: [] });
G.necesitaSemilla = m => !NUBE() && (!m.gestion || m.gestion.v !== VERSION);
const guardar = () => A.guardar();
const persona = id => D().personal.find(p => p.id === id) || null;
const documento = id => D().docs.find(d => d.id === id) || null;
const nombreP = p => p ? `${p.nombre} ${p.apellidos}` : 'Sin asignar';
const actual = p => !p.fin || p.fin > Date.now();
const tituloDoc = d => d.titulo || `${TIPOS[d.tipo]}${d.periodo && d.tipo === 'nomina' ? ' de ' + periodoTxt(d.periodo) : ''}`;
G.tituloDoc = tituloDoc;
const nuevoToken = () => { try { return Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); } catch (e) { return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2); } };
const enlaceFirma = d => A.urlAula() + '#/firmar/' + d.token;
function apuntar(que) {
  const g = D(); const us = A.yo();
  g.registro.unshift({ fecha: Date.now(), quien: us ? `${us.nombre} ${us.apellidos || ''}`.trim() : '—', que });
  g.registro = g.registro.slice(0, 300);
}
function correo(d) {
  const p = persona(d.persona); if (!p || !p.email) return false;
  D().correos.unshift({ id: nuevoId('c'), fecha: Date.now(), para: p.email, asunto: `${tituloDoc(d)} · Asociación NEO`, adjunto: `${tituloDoc(d)}.pdf`, doc: d.id });
  D().correos = D().correos.slice(0, 300);
  d.enviado = Date.now(); if (d.estado === 'guardado') d.estado = 'enviado';
  return true;
}
/* pide la firma: crea un enlace único y se lo manda a su correo (si no tiene, se puede enviar por WhatsApp) */
function pedirFirma(d) {
  const g = D(); const p = persona(d.persona); if (!d.modo) d.modo = modoDe(d);
  if (d.tipo === 'contrato' && d.modo !== 'cert' && !d.firmaNEO) d.firmaNEO = { img: g.config.firmaNEO, nombre: g.config.firmante, cargo: g.config.cargo, fecha: Date.now() };
  if (!d.token) d.token = nuevoToken();
  d.pedido = Date.now(); if (d.estado !== 'firmado' && d.estado !== 'visto') d.estado = 'firma';
  if (p && p.email) {
    g.correos.unshift({ id: nuevoId('c'), fecha: Date.now(), para: p.email, asunto: `Para firmar: ${tituloDoc(d)} · Asociación NEO`, enlace: true, doc: d.id });
    g.correos = g.correos.slice(0, 300); return true;
  }
  return false;
}

G.sembrar = function (m) {
  const t = Date.now(), dia = 864e5;
  /* quita las cuentas de prueba de la versión anterior (trabajadoras y gestoría ya no entran) */
  ['ana.garcia', 'rocio.perez', 'gestoria'].forEach(u => { delete m.usuarios[u]; if (m.progreso) delete m.progreso[u]; });
  m.usuarios.directiva = { u: 'directiva', pass: 'junta-neo-26', nombre: 'Directiva', apellidos: 'NEO', perfiles: [], equipo: true, gestion: true, email: 'info@neoasociacion.org', alta: t };
  const sep = new Date(2026, 8, 15).getTime();
  m.gestion = {
    v: VERSION,
    config: { firmante: 'Juan Muñoz Galeote', cargo: 'Presidente', firmaNEO: null },
    personal: [
      { id: 'p1', nombre: 'Ana', apellidos: 'García Ruiz', dni: '11111111H', tel: '600000001', email: 'ana.garcia@ejemplo.es', puesto: 'Monitora', proyecto: 'Talleres en Lagunillas', inicio: sep, fin: null, info: true },
      { id: 'p2', nombre: 'Rocío', apellidos: 'Pérez Díaz', dni: '22222222J', tel: '600000002', email: 'rocio.perez@ejemplo.es', puesto: 'Monitora', proyecto: 'Refuerzo escolar', inicio: sep, fin: null, info: true },
      { id: 'p5', nombre: 'Marta', apellidos: 'Lozano Ruiz', dni: '55555555K', tel: '600000005', email: 'marta.lozano@ejemplo.es', puesto: 'Monitora', proyecto: 'Espacio para crear', inicio: t, fin: null, info: true },
      { id: 'p3', nombre: 'Laura', apellidos: 'Sánchez Gil', dni: '33333333P', tel: '600000003', email: 'laura.sanchez@ejemplo.es', puesto: 'Monitora', proyecto: 'Colonia urbana de verano', inicio: new Date(2026, 6, 1).getTime(), fin: new Date(2026, 6, 31).getTime(), info: true },
      { id: 'p4', nombre: 'Daniel', apellidos: 'Romero Vega', dni: '44444444A', tel: '600000004', email: 'daniel.romero@ejemplo.es', puesto: 'Monitor', proyecto: 'Colonia urbana de verano', inicio: new Date(2025, 6, 1).getTime(), fin: new Date(2025, 6, 31).getTime(), info: false }
    ],
    socios: [
      ['Carmen', 'Ortiz León', '600000011', 'carmen.ortiz@ejemplo.es', 2023], ['Javier', 'Molina Torres', '600000012', 'javier.molina@ejemplo.es', 2023],
      ['Lucía', 'Navarro Ríos', '600000013', 'lucia.navarro@ejemplo.es', 2024], ['Pedro', 'Castillo Mena', '600000014', '', 2024],
      ['Elena', 'Fuentes Soto', '', 'elena.fuentes@ejemplo.es', 2025], ['Marta', 'Herrera Lago', '600000016', 'marta.herrera@ejemplo.es', 2025]
    ].map(([nombre, apellidos, tel, email, y], i) => ({ id: 's' + (i + 1), nombre, apellidos, tel, email, alta: new Date(y, 8, 1).getTime(), activo: i !== 3, info: true, cuota: 20,
      pagos: [2024, 2025, 2026].filter(a => a >= y && !(a === 2026 && (i === 2 || i === 5))).map(a => ({ id: nuevoId('pg'), anio: a, importe: 20, fecha: new Date(a, 9, 10).getTime(), forma: i % 2 ? 'Bizum' : 'Transferencia' })) })),
    cuota: { importe: 20, nota: 'Cuota anual' },
    docs: [
      { id: 'd1', tipo: 'contrato', periodo: '', titulo: 'Contrato de trabajo · septiembre 2026', persona: 'p1', ejemplo: true, subido: sep - 2 * dia, estado: 'firmado', token: 'ejemplo-ana-contrato', pedido: sep - 2 * dia, visto: sep - 2 * dia, firmado: sep - dia,
        firmaNEO: { demo: true, nombre: 'Juan Muñoz Galeote', cargo: 'Presidente', fecha: sep - 2 * dia }, firma: { demo: true, nombre: 'Ana García Ruiz', dni: '11111111H', fecha: sep - dia } },
      { id: 'd8', tipo: 'contrato', periodo: '', titulo: 'Contrato de trabajo · diciembre 2026', persona: 'p5', ejemplo: true, subido: t - 3600e3, estado: 'guardado', modo: 'cert' },
      { id: 'd5', tipo: 'lopd', periodo: '', persona: 'p1', ejemplo: true, rellenable: true, subido: sep - 2 * dia, estado: 'firmado', token: 'ejemplo-ana-lopd', pedido: sep - 2 * dia, visto: sep - dia, firmado: sep - dia, firma: { demo: true, nombre: 'Ana García Ruiz', dni: '11111111H', fecha: sep - dia } },
      { id: 'd2', tipo: 'contrato', periodo: '', titulo: 'Contrato de trabajo · septiembre 2026', persona: 'p2', ejemplo: true, subido: t - 2 * dia, estado: 'guardado', modo: 'cert' },
      { id: 'd6', tipo: 'lopd', periodo: '', persona: 'p2', ejemplo: true, rellenable: true, subido: t - 2 * dia, estado: 'visto', modo: 'cert', token: 'ejemplo-rocio-lopd', pedido: t - 2 * dia, visto: t - dia },
      { id: 'd7', tipo: 'confidencialidad', periodo: '', persona: 'p2', ejemplo: true, subido: t - 2 * dia, estado: 'firma', modo: 'cert', token: 'ejemplo-rocio-confidencialidad', pedido: t - 2 * dia },
      { id: 'd3', tipo: 'nomina', periodo: '2026-11', persona: 'p1', ejemplo: true, subido: t - 9 * dia, estado: 'enviado', enviado: t - 9 * dia },
      { id: 'd4', tipo: 'nomina', periodo: '2026-11', persona: 'p2', ejemplo: true, subido: t - 9 * dia, estado: 'guardado' }
    ],
    lotes: [
      { id: 'l1', ejemplo: true, nombreArchivo: 'nominas_diciembre_2026.pdf', subido: t - 3 * 3600e3, por: 'Directiva NEO', tipo: 'nomina', periodo: '2026-12', estado: 'revisar', enviar: true, paginas: [{ persona: 'p1', por: 'DNI' }, { persona: 'p2', por: 'DNI' }] }
    ],
    correos: [
      { id: 'c1', fecha: t - 9 * dia, para: 'ana.garcia@ejemplo.es', asunto: 'Nómina de noviembre 2026 · Asociación NEO', adjunto: 'Nómina de noviembre 2026.pdf', doc: 'd3' },
      { id: 'c2', fecha: t - 2 * dia, para: 'rocio.perez@ejemplo.es', asunto: 'Para firmar: Contrato de trabajo · septiembre 2026 · Asociación NEO', enlace: true, doc: 'd2' },
      { id: 'c3', fecha: t - 2 * dia, para: 'rocio.perez@ejemplo.es', asunto: 'Para firmar: Protección de datos (LOPD) · Asociación NEO', enlace: true, doc: 'd6' },
      { id: 'c4', fecha: t - 2 * dia, para: 'rocio.perez@ejemplo.es', asunto: 'Para firmar: Compromiso de confidencialidad · Asociación NEO', enlace: true, doc: 'd7' }
    ],
    envios: [],
    registro: [
      { fecha: t - 3 * 3600e3, quien: 'Directiva NEO', que: 'Ha subido nominas_diciembre_2026.pdf (2 páginas)' },
      { fecha: t - dia, quien: 'Rocío Pérez Díaz', que: 'Ha abierto el enlace de firma de Protección de datos (LOPD)' },
      { fecha: t - 2 * dia, quien: 'Directiva NEO', que: 'Ha enviado a firmar a Rocío Pérez Díaz su contrato, la LOPD y la confidencialidad' },
      { fecha: t - 9 * dia, quien: 'Directiva NEO', que: 'Ha guardado 2 nóminas de noviembre 2026 y enviado 1 por correo' }
    ]
  };
};

/* ---------- archivos PDF (IndexedDB en la prueba; Storage con Firebase) ---------- */
const ARCH = {
  mem: new Map(), db: null,
  abrir() {
    if (this.db) return this.db;
    this.db = new Promise(ok => {
      try { const r = indexedDB.open('aulaneo-archivos', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdf'); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); }
      catch (e) { ok(null); }
    });
    return this.db;
  },
  async poner(id, bytes) {
    this.mem.set(id, bytes); const db = await this.abrir(); if (!db) return;
    await new Promise(ok => { try { const tx = db.transaction('pdf', 'readwrite'); tx.objectStore('pdf').put(bytes, id); tx.oncomplete = ok; tx.onerror = ok; } catch (e) { ok(); } });
  },
  async coger(id) {
    if (this.mem.has(id)) return this.mem.get(id);
    const db = await this.abrir(); if (!db) return null;
    return new Promise(ok => {
      try { const r = db.transaction('pdf').objectStore('pdf').get(id); r.onsuccess = () => { if (r.result) this.mem.set(id, r.result); ok(r.result || null); }; r.onerror = () => ok(null); }
      catch (e) { ok(null); }
    });
  },
  async vaciar() {
    this.mem.clear(); const db = await this.abrir(); if (!db) return;
    await new Promise(ok => { try { const tx = db.transaction('pdf', 'readwrite'); tx.objectStore('pdf').clear(); tx.oncomplete = ok; tx.onerror = ok; } catch (e) { ok(); } });
  }
};
/* con Firebase, los archivos van a Storage (ver nube.js) */
if (window.NUBE && window.NUBE.activo) { ARCH.poner = (id, b) => window.NUBE.archivos.poner(id, b); ARCH.coger = id => window.NUBE.archivos.coger(id); ARCH.vaciar = () => window.NUBE.archivos.vaciar(); }
G.vaciarArchivos = () => ARCH.vaciar();

/* ---------- librerías PDF (se cargan solo al usarlas) ---------- */
const cargas = {};
function script(src) {
  return cargas[src] || (cargas[src] = new Promise((ok, ko) => {
    const s = document.createElement('script'); s.src = src; s.onload = ok;
    s.onerror = () => { delete cargas[src]; ko(new Error('No se pudo cargar ' + src)); };
    document.head.appendChild(s);
  }));
}
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
async function libPDF() { await script(CDN + 'pdf-lib/1.17.1/pdf-lib.min.js'); return window.PDFLib; }
/* el lector se carga entero en la página (sin worker aparte): basta para nóminas y contratos de pocas páginas */
async function libVer() {
  await script(CDN + 'pdf.js/3.11.174/pdf.min.js'); await script(CDN + 'pdf.js/3.11.174/pdf.worker.min.js');
  const p = window.pdfjsLib; p.GlobalWorkerOptions.workerSrc = CDN + 'pdf.js/3.11.174/pdf.worker.min.js'; return p;
}
/* ---------- AutoFirma: firma con el certificado instalado en el ordenador, desde la propia página ----------
   Usa el cliente oficial del Gobierno (autoscript.js de Cliente @firma). En ordenador habla con AutoFirma por un
   canal local, sin servidores. En la vista previa de claude.ai no se puede cargar; en la versión publicada sí. */
const AUTOSCRIPT = 'https://cdn.jsdelivr.net/gh/ctt-gob-es/clienteafirma@bd9254be70004be095b1251b5a4af15b9d392dd9/afirma-ui-miniapplet-deploy/src/main/webapp/js/autoscript.js';
let afirma = null;
function cargarAutoFirma() {
  if (afirma) return afirma;
  afirma = script(AUTOSCRIPT).then(() => {
    const AS = window.AutoScript; if (!AS) throw new Error('sin AutoScript');
    try { AS.setStickySignatory(true); } catch (e) { /* versión sin esta opción */ }
    AS.cargarAppAfirma(); return AS;
  });
  afirma.catch(() => { afirma = null; });
  return afirma;
}
const aB64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
const deB64 = b64 => Uint8Array.from(atob(String(b64).replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '')), c => c.charCodeAt(0));
const esMovil = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
/* Busca en el PDF dónde firma cada parte: la última etiqueta corta del tipo «EL/LA TRABAJADOR/A», «Fdo. el trabajador»,
   «Firmado Cedente…» (persona) o «REPRESENTANTE DE LA EMPRESA», «Fdo. Asociación NEO», «Entidad…» (NEO).
   Devuelve el recuadro justo debajo de la etiqueta (y de las líneas pegadas a ella, como «Fecha:»), en puntos PDF. */
const sinTildes = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
async function huecoFirma(bytes, neo) {
  const pj = await libVer(); const doc = await pj.getDocument({ data: bytes.slice() }).promise;
  const fuera = /estatuto|datos|categoria|centro de trabajo|convenio|clausula|articulo|\d{2,}/;
  const persona = /\b(trabajador|trabajadora|trabajador\/a|empleado|empleada|cedente|firmado y conforme|interesado|interesada|recibi|recibido)\b/;
  const empresa = /\b(empresa|empleador|empresario|entidad|asociacion neo)\b/;
  let mejor = null; let fecha = null;
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n); const [vx0, vy0, vx1] = page.view;
    const items = (await page.getTextContent()).items.filter(i => i.str && i.str.trim())
      .map(i => ({ t: sinTildes(i.str), x: i.transform[4], y: i.transform[5], h: Math.abs(i.transform[3]) || 10, w: i.width || 0 }));
    for (const it of items) {
      if (it.t.length > 50 || fuera.test(it.t)) continue;
      if (/menor|tutor|representante legal|legal del|si procede/.test(it.t)) continue; /* «representante legal del menor» no es ninguna de las dos firmas */
      const esP = persona.test(it.t), esE = empresa.test(it.t) || /representante/.test(it.t);
      const vale = neo ? esE && !esP : esP && !/representante de la empresa/.test(it.t);
      /* solo etiquetas cortas (no frases del contrato como «sustitución de trabajadora por…»); gana la de más abajo de la última página */
      if (vale && it.t.split(' ').length <= 6 && (!mejor || n > mejor.n || (n === mejor.n && it.y < mejor.it.y))) mejor = { n, it, items, vx0, vy0, vx1 };
      if (!neo && /^en malaga,? a\b/.test(it.t)) fecha = { n, it, items, vx0, vy0, vx1 };
    }
  }
  const m = mejor || fecha; if (!m) return null;
  /* baja por las líneas pegadas debajo de la etiqueta en la misma columna («Fecha:», «Nombre:»…) */
  let base = m.it.y; let izq = m.it.x; const enColumna = i => i.x >= m.it.x - 40 && i.x <= m.it.x + 200;
  for (let vuelta = 0; vuelta < 4; vuelta++) {
    const pegada = m.items.filter(i => enColumna(i) && i.y < base - 1 && i.y > base - 20 && !/menor|tutor|representante legal|si procede/.test(i.t));
    if (!pegada.length) break; base = Math.min(...pegada.map(i => i.y)); izq = Math.min(izq, ...pegada.map(i => i.x));
  }
  const x1 = Math.max(m.vx0 + 10, izq - 4); let x2 = Math.min(m.vx1 - 10, x1 + 205);
  /* que no se meta en la columna de la otra firma, si está en la misma línea */
  const vecinas = m.items.filter(i => Math.abs(i.y - m.it.y) < 4 && i.x > m.it.x + m.it.w + 4).map(i => i.x);
  if (vecinas.length) x2 = Math.min(x2, Math.min(...vecinas) - 8);
  if (x2 - x1 < 120) return null;
  /* ni encima del texto que haya debajo (notas al pie, etc.) */
  const arriba = base - 6; let abajo = arriba - 50;
  const debajo = m.items.filter(i => i.y < arriba && i.y + i.h > abajo && i.x < x2 && i.x + i.w > x1).map(i => i.y + i.h);
  if (debajo.length) abajo = Math.max(abajo, Math.max(...debajo) + 2);
  if (arriba - abajo < 26 || abajo < m.vy0 + 5) return null;
  return { pagina: m.n, x1: Math.round(x1), y1: Math.round(abajo), x2: Math.round(x2), y2: Math.round(arriba) };
}
G.huecoFirma = huecoFirma;
async function firmarConCertificado(bytes, motivo) {
  let AS;
  try { AS = await cargarAutoFirma(); }
  catch (e) { throw new Error('La firma con certificado no está disponible en la vista previa de claude.ai. En la versión publicada, este botón abre AutoFirma.'); }
  /* sello visible: en el hueco de firma del documento («El trabajador», «La empresa»…); si no lo encuentra, abajo en la última página */
  const neo = /NEO/.test(motivo);
  const pos = (await huecoFirma(bytes, neo).catch(() => null)) || { pagina: -1, x1: neo ? 320 : 40, y1: 18, x2: neo ? 555 : 275, y2: 62 };
  const extra = [`signReason=${motivo}`, `signaturePage=${pos.pagina}`, `signaturePositionOnPageLowerLeftX=${pos.x1}`, `signaturePositionOnPageLowerLeftY=${pos.y1}`,
    `signaturePositionOnPageUpperRightX=${pos.x2}`, `signaturePositionOnPageUpperRightY=${pos.y2}`, 'layer2FontSize=7', 'layer2FontColor=black',
    'layer2Text=Firmado digitalmente por $$SUBJECTCN$$ el $$SIGNDATE=dd/MM/yyyy HH:mm$$' + (neo ? ' · Asociación NEO' : '')].join('\n') + '\n';
  return new Promise((ok, ko) => AS.sign(aB64(bytes), 'SHA512withRSA', 'PAdES', extra,
    firma => { try { ok(deB64(firma)); } catch (e) { ko(new Error('AutoFirma no devolvió el documento firmado.')); } },
    (tipo, msg) => ko(new Error(/Cancel/i.test(tipo + msg) ? 'Has cancelado la firma.' : 'No se pudo abrir AutoFirma. Comprueba que está instalado (gratis en firmaelectronica.gob.es) y vuelve a intentarlo.'))));
}
const w = s => String(s || '').replace(/[^\x20-\x7E\xA0-\xFF€‚„…‘’“”•–—·]/g, '?');

/* ---------- PDF de ejemplo (para probar sin documentos reales) ---------- */
async function paginaNomina(L, pdf, f, fb, p, periodo) {
  const pg = pdf.addPage([595.28, 841.89]); const tinta = L.rgb(0.04, 0.18, 0.2); const gris = L.rgb(0.4, 0.45, 0.46);
  const t = (s, x, y, o = {}) => pg.drawText(w(s), { x, y, size: o.size || 10, font: o.bold ? fb : f, color: o.color || tinta });
  pg.drawRectangle({ x: 40, y: 760, width: 515, height: 46, color: L.rgb(0.87, 0.96, 0.97) });
  t('RECIBO INDIVIDUAL DE SALARIOS', 52, 785, { bold: true, size: 14 }); t('Documento de ejemplo · no es una nómina real', 52, 769, { size: 9, color: gris });
  t('Empresa', 40, 730, { bold: true }); t('Asociación NEO (Infancia, Educación y Ocio) · CIF G56439763', 40, 716);
  t('Trabajador/a', 40, 690, { bold: true }); t(`${p.nombre} ${p.apellidos}`, 40, 676); t(`DNI: ${p.dni}`, 40, 662);
  t(`Categoría: ${p.puesto || 'Monitor/a'}`, 300, 676); t(`Periodo: ${periodoTxt(periodo)}`, 300, 662);
  const filas = [['Salario base', '420,00'], ['Prorrata pagas extra', '70,00'], ['Total devengado', '490,00'], ['Cotización Seguridad Social', '-31,90'], ['Retención IRPF', '-9,80'], ['LÍQUIDO A PERCIBIR', '448,30']];
  let y = 620; pg.drawLine({ start: { x: 40, y: y + 16 }, end: { x: 555, y: y + 16 }, thickness: 1, color: gris });
  filas.forEach(([a, b], i) => { const neg = i === filas.length - 1; t(a, 40, y, { bold: neg }); t(b + ' €', 480, y, { bold: neg }); y -= 22; });
  pg.drawLine({ start: { x: 40, y: y + 8 }, end: { x: 555, y: y + 8 }, thickness: 1, color: gris });
  t('Importes inventados para la prueba de Aula NEO.', 40, y - 14, { size: 9, color: gris });
  pg.drawText('EJEMPLO', { x: 150, y: 300, size: 90, font: fb, color: L.rgb(0.27, 0.78, 0.82), opacity: 0.12, rotate: L.degrees(30) });
}
async function pdfNominas(personas, periodo) {
  const L = await libPDF(); const pdf = await L.PDFDocument.create();
  const f = await pdf.embedFont(L.StandardFonts.Helvetica), fb = await pdf.embedFont(L.StandardFonts.HelveticaBold);
  for (const p of personas) await paginaNomina(L, pdf, f, fb, p, periodo);
  return pdf.save();
}
async function pdfContrato(p) {
  const L = await libPDF(); const pdf = await L.PDFDocument.create();
  const f = await pdf.embedFont(L.StandardFonts.Helvetica), fb = await pdf.embedFont(L.StandardFonts.HelveticaBold);
  const pg = pdf.addPage([595.28, 841.89]); const tinta = L.rgb(0.04, 0.18, 0.2);
  const t = (s, x, y, o = {}) => pg.drawText(w(s), { x, y, size: o.size || 11, font: o.bold ? fb : f, color: tinta, maxWidth: 515, lineHeight: 15 });
  t('CONTRATO DE TRABAJO', 40, 790, { bold: true, size: 16 }); t('Documento de ejemplo · no es un contrato real', 40, 772, { size: 9 });
  t('De una parte, Asociación NEO (Infancia, Educación y Ocio), con CIF G56439763, representada por su presidente.', 40, 730);
  t(`De otra parte, ${p.nombre} ${p.apellidos}, con DNI ${p.dni}.`, 40, 700);
  t('Acuerdan:', 40, 666, { bold: true });
  t(`1. Puesto: ${p.puesto || 'Monitor/a'} en el proyecto «${p.proyecto || 'NEO'}».`, 40, 640);
  t('2. Jornada: 4 horas semanales, de lunes a jueves por la tarde.', 40, 620);
  t(`3. Inicio: ${fCorta(p.inicio || Date.now())}. Duración: hasta el fin del curso escolar.`, 40, 600);
  t('4. El resto de condiciones se rigen por el convenio colectivo aplicable.', 40, 580);
  t('Por la entidad', 60, 480, { bold: true }); t('La persona trabajadora', 340, 480, { bold: true });
  t('Texto inventado para probar Aula NEO.', 40, 400, { size: 9 });
  pg.drawText('EJEMPLO', { x: 150, y: 300, size: 90, font: fb, color: L.rgb(0.27, 0.78, 0.82), opacity: 0.12, rotate: L.degrees(30) });
  return pdf.save();
}
const TEXTOS_EJEMPLO = {
  lopd: ['INFORMACIÓN SOBRE PROTECCIÓN DE DATOS', 'Responsable: Asociación NEO (Infancia, Educación y Ocio), CIF G56439763.', 'Finalidad: gestionar la relación laboral (contrato, nóminas, Seguridad Social y prevención).', 'Legitimación: ejecución del contrato de trabajo y obligaciones legales.', 'Derechos: acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo a NEO.'],
  confidencialidad: ['COMPROMISO DE CONFIDENCIALIDAD', 'La persona trabajadora se compromete a no revelar los datos de menores, familias y personas', 'participantes a los que tenga acceso por su trabajo en Asociación NEO, durante la relación', 'laboral y después de terminarla, y a usarlos solo para las tareas que se le encomienden.']
};
async function pdfTexto(tipo, p) {
  const L = await libPDF(); const pdf = await L.PDFDocument.create();
  const f = await pdf.embedFont(L.StandardFonts.Helvetica), fb = await pdf.embedFont(L.StandardFonts.HelveticaBold);
  const pg = pdf.addPage([595.28, 841.89]); const tinta = L.rgb(0.04, 0.18, 0.2);
  const [titulo, ...lineas] = TEXTOS_EJEMPLO[tipo];
  pg.drawText(w(titulo), { x: 40, y: 790, size: 15, font: fb, color: tinta });
  pg.drawText(w('Documento de ejemplo · el texto real lo prepara vuestra empresa de protección de datos'), { x: 40, y: 772, size: 9, font: f, color: tinta });
  lineas.forEach((l, i) => pg.drawText(w(l), { x: 40, y: 730 - i * 20, size: 11, font: f, color: tinta }));
  if (tipo === 'lopd') {
    /* modelo rellenable de ejemplo: la persona completa estos campos antes de firmar */
    const form = pdf.getForm(); const caja = (n, y) => { pg.drawText(w(n.label), { x: 40, y: y + 22, size: 9, font: fb, color: tinta }); const c = form.createTextField(n.id); c.addToPage(pg, { x: 40, y, width: 300, height: 18 }); if (n.req) c.enableRequired(); c.acroField.dict.set(L.PDFName.of('TU'), L.PDFHexString.fromText(n.label)); };
    [{ id: 'nombre_y_apellidos', label: 'Nombre y apellidos', req: true }, { id: 'dni', label: 'DNI / NIE', req: true }, { id: 'telefono', label: 'Teléfono' }].forEach((n, i) => caja(n, 600 - i * 50));
    const cb = form.createCheckBox('acepto_recibir_informacion'); cb.addToPage(pg, { x: 40, y: 452, width: 14, height: 14 }); cb.acroField.dict.set(L.PDFName.of('TU'), L.PDFHexString.fromText('Acepto recibir información de las actividades de NEO'));
    pg.drawText(w('Acepto recibir información de las actividades de NEO'), { x: 62, y: 455, size: 10, font: f, color: tinta });
  } else pg.drawText(w(`Nombre: ${p.nombre} ${p.apellidos} · DNI: ${p.dni}`), { x: 40, y: 600, size: 11, font: fb, color: tinta });
  pg.drawText('EJEMPLO', { x: 150, y: 300, size: 90, font: fb, color: L.rgb(0.27, 0.78, 0.82), opacity: 0.12, rotate: L.degrees(30) });
  return pdf.save();
}
async function bytesOriginal(d) {
  let b = await ARCH.coger(d.id); if (b) return b;
  if (!d.ejemplo) return null;
  const p = persona(d.persona);
  b = d.tipo === 'contrato' ? await pdfContrato(p) : TEXTOS_EJEMPLO[d.tipo] ? await pdfTexto(d.tipo, p) : await pdfNominas([p], d.periodo);
  await ARCH.poner(d.id, b); return b;
}
async function bytesDoc(d, firmada) {
  if (!firmada) return bytesOriginal(d);
  return d.firma ? bytesFirmado(d) : ARCH.coger(d.id + '-firmada');
}
async function huella(bytes) {
  try { const x = await crypto.subtle.digest('SHA-256', bytes); return [...new Uint8Array(x)].map(b => b.toString(16).padStart(2, '0')).join(''); }
  catch (e) { return null; }
}
/* firmas con certificado que lleva un PDF (PAdES): nombre del firmante (CN del certificado) y fecha */
const pdfFecha = s => { const m = /D:(\d{4})(\d{2})(\d{2})(\d{2})?(\d{2})?/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)).getTime() : null; };
function nombresCN(der) {
  const out = [];
  for (let i = 0; i < der.length - 7; i++) {
    if (der[i] === 0x06 && der[i + 1] === 0x03 && der[i + 2] === 0x55 && der[i + 3] === 0x04 && der[i + 4] === 0x03) {
      const tag = der[i + 5]; let len = der[i + 6], ini = i + 7;
      if (len === 0x81) { len = der[i + 7]; ini = i + 8; }
      const b = der.slice(ini, ini + len);
      const txt = tag === 0x1E ? String.fromCharCode(...Array.from({ length: b.length / 2 }, (_, k) => (b[2 * k] << 8) | b[2 * k + 1])) : new TextDecoder(tag === 0x0C ? 'utf-8' : 'latin1').decode(b);
      if (!out.includes(txt)) out.push(txt);
    }
  }
  const esAutoridad = t => /\bAC\b|\bCA\b|FNMT|ROOT|RAIZ|RAÍZ|AUTORIDAD|CERTIFICA|SUBCA|ISSUING/i.test(t);
  return out.filter(t => !esAutoridad(t));
}
async function firmasPDF(bytes) {
  const L = await libPDF(); const out = [];
  const pdf = await L.PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
  for (const [, obj] of pdf.context.enumerateIndirectObjects()) {
    if (!(obj instanceof L.PDFDict)) continue;
    const br = obj.get(L.PDFName.of('ByteRange')), ct = obj.get(L.PDFName.of('Contents'));
    if (!br || !ct || typeof ct.asBytes !== 'function') continue;
    const tx = k => { const v = obj.get(L.PDFName.of(k)); try { return v && v.decodeText ? v.decodeText() : ''; } catch (e) { return ''; } };
    let cn = ''; try { cn = nombresCN(ct.asBytes())[0] || ''; } catch (e) { /* sin nombre */ }
    out.push({ nombre: cn || tx('Name') || 'Firmante sin nombre legible', fecha: pdfFecha(tx('M')) });
  }
  return out.sort((a, b) => (a.fecha || 0) - (b.fecha || 0));
}
const empiezaIgual = (a, b) => { if (b.length < a.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
/* PDF rellenables (p. ej. la LOPD): la persona rellena los campos en la página antes de firmar */
async function camposPDF(bytes) {
  const L = await libPDF(); const pdf = await L.PDFDocument.load(bytes, { ignoreEncryption: true });
  let campos = []; try { campos = pdf.getForm().getFields(); } catch (e) { return []; }
  return campos.map(c => {
    const tipo = c instanceof L.PDFTextField ? 'texto' : c instanceof L.PDFCheckBox ? 'casilla' : c instanceof L.PDFDropdown ? 'lista' : c instanceof L.PDFRadioGroup ? 'opciones' : null;
    if (!tipo) return null;
    let opciones = []; try { if (tipo === 'lista' || tipo === 'opciones') opciones = c.getOptions(); } catch (e) {}
    let valor = ''; try { valor = tipo === 'texto' ? (c.getText() || '') : tipo === 'casilla' ? c.isChecked() : tipo === 'lista' ? (c.getSelected()[0] || '') : (c.getSelected() || ''); } catch (e) {}
    let req = false; try { req = c.isRequired(); } catch (e) {}
    let titulo = ''; try { const tu = c.acroField.dict.get(L.PDFName.of('TU')); titulo = tu && tu.decodeText ? tu.decodeText() : ''; } catch (e) {}
    return { nombre: c.getName(), titulo, tipo, opciones, valor, req };
  }).filter(Boolean);
}
const etiquetaCampo = n => String(n).replace(/[_.\-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^\w/, c => c.toUpperCase());
function sugerencia(nombre, p) {
  const n = limpio(nombre);
  if (!p) return '';
  if (/NOMBRE/.test(n) && /APELLIDO|COMPLETO/.test(n)) return nombreP(p); if (/APELLIDO/.test(n)) return p.apellidos; if (/NOMBRE/.test(n)) return p.nombre;
  if (/DNI|NIF|NIE|DOCUMENTO/.test(n)) return p.dni; if (/CORREO|EMAIL|MAIL/.test(n)) return p.email; if (/TELEFONO|MOVIL|TLF/.test(n)) return p.tel;
  if (/FECHA/.test(n)) return fCorta(Date.now());
  const hoy = new Date();
  if (/^DIA$/.test(n)) return String(hoy.getDate()); if (/^MES$/.test(n)) return MESES[hoy.getMonth()]; if (/^(ANIO|ANO|YEAR)$/.test(n)) return String(hoy.getFullYear()); if (/^LUGAR$|CIUDAD|LOCALIDAD/.test(n)) return 'Málaga';
  return '';
}
function camposHTML(d, campos, p) {
  return `<section class="bloque"><h3>Rellena tus datos</h3><p class="nota">Antes de firmar, completa estos campos. Se escriben en el documento.</p>
    <form data-relleno="${d.id}" class="g-relleno">${campos.map((c, i) => {
      const id = `cp-${i}`; const txt = c.titulo || etiquetaCampo(c.nombre); const lab = `<label for="${id}">${h(txt)}${c.req ? ' *' : ''}</label>`;
      if (c.tipo === 'casilla') return `<label class="g-check g-casilla-campo"><input type="checkbox" id="${id}" data-campo="${h(c.nombre)}" data-tipo="casilla"${c.valor ? ' checked' : ''}${c.req ? ' data-obligatoria' : ''}>${h(txt)}${c.req ? ' *' : ''}</label>`;
      if (c.tipo === 'lista' || c.tipo === 'opciones') return `<div class="campo">${lab}<select id="${id}" data-campo="${h(c.nombre)}" data-tipo="${c.tipo}"${c.req ? ' required' : ''}><option value=""></option>${c.opciones.map(o => `<option${o === c.valor ? ' selected' : ''}>${h(o)}</option>`).join('')}</select></div>`;
      return `<div class="campo">${lab}<input id="${id}" data-campo="${h(c.nombre)}" data-tipo="texto" value="${h(c.valor || sugerencia(c.nombre, p))}"${c.req ? ' required' : ''}></div>`;
    }).join('')}</form></section>`;
}
async function rellenarPDF(d, form) {
  const L = await libPDF(); const pdf = await L.PDFDocument.load(await bytesOriginal(d)); const f = pdf.getForm();
  for (const el of form.querySelectorAll('[data-campo]')) {
    const n = el.dataset.campo, t = el.dataset.tipo;
    try {
      if (t === 'texto') f.getTextField(n).setText(el.value);
      else if (t === 'casilla') el.checked ? f.getCheckBox(n).check() : f.getCheckBox(n).uncheck();
      else if (t === 'lista' && el.value) f.getDropdown(n).select(el.value);
      else if (t === 'opciones' && el.value) f.getRadioGroup(n).select(el.value);
    } catch (e) { /* campo que no se puede escribir */ }
  }
  f.flatten(); /* el texto queda fijo en el documento antes de firmar */
  const bytes = await pdf.save(); await ARCH.poner(d.id + '-relleno', bytes); d.rellenado = true; guardar(); return bytes;
}
async function recibirFirmaCert(d, bytes) {
  const orig = d.rellenado ? (await ARCH.coger(d.id + '-relleno')) || await bytesOriginal(d) : await bytesOriginal(d); const antes = (d.firmasNEO || []).length;
  const rellenadoFuera = d.rellenable && !neoPrimero(d) && (await firmasPDF(bytes).catch(() => [])).length > 0;
  if ((!orig || !empiezaIgual(orig, bytes)) && !rellenadoFuera) return 'Este PDF no es el que te envió NEO o se ha modificado. Descárgalo otra vez desde este enlace y fírmalo sin cambiar nada.';
  const firmas = await firmasPDF(bytes);
  if (firmas.length <= antes) return 'No encontramos tu firma en el PDF. Fírmalo con tu certificado y vuelve a intentarlo.';
  await ARCH.poner(d.id + '-firmada', bytes); const ahora = Date.now();
  d.firmasCert = firmas; d.estado = neoDespues(d) ? 'firma-neo' : 'firmado'; d.firmado = ahora;
  D().registro.unshift({ fecha: ahora, quien: nombreP(persona(d.persona)), que: `Ha firmado con certificado ${tituloDoc(d)}` });
  guardar(); return null;
}
/* NEO firma al final (confidencialidad, imagen): se añade su firma al PDF ya firmado por la persona */
async function prepararAlta(p, enviar, soloTipo) {
  const g = D(); let n = 0, enviados = 0;
  for (const [tipo, ruta] of PLANTILLAS) {
    if (soloTipo && tipo !== soloTipo) continue;
    if (g.docs.some(x => x.persona === p.id && x.tipo === tipo)) continue;
    const r = await fetch(ruta); if (!r.ok) throw new Error('No se encuentra la plantilla ' + ruta);
    const d = { id: nuevoId('d'), tipo, periodo: '', persona: p.id, subido: Date.now(), estado: 'guardado', modo: 'cert', rellenable: true, plantilla: true };
    await ARCH.poner(d.id, new Uint8Array(await r.arrayBuffer())); g.docs.push(d); n++;
    if (enviar && p.email) { pedirFirma(d); enviados++; }
  }
  if (n) apuntar(`Ha preparado ${n} documento(s) de alta de ${nombreP(p)}${enviados ? ' y se los ha enviado para firmar' : ''}`);
  guardar(); return { n, enviados };
}
async function firmarNEOAlFinal(d) {
  const base = await ARCH.coger(d.id + '-firmada'); if (!base) throw new Error('No se encuentra el documento firmado.');
  const firmado = await firmarConCertificado(base, 'Firma de Asociación NEO');
  const firmas = await firmasPDF(firmado);
  if (!empiezaIgual(base, firmado) || firmas.length <= (d.firmasCert || []).length) throw new Error('El documento volvió sin la firma de NEO.');
  await ARCH.poner(d.id + '-firmada', firmado); d.firmasCert = firmas; d.estado = 'firmado'; d.firmadoNEO = Date.now();
  apuntar(`Ha firmado con certificado ${tituloDoc(d)} de ${nombreP(persona(d.persona))}`); guardar();
}
/* con Firebase: trae lo que han hecho las personas en sus enlaces de firma (abrirlo, rellenarlo, firmarlo) */
let reconciliando = null;
G.reconciliar = function () {
  if (!NUBE() || reconciliando) return reconciliando;
  reconciliando = (async () => {
    let cambio = false;
    for (const d of D().docs.filter(x => x.publicado && x.publicado === x.token && (x.estado === 'firma' || x.estado === 'visto'))) {
      try {
        const f = await NUBE().leerFirma(d.publicado); if (!f) continue; const p = persona(d.persona);
        if (f.visto && !d.visto) { d.visto = f.visto; if (d.estado === 'firma') d.estado = 'visto'; D().registro.unshift({ fecha: f.visto, quien: nombreP(p), que: `Ha abierto el enlace de firma de ${tituloDoc(d)}` }); cambio = true; }
        if (f.estado !== 'firmado' && f.estado !== 'firma-neo') continue;
        const firmada = await NUBE().bajarFirma(d.publicado, 'firmada.pdf'); if (!firmada) continue;
        let orig = await bytesOriginal(d);
        if (f.rellenado) { const rel = await NUBE().bajarFirma(d.publicado, 'relleno.pdf'); if (rel) { await ARCH.poner(d.id + '-relleno', rel); d.rellenado = true; orig = rel; } }
        /* se vuelve a comprobar aquí: mismo documento y una firma más que antes */
        const firmas = await firmasPDF(firmada).catch(() => []);
        const rellenadoFuera = d.rellenable && !neoPrimero(d) && firmas.length > 0;
        if ((!orig || !empiezaIgual(orig, firmada)) && !rellenadoFuera) { d.avisoFirma = 'El PDF que llegó no coincide con el enviado. Vuelve a pedir la firma.'; cambio = true; continue; }
        if (firmas.length <= (d.firmasNEO || []).length) continue;
        await ARCH.poner(d.id + '-firmada', firmada);
        d.firmasCert = firmas; d.estado = neoDespues(d) ? 'firma-neo' : 'firmado'; d.firmado = f.firmado || Date.now(); delete d.avisoFirma;
        D().registro.unshift({ fecha: d.firmado, quien: nombreP(p), que: `Ha firmado con certificado ${tituloDoc(d)}` }); cambio = true;
      } catch (e) { console.warn('No se pudo comprobar el enlace', d.id, e); }
    }
    if (cambio) { guardar(); if (/^#\/gestion/.test(location.hash)) A.pintar(true); }
  })().finally(() => { reconciliando = null; });
  return reconciliando;
};
async function firmarComoNEO(d) {
  const bytes = await bytesOriginal(d); if (!bytes) throw new Error('No se encuentra el PDF en este navegador.');
  const firmado = await firmarConCertificado(bytes, 'Firma de Asociación NEO');
  const firmas = await firmasPDF(firmado); if (!firmas.length) throw new Error('El documento volvió sin firma.');
  await ARCH.poner(d.id, firmado); d.modo = 'cert'; d.firmasNEO = firmas; d.token = null; d.estado = 'guardado';
  apuntar(`Ha firmado con certificado ${tituloDoc(d)} de ${nombreP(persona(d.persona))}`); guardar();
}
const coincide = (f, p) => p && f.nombre && ((p.dni && limpio(f.nombre).replace(/ /g, '').includes(limpio(p.dni).replace(/ /g, ''))) || limpio(f.nombre).includes(limpio(p.apellidos).split(' ')[0] || '###'));
const firmasCertHTML = (lista, p) => `<ul class="g-firmas">${lista.map((f, i) => `<li><b>${h(f.nombre)}</b>${f.fecha ? ` · ${fHora(f.fecha)}` : ''}${p && i === lista.length - 1 && lista.length > 1 ? (coincide(f, p) ? ' <span class="g-estado e-firmado">Coincide con su ficha</span>' : ' <span class="g-estado e-revisa">Revisa: no coincide con su ficha</span>') : ''}</li>`).join('')}</ul>`;
const firmasDemo = {};
function firmaDemo(nombre) {
  if (firmasDemo[nombre]) return firmasDemo[nombre];
  const c = document.createElement('canvas'); c.width = 600; c.height = 180; const x = c.getContext('2d');
  x.fillStyle = '#0B2E32'; x.font = 'italic 600 58px "Segoe Script", "Brush Script MT", "Apple Chancery", cursive';
  x.fillText(nombre.split(' ').slice(0, 2).join(' '), 24, 104); x.lineWidth = 3; x.strokeStyle = '#0B2E32';
  x.beginPath(); x.moveTo(30, 128); x.bezierCurveTo(200, 150, 380, 110, 560, 132); x.stroke();
  return (firmasDemo[nombre] = c.toDataURL('image/png'));
}
/* copia firmada: el documento original + una hoja de firma con las evidencias */
async function bytesFirmado(d) {
  const L = await libPDF(); const orig = await bytesOriginal(d); if (!orig) return null;
  const pdf = await L.PDFDocument.load(orig);
  const f = await pdf.embedFont(L.StandardFonts.Helvetica), fb = await pdf.embedFont(L.StandardFonts.HelveticaBold);
  const pg = pdf.addPage([595.28, 841.89]); const tinta = L.rgb(0.04, 0.18, 0.2), gris = L.rgb(0.4, 0.45, 0.46);
  const t = (s, x, y, o = {}) => pg.drawText(w(s), { x, y, size: o.size || 10, font: o.bold ? fb : f, color: o.color || tinta });
  const p = persona(d.persona); const hash = d.firma.hash || await huella(orig);
  pg.drawRectangle({ x: 0, y: 790, width: 595.28, height: 52, color: L.rgb(0.27, 0.78, 0.82) });
  t('HOJA DE FIRMA', 40, 808, { bold: true, size: 16 }); t('Asociación NEO', 450, 808, { size: 10 });
  t('Documento', 40, 750, { bold: true }); t(tituloDoc(d), 40, 735);
  t('Persona', 40, 705, { bold: true }); t(`${nombreP(p)} · DNI ${d.firma.dni || (p ? p.dni : '')}`, 40, 690);
  t({ contrato: 'Firma: acepta el contrato y su contenido.', lopd: 'Firma: ha recibido y leído la información sobre protección de datos.', confidencialidad: 'Firma: se compromete a cumplir el compromiso de confidencialidad.' }[d.tipo] || 'Firma: ha recibido y leído el documento.', 40, 660, { size: 9, color: gris });
  const y = 620;
  if (d.firmaNEO) {
    t('Por Asociación NEO', 40, y, { bold: true });
    pg.drawImage(await pdf.embedPng(d.firmaNEO.img || firmaDemo(d.firmaNEO.nombre)), { x: 40, y: y - 80, width: 210, height: 63 });
    t(`${d.firmaNEO.nombre} · ${d.firmaNEO.cargo || ''}`, 40, y - 96); t(`Firmado el ${fHora(d.firmaNEO.fecha)}`, 40, y - 110, { size: 9, color: gris });
  }
  const x2 = d.firmaNEO ? 310 : 40;
  t('La persona trabajadora', x2, y, { bold: true });
  pg.drawImage(await pdf.embedPng(d.firma.img || firmaDemo(d.firma.nombre)), { x: x2, y: y - 80, width: 210, height: 63 });
  t(d.firma.nombre, x2, y - 96); t(`Firmado el ${fHora(d.firma.fecha)}`, x2, y - 110, { size: 9, color: gris });
  t('Evidencias', 40, 440, { bold: true });
  t(`Enlace enviado: ${d.pedido ? fHora(d.pedido) : '—'}   ·   Abierto: ${d.visto ? fHora(d.visto) : '—'}   ·   Firmado: ${fHora(d.firmado)}`, 40, 424, { size: 9 });
  t('Ha escrito su nombre y su DNI, y este coincide con el de su ficha en NEO.', 40, 408, { size: 9 });
  t('Huella SHA-256 del documento original (cambia si se modifica una sola letra):', 40, 388, { size: 9 });
  if (hash) { t(hash.slice(0, 32), 40, 374, { size: 9 }); t(hash.slice(32), 40, 362, { size: 9 }); }
  if (d.firma.ua) t(`Dispositivo: ${d.firma.ua.slice(0, 95)}`, 40, 344, { size: 8, color: gris });
  t(`Firma electrónica realizada en Aula NEO mediante enlace personal · referencia ${d.id}`, 40, 60, { size: 8, color: gris });
  return pdf.save();
}
async function bytesLote(l) {
  let b = await ARCH.coger(l.id); if (b) return b;
  if (!l.ejemplo) return null;
  b = await pdfNominas(l.paginas.map(x => persona(x.persona)).filter(Boolean), l.periodo);
  await ARCH.poner(l.id, b); return b;
}

/* ---------- ver PDF en la página ---------- */
async function pintarPDF(cont, bytes) {
  const pj = await libVer();
  const doc = await pj.getDocument({ data: bytes.slice() }).promise;
  cont.innerHTML = '';
  for (let i = 1; i <= Math.min(doc.numPages, 50); i++) {
    const page = await doc.getPage(i); const v1 = page.getViewport({ scale: 1 });
    const ancho = Math.min(cont.clientWidth || 600, 900); const dpr = Math.min(2, window.devicePixelRatio || 1);
    const vp = page.getViewport({ scale: ancho / v1.width * dpr });
    const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; c.style.width = '100%'; c.setAttribute('aria-label', `Página ${i}`);
    cont.appendChild(c); await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
  }
}
async function textosPDF(bytes) {
  const pj = await libVer(); const doc = await pj.getDocument({ data: bytes.slice() }).promise; const out = [];
  for (let i = 1; i <= doc.numPages; i++) { const tc = await (await doc.getPage(i)).getTextContent(); out.push(tc.items.map(x => x.str).join(' ')); }
  return out;
}
/* reconoce a quién es cada página: primero por DNI/NIE; si no, por nombre y primer apellido en cualquier orden */
function detectar(texto) {
  const t = ' ' + limpio(texto) + ' ', compacto = t.replace(/ /g, '');
  for (const p of D().personal) { const dni = limpio(p.dni).replace(/ /g, ''); if (dni.length > 5 && compacto.includes(dni)) return { persona: p.id, por: 'DNI' }; }
  const porNombre = D().personal.filter(p => {
    const trozos = limpio(p.nombre).split(' ').concat(limpio(p.apellidos).split(' ').slice(0, 1)).filter(x => x.length > 1);
    return trozos.length > 1 && trozos.every(x => t.includes(' ' + x + ' '));
  });
  if (porNombre.length === 1) return { persona: porNombre[0].id, por: 'nombre' };
  return { persona: '', por: '' };
}

/* ---------- marco de la zona de gestión ---------- */
function marco(activo, titulo, sub, cuerpo, acciones = '') {
  const g = D(); const lotes = t => g.lotes.filter(l => l.estado === 'revisar' && (Array.isArray(t) ? t.includes(l.tipo) : l.tipo === t)).length;
  const nC = g.docs.filter(d => d.tipo === 'contrato' && !pasoContrato(d)[1]).length + lotes('contrato');
  const nN = g.docs.filter(d => d.tipo === 'nomina' && (d.estado === 'guardado' || d.estado === 'enviado')).length + lotes('nomina');
  const nL = lotes(['lopd', 'confidencialidad', 'imagen', 'otro']) + g.docs.filter(d => d.estado === 'firma-neo').length;
  const items = [['contratos', 'Contratos', '#/gestion/contratos', nC], ['nominas', 'Nóminas', '#/gestion/documentos/nominas', nN], ['lopd', 'LOPD, confidencialidad e imagen', '#/gestion/documentos/lopd', nL], ['personal', 'Personal', '#/gestion/personal'], ['socios', 'Socios', '#/gestion/socios'], ['envios', 'Enviar información', '#/gestion/envios']];
  return `<div class="panel gestion">
  <aside class="turq"><div class="papel"></div>${A.ESTRELLA(30, 'right:18px;bottom:60px', '#F2B840')}
    <a class="marca" href="#/inicio"><span class="logo-mini"><img src="img/logo.png" alt=""></span><span class="g-titulo">GESTIÓN NEO</span></a>
    <nav aria-label="Gestión">${items.map(([k, t, href, n]) => `<a href="${href}" class="${k === activo ? 'activo' : ''}">${t}${n ? ` <span class="g-num" title="Pendientes">${n}</span>` : ''}</a>`).join('')}
      <a href="#/inicio" class="g-salir-aula">← Ir al aula de formación</a><span class="g-version">Versión ${VERSION_APP}</span></nav>
  </aside>
  <main>
    <div class="g-cab"><div><h1 class="titulo" style="font-size:30px">${titulo}</h1>${sub ? `<p class="nota" style="margin:4px 0 0">${sub}</p>` : ''}</div><div class="acciones">${acciones}</div></div>
    ${cuerpo}
  </main></div>`;
}
const sinAcceso = () => `<div class="turq entrar"><div class="papel"></div><div class="tarjeta-entrar" style="gap:12px"><h1 class="titulo" style="font-size:22px">Zona privada</h1>
  <p style="margin:0;line-height:1.5">Gestión NEO es solo para la directiva o para quien ella autorice. Si necesitas acceso, pídeselo a la directiva.</p><a class="btn ancho" href="#/inicio">Volver al aula</a></div></div>`;
let flash = '';
const mostrarFlash = () => { const f = flash; flash = ''; return f ? `<div class="g-ok" role="status">${f}</div>` : ''; };
const NOTA_CORREO = window.NUBE && window.NUBE.activo ? 'Sale desde info@neoasociacion.org.' : 'En esta prueba no sale ningún correo. En la versión real se envían solos desde el correo de NEO.';

/* ---------- vistas ---------- */
function vDocumentos(filtro) {
  const g = D(); filtro = filtro || 'todos';
  if (filtro === 'contratos') return vContratos();
  const sec = { nominas: ['nominas', 'Nóminas', 'Se reparten solas en la ficha de cada persona. Le llega un enlace al correo y la firma con su certificado (recibí).', '#/gestion/subir/nomina', 'Subir nóminas'],
    firma: ['lopd', 'Esperando firma', 'Documentos enviados que la persona todavía no ha firmado.', '#/gestion/documentos/lopd', '← Volver'],
    lopd: ['lopd', 'LOPD, confidencialidad e imagen', 'Cada persona rellena y firma su copia desde el enlace que le llega al correo. La confidencialidad y la cesión de imagen las firma también NEO al final.', '#/gestion/subir/lopd', 'Subir documento'] }[filtro]
    || ['personal', 'Todos los documentos', 'Nóminas, contratos, LOPD y confidencialidad de cada persona.', '#/gestion/subir', 'Subir PDF'];
  const pasa = d => filtro === 'firma' ? (d.estado === 'firma' || d.estado === 'visto') : filtro === 'nominas' ? d.tipo === 'nomina' : filtro === 'lopd' ? (d.tipo === 'lopd' || d.tipo === 'confidencialidad' || d.tipo === 'imagen' || d.tipo === 'otro') : filtro === 'sin-enviar' ? d.estado === 'guardado' : true;
  const docs = g.docs.filter(pasa).sort((a, b) => b.subido - a.subido);
  const filas = docs.map(d => `<tr><td><b>${h(nombreP(persona(d.persona)))}</b></td><td>${h(tituloDoc(d))}</td><td>${pill(d)}</td>
    <td class="nota">${fCorta(d.subido)}</td><td><a class="btn pequeno claro" href="#/gestion/doc/${d.id}">Ver</a></td></tr>`).join('');
  return marco(sec[0], sec[1], sec[2],
    `${mostrarFlash()}${docs.length ? `<div class="tabla-caja"><table><thead><tr><th>Persona</th><th>Documento</th><th>Estado</th><th>Subido</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>` : '<div class="vacio">Todavía no hay nada aquí.</div>'}`,
    `<a class="btn rosa pequeno" href="${sec[3]}">${sec[4]}</a>`);
}

/* ---------- Contratos: una sola pantalla, una acción por contrato ---------- */
function pasoContrato(d) {
  const neo = !!(d.firmasNEO && d.firmasNEO.length) || !!d.firmaNEO, suya = !!(d.firmasCert || d.firma);
  return [neo, !!d.token || suya, suya];
}
function vContratos() {
  const g = D(); const pend = g.lotes.filter(l => l.estado === 'revisar' && l.tipo === 'contrato');
  const lista = g.docs.filter(d => d.tipo === 'contrato').sort((a, b) => pasoContrato(a).filter(Boolean).length - pasoContrato(b).filter(Boolean).length || b.subido - a.subido);
  const porFirmarNEO = lista.filter(d => !pasoContrato(d)[0]);
  const accion = d => {
    const p = persona(d.persona); const [neo, enviado, hecho] = pasoContrato(d); const nom = h(p ? p.nombre : 'la persona');
    if (hecho) return `<a class="btn pequeno claro" href="#/gestion/doc/${d.id}">Ver firmado</a>`;
    if (!neo) return `<button class="btn pequeno" data-gacc="firmar-neo" data-doc="${d.id}">Firmar con mi certificado</button>`;
    if (!enviado) return `<button class="btn pequeno rosa" data-gacc="pedir-firma" data-doc="${d.id}">Enviar a ${nom}</button>`;
    return `<span class="nota">Esperando a ${nom}</span> <button class="btn pequeno claro" data-gacc="pedir-firma" data-doc="${d.id}">Recordar</button>`;
  };
  const punto = (ok, t) => `<span class="g-punto ${ok ? 'ok' : ''}">${ok ? '✓' : ''}</span><span class="g-punto-t">${t}</span>`;
  const filas = lista.map(d => { const [neo, env, hecho] = pasoContrato(d); const p = persona(d.persona);
    return `<tr><td><b>${h(nombreP(p))}</b><br><a class="nota" href="#/gestion/doc/${d.id}">${h(tituloDoc(d))}</a></td>
      <td><div class="g-progreso">${punto(neo, 'Firma NEO')}${punto(env, 'Enviado')}${punto(hecho, `Firma ${h(p ? p.nombre : '')}`)}</div></td>
      <td><div class="acciones" style="align-items:center">${accion(d)}</div><p class="aviso-error" data-error="${d.id}" hidden></p></td></tr>`; }).join('');
  const gente = D().personal.slice().sort((a, b) => nombreP(a).localeCompare(nombreP(b)));
  const cuerpo = `${mostrarFlash()}
    <section class="bloque"><h3>Subir un contrato</h3>
      ${gente.length ? `<form data-gform="contrato" class="g-form" style="gap:10px">
        <div class="fila"><div class="campo"><label for="ct-p">¿De quién es?</label><select id="ct-p" name="persona" required><option value="" disabled selected>Elige la persona…</option>${gente.map(x => `<option value="${x.id}">${h(nombreP(x))}${x.dni ? ` · ${h(x.dni)}` : ''}</option>`).join('')}</select></div>
        <div class="campo"><label for="ct-f">Contrato (PDF)</label><input id="ct-f" name="archivo" type="file" accept="application/pdf,.pdf" required></div></div>
        <div class="campo"><label for="ct-t">Nombre del contrato (opcional)</label><input id="ct-t" name="titulo" maxlength="80" placeholder="Por ejemplo: Renovación 2027 · Refuerzo escolar"></div>
        <p class="aviso-error" data-error hidden></p>
        <div><button class="btn rosa" type="submit">Subir contrato</button></div></form>`
      : '<p class="nota">Primero añade a la persona en <a href="#/gestion/persona/nueva">Personal</a>.</p>'}
    </section>
    ${pend.length ? `<section class="bloque g-destacado"><h3>Elige de quién es</h3>${pend.map(l => `<div class="g-fila"><div><b>${h(l.nombreArchivo)}</b><br><span class="nota">No hemos reconocido a quién pertenece.</span></div><a class="btn pequeno" href="#/gestion/lote/${l.id}">Elegir persona</a></div>`).join('')}</section>` : ''}
    ${porFirmarNEO.length > 1 ? `<div class="g-barra"><span><b>${porFirmarNEO.length} contratos</b> esperan la firma de NEO.</span><button class="btn" data-gacc="firmar-neo-todos">Firmar los ${porFirmarNEO.length} con mi certificado</button></div>` : ''}
    ${lista.length ? `<div class="tabla-caja"><table class="g-contratos"><thead><tr><th>Persona</th><th>Cómo va</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>`
      : `<div class="vacio g-vacio-grande"><b>Todavía no hay contratos.</b><br>Elige la persona, el PDF de su contrato y pulsa «Subir contrato».</div>`}
    <p class="aviso-error" data-error="contratos" hidden></p>
    <details class="g-ayuda"><summary>¿Cómo funciona?</summary><ol>
      <li><b>Subir el contrato.</b> Elige la persona y su PDF. También puedes subirlo desde su ficha en Personal.</li>
      <li><b>Firmar con mi certificado.</b> Se abre AutoFirma, eliges el certificado de NEO y listo. Con «Firmar los N» se firman todos seguidos.</li>
      <li><b>Enviar.</b> A la persona le llega un enlace al correo; firma con su certificado y el contrato vuelve aquí solo.</li></ol>
      <p class="nota">Hace falta AutoFirma instalado en el ordenador (gratis, en firmaelectronica.gob.es). En la vista previa de claude.ai la firma con certificado no funciona; en la versión publicada, sí.</p></details>`;
  return marco('contratos', 'Contratos', 'Súbelos, fírmalos con el certificado de NEO y envíalos. Cuando vuelvan firmados, quedan en la ficha de cada persona.', cuerpo,
    '');
}

let verOriginal = false;
function bloqueFirmaNEO(cfg) {
  return `<section class="bloque g-firma-neo"><h3>Firma de NEO para los contratos</h3>
    ${cfg.firmaNEO ? `<p>Firma <b>${h(cfg.firmante)}</b> (${h(cfg.cargo)}). Se añade sola a cada contrato que enviéis a firmar.</p><img class="g-firma-img" src="${cfg.firmaNEO}" alt="Firma de ${h(cfg.firmante)}"><div><button class="btn pequeno claro" type="button" data-gacc="cambiar-firma-neo">Cambiar la firma</button></div>`
      : `<p>Los contratos los firma primero NEO y después la persona trabajadora. Firma una vez aquí y se usará en todos los contratos.</p>
      <div class="fila"><div class="campo"><label for="fn-n">Quién firma</label><input id="fn-n" data-cfg="firmante" value="${h(cfg.firmante)}"></div><div class="campo"><label for="fn-c">Cargo</label><input id="fn-c" data-cfg="cargo" value="${h(cfg.cargo)}"></div></div>
      <div class="firma-caja"><canvas data-firma="neo" aria-label="Espacio para firmar con el dedo o el ratón"></canvas><span class="firma-guia">Firma aquí</span></div>
      <p class="aviso-error" data-error hidden></p>
      <div class="acciones"><button class="btn pequeno claro" type="button" data-gacc="borrar-firma" data-c="neo">Borrar</button><button class="btn pequeno" type="button" data-gacc="guardar-firma-neo">Guardar la firma de NEO</button></div>`}
  </section>`;
}
const modoDe = () => 'cert'; /* solo firma con certificado digital */
const neoPrimero = d => d.tipo === 'contrato' || d.tipo === 'anexofirma'; /* anexo al contrato para firmar: igual que el contrato */
function enlaceHTML(d, p) {
  return `<p>${pill(d)} Enviado por correo ${A.hace(d.pedido)}${p && p.email ? ` a ${h(p.email)}` : ''}.</p>
    <div class="acciones"><button class="btn pequeno" data-gacc="pedir-firma" data-doc="${d.id}">Recordar por correo</button></div>
    <p class="nota">Prueba: <a href="#/firmar/${h(d.token)}">abrir el enlace como lo verá ${h(p ? p.nombre : 'la persona')}</a>.</p>`;
}
function bloqueFirma(d, p) {
  if (d.firma) return `<section class="bloque g-destacado"><h3>Firmado</h3><p>${h(d.firma.nombre)} (DNI ${h(d.firma.dni || '')}) lo firmó el ${fHora(d.firma.fecha)}.</p>
    </section>`;
  if (d.firmasCert && d.estado === 'firma-neo') return `<section class="bloque g-destacado"><h3>Falta la firma de NEO</h3>${firmasCertHTML(d.firmasCert, p)}
    <p>${h(p ? p.nombre : 'La persona')} ya lo ha firmado. Este documento lo firma también NEO.</p>
    <div><button class="btn pequeno" data-gacc="firmar-neo-final" data-doc="${d.id}">Firmar con mi certificado</button></div><p class="aviso-error" data-error="${d.id}" hidden></p></section>`;
  if (d.firmasCert) return `<section class="bloque g-destacado"><h3>Firmado con certificado digital</h3>${firmasCertHTML(d.firmasCert, p)}
    <p class="nota">Es el mismo PDF que firmó NEO, con la firma de la persona añadida. Para la validación oficial de las firmas, podéis subirlo a VALIDe: <a href="https://valide.redsara.es" target="_blank" rel="noopener">valide.redsara.es</a></p></section>`;
  const modo = modoDe(d);
  const selector = '';
  const _noUsado = d.token ? '' : modo === 'cert'
    ? `<p class="nota">¿Esta persona no tiene certificado digital? <a href="#/gestion/doc/${d.id}" data-gacc="modo" data-doc="${d.id}" data-v="dedo">Que firme con el dedo</a>.</p>`
    : `<p class="nota"><a href="#/gestion/doc/${d.id}" data-gacc="modo" data-doc="${d.id}" data-v="cert">Volver a firma con certificado</a></p>`;
  if (modo === 'cert') {
    const neo = !neoPrimero(d) || (d.firmasNEO && d.firmasNEO.length);
    return `<section class="bloque"><h3>Firma con certificado digital</h3>
      <ol class="g-pasos">
        ${!neoPrimero(d) ? '' : `<li class="${neo ? 'hecho' : ''}"><b>Firma NEO con su certificado</b>${neo ? firmasCertHTML(d.firmasNEO) : `
          <div><button class="btn pequeno" data-gacc="firmar-neo" data-doc="${d.id}">Firmar con mi certificado</button></div><p class="aviso-error" data-error="${d.id}" hidden></p>
          <details class="g-ayuda"><summary>¿Ya lo tienes firmado en otro sitio?</summary>
          <form data-gform="neo-cert" data-doc="${d.id}" class="g-mini-form"><input name="archivo" type="file" accept="application/pdf,.pdf" required aria-label="PDF firmado por NEO"><button class="btn pequeno claro" type="submit">Subir el PDF firmado</button><p class="aviso-error" data-error hidden></p></form></details>`}</li>`}
        <li class="${d.token ? 'hecho' : ''}"><b>Enviar a la persona</b>${d.token ? enlaceHTML(d, p) : neo ? `<span class="nota">Le llega un correo con un enlace. Lo abre, firma con su certificado y el documento vuelve aquí solo.</span><div><button class="btn pequeno" data-gacc="pedir-firma" data-doc="${d.id}">Enviar a firmar</button></div>` : '<span class="nota">Primero, el paso 1.</span>'}</li>
        <li><b>Vuelve firmado</b><span class="nota">Se comprueba que es el mismo documento y que lleva su firma, y se guarda en su ficha.</span></li>
      </ol>${selector}</section>`;
  }
  return `<section class="bloque"><h3>Firma con el dedo en el móvil</h3>${selector}
    ${d.token ? enlaceHTML(d, p)
    : `<p>Le llega un enlace a su correo, lo abre en el móvil y firma con el dedo. No necesita cuenta ni certificado.</p>
      ${d.tipo === 'contrato' && !D().config.firmaNEO ? '<p class="nota"><b>Antes de enviar contratos, guarda la firma de NEO (abajo).</b></p>' : `<div><button class="btn pequeno" data-gacc="pedir-firma" data-doc="${d.id}">Enviar a firmar</button></div>`}
      ${p && !p.email ? '<p class="nota"><b>No tiene correo en su ficha.</b> Añádelo en Personal para poder enviárselo.</p>' : ''}`}
  </section>${d.tipo === 'contrato' && !d.firmaNEO ? bloqueFirmaNEO(D().config) : ''}`;
}
function vDocGestion(id) {
  const d = documento(id); if (!d) return marco('documentos', 'No encontrado', '', '<div class="vacio">Este documento no existe.</div>');
  const p = persona(d.persona); const correos = D().correos.filter(c => c.doc === d.id);
  const firmada = (d.estado === 'firmado' || d.estado === 'firma-neo') && !verOriginal;
  const lado = `<section class="bloque"><h3>${h(tituloDoc(d))}</h3><p><b>${h(nombreP(p))}</b>${p && p.dni ? ` · DNI ${h(p.dni)}` : ''}</p>${pill(d)}
    <p class="nota">Subido el ${fHora(d.subido)}${d.enviado ? `<br>Enviado por correo el ${fHora(d.enviado)}` : ''}${d.visto ? `<br>Enlace de firma abierto el ${fHora(d.visto)}` : ''}${d.firmado ? `<br>Firmado el ${fHora(d.firmado)}` : ''}</p>
    ${d.estado === 'firmado' ? `<div class="g-filtros"><a href="#/gestion/doc/${d.id}" data-gacc="ver-version" data-v="1" class="${firmada ? 'activo' : ''}">Firmado</a><a href="#/gestion/doc/${d.id}" data-gacc="ver-version" data-v="0" class="${firmada ? '' : 'activo'}">Original</a></div>` : ''}
    <div class="acciones">
      ${SE_FIRMA(d.tipo) || d.tipo === 'anexo' ? '' : p && p.email ? `<button class="btn pequeno" data-gacc="enviar-doc" data-doc="${d.id}">${d.enviado ? 'Volver a enviar por correo' : 'Enviar por correo'}</button>` : '<span class="nota">Sin correo en su ficha.</span>'}
      ${SE_FIRMA(d.tipo) && d.estado === 'firmado' && p && p.email ? `<button class="btn pequeno claro" data-gacc="enviar-doc" data-doc="${d.id}">Enviarle su copia firmada</button>` : ''}
      <button class="btn pequeno claro" data-gacc="descargar" data-doc="${d.id}" data-f="${firmada ? '1' : ''}">Descargar${firmada ? ' firmado' : ''}</button></div>
    <p class="nota" data-descarga hidden></p></section>
    ${d.tipo === 'contrato' || /^anexo(firma|info)$/.test(d.tipo) ? `<details class="g-ayuda"><summary>Cambiar el nombre</summary><form data-gform="renombrar" data-doc="${d.id}" class="g-form" style="gap:10px">
      <div class="campo"><label for="rn-t">Nombre</label><input id="rn-t" name="titulo" maxlength="90" value="${h(d.titulo || '')}" placeholder="Por ejemplo: Contrato · Renovación 2027"></div>
      <div><button class="btn pequeno claro" type="submit">Guardar nombre</button></div></form></details>` : ''}
    ${d.tipo === 'contrato' && !d.token && d.estado === 'guardado' ? `<section class="bloque"><h3>¿Es de otra persona?</h3>
      <form data-gform="mover-doc" data-doc="${d.id}" class="g-form" style="gap:10px"><div class="campo"><label for="mv-p">Este contrato es de</label>
      <select id="mv-p" name="persona">${D().personal.filter(x => !x.baja).sort((a, b) => nombreP(a).localeCompare(nombreP(b))).map(x => `<option value="${x.id}" ${x.id === d.persona ? 'selected' : ''}>${h(nombreP(x))}${x.dni ? ` · ${h(x.dni)}` : ''}</option>`).join('')}</select></div>
      <div><button class="btn pequeno claro" type="submit">Cambiar de persona</button></div></form></section>` : ''}
    ${SE_FIRMA(d.tipo) ? bloqueFirma(d, p) : ''}
   
    ${correos.length ? `<section class="bloque"><h3>Correos</h3>${correos.map(c => `<div class="g-act"><span class="nota">${fHora(c.fecha)}</span><span>${h(c.para)} · ${c.enlace ? 'enlace para firmar' : `adjunto «${h(c.adjunto)}»`}</span></div>`).join('')}<p class="nota">${NOTA_CORREO}</p></section>` : ''}
    <div><button class="btn pequeno rosa" data-gacc="borrar-doc" data-doc="${d.id}">Borrar documento</button></div>`;
  return marco(d.tipo === 'anexo' || d.tipo === 'anexofirma' || d.tipo === 'anexoinfo' ? 'personal' : d.tipo === 'contrato' ? 'contratos' : d.tipo === 'nomina' ? 'nominas' : 'lopd', h(nombreP(p)), h(tituloDoc(d)),
    `${mostrarFlash()}<div class="g-doc"><div class="visor" data-visor="${d.id}" data-f="${firmada ? '1' : ''}"><p class="nota">Cargando el documento…</p></div><div class="g-lado">${lado}</div></div>`,
    `<a class="btn pequeno claro" href="${/^anexo/.test(d.tipo) ? '#/gestion/persona/' + d.persona : d.tipo === 'contrato' ? '#/gestion/contratos' : d.tipo === 'nomina' ? '#/gestion/documentos/nominas' : '#/gestion/documentos/lopd'}">← Volver</a>`);
}

function vSubir(pre) {
  const opPersonas = D().personal.map(p => `<option value="${p.id}">${h(nombreP(p))}${actual(p) ? '' : ' (ya no trabaja)'}</option>`).join('');
  const esLopd = pre === 'lopd';
  return marco(esLopd ? 'lopd' : 'nominas', esLopd ? 'Subir LOPD, confidencialidad o imagen' : 'Subir nóminas', esLopd ? 'Sube el modelo y elige si es para todo el personal o para una persona. Después cada una lo firma desde su enlace.' : 'Sube el PDF tal cual llega de la gestoría, con todas las nóminas juntas. La plataforma separa cada página y la guarda en la ficha de su persona.',
    `<form class="bloque estrecho" data-gform="subir" style="gap:16px">
      <div class="campo"><label for="s-f">PDF</label><input id="s-f" name="archivo" type="file" accept="application/pdf,.pdf" required></div>
      <div class="fila"><div class="campo"><label for="s-t">Tipo</label><select id="s-t" name="tipo">${(esLopd ? [['lopd', 'Recogida de datos (LOPD)'], ['confidencialidad', 'Confidencialidad'], ['imagen', 'Cesión de derechos de imagen'], ['otro', 'Otro documento para firmar']] : [['nomina', 'Nóminas'], ['otro', 'Otro documento']]).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></div>
        <div class="campo"><label for="s-p">Mes</label><input id="s-p" name="periodo" type="month" value="${mesActual()}"></div></div>
      <div class="campo"><label for="s-pe">${esLopd ? 'Para quién' : '¿Es de una sola persona? (opcional)'}</label><select id="s-pe" name="persona">${esLopd ? `<option value="__todos">Para todo el personal actual</option>` : '<option value="">Reconocerlo solo por el DNI o el nombre</option>'}${opPersonas}</select></div>
      <p class="aviso-error" data-error hidden></p><p class="nota" data-progreso hidden></p>
      <button class="btn" type="submit">Subir y revisar</button>
      ${esLopd ? '' : '<p class="nota" style="margin:0">Para que reconozca a cada persona, su DNI tiene que estar en su ficha de Personal.</p>'}
    </form>
    ${esLopd ? '' : `<div class="bloque estrecho g-probar"><h3>¿Quieres probarlo sin documentos reales?</h3><p>Crea un PDF de ejemplo con una nómina de cada persona del personal actual, como el que manda la gestoría.</p><button class="btn turquesa pequeno" data-gacc="lote-ejemplo">Probar con nóminas de ejemplo</button></div>`}`);
}
function selPersona(sel, i) {
  const op = p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${h(nombreP(p))}${actual(p) ? '' : ' (ya no trabaja)'}</option>`;
  return `<select data-pag="${i}" aria-label="Persona de la página ${i + 1}"><option value="">— Sin asignar: no se guarda</option>${D().personal.map(op).join('')}</select>`;
}
function vLote(id) {
  const g = D(); const l = g.lotes.find(x => x.id === id);
  if (!l) return marco('subir', 'No encontrado', '', '<div class="vacio">Esta subida no existe.</div>');
  if (l.estado === 'hecho') return marco('subir', 'Ya guardado', '', `<div class="vacio">Este PDF ya se guardó el ${fHora(l.hechoEl)}. <a href="#/gestion/documentos">Ver documentos</a></div>`);
  const destinatarios = l.paraTodos ? l.paraTodos : [...new Set(l.paginas.map(p => p.persona).filter(Boolean))];
  const sinPersona = l.paraTodos ? 0 : l.paginas.filter(p => !p.persona).length;
  const sinCorreo = destinatarios.map(persona).filter(p => p && !p.email);
  const firma = SE_FIRMA(l.tipo);
  const tablaTodos = () => `<section class="bloque"><h3>Para quién</h3><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start"><div class="mini" data-mini="${l.id}" data-i="0"></div>
    <div class="casillas" style="flex:1">${g.personal.filter(actual).map(p => `<label style="background:#E3F4F6"><input type="checkbox" data-todos="${p.id}"${l.paraTodos.includes(p.id) ? ' checked' : ''}>${h(nombreP(p))}</label>`).join('')}</div></div>
    <p class="nota">Cada persona recibe su propia copia del documento completo (${l.paginas.length} página${l.paginas.length > 1 ? 's' : ''}).</p></section>`;
  const filas = l.paginas.map((pg, i) => `<tr><td><b>${i + 1}</b></td><td><div class="mini" data-mini="${l.id}" data-i="${i}"></div></td><td>${selPersona(pg.persona, i)}</td>
    <td>${pg.por ? `<span class="g-estado e-firmado">Reconocida por ${pg.por}</span>` : '<span class="g-estado e-revisa">Elige a quién va</span>'}</td></tr>`).join('');
  const cuerpo = `<section class="bloque"><div class="fila">
      <div class="campo"><label for="l-t">Tipo</label><select id="l-t" data-lote="tipo">${Object.entries({ nomina: 'Nóminas', contrato: 'Contratos', lopd: 'Recogida de datos (LOPD)', confidencialidad: 'Confidencialidad', imagen: 'Cesión de derechos de imagen', otro: 'Otro documento' }).map(([k, t]) => `<option value="${k}"${k === l.tipo ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      <div class="campo"><label for="l-p">Mes</label><input id="l-p" type="month" data-lote="periodo" value="${h(l.periodo)}"></div>
      <div class="campo"><label for="l-ti">Título (opcional)</label><input id="l-ti" data-lote="titulo" value="${h(l.titulo || '')}" placeholder="${h(TIPOS[l.tipo] + (l.periodo ? ' de ' + periodoTxt(l.periodo) : ''))}"></div></div>
    <p class="nota">Archivo: ${h(l.nombreArchivo)} · subido ${A.hace(l.subido)}</p></section>
    ${l.paraTodos ? tablaTodos() : `<div class="tabla-caja"><table><thead><tr><th>Pág.</th><th>Vista</th><th>Para</th><th>Comprobación</th></tr></thead><tbody>${filas}</tbody></table></div>`}
    ${l.tipo === 'contrato' ? `<section class="bloque"><p>${l.firmasNEO ? '<b>Este PDF ya lleva la firma con certificado de NEO.</b> Se enviará para que cada persona lo firme con el suyo.' : 'Este PDF no lleva firma con certificado. Guardadlo y, en cada contrato, elegid cómo se firma: con certificado (NEO firma primero con AutoFirma) o con el dedo.'}</p></section>` : ''}
    <section class="bloque g-destacado"><h3>Guardar</h3><p>Cada documento se guarda en la ficha de su persona.${l.paraTodos ? '' : ' Las páginas seguidas de la misma persona se juntan en un solo PDF.'}</p>
      <p class="nota">«Guardar» lo deja en cada ficha sin enviar nada; luego podéis enviarlo desde el perfil de cada persona. «Guardar y enviar» además le manda ${firma ? 'el enlace para firmar' : 'el documento'} a su correo.</p>
      ${sinCorreo.length && !(l.tipo === 'contrato' && !l.firmasNEO) ? `<p class="nota"><b>${h(sinCorreo.map(p => p.nombre).join(', '))}</b> no ${sinCorreo.length > 1 ? 'tienen' : 'tiene'} correo en su ficha: se guarda, pero no se le envía hasta que añadáis su correo.</p>` : ''}
      ${sinPersona ? `<p class="nota"><b>${sinPersona} página${sinPersona > 1 ? 's' : ''} sin asignar</b>: no se guardará${sinPersona > 1 ? 'n' : ''}.</p>` : ''}
      <p class="aviso-error" data-error hidden></p>
      <div class="acciones"><button class="btn claro" data-gacc="guardar-lote" data-enviar="0" data-l="${l.id}">Guardar</button>${l.tipo === 'contrato' && !l.firmasNEO ? '' : `<button class="btn" data-gacc="guardar-lote" data-enviar="1" data-l="${l.id}">${firma ? 'Guardar y enviar a firmar' : 'Guardar y enviar'}</button>`}<button class="btn claro" data-gacc="descartar-lote" data-l="${l.id}">Descartar este PDF</button></div></section>`;
  return marco(l.tipo === 'contrato' ? 'contratos' : l.tipo === 'nomina' ? 'nominas' : 'lopd', 'Revisar', 'Comprueba que cada página va a la persona correcta.', cuerpo);
}

const ULTIMO = (pid, tipos) => D().docs.filter(d => d.persona === pid && tipos.includes(d.tipo)).sort((a, b) => b.subido - a.subido)[0] || null;
function estadoDoc(d) {
  if (!d) return ['falta', 'No subido'];
  if (d.estado === 'firmado') return ['ok', 'Firmado'];
  if (d.estado === 'firma-neo') return ['pend', 'Ella ya lo ha firmado · falta la firma de NEO'];
  if (neoPrimero(d) && !pasoContrato(d)[0]) return ['pend', 'Falta la firma de NEO'];
  if (d.tipo === 'anexoinfo') return d.enviado ? ['ok', 'Enviado por correo el ' + fCorta(d.enviado)] : ['pend', 'Sin enviar (no se firma)'];
  if (d.token) return ['pend', d.estado === 'visto' ? 'Lo ha abierto, sin firmar' : 'Enviado, sin firmar'];
  return ['pend', 'Sin enviar'];
}
function vPersonal(pestana) {
  const g = D(); const antiguas = pestana === 'antiguas';
  const lista = g.personal.filter(p => antiguas ? !actual(p) : actual(p)).sort((a, b) => a.nombre.localeCompare(b.nombre));
  const chip = (d, t) => { const [c] = estadoDoc(d); return `<span class="g-doc-chip ${c}">${c === 'ok' ? '✓' : c === 'pend' ? '…' : '✗'} ${t}</span>`; };
  const filas = lista.map(p => `<tr><td><a href="#/gestion/persona/${p.id}"><b>${h(nombreP(p))}</b></a><br><span class="nota">${p.vinculo === 'voluntario' && !/volunt/i.test(p.puesto || '') ? 'Voluntaria · ' : ''}${h(p.puesto || '')}${p.proyecto ? ' · ' + h(p.proyecto) : ''}</span></td>
      <td><div class="g-doc-chips">${chip(ULTIMO(p.id, ['contrato']), 'Contrato')}${chip(ULTIMO(p.id, ['lopd']), 'LOPD')}${chip(ULTIMO(p.id, ['confidencialidad']), 'Confidencialidad')}${chip(ULTIMO(p.id, ['imagen']), 'Imagen')}</div></td>
      <td><a class="btn pequeno claro" href="#/gestion/persona/${p.id}">Ver ficha</a></td></tr>`).join('');
  return marco('personal', 'Personal', 'Cada persona con sus datos y lo que ha entregado o le falta.',
    `${mostrarFlash()}<div class="g-filtros"><a class="${antiguas ? '' : 'activo'}" href="#/gestion/personal">Trabajan ahora (${g.personal.filter(actual).length})</a><a class="${antiguas ? 'activo' : ''}" href="#/gestion/personal/antiguas">Han trabajado (${g.personal.filter(p => !actual(p)).length})</a></div>
    ${lista.length ? `<div class="tabla-caja"><table class="g-contratos"><thead><tr><th>Persona</th><th>Documentación</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>` : '<div class="vacio">No hay nadie en esta lista.</div>'}
    <p class="nota">✓ firmado · … en marcha · ✗ falta</p>`,
    `<a class="btn claro pequeno" href="#/gestion/importar/personal">Añadir varias (Excel)</a> <a class="btn rosa pequeno" href="#/gestion/persona/nueva">+ Añadir persona</a>`);
}
function formPersona(p) {
  p = p || {};
  return `<form class="${p.id ? '' : 'bloque'} g-form" data-gform="persona" data-id="${h(p.id || '')}" style="gap:14px">${p.id ? '' : '<h3>Datos</h3>'}
    <div class="fila"><div class="campo"><label for="pe-n">Nombre</label><input id="pe-n" name="nombre" required value="${h(p.nombre)}"></div><div class="campo"><label for="pe-a">Apellidos</label><input id="pe-a" name="apellidos" required value="${h(p.apellidos)}"></div></div>
    <div class="fila"><div class="campo"><label for="pe-d">DNI o NIE (para reconocer sus nóminas)</label><input id="pe-d" name="dni" value="${h(p.dni)}" autocapitalize="characters"></div><div class="campo"><label for="pe-t">Teléfono</label><input id="pe-t" name="tel" type="tel" value="${h(p.tel)}"></div></div>
    <div class="fila"><div class="campo"><label for="pe-e">Correo (para enviarle sus nóminas)</label><input id="pe-e" name="email" type="email" value="${h(p.email)}"></div><div class="campo"><label for="pe-pu">Puesto</label><input id="pe-pu" name="puesto" value="${h(p.puesto || 'Monitor/a')}"></div><div class="campo"><label for="pe-v">Relación con NEO</label><select id="pe-v" name="vinculo"><option value="trabajador">Persona trabajadora</option><option value="voluntario"${p.vinculo === 'voluntario' ? ' selected' : ''}>Voluntaria</option></select></div></div>
    <div class="fila"><div class="campo"><label for="pe-pr">Proyecto</label><input id="pe-pr" name="proyecto" value="${h(p.proyecto)}"></div><div class="campo"><label for="pe-i">Empezó</label><input id="pe-i" name="inicio" type="date" value="${p.inicio ? fISO(p.inicio) : fISO(Date.now())}"></div><div class="campo"><label for="pe-f">Terminó (si ya no trabaja)</label><input id="pe-f" name="fin" type="date" value="${p.fin ? fISO(p.fin) : ''}"></div></div>
    <label class="g-check"><input type="checkbox" name="info"${p.id ? (p.info ? ' checked' : '') : ' checked'}>Acepta recibir información de NEO (también cuando deje de trabajar)</label>
    ${p.id ? '' : '<label class="g-check"><input type="checkbox" name="alta" checked>Prepararle en su ficha los documentos de alta (recogida de datos, confidencialidad y cesión de imagen). No se envían hasta que pulséis «Enviar».</label>'}
    <p class="aviso-error" data-error hidden></p>
    <div class="acciones"><button class="btn" type="submit">${p.id ? 'Guardar cambios' : 'Añadir persona'}</button></div></form>`;
}
function vPersona(id) {
  if (id === 'nueva') return marco('personal', 'Añadir persona', '', `<div class="estrecho">${formPersona(null)}</div>`, `<a class="btn pequeno claro" href="#/gestion/personal">← Personal</a>`);
  const p = persona(id); if (!p) return marco('personal', 'No encontrada', '', '<div class="vacio">Esta persona no existe.</div>');
  const g = D(); const sinCorreo = !p.email;
  const fila = (titulo, tipos, subir, fijo) => {
    const d = fijo || ULTIMO(p.id, tipos); const [c, txt] = estadoDoc(d); let accion = '';
    if (!d && tipos[0] === 'contrato') accion = `<label class="btn pequeno claro g-subir">Subir contrato<input type="file" accept="application/pdf,.pdf" data-subir-contrato-p="${p.id}" hidden></label>`;
    else if (!d) accion = PLANTILLAS.some(([t]) => tipos.includes(t)) ? `<button class="btn pequeno rosa" data-gacc="alta-doc" data-p="${p.id}" data-tipo="${tipos[0]}">Preparar</button>` : `<a class="btn pequeno claro" href="${subir}">Subir</a>`;
    else if (c === 'ok') accion = `<a class="btn pequeno claro" href="#/gestion/doc/${d.id}">Ver</a>`;
    else if (d.tipo === 'anexoinfo') accion = sinCorreo ? '<span class="nota">Falta su correo</span>' : `<button class="btn pequeno rosa" data-gacc="enviar-doc" data-doc="${d.id}">Enviar por correo</button>`;
    else if (neoPrimero(d) && !pasoContrato(d)[0]) accion = `<button class="btn pequeno" data-gacc="firmar-neo" data-doc="${d.id}">Firmar con mi certificado</button>`;
    else if (d.estado === 'firma-neo') accion = `<button class="btn pequeno" data-gacc="firmar-neo-final" data-doc="${d.id}">Firmar con mi certificado</button>`;
    else if (sinCorreo) accion = '<span class="nota">Falta su correo</span>';
    else accion = `<button class="btn pequeno ${d.token ? 'claro' : 'rosa'}" data-gacc="pedir-firma" data-doc="${d.id}">${d.token ? 'Recordar por correo' : 'Enviar por correo'}</button>`;
    return `<div class="g-entrega"><span class="g-punto ${c === 'ok' ? 'ok' : ''}">${c === 'ok' ? '✓' : ''}</span><div class="g-entrega-t"><b>${titulo}</b><span class="nota">${txt}</span></div><div class="acciones">${accion}${d && c !== 'ok' ? ` <a class="nota" href="#/gestion/doc/${d.id}">ver</a>` : ''}</div>${d ? `<p class="aviso-error" data-error="${d.id}" hidden></p>` : ''}</div>`;
  };
  /* anexos (para firmar o sin firma) colgados de su documento: contrato, nómina, LOPD, confidencialidad o imagen */
  const anexosDe = cat => g.docs.filter(d => d.persona === p.id && (d.tipo === 'anexofirma' || d.tipo === 'anexoinfo') && (d.anexoDe || 'contrato') === cat).sort((a, b) => b.subido - a.subido)
    .map(d => `<div class="g-anexo-fila">${fila('↳ ' + h(d.titulo || 'Anexo') + `<span class="nota" style="font-weight:400"> · anexo ${d.tipo === 'anexofirma' ? 'para firmar' : 'sin firma'} · ${fCorta(d.subido)}</span>`, [d.tipo], '', d)}</div>`).join('');
  const formAnexo = (def, suf) => `<details class="g-anexo-subir"><summary class="btn pequeno claro">+ Subir un anexo</summary><form data-gform="anexo-contrato" data-p="${p.id}" class="g-form" style="gap:10px">
      <div class="fila"><div class="campo"><label for="ac-d${suf}">¿De qué documento es anexo?</label><select id="ac-d${suf}" name="de">${[['contrato', 'Contrato'], ['nomina', 'Nómina'], ['lopd', 'Recogida de datos (LOPD)'], ['confidencialidad', 'Confidencialidad'], ['imagen', 'Cesión de derechos de imagen']].map(([v, t]) => `<option value="${v}"${v === def ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      <div class="campo"><label for="ac-t${suf}">Nombre del anexo</label><input id="ac-t${suf}" name="titulo" maxlength="90" required placeholder="Por ejemplo: Anexo de cambio de jornada"></div></div>
      <div class="campo"><label for="ac-f${suf}">Archivo (PDF)</label><input id="ac-f${suf}" name="archivo" type="file" accept="application/pdf,.pdf" required></div>
      <fieldset class="campo" style="border:0;padding:0;margin:0"><legend>¿Hay que firmarlo?</legend>
        <label class="g-check"><input type="radio" name="firmar" value="1" checked>Sí: lo firma NEO con su certificado y después la persona</label>
        <label class="g-check"><input type="radio" name="firmar" value="0">No: solo se guarda y se le puede enviar por correo</label></fieldset>
      <p class="aviso-error" data-error hidden></p>
      <div><button class="btn pequeno" type="submit">Subir anexo</button></div></form></details>`;
  const nominas = g.docs.filter(d => d.persona === p.id && d.tipo === 'nomina').sort((a, b) => (b.periodo || '').localeCompare(a.periodo || ''));
  const anexos = g.docs.filter(d => d.persona === p.id && d.tipo === 'anexo').sort((a, b) => b.subido - a.subido);
  const anexHTML = `${anexos.map(d => `<div class="g-entrega"><span class="g-punto ok">✓</span><div class="g-entrega-t"><b>${h(d.titulo || 'Documento')}</b><span class="nota">Anexado el ${fCorta(d.subido)}</span></div>
      <div class="acciones"><a class="btn pequeno claro" href="#/gestion/doc/${d.id}">Ver</a></div></div>`).join('') || '<p class="nota">Aquí podéis guardar documentos de fuera: escaneos firmados a mano, títulos, certificados, etc.</p>'}
    <details class="g-ayuda"><summary>+ Anexar un documento</summary><form data-gform="anexo" data-p="${p.id}" class="g-form" style="gap:10px">
      <div class="campo"><label for="ax-t">Nombre del documento</label><input id="ax-t" name="titulo" required placeholder="Por ejemplo: LOPD firmada a mano 2025"></div>
      <div class="campo"><label for="ax-f">Archivo (PDF o foto)</label><input id="ax-f" name="archivo" type="file" accept="application/pdf,.pdf,image/jpeg,image/png" required></div>
      <p class="aviso-error" data-error hidden></p><div><button class="btn pequeno" type="submit">Anexar</button></div></form></details>`;
  const nomHTML = nominas.length ? nominas.map(d => { const [c, txt] = estadoDoc(d); const ok = c === 'ok';
    const accion = ok ? '' : sinCorreo ? '<span class="nota">Falta su correo</span>' : `<button class="btn pequeno ${d.token ? 'claro' : 'rosa'}" data-gacc="pedir-firma" data-doc="${d.id}">${d.token ? 'Recordar por correo' : 'Enviar para firmar'}</button>`;
    return `<div class="g-entrega"><span class="g-punto ${ok ? 'ok' : ''}">${ok ? '✓' : ''}</span><div class="g-entrega-t"><b>${h(periodoTxt(d.periodo) || tituloDoc(d))}</b><span class="nota">${ok ? 'Firmada (recibí)' : txt}</span></div>
      <div class="acciones">${accion} <a class="nota" href="#/gestion/doc/${d.id}">ver</a></div></div>`; }).join('')
    : '<p class="nota">Todavía no hay nóminas suyas.</p>';
  const datos = `<section class="bloque"><h3>Datos</h3><dl class="g-datos">
      <dt>DNI</dt><dd>${h(p.dni || '—')}</dd><dt>Correo</dt><dd>${p.email ? h(p.email) : '<span class="g-estado e-revisa">Falta</span>'}</dd><dt>Teléfono</dt><dd>${h(p.tel || '—')}</dd>
      <dt>Puesto</dt><dd>${h(p.puesto || '—')}${p.proyecto ? ' · ' + h(p.proyecto) : ''}</dd><dt>Desde</dt><dd>${fCorta(p.inicio)}${p.fin ? ' hasta ' + fCorta(p.fin) : ''}</dd>
      <dt>Recibe información</dt><dd>${p.info ? 'Sí' : 'No'}</dd></dl>
    <details class="g-ayuda"><summary>Editar datos</summary>${formPersona(p)}</details></section>`;
  return marco('personal', h(nombreP(p)), `${h(p.puesto || '')}${actual(p) ? '' : ' · ya no trabaja en NEO'}`,
    `${mostrarFlash()}<div class="g-dos"><div style="display:flex;flex-direction:column;gap:14px">
      <section class="bloque"><h3>Documentación</h3>${(() => {
        /* una persona puede tener varios contratos (renovaciones, distintos proyectos): se ven todos, el más reciente primero */
        const cs = g.docs.filter(d => d.persona === p.id && d.tipo === 'contrato').sort((a, b) => b.subido - a.subido);
        if (!cs.length) return fila('Contrato', ['contrato'], '#/gestion/contratos') + anexosDe('contrato');
        return cs.map(d => fila(h(d.titulo || 'Contrato') + `<span class="nota" style="font-weight:400"> · subido el ${fCorta(d.subido)}</span>`, ['contrato'], '', d)).join('') + anexosDe('contrato')
          + `<div class="acciones" style="margin:6px 0 14px"><label class="btn pequeno claro g-subir">+ Subir otro contrato<input type="file" accept="application/pdf,.pdf" data-subir-contrato-p="${p.id}" hidden></label></div>`;
      })()}${fila('Recogida de datos (LOPD)', ['lopd'], '#/gestion/subir/lopd')}${anexosDe('lopd')}${fila('Confidencialidad', ['confidencialidad'], '#/gestion/subir/lopd')}${anexosDe('confidencialidad')}${fila('Cesión de derechos de imagen', ['imagen'], '#/gestion/subir/lopd')}${anexosDe('imagen')}${(() => {
        const sin = g.docs.filter(d => d.persona === p.id && ['lopd', 'confidencialidad', 'imagen'].includes(d.tipo) && d.estado === 'guardado' && !d.token);
        return sin.length > 1 && !sinCorreo ? `<div class="acciones" style="margin-top:12px"><button class="btn rosa" data-gacc="enviar-alta" data-p="${p.id}">Enviar los ${sin.length} documentos de alta por correo</button></div>` : '';
      })()}${formAnexo('contrato', 'd')}</section>
      <section class="bloque"><h3>Nóminas</h3>${nomHTML}${anexosDe('nomina')}${formAnexo('nomina', 'n')}</section>
      <section class="bloque"><h3>Otros documentos</h3>${anexHTML}</section>
      ${sinCorreo ? '' : `<p class="nota">Todo se envía a ${h(p.email)}. ${NOTA_CORREO}</p>`}</div>${datos}</div>`,
    `<a class="btn pequeno claro" href="#/gestion/personal${actual(p) ? '' : '/antiguas'}">← Personal</a><button class="btn pequeno rosa" data-gacc="borrar-persona" data-p="${p.id}">Borrar ficha</button>`);
}

const ANIO = () => new Date().getFullYear();
const pagado = (s, a) => (s.pagos || []).some(x => x.anio === a);
function vSocios() {
  const g = D(); const a = ANIO(); const lista = g.socios.slice().sort((x, y) => (y.activo - x.activo) || x.nombre.localeCompare(y.nombre));
  const pend = g.socios.filter(s => s.activo && !pagado(s, a)).length;
  const filas = lista.map(s => `<tr class="${s.activo ? '' : 'g-baja'}"><td><a href="#/gestion/socio/${s.id}"><b>${h(s.nombre)} ${h(s.apellidos)}</b></a><br><span class="nota">${h(s.email || s.tel || '')}</span></td>
    <td>${!s.activo ? '<span class="nota">Baja</span>' : pagado(s, a) ? `<span class="g-estado e-firmado">✓ Pagada ${a}</span>` : `<span class="g-estado e-revisa">Pendiente ${a}</span>`}</td>
    <td class="nota">Socio/a desde ${new Date(s.alta).getFullYear()}</td><td><a class="btn pequeno claro" href="#/gestion/socio/${s.id}">Ver ficha</a></td></tr>`).join('');
  return marco('socios', 'Socios', `${g.socios.filter(s => s.activo).length} activos · cuota anual de ${g.cuota.importe} € · ${pend ? `${pend} pendiente${pend > 1 ? 's' : ''} de pagar ${a}` : `todas pagadas en ${a}`}`,
    `${mostrarFlash()}<div class="tabla-caja"><table class="g-contratos"><thead><tr><th>Socio/a</th><th>Cuota ${a}</th><th>Alta</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>
    ${pend ? `<div class="g-barra"><span><b>${pend}</b> ${pend > 1 ? 'socios tienen' : 'socio tiene'} la cuota de ${a} pendiente.</span><a class="btn pequeno" href="#/gestion/envios/cuota">Enviarles un recordatorio</a></div>` : ''}
    <details class="g-ayuda"><summary>Cambiar la cuota anual</summary><form data-gform="cuota" class="g-mini-form"><label class="nota" for="cu-i">Importe (€)</label><input id="cu-i" name="importe" type="number" min="0" step="0.5" value="${g.cuota.importe}" style="width:110px;min-height:44px;border-radius:12px;border:2px solid var(--turquesa-borde);padding:6px 10px"><button class="btn pequeno" type="submit">Guardar</button></form></details>`,
    `<a class="btn claro pequeno" href="#/gestion/importar/socios">Añadir varios (Excel)</a> <a class="btn rosa pequeno" href="#/gestion/socio/nuevo">+ Nuevo socio o socia</a>`);
}
function formSocio(s) {
  s = s || {};
  return `<form class="${s.id ? '' : 'bloque'} g-form" data-gform="socio" data-id="${h(s.id || '')}" style="gap:12px">
    <div class="fila"><div class="campo"><label for="so-n">Nombre</label><input id="so-n" name="nombre" required value="${h(s.nombre)}"></div><div class="campo"><label for="so-a">Apellidos</label><input id="so-a" name="apellidos" required value="${h(s.apellidos)}"></div></div>
    <div class="fila"><div class="campo"><label for="so-d">DNI</label><input id="so-d" name="dni" value="${h(s.dni)}"></div><div class="campo"><label for="so-e">Correo</label><input id="so-e" name="email" type="email" value="${h(s.email)}"></div><div class="campo"><label for="so-t">Teléfono</label><input id="so-t" name="tel" type="tel" value="${h(s.tel)}"></div></div>
    <div class="fila"><div class="campo"><label for="so-dir">Dirección</label><input id="so-dir" name="direccion" value="${h(s.direccion)}"></div><div class="campo"><label for="so-f">Fecha de alta</label><input id="so-f" name="alta" type="date" value="${fISO(s.alta || Date.now())}"></div></div>
    <label class="g-check"><input type="checkbox" name="info"${s.id ? (s.info ? ' checked' : '') : ' checked'}>Acepta recibir convocatorias e información de NEO</label>
    <div><button class="btn pequeno" type="submit">${s.id ? 'Guardar cambios' : 'Añadir'}</button></div></form>`;
}
function vSocio(id) {
  if (id === 'nuevo') return marco('socios', 'Nuevo socio o socia', '', `<div class="estrecho">${formSocio(null)}</div>`, `<a class="btn pequeno claro" href="#/gestion/socios">← Socios</a>`);
  const g = D(); const s = g.socios.find(x => x.id === id); if (!s) return marco('socios', 'No encontrado', '', '<div class="vacio">Este socio no existe.</div>');
  const a = ANIO(); const pagos = (s.pagos || []).slice().sort((x, y) => y.anio - x.anio);
  const cuotas = `<section class="bloque"><h3>Cuotas</h3>
    <div class="g-entrega"><span class="g-punto ${pagado(s, a) ? 'ok' : ''}">${pagado(s, a) ? '✓' : ''}</span><div class="g-entrega-t"><b>Cuota ${a}</b><span class="nota">${pagado(s, a) ? 'Pagada' : `Pendiente · ${g.cuota.importe} €`}</span></div>
      ${pagado(s, a) ? '' : `<div class="acciones"><button class="btn pequeno rosa" data-gacc="pagar" data-s="${s.id}">Marcar como pagada</button></div>`}</div>
    ${pagos.length ? `<table class="g-tabla-simple"><thead><tr><th>Año</th><th>Importe</th><th>Fecha</th><th>Forma</th><th></th></tr></thead><tbody>${pagos.map(x => `<tr><td><b>${x.anio}</b></td><td>${x.importe} €</td><td class="nota">${fCorta(x.fecha)}</td><td>${h(x.forma || '')}</td><td><button class="btn pequeno claro" data-gacc="borrar-pago" data-s="${s.id}" data-pg="${x.id}">Quitar</button></td></tr>`).join('')}</tbody></table>` : '<p class="nota">Sin pagos registrados.</p>'}
    <details class="g-ayuda"><summary>Registrar otro pago</summary><form data-gform="pago" data-s="${s.id}" class="g-mini-form">
      <select name="anio" aria-label="Año">${[a + 1, a, a - 1, a - 2].map(x => `<option${x === a ? ' selected' : ''}>${x}</option>`).join('')}</select>
      <input name="importe" type="number" min="0" step="0.5" value="${g.cuota.importe}" aria-label="Importe" style="width:100px">
      <select name="forma" aria-label="Forma de pago"><option>Transferencia</option><option>Bizum</option><option>Efectivo</option><option>Domiciliación</option></select>
      <button class="btn pequeno" type="submit">Guardar pago</button></form></details></section>`;
  const datos = `<section class="bloque"><h3>Datos</h3><dl class="g-datos"><dt>DNI</dt><dd>${h(s.dni || '—')}</dd><dt>Correo</dt><dd>${h(s.email || '—')}</dd><dt>Teléfono</dt><dd>${h(s.tel || '—')}</dd><dt>Dirección</dt><dd>${h(s.direccion || '—')}</dd>
      <dt>Socio/a desde</dt><dd>${fCorta(s.alta)}</dd><dt>Recibe información</dt><dd>${s.info ? 'Sí' : 'No'}</dd><dt>Estado</dt><dd>${s.activo ? 'Activo' : 'De baja'}</dd></dl>
    <details class="g-ayuda"><summary>Editar datos</summary>${formSocio(s)}</details></section>`;
  return marco('socios', `${h(s.nombre)} ${h(s.apellidos)}`, s.activo ? 'Socio/a activo' : 'De baja', `${mostrarFlash()}<div class="g-dos">${cuotas}${datos}</div>`,
    `<a class="btn pequeno claro" href="#/gestion/socios">← Socios</a><button class="btn pequeno claro" data-gacc="${s.activo ? 'baja-socio' : 'alta-socio'}" data-s="${s.id}">${s.activo ? 'Dar de baja' : 'Reactivar'}</button>`);
}

const GRUPOS = {
  personal: ['Personas trabajadoras', g => g.personal.filter(actual)],
  socios: ['Socios y socias', g => g.socios.filter(s => s.activo && s.info)],
  cuota: ['Socios con la cuota pendiente', g => g.socios.filter(s => s.activo && !pagado(s, ANIO()))],
  antiguas: ['Han trabajado con NEO y aceptan información', g => g.personal.filter(p => !actual(p) && p.info)]
};
let grupoInicial = null;
let ultimoEnvio = null;
function vEnvios() {
  const g = D(); let res = '';
  if (ultimoEnvio) {
    const e = ultimoEnvio; const correos = e.gente.filter(x => x.email); const conTel = e.gente.filter(x => x.tel);
    const mail = `mailto:?bcc=${encodeURIComponent(correos.map(x => x.email).join(','))}&subject=${encodeURIComponent(e.asunto)}&body=${encodeURIComponent(e.texto)}`;
    res = `<section class="bloque g-destacado"><h3>Listo para enviar · ${e.gente.length} personas</h3>
      ${e.canal !== 'whatsapp' ? `<p><b>Por correo (${correos.length}):</b> todas en copia oculta, para que nadie vea las direcciones de los demás.</p>
      <div class="acciones"><a class="btn pequeno" href="${mail}">Abrir en mi correo</a><button class="btn pequeno claro" data-gacc="copiar" data-t="${h(correos.map(x => x.email).join(', '))}">Copiar direcciones</button></div>` : ''}
      ${e.canal !== 'correo' ? `<p><b>Por WhatsApp (${conTel.length}):</b> pulsa cada nombre; se abre WhatsApp con el mensaje escrito y solo tienes que darle a enviar.</p>
      <div class="g-wa">${conTel.map(x => `<a class="btn pequeno claro" data-wa target="_blank" rel="noopener" href="https://wa.me/${telWa(x.tel)}?text=${encodeURIComponent(e.texto)}">${h(x.nombre)} ${h((x.apellidos || '').split(' ')[0])}</a>`).join('')}</div>` : ''}
      <p class="nota">El correo se abre en vuestro programa de correo, con todas las direcciones en copia oculta.</p></section>`;
  }
  const hist = g.envios.length ? `<section class="bloque"><h3>Envíos anteriores</h3>${g.envios.slice(0, 10).map(e => `<div class="g-act"><span class="nota">${fCorta(e.fecha)}</span><span><b>${h(e.asunto)}</b> · ${h(e.grupos)} · ${e.n} personas</span></div>`).join('')}</section>` : '<div></div>';
  const ini = grupoInicial || 'personal'; grupoInicial = null;
  const form = `<form class="bloque" data-gform="envio" style="gap:14px">
    <fieldset style="border:0;margin:0;padding:0"><legend style="font-weight:800;margin-bottom:10px">¿A quién?</legend><div class="casillas">
      ${Object.entries(GRUPOS).map(([k, [t, f]], i) => `<label style="background:${['#E3F4F6', '#FDF4DE', '#FDEDF1', '#F3F8DF'][i]}"><input type="checkbox" name="grupo" value="${k}"${k === ini ? ' checked' : ''}>${t} (${f(g).length})</label>`).join('')}</div></fieldset>
    <fieldset style="border:0;margin:0;padding:0"><legend style="font-weight:800;margin-bottom:10px">¿Cómo?</legend><div class="casillas">
      <label style="background:#fff;box-shadow:inset 0 0 0 2px var(--turquesa-borde)"><input type="radio" name="canal" value="correo" checked>Correo</label>
      <label style="background:#fff;box-shadow:inset 0 0 0 2px var(--turquesa-borde)"><input type="radio" name="canal" value="whatsapp">WhatsApp</label>
      <label style="background:#fff;box-shadow:inset 0 0 0 2px var(--turquesa-borde)"><input type="radio" name="canal" value="ambos">Los dos</label></div></fieldset>
    <div class="campo"><label for="en-a">Asunto</label><input id="en-a" name="asunto" required value="${ini === 'cuota' ? `Cuota de socio/a ${ANIO()}` : ''}" placeholder="Convocatoria de asamblea de socios"></div>
    <div class="campo"><label for="en-t">Mensaje</label><textarea id="en-t" name="texto" rows="7" required placeholder="Hola:&#10;&#10;Os escribimos desde Asociación NEO…">${ini === 'cuota' ? `Hola:\n\nTe recordamos que está pendiente la cuota de socio/a de ${ANIO()} (${g.cuota.importe} €). Gracias por seguir apoyando a Asociación NEO.\n\nUn abrazo,\nAsociación NEO` : ''}</textarea></div>
    <p class="aviso-error" data-error hidden></p><div><button class="btn" type="submit">Preparar envío</button></div></form>`;
  return marco('envios', 'Enviar información', 'Elige a quién, por dónde, y escribe el mensaje.', `${res}<div class="g-dos">${form}${hist}</div>`);
}

/* ---------- página pública de firma (se abre desde el enlace del correo, sin cuenta) ---------- */
const TEXTO_FIRMA = {
  contrato: 'Con tu firma aceptas el contrato. NEO ya lo ha firmado.',
  lopd: 'Con tu firma confirmas que has recibido y leído la información sobre cómo NEO trata tus datos.',
  confidencialidad: 'Con tu firma te comprometes a cumplir el compromiso de confidencialidad.'
};
G.vFirmar = function (tok) {
  const d = tok ? D().docs.find(x => x.token === tok) : null; const p = d && persona(d.persona);
  const pagina = (titulo, cuerpo) => `<div class="g-publica"><header class="turq g-pub-cab"><div class="papel"></div>${A.ESTRELLA(24, 'right:7%;top:22px', '#fff')}
    <div class="cont"><span class="marca"><span class="logo-mini"><img src="img/logo.png" alt=""></span><span>ASOCIACIÓN NEO</span></span><h1 class="titulo blanco" style="font-size:clamp(24px,5vw,40px)">${titulo}</h1></div></header>
    <main class="cont estrecho g-pub">${cuerpo}<p class="nota" style="text-align:center">¿Dudas? Escribe a NEO: info@neoasociacion.org</p></main></div>`;
  if (!d) return pagina('Enlace no válido', '<div class="vacio">Este enlace de firma no existe o ya no está activo. Pide a NEO que te lo vuelva a enviar.</div>');
  if (d.estado === 'firmado' || d.estado === 'firma-neo') return pagina(h(tituloDoc(d)), `${mostrarFlash()}<section class="bloque g-destacado"><h3>Firmado</h3><p>Lo firmaste el ${fHora(d.firmado)}. NEO ya tiene su copia.</p>${d.firmasCert ? firmasCertHTML(d.firmasCert) : ''}
    <div><button class="btn pequeno" data-gacc="descargar" data-doc="${d.id}" data-f="1">Descargar mi copia firmada</button></div><p class="nota" data-descarga hidden></p></section>
    <div class="visor" data-visor="${d.id}" data-f="1"><p class="nota">Cargando el documento…</p></div>`);
  if (!d.visto) { d.visto = Date.now(); if (d.estado === 'firma') d.estado = 'visto'; D().registro.unshift({ fecha: Date.now(), quien: nombreP(p), que: `Ha abierto el enlace de firma de ${tituloDoc(d)}` }); guardar(); }
  const otros = D().docs.filter(x => x !== d && x.persona === d.persona && x.token && x.estado !== 'firmado');
  const otrosHTML = otros.length ? `<section class="bloque"><h3>Tienes más documentos por firmar</h3>${otros.map(x => `<a class="g-tarea" href="#/firmar/${h(x.token)}"><span>${h(tituloDoc(x))}</span><span class="btn pequeno claro">Abrir</span></a>`).join('')}</section>` : '';
  if (true) return pagina(h(tituloDoc(d)), `<p style="margin:0;line-height:1.5">Hola, ${h(p ? p.nombre : '')}. ${neoPrimero(d) ? 'NEO ya ha firmado este documento con su certificado digital. Ahora te toca a ti, con el tuyo.' : `Lee el documento${d.rellenable ? ', rellena tus datos' : ''} y fírmalo con tu certificado digital. No tienes que enviar nada: al firmar, le llega a NEO.`}</p>
    <div data-campos="${d.id}"></div>
    <section class="bloque g-destacado"><h3>Firmar</h3>
      ${esMovil() ? '<p class="nota"><b>Estás en el móvil.</b> Para firmar con certificado, abre este enlace en un ordenador con AutoFirma. Si tienes la app Autofirma en el móvil, usa la otra opción de abajo.</p>' : ''}
      <button class="btn ancho" data-gacc="firmar-yo-cert" data-doc="${d.id}">Firmar con mi certificado digital</button>
      <p class="aviso-error" data-error="${d.id}" hidden></p>
      <p class="nota">Se abre AutoFirma, eliges tu certificado y listo: el documento le llega firmado a NEO. Necesitas AutoFirma instalado (gratis, en firmaelectronica.gob.es).</p>
      <details class="g-ayuda"><summary>¿No se abre AutoFirma o estás en el móvil?</summary><ol class="g-pasos">
        <li><b>Descarga el documento</b><div><button class="btn pequeno claro" data-gacc="descargar" data-doc="${d.id}">Descargar el PDF</button></div><p class="nota" data-descarga hidden></p></li>
        <li><b>Fírmalo</b><span class="nota">Con AutoFirma, la app Autofirma del móvil o Adobe Acrobat Reader${d.rellenable ? '. Si tiene campos, rellénalos antes de firmar' : ', sin cambiar nada del documento'}.</span></li>
        <li><b>Súbelo</b><form data-gform="subir-cert" data-doc="${d.id}" class="g-mini-form"><input name="archivo" type="file" accept="application/pdf,.pdf" required aria-label="PDF firmado"><button class="btn pequeno" type="submit">Enviar firmado a NEO</button><p class="aviso-error" data-error hidden></p></form></li>
      </ol></details></section>
    <div class="visor" data-visor="${d.id}"><p class="nota">Cargando el documento…</p></div>${otrosHTML}`);
  return pagina(h(tituloDoc(d)), `<p style="margin:0;line-height:1.5">Hola, ${h(p ? p.nombre : '')}. Lee el documento y fírmalo al final.</p>
    <div class="visor" data-visor="${d.id}"><p class="nota">Cargando el documento…</p></div>
    <form class="bloque" data-gform="firmar" data-doc="${d.id}" style="gap:14px"><h3>Firmar</h3>
      <p>${TEXTO_FIRMA[d.tipo] || 'Con tu firma confirmas que has recibido y leído el documento.'}</p>
      <label class="g-check"><input type="checkbox" name="leido">He leído el documento</label>
      <div class="fila"><div class="campo"><label for="fi-n">Tu nombre completo</label><input id="fi-n" name="nombre" value="${h(p ? nombreP(p) : '')}" required></div>
        <div class="campo"><label for="fi-d">Tu DNI o NIE</label><input id="fi-d" name="dni" autocapitalize="characters" autocomplete="off" required></div></div>
      <div class="firma-caja"><canvas data-firma="yo" aria-label="Espacio para firmar con el dedo o el ratón"></canvas><span class="firma-guia">Firma aquí con el dedo</span></div>
      <div class="acciones"><button class="btn pequeno claro" type="button" data-gacc="borrar-firma" data-c="yo">Borrar firma</button></div>
      <p class="aviso-error" data-error hidden></p>
      <button class="btn ancho" type="submit">Firmar y enviar a NEO</button></form>`);
};

/* ---------- rutas y enganches con el aula ---------- */

/* ---------- Altas de varias personas a la vez (Excel, CSV o pegado desde Excel) ---------- */
async function libXLSX() { await script(CDN + 'xlsx/0.18.5/xlsx.full.min.js'); return window.XLSX; }
const COLS_IMP = {
  personal: [['nombre', 'Nombre'], ['apellidos', 'Apellidos'], ['dni', 'DNI/NIE'], ['email', 'Correo'], ['tel', 'Teléfono'], ['vinculo', 'Tipo (trabajador o voluntario)'],
    ['puesto', 'Puesto'], ['proyecto', 'Proyecto'], ['inicio', 'Fecha de inicio'], ['fin', 'Fecha de fin (si ya no está)'], ['info', 'Acepta información (sí/no)']],
  socios: [['nombre', 'Nombre'], ['apellidos', 'Apellidos'], ['dni', 'DNI/NIE'], ['email', 'Correo'], ['tel', 'Teléfono'], ['direccion', 'Dirección'],
    ['alta', 'Socio/a desde (fecha)'], ['pagada', `Cuota ${new Date().getFullYear()} pagada (sí/no)`], ['info', 'Acepta información (sí/no)']]
};
const ALIAS_IMP = { completo: /^(nombre y apellidos|nombre completo|apellidos y nombre|apellidos, nombre)$/, nombre: /^nombre$/, apellidos: /^(primer )?apellidos?$/,
  dni: /^(dni|nif|nie|documento)/, email: /(correo|e-?mail)/, tel: /(telefono|movil|tlf|whatsapp)/, vinculo: /^(tipo|vinculo|relacion)/, puesto: /^(puesto|cargo|categoria)/,
  proyecto: /^proyecto/, fin: /(fecha de fin|^fin\b|termino|fecha de baja|^baja)/, inicio: /(inicio|empezo|^alta$|fecha de alta)/, direccion: /(direccion|domicilio)/,
  alta: /(socio\/?a? desde|^alta$|fecha de alta|^fecha$)/, pagada: /(cuota|pagad)/, info: /(acepta|informacion|consentimiento)/ };
let importacion = null; /* { tipo, filas: [{ datos, estado, motivo }], preparar } */
const siNo = v => /^(s|si|sí|x|1|true|yes|y)$/i.test(String(v).trim());
function fechaImp(v) {
  if (v instanceof Date && !isNaN(v)) return v.getTime();
  if (typeof v === 'number' && v > 20000 && v < 80000) return Math.round((v - 25569) * 864e5);
  const t = String(v || '').trim(); if (!t) return null;
  let m = t.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/); if (m) { const y = +m[3] < 100 ? 2000 + +m[3] : +m[3]; return new Date(y, +m[2] - 1, +m[1], 12).getTime(); }
  m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12).getTime();
  return null;
}
function leerFilasImp(tipo, matriz) {
  const filas = matriz.map(r => r.map(c => c instanceof Date ? c : typeof c === 'number' ? c : String(c == null ? '' : c).trim())).filter(r => r.some(c => c !== ''));
  if (!filas.length) return [];
  const claves = COLS_IMP[tipo].map(c => c[0]);
  const cab = filas[0].map(c => sinTildes(String(c)));
  const conCab = cab.some(c => ALIAS_IMP.nombre.test(c) || ALIAS_IMP.completo.test(c));
  const mapa = conCab ? cab.map(c => ['completo', ...claves].find(k => ALIAS_IMP[k] && ALIAS_IMP[k].test(c)) || null) : claves;
  const g = D(); const vistos = new Set();
  return (conCab ? filas.slice(1) : filas).map(r => {
    const x = {}; mapa.forEach((k, i) => { if (k && r[i] !== undefined && r[i] !== '' && x[k] === undefined) x[k] = r[i]; });
    if (x.completo && !x.nombre) { const t = String(x.completo).trim(); if (t.includes(',')) { const [a, n] = t.split(','); x.nombre = n.trim(); x.apellidos = a.trim(); } else { const [n, ...a] = t.split(/\s+/); x.nombre = n; x.apellidos = a.join(' '); } }
    const d = { nombre: String(x.nombre || '').trim(), apellidos: String(x.apellidos || '').trim(), dni: String(x.dni || '').toUpperCase().replace(/[\s.-]/g, ''),
      email: String(x.email || '').trim().toLowerCase(), tel: String(x.tel || '').trim(), info: x.info === undefined ? true : siNo(x.info) };
    if (tipo === 'personal') Object.assign(d, { vinculo: /volunt/i.test(String(x.vinculo || '')) ? 'voluntario' : 'trabajador', puesto: String(x.puesto || '').trim(), proyecto: String(x.proyecto || '').trim(), inicio: fechaImp(x.inicio) || Date.now(), fin: fechaImp(x.fin) });
    else Object.assign(d, { direccion: String(x.direccion || '').trim(), alta: fechaImp(x.alta) || Date.now(), pagada: x.pagada !== undefined && siNo(x.pagada) });
    if (!d.puesto && tipo === 'personal') d.puesto = d.vinculo === 'voluntario' ? 'Voluntario/a' : 'Monitor/a';
    const fila = { datos: d, estado: 'nueva', motivo: '' };
    const lista = tipo === 'personal' ? g.personal : g.socios;
    const clave = d.dni || (d.email && tipo === 'socios' ? d.email : '') || sinTildes(d.nombre + ' ' + d.apellidos);
    if (!d.nombre) { fila.estado = 'error'; fila.motivo = 'Falta el nombre'; }
    else if (d.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) { fila.estado = 'error'; fila.motivo = 'El correo no es válido'; }
    else if (lista.some(o => (d.dni && o.dni === d.dni) || (tipo === 'socios' && d.email && o.email === d.email) || (!d.dni && sinTildes(o.nombre + ' ' + o.apellidos) === sinTildes(d.nombre + ' ' + d.apellidos)))) { fila.estado = 'repetida'; fila.motivo = 'Ya está dada de alta'; }
    else if (vistos.has(clave)) { fila.estado = 'repetida'; fila.motivo = 'Repetida en el archivo'; }
    vistos.add(clave);
    return fila;
  });
}
function vImportar(tipo) {
  tipo = tipo === 'socios' ? 'socios' : 'personal';
  const quien = tipo === 'socios' ? 'socios y socias' : 'personas trabajadoras o voluntarias';
  const imp = importacion && importacion.tipo === tipo ? importacion : null;
  const nuevas = imp ? imp.filas.filter(f => f.estado === 'nueva').length : 0;
  const col = COLS_IMP[tipo];
  const vista = imp ? `<section class="bloque g-destacado"><h3>3. Revisa y añade</h3>
      <p>${nuevas ? `<b>${nuevas}</b> nueva${nuevas > 1 ? 's' : ''} para añadir.` : 'No hay ninguna nueva para añadir.'}${imp.filas.length - nuevas ? ` ${imp.filas.length - nuevas} no se añadirá${imp.filas.length - nuevas > 1 ? 'n' : ''} (mira el motivo).` : ''}</p>
      <div class="tabla-caja"><table><thead><tr><th></th><th>Nombre</th><th>DNI</th><th>Correo</th><th>${tipo === 'socios' ? `Cuota ${ANIO()}` : 'Tipo'}</th></tr></thead><tbody>
      ${imp.filas.map(f => `<tr class="${f.estado === 'nueva' ? '' : 'g-baja'}"><td>${f.estado === 'nueva' ? '<span class="g-estado e-firmado">✓ Nueva</span>' : `<span class="g-estado e-revisa">${h(f.motivo)}</span>`}</td>
        <td><b>${h(f.datos.nombre)} ${h(f.datos.apellidos)}</b></td><td>${h(f.datos.dni || '—')}</td><td>${h(f.datos.email || '—')}</td>
        <td>${tipo === 'socios' ? (f.datos.pagada ? 'Pagada' : 'Pendiente') : f.datos.vinculo === 'voluntario' ? 'Voluntario/a' : 'Trabajador/a'}</td></tr>`).join('')}</tbody></table></div>
      ${tipo === 'personal' && nuevas ? `<label class="g-check"><input type="checkbox" data-imp-preparar${imp.preparar ? ' checked' : ''}>Prepararles en su ficha los documentos de alta (LOPD, confidencialidad e imagen), sin enviarlos</label>` : ''}
      <div class="acciones">${nuevas ? `<button class="btn rosa" data-gacc="importar-ya">Añadir ${nuevas} ${tipo === 'socios' ? (nuevas > 1 ? 'socios' : 'socio/a') : (nuevas > 1 ? 'personas' : 'persona')}</button>` : ''}<button class="btn claro" data-gacc="importar-borrar">Empezar de nuevo</button></div>
      <p class="aviso-error" data-error hidden></p></section>` : '';
  const cuerpo = `${mostrarFlash()}
    <section class="bloque"><h3>1. Prepara la lista en Excel</h3>
      <p>Una fila por ${tipo === 'socios' ? 'socio o socia' : 'persona'}, con estas columnas (solo el nombre es obligatorio):</p>
      <p class="nota">${col.map(c => h(c[1])).join(' · ')}</p>
      <div class="acciones"><button class="btn pequeno claro" data-gacc="plantilla-imp" data-t="${tipo}">Descargar la plantilla de Excel</button></div>
      <p class="nota">Si ya tenéis una lista, vale tal cual: se reconocen las columnas por su título (Nombre, Apellidos, DNI, Correo, Teléfono…).</p></section>
    <section class="bloque"><h3>2. Súbela</h3>
      <label class="btn rosa g-subir">Elegir archivo (Excel o CSV)<input type="file" accept=".xlsx,.xls,.csv,.ods,text/csv" data-importar="${tipo}" hidden></label>
      <details class="g-ayuda"><summary>O pega las filas copiadas del Excel</summary>
        <textarea data-imp-texto rows="6" style="width:100%;margin-top:8px" placeholder="Copia las filas en Excel (con la fila de títulos) y pégalas aquí"></textarea>
        <div class="acciones"><button class="btn pequeno" data-gacc="pegar-imp" data-t="${tipo}">Leer lo pegado</button></div></details>
      <p class="aviso-error" data-error="imp" hidden></p></section>
    ${vista}`;
  return marco(tipo === 'socios' ? 'socios' : 'personal', `Añadir varios ${tipo === 'socios' ? 'socios' : 'a la vez'}`, `Da de alta de una vez a ${quien} desde una lista de Excel.`, cuerpo,
    `<a class="btn pequeno claro" href="#/gestion/${tipo === 'socios' ? 'socios' : 'personal'}">← Volver</a>`);
}
async function importarYa(boton) {
  const imp = importacion; if (!imp) return; const g = D(); const nuevas = imp.filas.filter(f => f.estado === 'nueva');
  boton.disabled = true; boton.textContent = 'Añadiendo…'; let docs = 0;
  for (const [i, f] of nuevas.entries()) {
    const d = f.datos;
    if (imp.tipo === 'personal') {
      const p = Object.assign({ id: nuevoId('p') }, d); g.personal.push(p);
      if (imp.preparar) { boton.textContent = `Preparando documentos ${i + 1} de ${nuevas.length}…`; try { const r = await prepararAlta(p, false); docs += r.n; } catch (e) {} }
    } else {
      const { pagada, ...resto } = d;
      g.socios.push(Object.assign({ id: nuevoId('s'), activo: true, pagos: pagada ? [{ id: nuevoId('pg'), anio: ANIO(), importe: g.cuota.importe, fecha: Date.now(), forma: 'Registrada al importar' }] : [] }, resto));
    }
  }
  apuntar(`Ha añadido ${nuevas.length} ${imp.tipo === 'socios' ? 'socios desde una lista' : 'personas desde una lista'}`); guardar();
  flash = `${nuevas.length} ${imp.tipo === 'socios' ? (nuevas.length > 1 ? 'socios añadidos' : 'socio/a añadido/a') : (nuevas.length > 1 ? 'personas añadidas' : 'persona añadida')}.${docs ? ` ${docs} documentos de alta preparados en sus fichas (sin enviar).` : ''}`;
  const destino = imp.tipo === 'socios' ? '#/gestion/socios' : '#/gestion/personal'; importacion = null; ir(destino);
}
G.ruta = function (partes, us) {
  const [a, b, c] = partes;
  if (a !== 'gestion') return null;
  if (!us.gestion) return sinAcceso();
  if (b === 'contratos') return vContratos();
  if (b === 'documentos') return vDocumentos(c);
  if (b === 'doc') return vDocGestion(c);
  if (b === 'subir') return c === 'contrato' ? vContratos() : vSubir(c);
  if (b === 'lote') return vLote(c);
  if (b === 'personal') return vPersonal(c);
  if (b === 'persona') return vPersona(c);
  if (b === 'socios') return vSocios();
  if (b === 'importar') return vImportar(c);
  if (b === 'socio') return vSocio(c);
  if (b === 'envios') { if (c && GRUPOS[c]) grupoInicial = c; return vEnvios(); }
  return vContratos();
};
G.menu = us => (us && us.gestion) ? [['gestion', 'Gestión', '#/gestion']] : [];
G.destino = us => (us.gestion && !us.perfiles.length) ? '#/gestion/contratos' : null;
G.avisoInicio = () => '';

/* ---------- después de pintar: visor y miniaturas ---------- */
G.despues = function () {
  const app = document.getElementById('app');
  app.querySelectorAll('[data-visor]').forEach(async el => {
    try {
      const bytes = await bytesDoc(documento(el.dataset.visor), !!el.dataset.f);
      if (!el.isConnected) return;
      if (!bytes) { el.innerHTML = '<p class="nota">No se encuentra el archivo en este navegador.</p>'; return; }
      const dv = documento(el.dataset.visor);
      if (dv.mime && dv.mime.startsWith('image/')) { const img = document.createElement('img'); img.src = URL.createObjectURL(new Blob([bytes], { type: dv.mime })); img.alt = dv.titulo || 'Documento'; img.className = 'g-img-doc'; el.innerHTML = ''; el.appendChild(img); return; }
      await pintarPDF(el, bytes);
    } catch (e) { el.innerHTML = '<p class="nota">No se pudo mostrar el documento aquí. Prueba a descargarlo.</p>'; }
  });
  const minis = [...app.querySelectorAll('[data-mini]')];
  if (minis.length) (async () => {
    try {
      const l = D().lotes.find(x => x.id === minis[0].dataset.mini); const bytes = await bytesLote(l); if (!bytes) return;
      const pj = await libVer(); const doc = await pj.getDocument({ data: bytes.slice() }).promise;
      for (const el of minis) {
        if (!el.isConnected) return;
        const page = await doc.getPage(+el.dataset.i + 1); const vp = page.getViewport({ scale: 0.32 });
        const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; el.innerHTML = ''; el.appendChild(cv);
        await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      }
    } catch (e) { /* sin miniaturas */ }
  })();
  app.querySelectorAll('[data-campos]').forEach(async el => {
    const d = documento(el.dataset.campos); if (!d) return;
    try { const campos = await camposPDF(await bytesOriginal(d)); if (el.isConnected && campos.length) el.innerHTML = camposHTML(d, campos, persona(d.persona)); } catch (e) { /* sin campos */ }
  });
  app.querySelectorAll('canvas[data-firma]').forEach(prepararFirma);
};
function prepararFirma(cv) {
  const caja = cv.parentElement; const dpr = Math.min(2, window.devicePixelRatio || 1);
  const ajustar = () => { const r = caja.getBoundingClientRect(); cv.width = Math.max(1, r.width) * dpr; cv.height = 180 * dpr; cv.style.height = '180px'; const x = cv.getContext('2d'); x.scale(dpr, dpr); x.lineWidth = 2.6; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#0B2E32'; cv.dataset.trazos = '0'; caja.classList.remove('firmado'); };
  ajustar();
  let dibujando = false, last = null;
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { dibujando = true; last = pos(e); cv.setPointerCapture(e.pointerId); e.preventDefault(); });
  cv.addEventListener('pointermove', e => {
    if (!dibujando) return; const q = pos(e); const x = cv.getContext('2d');
    x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(q[0], q[1]); x.stroke(); last = q;
    cv.dataset.trazos = String(+cv.dataset.trazos + 1); caja.classList.add('firmado');
  });
  const fin = () => { dibujando = false; };
  cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
  cv._borrar = ajustar;
}
/* firma recortada al trazo, con fondo transparente y encajada en 10:3 */
function firmaPNG(cv) {
  const x = cv.getContext('2d'); const W = cv.width, H = cv.height; const px = x.getImageData(0, 0, W, H).data;
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) if (px[(y * W + i) * 4 + 3] > 10) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 <= x0) return null;
  const m = 8, ow = x1 - x0 + 2 * m, oh = y1 - y0 + 2 * m; const esc = Math.min(1, 600 / ow);
  const out = document.createElement('canvas'); out.width = Math.round(ow * esc); out.height = Math.round(oh * esc);
  out.getContext('2d').drawImage(cv, x0 - m, y0 - m, ow, oh, 0, 0, out.width, out.height);
  const fin = document.createElement('canvas'); let fw = out.width, fh = out.height;
  if (fw / fh > 10 / 3) fh = Math.round(fw * 3 / 10); else fw = Math.round(fh * 10 / 3);
  fin.width = fw; fin.height = fh; fin.getContext('2d').drawImage(out, (fw - out.width) / 2, (fh - out.height) / 2);
  return fin.toDataURL('image/png');
}

/* ---------- acciones ---------- */
function error(form, txt) { const e = form && form.querySelector('[data-error]'); if (e) { e.hidden = false; e.textContent = txt; e.scrollIntoView({ block: 'nearest' }); } }
function ir(hash) { if (location.hash === hash) A.pintar(); else location.hash = hash; }
/* sube uno o varios PDF de contratos: si se reconoce a la persona, se guarda solo; si no, se pide elegirla */
/* el contrato se sube siempre eligiendo a la persona (decisión de NEO: así no hay confusiones) */
async function subirContratoPara(pid, file, titulo) {
  const p = persona(pid); if (!p || !file) return;
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!(bytes[0] === 0x25 && bytes[1] === 0x50)) throw new Error('no-pdf');
    const firmas = await firmasPDF(bytes).catch(() => []);
    const d = { id: nuevoId('d'), tipo: 'contrato', periodo: '', titulo: (titulo || '').trim() ? `Contrato · ${titulo.trim()}` : `Contrato de trabajo · ${periodoTxt(mesActual())}`, persona: p.id, subido: Date.now(), estado: 'guardado', modo: 'cert' };
    if (firmas.length) d.firmasNEO = firmas;
    await ARCH.poner(d.id, bytes); D().docs.push(d);
    apuntar(`Ha subido el contrato de ${nombreP(p)}`); guardar();
    flash = `Contrato subido a la ficha de <b>${h(nombreP(p))}</b>. Ahora fírmalo con el certificado de NEO.`;
  } catch (e) { flash = e.message === 'no-pdf' ? 'Ese archivo no es un PDF.' : 'No se pudo subir el contrato. Vuelve a intentarlo.'; }
}
async function subirContratos(files) {
  const g = D(); const us = A.yo(); const guardados = []; let revisar = 0;
  const caja = document.querySelector('[data-error="contratos"]');
  try {
    for (const file of files) {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const textos = await textosPDF(bytes); const firmas = await firmasPDF(bytes).catch(() => []);
      const det = textos.map(detectar); const quienes = [...new Set(det.map(x => x.persona).filter(Boolean))];
      if (quienes.length === 1) {
        const d = { id: nuevoId('d'), tipo: 'contrato', periodo: '', titulo: `Contrato de trabajo · ${periodoTxt(mesActual())}`, persona: quienes[0], subido: Date.now(), estado: 'guardado', modo: 'cert' };
        if (firmas.length) d.firmasNEO = firmas;
        await ARCH.poner(d.id, bytes); g.docs.push(d); guardados.push(persona(quienes[0]).nombre);
      } else {
        const l = { id: nuevoId('l'), nombreArchivo: file.name, subido: Date.now(), por: `${us.nombre} ${us.apellidos || ''}`.trim(), tipo: 'contrato', periodo: mesActual(), estado: 'revisar', firmasNEO: firmas.length, enviar: false, paraTodos: null, paginas: det };
        await ARCH.poner(l.id, bytes); g.lotes.push(l); revisar++;
      }
    }
    if (guardados.length) apuntar(`Ha subido ${guardados.length} contrato(s): ${guardados.join(', ')}`);
    guardar();
    flash = `${guardados.length ? `Subido${guardados.length > 1 ? 's' : ''} y colocado${guardados.length > 1 ? 's' : ''} en su ficha: <b>${h(guardados.join(', '))}</b>.` : ''}${revisar ? ` ${revisar} PDF necesita${revisar > 1 ? 'n' : ''} que elijas de quién es (arriba).` : ''}`;
    ir('#/gestion/contratos');
  } catch (e) { if (caja) { caja.hidden = false; caja.textContent = 'No se pudo leer alguno de los PDF. Comprueba que son PDF y no fotos.'; } }
}
async function guardarLote(l, boton) {
  const g = D(); const cont = boton.closest('section');
  const grupos = new Map();
  if (l.paraTodos) l.paraTodos.forEach(pid => grupos.set(pid, l.paginas.map((x, i) => i)));
  else l.paginas.forEach((pg, i) => { if (pg.persona) { if (!grupos.has(pg.persona)) grupos.set(pg.persona, []); grupos.get(pg.persona).push(i); } });
  if (!grupos.size) { error(cont, l.paraTodos ? 'Marca al menos una persona.' : 'No hay ninguna página asignada a una persona.'); return; }
  const firma = SE_FIRMA(l.tipo);

  boton.disabled = true; boton.textContent = 'Guardando…';
  try {
    const L = await libPDF(); const src = await L.PDFDocument.load(await bytesLote(l)); const ahora = Date.now(); let enviados = 0;
    const srcBytes = await bytesLote(l);
    for (const [pid, idx] of grupos) {
      const entero = idx.length === l.paginas.length;
      const d = { id: nuevoId('d'), tipo: l.tipo, periodo: l.tipo === 'nomina' ? l.periodo : '', titulo: (l.titulo || '').trim() || (l.tipo === 'contrato' ? `Contrato de trabajo · ${periodoTxt(l.periodo)}` : ''), persona: pid, subido: ahora, lote: l.id, estado: 'guardado' };
      if (entero) await ARCH.poner(d.id, srcBytes); /* sin tocar: conserva las firmas con certificado que ya lleve */
      else { const nuevo = await L.PDFDocument.create(); (await nuevo.copyPages(src, idx)).forEach(pg => nuevo.addPage(pg)); await ARCH.poner(d.id, await nuevo.save()); }
      if (!neoPrimero(d)) { const cs = await camposPDF(entero ? srcBytes : await ARCH.coger(d.id)).catch(() => []); if (cs.length) d.rellenable = true; }
      if (SE_FIRMA(d.tipo) && entero) { const fs = await firmasPDF(srcBytes).catch(() => []); if (fs.length) { d.modo = 'cert'; d.firmasNEO = fs; } }
      g.docs.push(d);
      if (l.enviar && (firma ? (d.tipo !== 'contrato' || d.firmasNEO || g.config.firmaNEO) && (pedirFirma(d), true) : correo(d))) enviados++;
    }
    l.estado = 'hecho'; l.hechoEl = ahora;
    const que = `${grupos.size} ${l.tipo === 'contrato' ? 'contrato(s)' : l.tipo === 'nomina' ? 'nómina(s)' : l.tipo === 'lopd' ? 'documento(s) de LOPD' : l.tipo === 'confidencialidad' ? 'compromiso(s) de confidencialidad' : 'documento(s)'}${l.periodo && l.tipo === 'nomina' ? ' de ' + periodoTxt(l.periodo) : ''}`;
    apuntar(`Ha guardado ${que}${enviados ? (firma ? ` y enviado ${enviados} a firmar` : ` y enviado ${enviados} por correo`) : ''}`);
    guardar();
    flash = `Guardado en la ficha de ${grupos.size} persona${grupos.size > 1 ? 's' : ''}.${enviados ? (firma ? ` Enviado a firmar: a cada persona le llega su enlace. ${NOTA_CORREO}` : ` ${enviados} preparado${enviados > 1 ? 's' : ''} para enviar por correo. ${NOTA_CORREO}`) : ''}`;
    ir(l.tipo === 'contrato' ? '#/gestion/contratos' : l.tipo === 'nomina' ? '#/gestion/documentos/nominas' : '#/gestion/documentos/lopd');
  } catch (e) { boton.disabled = false; boton.textContent = l.enviar ? (firma ? 'Guardar y enviar a firmar' : 'Guardar y enviar') : 'Guardar'; error(cont, 'No se pudo separar el PDF. ¿Está bien el archivo?'); }
}
async function descargar(d, firmada, boton) {
  const nota = boton.closest('section') && boton.closest('section').querySelector('[data-descarga]');
  try {
    const bytes = await bytesDoc(d, firmada);
    if (!bytes) throw new Error('sin archivo');
    const tipoArch = d.mime || 'application/pdf';
    const nombre = `${tituloDoc(d)} - ${nombreP(persona(d.persona))}${firmada ? ' firmada' : ''}.${tipoArch === 'image/png' ? 'png' : tipoArch === 'image/jpeg' ? 'jpg' : 'pdf'}`.replace(/[^\p{L}\p{N} ._-]/gu, '');
    const url = URL.createObjectURL(new Blob([bytes], { type: tipoArch }));
    const a = document.createElement('a'); a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    if (nota && !(window.NUBE && window.NUBE.activo)) { nota.hidden = false; nota.textContent = 'Si no se descarga, es por la vista previa de claude.ai: en la versión publicada funciona.'; }
  } catch (e) { console.error(e); if (nota) { nota.hidden = false; nota.textContent = 'No se pudo descargar el PDF. Comprueba la conexión y vuelve a intentarlo.'; } }
}

function escuchar() {
  const app = document.getElementById('app');
  app.addEventListener('click', ev => {
    const wa = ev.target.closest('[data-wa]'); if (wa) { wa.classList.add('hecho'); wa.textContent = '✓ ' + wa.textContent.replace(/^✓ /, ''); return; }
    const el = ev.target.closest('[data-gacc]'); if (!el) return;
    const acc = el.dataset.gacc; const g = D();
    if (acc === 'plantilla-imp') {
      const t = el.dataset.t; libXLSX().then(X => {
        const ws = X.utils.aoa_to_sheet([COLS_IMP[t].map(c => c[1])]); ws['!cols'] = COLS_IMP[t].map(c => ({ wch: Math.max(14, c[1].length + 2) }));
        const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, t === 'socios' ? 'Socios' : 'Personal');
        X.writeFile(wb, t === 'socios' ? 'Plantilla socios NEO.xlsx' : 'Plantilla personal NEO.xlsx');
      }).catch(() => alert('No se pudo preparar la plantilla. Comprueba la conexión.'));
      return;
    }
    if (acc === 'pegar-imp') {
      const t = el.dataset.t; const txt = (document.querySelector('[data-imp-texto]') || {}).value || '';
      const lineas = txt.split(/\r?\n/).filter(x => x.trim()); const sep = lineas.some(x => x.includes('\t')) ? '\t' : lineas.some(x => x.includes(';')) ? ';' : ',';
      importacion = { tipo: t, filas: leerFilasImp(t, lineas.map(x => x.split(sep))), preparar: false };
      if (!importacion.filas.length) { importacion = null; flash = 'No hemos encontrado ninguna fila. Copia las filas del Excel y pégalas.'; }
      A.pintar(true); return;
    }
    if (acc === 'importar-borrar') { importacion = null; A.pintar(true); return; }
    if (acc === 'importar-ya') { importarYa(el); return; }
    if (acc === 'ver-version') { ev.preventDefault(); verOriginal = el.dataset.v === '0'; A.pintar(true); return; }
    if (acc === 'firmar-neo' || acc === 'firmar-yo-cert') {
      const d = documento(el.dataset.doc); const caja = app.querySelector(`[data-error="${d.id}"]`); const txt = el.textContent;
      el.disabled = true; el.textContent = 'Abriendo AutoFirma…'; if (caja) caja.hidden = true;
      (async () => {
        if (acc === 'firmar-neo') { await firmarComoNEO(d); flash = `Firmado por NEO. Ya puedes enviárselo a ${h(persona(d.persona).nombre)}.`; A.pintar(true); return; }
        const form = app.querySelector(`form[data-relleno="${d.id}"]`);
        if (form) { const falta = [...form.querySelectorAll('[required]')].find(x => !x.value.trim()) || [...form.querySelectorAll('[data-obligatoria]')].find(x => !x.checked); if (falta) { falta.focus(); throw new Error('Rellena o marca los campos con * antes de firmar.'); } }
        el.textContent = 'Abriendo AutoFirma…';
        const base = form ? await rellenarPDF(d, form) : await bytesOriginal(d);
        const firmado = await firmarConCertificado(base, 'Firma de la persona trabajadora');
        const fallo = await recibirFirmaCert(d, firmado); if (fallo) throw new Error(fallo);
        flash = neoPrimero(d) ? 'Firmado. NEO ya tiene el contrato firmado por las dos partes.' : 'Firmado. NEO ya lo tiene. No tienes que enviar nada más.'; A.pintar(); window.scrollTo(0, 0);
      })().catch(e => { el.disabled = false; el.textContent = txt; if (caja) { caja.hidden = false; caja.textContent = e.message; } });
      return;
    }
    if (acc === 'enviar-alta') {
      const p = persona(el.dataset.p);
      const sin = D().docs.filter(d => d.persona === p.id && ['lopd', 'confidencialidad', 'imagen'].includes(d.tipo) && d.estado === 'guardado' && !d.token);
      let n = 0; sin.forEach(d => { if (pedirFirma(d)) n++; });
      guardar(); flash = `${n} documento(s) enviados a ${h(p.email)} para firmar. ${NOTA_CORREO}`; A.pintar(true);
      return;
    }
    if (acc === 'alta-doc') {
      const p = persona(el.dataset.p); el.disabled = true; el.textContent = 'Preparando…';
      prepararAlta(p, false, el.dataset.tipo).then(() => { flash = p.email ? 'Documento preparado. Cuando queráis, pulsad «Enviar por correo».' : 'Documento preparado. Añade su correo para poder enviárselo.'; A.pintar(true); })
        .catch(e => { el.disabled = false; el.textContent = 'No se pudo preparar'; });
      return;
    }
    if (acc === 'firmar-neo-final') {
      const d = documento(el.dataset.doc); const caja = app.querySelector(`[data-error="${d.id}"]`); const txt = el.textContent;
      el.disabled = true; el.textContent = 'Abriendo AutoFirma…'; if (caja) caja.hidden = true;
      firmarNEOAlFinal(d).then(() => { flash = 'Firmado por NEO. El documento ya está completo.'; A.pintar(true); })
        .catch(e => { el.disabled = false; el.textContent = txt; if (caja) { caja.hidden = false; caja.textContent = e.message; } });
      return;
    }
    if (acc === 'firmar-neo-todos') {
      const lista = g.docs.filter(d => d.tipo === 'contrato' && !pasoContrato(d)[0]); const caja = app.querySelector('[data-error="contratos"]');
      el.disabled = true;
      (async () => {
        let n = 0;
        for (const d of lista) { el.textContent = `Firmando ${n + 1} de ${lista.length}…`; await firmarComoNEO(d); n++; }
        flash = `Firmados ${n} contratos. Ya puedes enviarlos.`; A.pintar(true);
      })().catch(e => { el.disabled = false; el.textContent = 'Volver a intentarlo'; if (caja) { caja.hidden = false; caja.textContent = e.message; } A.pintar(true); });
      return;
    }
    if (acc === 'modo') { ev.preventDefault(); const d = documento(el.dataset.doc); d.modo = el.dataset.v; guardar(); A.pintar(true); return; }
    if (acc === 'pedir-firma') {
      const d = documento(el.dataset.doc); const p = persona(d.persona); const ya = !!d.token;
      if (!p || !p.email) { el.textContent = 'Falta su correo en la ficha'; el.disabled = true; return; }
      if (!d.modo) d.modo = modoDe(d);
      if (d.modo === 'cert' && neoPrimero(d) && !(d.firmasNEO && d.firmasNEO.length)) { el.textContent = 'Primero firma NEO'; return; }
      if (d.tipo === 'contrato' && d.modo !== 'cert' && !d.firmaNEO && !g.config.firmaNEO) { el.textContent = 'Falta la firma de NEO'; return; }
      const conCorreo = pedirFirma(d); apuntar(`${ya ? 'Ha recordado' : 'Ha enviado'} a firmar ${tituloDoc(d)} a ${nombreP(p)}`); guardar();
      flash = `${ya ? 'Recordatorio enviado' : 'Enviado para firmar'} a ${h(p.email)}. ${NOTA_CORREO}`;
      A.pintar(true); return;
    }
    if (acc === 'borrar-firma') { const cv = app.querySelector(`canvas[data-firma="${el.dataset.c}"]`); if (cv && cv._borrar) cv._borrar(); return; }
    if (acc === 'guardar-firma-neo') {
      const cv = app.querySelector('canvas[data-firma="neo"]'); const sec = el.closest('section');
      const img = +cv.dataset.trazos > 3 ? firmaPNG(cv) : null; if (!img) { error(sec, 'Dibuja la firma primero.'); return; }
      g.config.firmaNEO = img; apuntar('Ha guardado la firma de NEO para los contratos'); guardar(); A.pintar(true); return;
    }
    if (acc === 'cambiar-firma-neo') { g.config.firmaNEO = null; guardar(); A.pintar(true); return; }
    if (acc === 'enviar-doc') { const d = documento(el.dataset.doc); correo(d); if (d.firma) D().correos[0].adjunto = `${tituloDoc(d)} (firmado).pdf`; apuntar(`Ha enviado por correo ${tituloDoc(d)} a ${nombreP(persona(d.persona))}`); guardar(); flash = `Preparado para enviar a ${h(persona(d.persona).email)}. ${NOTA_CORREO}`; A.pintar(true); return; }
    if (acc === 'descargar') { descargar(documento(el.dataset.doc), !!el.dataset.f, el); return; }
    if (acc === 'borrar-doc') { if (!A.segundaVez(el)) return; const d = documento(el.dataset.doc); g.docs = g.docs.filter(x => x !== d); apuntar(`Ha borrado ${tituloDoc(d)} de ${nombreP(persona(d.persona))}`); guardar(); ir(d.tipo === 'anexo' ? '#/gestion/persona/' + d.persona : '#/gestion/documentos'); return; }
    if (acc === 'lote-ejemplo') {
      el.disabled = true; el.textContent = 'Creando el PDF…';
      const gente = g.personal.filter(actual);
      (async () => {
        const l = { id: nuevoId('l'), nombreArchivo: `nominas_${periodoTxt(mesActual()).replace(' ', '_')}_ejemplo.pdf`, subido: Date.now(), por: 'Prueba', tipo: 'nomina', periodo: mesActual(), estado: 'revisar', enviar: true, paginas: [] };
        const bytes = await pdfNominas(gente, l.periodo); await ARCH.poner(l.id, bytes);
        l.paginas = (await textosPDF(bytes)).map(detectar); g.lotes.push(l); guardar(); ir('#/gestion/lote/' + l.id);
      })().catch(() => { el.disabled = false; el.textContent = 'No se pudo crear. Prueba otra vez'; });
      return;
    }
    if (acc === 'guardar-lote') { const l = g.lotes.find(x => x.id === el.dataset.l); if (l) l.enviar = el.dataset.enviar === '1'; guardarLote(l, el); return; }
    if (acc === 'descartar-lote') { if (!A.segundaVez(el)) return; const l = g.lotes.find(x => x.id === el.dataset.l); g.lotes = g.lotes.filter(x => x !== l); apuntar(`Ha descartado ${l.nombreArchivo}`); guardar(); ir('#/gestion'); return; }
    if (acc === 'borrar-persona') { if (!A.segundaVez(el)) return; const p = persona(el.dataset.p); g.personal = g.personal.filter(x => x !== p); apuntar(`Ha borrado la ficha de ${nombreP(p)}`); guardar(); ir('#/gestion/personal'); return; }
    if (acc === 'pagar') { const s = g.socios.find(x => x.id === el.dataset.s); const a = ANIO(); s.pagos = (s.pagos || []).concat({ id: nuevoId('pg'), anio: a, importe: g.cuota.importe, fecha: Date.now(), forma: 'Transferencia' }); apuntar(`Ha registrado la cuota ${a} de ${s.nombre} ${s.apellidos}`); guardar(); flash = `Cuota ${a} marcada como pagada.`; A.pintar(true); return; }
    if (acc === 'borrar-pago') { if (!A.segundaVez(el)) return; const s = g.socios.find(x => x.id === el.dataset.s); s.pagos = s.pagos.filter(x => x.id !== el.dataset.pg); guardar(); A.pintar(true); return; }
    if (acc === 'baja-socio' || acc === 'alta-socio') { const s = g.socios.find(x => x.id === el.dataset.s); s.activo = acc === 'alta-socio'; apuntar(`${s.activo ? 'Ha reactivado' : 'Ha dado de baja'} a ${s.nombre} ${s.apellidos} como socio/a`); guardar(); A.pintar(true); return; }
    if (acc === 'dar-gestion' || acc === 'quitar-gestion') { const us = A.DB.usuario(el.dataset.u); us.gestion = acc === 'dar-gestion'; A.DB.guardarUsuario(us); apuntar(`${us.gestion ? 'Ha dado' : 'Ha quitado'} el acceso a Gestión NEO a ${us.nombre} ${us.apellidos || ''}`); guardar(); A.pintar(true); return; }
    if (acc === 'copiar') { (navigator.clipboard ? navigator.clipboard.writeText(el.dataset.t) : Promise.reject()).then(() => { el.textContent = 'Copiado'; }, () => { el.textContent = 'No se pudo copiar'; }); return; }
  });
  app.addEventListener('change', ev => {
    const t = ev.target; const g = D();
    if (t.matches('[data-subir-contratos]')) { subirContratos([...t.files]); return; }
    if (t.matches('[data-imp-preparar]')) { if (importacion) importacion.preparar = t.checked; return; }
    if (t.matches('[data-importar]') && t.files[0]) {
      const tipo = t.dataset.importar; const file = t.files[0]; const caja = document.querySelector('[data-error="imp"]');
      libXLSX().then(async X => {
        const wb = X.read(new Uint8Array(await file.arrayBuffer()), { type: 'array', cellDates: true });
        const ws = wb.Sheets[wb.SheetNames[0]];
        importacion = { tipo, filas: leerFilasImp(tipo, X.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' })), preparar: false };
        if (!importacion.filas.length) { importacion = null; throw new Error('vacio'); }
        A.pintar(true);
      }).catch(e => { if (caja) { caja.hidden = false; caja.textContent = e.message === 'vacio' ? 'El archivo no tiene filas.' : 'No se pudo leer el archivo. Guárdalo como Excel (.xlsx) o CSV y vuelve a probar.'; } });
      return;
    }
    if (t.matches('[data-subir-contrato-p]') && t.files[0]) { subirContratoPara(t.dataset.subirContratoP, t.files[0]).then(() => A.pintar(true)); return; }
    if (t.matches('[data-cfg]')) { g.config[t.dataset.cfg] = t.value.trim(); guardar(); return; }
    const l = g.lotes.find(x => location.hash === '#/gestion/lote/' + x.id); if (!l) return;
    if (t.matches('[data-todos]')) { const id = t.dataset.todos; l.paraTodos = t.checked ? [...new Set(l.paraTodos.concat(id))] : l.paraTodos.filter(x => x !== id); guardar(); return; }
    if (t.matches('[data-pag]')) { l.paginas[+t.dataset.pag] = { persona: t.value, por: '' }; guardar(); A.pintar(true); return; }
    if (t.matches('[data-lote]')) { const k = t.dataset.lote; l[k] = t.type === 'checkbox' ? t.checked : t.value; if (k === 'tipo') l.enviar = t.value === 'nomina' || ['lopd', 'confidencialidad', 'imagen'].includes(t.value) || (t.value === 'contrato' && !!l.firmasNEO); guardar(); if (k !== 'titulo') A.pintar(true); }
  });
  app.addEventListener('submit', async ev => {
    const f = ev.target; if (!f.dataset.gform) return; ev.preventDefault();
    const g = D(); const tipo = f.dataset.gform;
    if (tipo === 'subir') {
      const file = f.archivo.files[0]; if (!file) { error(f, 'Elige un PDF.'); return; }
      if (file.size > 15e6) { error(f, 'El PDF es muy grande (más de 15 MB).'); return; }
      const prog = f.querySelector('[data-progreso]'); prog.hidden = false; prog.textContent = 'Leyendo el PDF…'; f.querySelector('[type=submit]').disabled = true;
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const textos = await textosPDF(bytes); const fija = f.persona.value; const us = A.yo();
        const todos = fija === '__todos'; const firmasNEO = f.tipo.value === 'contrato' ? (await firmasPDF(bytes).catch(() => [])).length : 0;
        const l = { id: nuevoId('l'), nombreArchivo: file.name, subido: Date.now(), por: `${us.nombre} ${us.apellidos || ''}`.trim(), tipo: f.tipo.value, periodo: f.periodo.value, estado: 'revisar', firmasNEO, enviar: f.tipo.value === 'nomina' || ['lopd', 'confidencialidad', 'imagen'].includes(f.tipo.value) || firmasNEO > 0,
          paraTodos: todos ? g.personal.filter(actual).map(p => p.id) : null,
          paginas: textos.map(t => todos ? { persona: '', por: '' } : fija ? { persona: fija, por: 'elección' } : detectar(t)) };
        await ARCH.poner(l.id, bytes); g.lotes.push(l);
        apuntar(`Ha subido ${file.name} (${textos.length} página${textos.length > 1 ? 's' : ''})`); guardar();
        ir('#/gestion/lote/' + l.id);
      } catch (e) { prog.hidden = true; f.querySelector('[type=submit]').disabled = false; error(f, 'No se pudo leer el PDF. Comprueba que es un PDF y no una foto o un archivo protegido.'); }
      return;
    }
    if (tipo === 'firmada') {
      const d = documento(f.dataset.doc); const file = f.archivo.files[0]; if (!file) { error(f, 'Elige el PDF firmado.'); return; }
      await ARCH.poner(d.id + '-firmada', new Uint8Array(await file.arrayBuffer()));
      d.estado = 'firmado'; d.firmado = Date.now(); verOriginal = false;
      apuntar(`Ha guardado la copia firmada de ${tituloDoc(d)} de ${nombreP(persona(d.persona))}`); guardar();
      flash = 'Copia firmada guardada junto al original.'; A.pintar(true); return;
    }
    if (tipo === 'neo-cert' || tipo === 'subir-cert') {
      const d = documento(f.dataset.doc); const file = f.archivo.files[0]; if (!file) { error(f, 'Elige el PDF firmado.'); return; }
      const btn = f.querySelector('[type=submit]'); btn.disabled = true;
      try {
        const bytes = new Uint8Array(await file.arrayBuffer()); const firmas = await firmasPDF(bytes);
        if (tipo === 'neo-cert') {
          if (!firmas.length) { btn.disabled = false; error(f, 'Este PDF no lleva ninguna firma con certificado. Fírmalo con AutoFirma o Adobe y vuelve a subirlo.'); return; }
          await ARCH.poner(d.id, bytes); d.modo = 'cert'; d.firmasNEO = firmas; d.token = null; d.estado = 'guardado';
          apuntar(`Ha subido ${tituloDoc(d)} de ${nombreP(persona(d.persona))} firmado por NEO con certificado`); guardar();
          flash = 'Firma de NEO encontrada. Ya podéis enviarlo a firmar.'; A.pintar(true); return;
        }
        const fallo = await recibirFirmaCert(d, bytes);
        if (fallo) { btn.disabled = false; error(f, fallo); return; }
        flash = 'Recibido. NEO ya tiene el documento firmado por las dos partes.'; A.pintar(); window.scrollTo(0, 0);
      } catch (e) { btn.disabled = false; error(f, 'No se pudo leer el PDF. ¿Es un PDF firmado?'); }
      return;
    }
    if (tipo === 'firmar') {
      const d = documento(f.dataset.doc); const p = persona(d.persona); const cv = f.querySelector('canvas[data-firma]');
      if (!f.leido.checked) { error(f, 'Marca «He leído el documento».'); return; }
      if (!f.nombre.value.trim()) { error(f, 'Escribe tu nombre completo.'); return; }
      const dni = f.dni.value.trim().toUpperCase().replace(/[\s.-]/g, '');
      if (!dni) { error(f, 'Escribe tu DNI o NIE.'); return; }
      if (p && p.dni && dni !== p.dni.toUpperCase()) { error(f, 'Ese DNI no coincide con el que tiene NEO. Revísalo o escribe a NEO.'); return; }
      const img = +cv.dataset.trazos > 3 ? firmaPNG(cv) : null; if (!img) { error(f, 'Firma en el recuadro con el dedo o el ratón.'); return; }
      const btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Firmando…';
      const bytes = await bytesOriginal(d); const ahora = Date.now();
      d.firma = { img, nombre: f.nombre.value.trim(), dni, fecha: ahora, hash: bytes ? await huella(bytes) : null, ua: navigator.userAgent };
      d.estado = 'firmado'; d.firmado = ahora;
      g.registro.unshift({ fecha: ahora, quien: d.firma.nombre, que: `Ha firmado ${tituloDoc(d)}` });
      guardar(); flash = 'Firmado. Gracias. NEO ya tiene su copia y tú puedes descargar la tuya.'; A.pintar(); window.scrollTo(0, 0);
      return;
    }
    if (tipo === 'contrato') {
      const b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = 'Subiendo…';
      await subirContratoPara(f.persona.value, f.archivo.files[0], f.titulo.value); A.pintar(true); return;
    }
    if (tipo === 'anexo-contrato') {
      const p = persona(f.dataset.p); const file = f.archivo.files[0]; if (!p || !file) return;
      const b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = 'Subiendo…';
      try {
        const bytes = new Uint8Array(await file.arrayBuffer()); if (!(bytes[0] === 0x25 && bytes[1] === 0x50)) throw new Error('no-pdf');
        const firmar = f.firmar.value === '1';
        const de = f.de ? f.de.value : 'contrato';
        const d = { id: nuevoId('d'), tipo: firmar ? 'anexofirma' : 'anexoinfo', anexoDe: de, periodo: '', titulo: f.titulo.value.trim() || 'Anexo', persona: p.id, subido: Date.now(), estado: 'guardado', modo: 'cert' };
        if (firmar) { const fs = await firmasPDF(bytes).catch(() => []); if (fs.length) d.firmasNEO = fs; }
        await ARCH.poner(d.id, bytes); g.docs.push(d); apuntar(`Ha subido «${d.titulo}» de ${nombreP(p)}`); guardar();
        flash = firmar ? 'Anexo subido. Fírmalo con el certificado de NEO y después envíaselo.' : 'Anexo subido. Cuando quieras, pulsa «Enviar por correo».';
      } catch (e) { flash = e.message === 'no-pdf' ? 'Ese archivo no es un PDF.' : 'No se pudo subir el anexo.'; }
      A.pintar(true); return;
    }
    if (tipo === 'renombrar') {
      const d = documento(f.dataset.doc); const t = f.titulo.value.trim();
      if (d && t) { d.titulo = t; guardar(); flash = 'Nombre guardado.'; }
      A.pintar(true); return;
    }
    if (tipo === 'mover-doc') {
      const d = documento(f.dataset.doc); const nueva = persona(f.persona.value);
      if (d && nueva && !d.token && d.persona !== nueva.id) { d.persona = nueva.id; apuntar(`Ha pasado ${tituloDoc(d)} a la ficha de ${nombreP(nueva)}`); guardar(); flash = `Contrato pasado a la ficha de <b>${h(nombreP(nueva))}</b>.`; }
      A.pintar(true); return;
    }
    if (tipo === 'anexo') {
      const file = f.archivo.files[0]; if (!file) { error(f, 'Elige un archivo.'); return; }
      if (file.size > 15e6) { error(f, 'El archivo es muy grande (más de 15 MB).'); return; }
      const d = { id: nuevoId('d'), tipo: 'anexo', titulo: f.titulo.value.trim(), persona: f.dataset.p, subido: Date.now(), estado: 'guardado', mime: file.type || 'application/pdf', nombreArchivo: file.name };
      await ARCH.poner(d.id, new Uint8Array(await file.arrayBuffer())); g.docs.push(d);
      apuntar(`Ha anexado «${d.titulo}» a la ficha de ${nombreP(persona(d.persona))}`); guardar(); flash = 'Documento anexado.'; A.pintar(true); return;
    }
    if (tipo === 'persona') {
      const id = f.dataset.id; const dni = f.dni.value.trim().toUpperCase().replace(/[\s.-]/g, '');
      if (dni && g.personal.some(p => p.dni === dni && p.id !== id)) { error(f, 'Ya hay una persona con ese DNI.'); return; }
      const datos = { nombre: f.nombre.value.trim(), apellidos: f.apellidos.value.trim(), dni, tel: f.tel.value.trim(), email: f.email.value.trim(), puesto: f.puesto.value.trim(), proyecto: f.proyecto.value.trim(), inicio: deISO(f.inicio.value), fin: deISO(f.fin.value), info: f.info.checked, vinculo: f.vinculo ? f.vinculo.value : 'trabajador' };
      if (id) { Object.assign(persona(id), datos); apuntar(`Ha actualizado la ficha de ${datos.nombre} ${datos.apellidos}`); guardar(); flash = 'Cambios guardados.'; A.pintar(true); return; }
      const p = Object.assign({ id: nuevoId('p') }, datos); g.personal.push(p);
      apuntar(`Ha añadido a ${nombreP(p)} al personal`); guardar(); flash = 'Persona añadida.';
      if (f.alta && f.alta.checked) {
        try { const r = await prepararAlta(p, false); flash = `Persona añadida. ${r.n} documentos de alta preparados en su ficha. ${p.email ? 'Cuando queráis, pulsad «Enviar los documentos de alta».' : 'Añade su correo para poder enviárselos.'}`; }
        catch (e) { flash = 'Persona añadida, pero no se pudieron preparar los documentos de alta.'; }
      }
      ir('#/gestion/persona/' + p.id);
      return;
    }
    if (tipo === 'socio') {
      const datos = { nombre: f.nombre.value.trim(), apellidos: f.apellidos.value.trim(), dni: f.dni.value.trim().toUpperCase(), email: f.email.value.trim(), tel: f.tel.value.trim(), direccion: f.direccion.value.trim(), alta: deISO(f.alta.value) || Date.now(), info: f.info.checked };
      const ex = f.dataset.id && g.socios.find(x => x.id === f.dataset.id);
      if (ex) { Object.assign(ex, datos); apuntar(`Ha actualizado los datos de ${datos.nombre} ${datos.apellidos}`); guardar(); flash = 'Cambios guardados.'; A.pintar(true); return; }
      const s = Object.assign({ id: nuevoId('s'), activo: true, pagos: [] }, datos);
      g.socios.push(s); apuntar(`Ha dado de alta a ${s.nombre} ${s.apellidos} como socio/a`); guardar(); flash = 'Socio o socia añadida.'; ir('#/gestion/socio/' + s.id); return;
    }
    if (tipo === 'cuota') { g.cuota.importe = Math.max(0, +f.importe.value || 0); guardar(); flash = `Cuota anual: ${g.cuota.importe} €.`; A.pintar(true); return; }
    if (tipo === 'pago') {
      const s = g.socios.find(x => x.id === f.dataset.s); const anio = +f.anio.value;
      s.pagos = (s.pagos || []).filter(x => x.anio !== anio).concat({ id: nuevoId('pg'), anio, importe: +f.importe.value || 0, fecha: Date.now(), forma: f.forma.value });
      apuntar(`Ha registrado la cuota ${anio} de ${s.nombre} ${s.apellidos}`); guardar(); flash = `Cuota ${anio} registrada.`; A.pintar(true); return;
    }
    if (tipo === 'envio') {
      const grupos = [...f.querySelectorAll('[name=grupo]:checked')].map(x => x.value);
      if (!grupos.length) { error(f, 'Elige al menos un grupo.'); return; }
      const vistos = new Set(); const gente = [];
      grupos.forEach(k => GRUPOS[k][1](g).forEach(x => { const clave = (x.email || x.tel || x.id).toLowerCase(); if (!vistos.has(clave)) { vistos.add(clave); gente.push(x); } }));
      if (!gente.length) { error(f, 'No hay nadie en esos grupos.'); return; }
      const canal = (f.querySelector('[name=canal]:checked') || {}).value || 'correo';
      ultimoEnvio = { asunto: f.asunto.value.trim(), texto: f.texto.value, gente, canal };
      g.envios.unshift({ fecha: Date.now(), asunto: ultimoEnvio.asunto, grupos: grupos.map(k => GRUPOS[k][0]).join(', '), n: gente.length });
      apuntar(`Ha preparado el envío «${ultimoEnvio.asunto}» para ${gente.length} personas`); guardar(); A.pintar(); window.scrollTo(0, 0);
    }
  });
  window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/gestion/envios')) ultimoEnvio = null; if (!location.hash.startsWith('#/gestion/doc/')) verOriginal = false; });
}
})();
