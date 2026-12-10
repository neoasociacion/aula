/* Aula NEO · aplicación
   Vistas: entrar, inicio, cursos, curso, módulo, certificado, logros, perfil y panel del equipo.
   Gestión NEO (solo directiva: personal, socios, nóminas y contratos) va en gestion.js.
   Datos: backend simulado en este navegador (localStorage) hasta conectar Firebase (ver config.js). */
(function () {
'use strict';

const CURSOS = window.CURSOS || [];
const PERFILES = { alumnado: 'Alumnado', familia: 'Familia', profesional: 'Profesional' };
const $app = document.getElementById('app');

/* ---------- utilidades ---------- */
const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '');
const MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fLarga = t => { const d = new Date(t); return `${d.getDate()} de ${MES[d.getMonth()]} de ${d.getFullYear()}`; };
function hace(t) {
  if (!t) return 'nunca';
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 2) return 'ahora mismo'; if (m < 60) return `hace ${m} min`;
  const hh = Math.round(m / 60); if (hh < 24) return `hace ${hh} h`;
  const d = Math.round(hh / 24); return d === 1 ? 'ayer' : d < 30 ? `hace ${d} días` : fLarga(t);
}
const curso = id => CURSOS.find(c => c.id === id);
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const azar = n => Array.from({ length: n }, () => LETRAS[Math.random() * LETRAS.length | 0]).join('');
const claveVuelta = () => ['SOL', 'MAR', 'LUNA', 'NUBE', 'FARO', 'OLA', 'RIO', 'ROCA'][Math.random() * 8 | 0] + '-' + (10 + (Math.random() * 90 | 0)) + '-' + azar(2);
const ICON = {
  inicio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/></svg>',
  cursos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2Z"/></svg>',
  logros: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 21l5-3 5 3-1.5-7"/></svg>',
  perfil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  panel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  docs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  gestion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  atras: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B2E32" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>',
  play: '<svg width="24" height="24" viewBox="0 0 24 24" fill="#0B2E32" aria-hidden="true"><path d="M8 5v14l11-7Z"/></svg>',
  medalla: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0B2E32" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 21l5-3 5 3-1.5-7"/></svg>'
};
const ESTRELLA = (s, pos, c) => `<svg class="deco" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" style="${pos}"><path d="M12 1 C13 8 16 11 23 12 C16 13 13 16 12 23 C11 16 8 13 1 12 C8 11 11 8 12 1 Z" fill="${c}"/></svg>`;
const ONDA = `<svg class="deco" aria-hidden="true" width="100%" height="40" viewBox="0 0 390 40" preserveAspectRatio="none" fill="none" stroke-linecap="round" style="left:0;bottom:0"><path d="M-10 30 C 97 6, 195 40, 292 18 C 343 8, 370 16, 400 12" stroke="#CDE07A" stroke-width="12"/></svg>`;

/* ---------- datos (simulados en este navegador) ---------- */
const CLAVE = 'aulaneo-datos-v1';
let memoria = null;
const NUBE = window.NUBE && window.NUBE.activo ? window.NUBE : null;
function leer() {
  if (NUBE) return NUBE.memoria();
  if (memoria) return memoria;
  try { memoria = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) { memoria = null; }
  if (!memoria || !memoria.usuarios) memoria = semilla();
  if (!memoria.grupos) memoria.grupos = semilla().grupos;
  if (window.GESTION && window.GESTION.necesitaSemilla(memoria)) { window.GESTION.sembrar(memoria); escribir(); }
  return memoria;
}
function escribir() { if (NUBE) { if (NUBE.enFirma()) NUBE.guardarFirma(); else NUBE.guardar(); return; } try { localStorage.setItem(CLAVE, JSON.stringify(memoria)); } catch (e) { /* sin almacenamiento: se queda en memoria */ } }
function semilla() {
  const ahora = Date.now();
  return {
    usuarios: {
      'equipo': { u: 'equipo', pass: 'neo2026', nombre: 'Equipo', apellidos: 'NEO', perfiles: [], equipo: true, alta: ahora },
      'lucia.martin': { u: 'lucia.martin', pass: 'sol-mar-27', nombre: 'Lucía', apellidos: 'Martín', perfiles: ['alumnado'], menor: true, consentimiento: true, alta: ahora },
      'maria.lopez': { u: 'maria.lopez', pass: 'luna-rio-14', nombre: 'María', apellidos: 'López', perfiles: ['familia'], alta: ahora },
      'carlos.ruiz': { u: 'carlos.ruiz', pass: 'faro-ola-31', nombre: 'Carlos', apellidos: 'Ruiz', perfiles: ['profesional'], alta: ahora }
    },
    progreso: {},
    grupos: { 'ACOSO-DEMO': { codigo: 'ACOSO-DEMO', curso: 'acoso', centro: 'Centro de prueba', grupo: '2.º B', fecha: '', creado: ahora, activo: true } }
  };
}
const DB = {
  usuario: u => leer().usuarios[u] || null,
  usuarios: () => Object.values(leer().usuarios),
  entrar(u, p) {
    const us = leer().usuarios[norm(u)];
    if (!us || us.pass !== String(p || '').trim()) return null;
    us.ultimo = Date.now(); escribir(); return us;
  },
  crear(datos) { leer().usuarios[datos.u] = datos; escribir(); },
  guardarUsuario(us) { leer().usuarios[us.u] = us; escribir(); },
  borrar(u) { delete leer().usuarios[u]; delete leer().progreso[u]; escribir(); },
  prog(u, cid) {
    const d = leer(); d.progreso[u] = d.progreso[u] || {};
    return d.progreso[u][cid] = d.progreso[u][cid] || { mods: {}, resp: {} };
  },
  todo: u => leer().progreso[u] || {},
  grupos: () => { const d = leer(); d.grupos = d.grupos || {}; return d.grupos; },
  grupo: c => DB.grupos()[String(c || '').trim().toUpperCase()] || null,
  anonimo(codigo, apodo) {
    const g = DB.grupo(codigo); if (!g || !g.activo) return null;
    let id; do { id = 'anon-' + Math.random().toString(36).slice(2, 8); } while (DB.usuario(id));
    let vuelta; do { vuelta = claveVuelta(); } while (DB.usuarios().some(u => u.vuelta === vuelta));
    const us = { u: id, anon: true, apodo: apodo || 'Anónimo', nombre: apodo || 'Anónimo', codigo: g.codigo, curso: g.curso, vuelta, perfiles: [], alta: Date.now(), ultimo: Date.now() };
    leer().usuarios[id] = us; escribir(); return us;
  },
  porVuelta(v) { const x = String(v || '').trim().toUpperCase(); const us = DB.usuarios().find(u => u.anon && u.vuelta === x); if (us) { us.ultimo = Date.now(); escribir(); } return us || null; },
  guardar: escribir,
  reiniciar() { memoria = semilla(); if (window.GESTION) { window.GESTION.sembrar(memoria); window.GESTION.vaciarArchivos(); } escribir(); }
};
let sesion = null;
try { sesion = localStorage.getItem('aulaneo-sesion'); } catch (e) {}
const yo = () => sesion ? DB.usuario(sesion) : null;

/* ---------- progreso y puntos ---------- */
const OBLIGATORIOS = ['clasificar', 'decision', 'test', 'reflexion', 'campos', 'tarea', 'completar', 'emparejar', 'ordenar', 'opinion', 'abierta'];
function bloqueHecho(b, r) {
  if (!OBLIGATORIOS.includes(b.t)) return true;
  if (r == null) return false;
  if (b.t === 'clasificar' || b.t === 'test') return !!r.fin;
  if (b.t === 'decision') return r !== null && r !== undefined;
  if (b.t === 'reflexion' || b.t === 'abierta') return String(r).trim().length > 2;
  if (b.t === 'completar' || b.t === 'emparejar' || b.t === 'ordenar') return !!r.hecho;
  if (b.t === 'opinion') return r.v != null;
  if (b.t === 'campos' || b.t === 'tarea') return Object.values(r || {}).some(v => String(v).trim().length > 2);
  return true;
}
function puntosBloque(b, r) {
  if (r == null) return 0;
  if (b.t === 'clasificar' || b.t === 'test') return (r.ac || 0) * 10;
  if (b.t === 'decision') return b.opciones[r] && b.opciones[r].tono === 'bien' ? 10 : 5;
  if (b.t === 'reflexion' || b.t === 'campos') return bloqueHecho(b, r) ? 10 : 0;
  if (b.t === 'tarea') return bloqueHecho(b, r) ? 20 : 0;
  if (b.t === 'completar' || b.t === 'emparejar' || b.t === 'ordenar') return r.hecho ? (r.ac || 0) * 5 : 0;
  if (b.t === 'opinion' || b.t === 'abierta') return bloqueHecho(b, r) ? 10 : 0;
  return 0;
}
function puntosModulo(c, m, p) {
  let t = 0; m.bloques.forEach((b, i) => { t += puntosBloque(b, p.resp[m.id + ':' + i]); });
  return t + (p.mods[m.id] ? 20 : 0);
}
function estadoCurso(u, c) {
  const p = DB.prog(u, c.id);
  const hechos = c.modulos.filter(m => p.mods[m.id]).length;
  const puntos = c.modulos.reduce((a, m) => a + puntosModulo(c, m, p), 0);
  return { p, hechos, total: c.modulos.length, pct: Math.round(100 * hechos / c.modulos.length), terminado: hechos === c.modulos.length, puntos, empezado: hechos > 0 || Object.keys(p.resp).length > 0 };
}
function cursosDe(us) {
  if (!us) return [];
  if (us.equipo) return CURSOS.slice();
  if (us.anon) return CURSOS.filter(c => c.id === us.curso);
  return CURSOS.filter(c => us.perfiles.includes(c.perfil));
}
function codigoCert(u, cid) {
  let x = 0; const s = u + '|' + cid; for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0;
  return 'NEO-' + new Date().getFullYear() + '-' + String(x % 10000).padStart(4, '0');
}


/* ---------- iconos de los cursos (línea, 24×24) ---------- */
const TRAZOS = {
  escudo: '<path d="M12 3l7 3v5c0 4.6-3 8.2-7 9.5-4-1.3-7-4.9-7-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
  dado: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>',
  megafono: '<path d="M3 10v4h3l7 4.5v-13L6 10z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  urna: '<rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V5h8v6"/><path d="M10 8h4"/><path d="M9 15h6"/>',
  grupo: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
  corro: '<circle cx="12" cy="4.5" r="1.8"/><circle cx="19" cy="10" r="1.8"/><circle cx="16.5" cy="18.5" r="1.8"/><circle cx="7.5" cy="18.5" r="1.8"/><circle cx="5" cy="10" r="1.8"/><path d="M8 6.5l-1.5 1.8M16 6.5l1.5 1.8M19 12.5l-1 3.6M5 12.5l1 3.6M10 19h4"/>',
  movil: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
  cara: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="3"/>',
  libro: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M8 7h8"/>',
  moneda: '<circle cx="12" cy="12" r="8.5"/><path d="M15 8.8a3.6 3.6 0 1 0 0 6.4"/><path d="M7.5 11h5M7.5 13.2h5"/>',
  ojo: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/><path d="M10.5 7.5v3.5l2 1.5"/>',
  candado: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/>',
  camara: '<path d="M4 8h3l1.8-2.5h6.4L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  mensaje: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 9l6 4M15 9l-6 4"/>',
  espejo: '<ellipse cx="12" cy="9.5" rx="5.5" ry="6.5"/><path d="M12 16v5M9 21h6"/><path d="M10 7l2-1.5"/>',
  corazon: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  salvavidas: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5"/>',
  dialogo: '<path d="M3 5h11v8H7l-4 3z"/><path d="M10 16v1h7l4 3v-11h-4"/>',
  brote: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7z"/><path d="M12 15c0-3-2.3-5.5-6-5.5 0 3.3 2.5 5.5 6 5.5z"/>',
  chispa: '<path d="M12 3c.6 4.8 2.7 6.9 7.5 7.5-4.8.6-6.9 2.7-7.5 7.5-.6-4.8-2.7-6.9-7.5-7.5C9.3 9.9 11.4 7.8 12 3z"/><path d="M19 16.5c.2 1.5.9 2.2 2.4 2.4-1.5.2-2.2.9-2.4 2.4-.2-1.5-.9-2.2-2.4-2.4 1.5-.2 2.2-.9 2.4-2.4z"/>',
  iceberg: '<path d="M2.5 10h19"/><path d="M8.5 10L12 3.5 15.5 10"/><path d="M7 10l-2.5 5 4 5.5h7l4-5.5-2.5-5" stroke-dasharray="2.4 2"/>'
};
const ICONO_DE = { acoso: 'escudo', 'ocio-educativo': 'dado', participacion: 'megafono', grupos: 'grupo', inclusion: 'corro',
  pantallas: 'movil', emociones: 'cara', cole: 'libro', dinero: 'moneda', redes: 'ojo', 'real-ia': 'lupa', contrasena: 'candado',
  fotos: 'camara', odio: 'mensaje', filtro: 'espejo', chicos: 'corazon', 'no-estoy-bien': 'salvavidas', mediacion: 'dialogo',
  cuidar: 'brote', 'ia-ayudante': 'chispa', detras: 'iceberg' };
const iconoCurso = (c, tam = 26) => `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[c.icono || ICONO_DE[c.id]] || TRAZOS.libro}</svg>`;
const insignia = (c, tam = 56) => `<span class="insignia" style="width:${tam}px;height:${tam}px">${iconoCurso(c, Math.round(tam * 0.5))}</span>`;

/* ---------- piezas comunes ---------- */
function menu(activo) {
  const us = yo();
  const items = [['inicio', 'Inicio', '#/inicio'], ['cursos', 'Cursos', '#/cursos'], ['logros', 'Logros', '#/logros'], ['perfil', 'Perfil', '#/perfil']];
  if (us && us.equipo) items.splice(3, 0, ['panel', 'Panel', '#/panel']);
  if (window.GESTION) items.splice(items.length - 1, 0, ...window.GESTION.menu(us));
  const abajo = items.map(([k, t, href]) => `<a href="${href}" class="${k === activo ? 'activo' : ''}"${k === activo ? ' aria-current="page"' : ''}>${ICON[k]}${t}</a>`).join('');
  return `<nav class="menu" aria-label="Menú">${abajo}</nav>`;
}
function menuSup(activo) {
  const us = yo();
  const items = [['inicio', 'Inicio', '#/inicio'], ['cursos', 'Mis cursos', '#/cursos'], ['logros', 'Logros', '#/logros']];
  if (us && us.equipo) items.push(['panel', 'Panel del equipo', '#/panel']);
  if (window.GESTION) items.push(...window.GESTION.menu(us).map(([k, t, href]) => [k, k === 'docs' ? 'Mis documentos' : 'Gestión NEO', href]));
  items.push(['perfil', us ? us.nombre : 'Perfil', '#/perfil']);
  return `<nav class="menu-sup" aria-label="Principal">${items.map(([k, t, href]) => `<a href="${href}" class="${k === activo ? 'activo' : ''}">${h(t)}</a>`).join('')}</nav>`;
}
function cabecera({ activo, volver, volverTxt, chip, titulo, extra = '', icono = '' }) {
  return `<header class="cabecera turq">
  <div class="papel"></div>${ONDA}${ESTRELLA(22, 'right:5%;top:78px', '#fff')}
  <div class="cont">
    <div class="barra-sup">
      <a class="marca" href="#/inicio"><span class="logo-mini"><img src="img/logo.png" alt=""></span><span>AULA NEO</span></a>
      ${menuSup(activo)}
    </div>
    ${volver ? `<a class="volver" href="${volver}">${ICON.atras}${h(volverTxt)}</a>` : ''}
    ${icono}${chip ? `<span class="chip" style="align-self:flex-start">${chip}</span>` : ''}
    ${titulo ? `<h1 class="titulo blanco" style="font-size:clamp(26px,5vw,44px)">${titulo}</h1>` : ''}
    ${extra}
  </div>
</header>`;
}
const pagina = (activo, cab, cuerpo) => `<div class="app">${cab}<main class="principal cont">${cuerpo}</main>${menu(activo)}</div>`;
/* Relieve de las fichas: textura de papel + una línea de color, como las plantillas de RRSS */
const LINEAS = [
  (c1, c2) => `<path d="M-10 70 C 60 40, 120 95, 200 62 S 320 30, 410 55" stroke="${c1}" stroke-width="14"/><path d="M-10 92 C 90 74, 170 104, 260 86 S 360 76, 410 82" stroke="${c2}" stroke-width="4" stroke-dasharray="10 12"/>`,
  (c1, c2) => `<path d="M220 -10 C 250 30, 300 20, 330 60 S 380 110, 410 90" stroke="${c1}" stroke-width="12"/><circle cx="60" cy="26" r="9" fill="none" stroke="${c2}" stroke-width="4"/>`,
  (c1, c2) => `<path d="M-10 20 C 70 45, 140 5, 230 30 S 350 50, 410 18" stroke="${c2}" stroke-width="5" stroke-dasharray="12 12"/><path d="M180 110 C 240 70, 320 100, 410 64" stroke="${c1}" stroke-width="16"/>`,
  (c1, c2) => `<path d="M-10 84 C 50 60, 110 100, 170 76" stroke="${c1}" stroke-width="10"/><path d="M250 -6 C 280 24, 340 6, 410 36" stroke="${c2}" stroke-width="6"/>`
];
const OTROS = { '#45C8D2': ['#CDE07A', '#E04A6E'], '#F2B840': ['#E04A6E', '#fff'], '#F9C7D3': ['#E04A6E', '#45C8D2'], '#CDE07A': ['#45C8D2', '#E04A6E'], '#E04A6E': ['#F2B840', '#fff'], '#A9CB3F': ['#F2B840', '#fff'] };
function relieve(c, fondo) {
  let n = 0; for (const ch of c.id) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  const [c1, c2] = OTROS[String(fondo).toUpperCase()] || ['#fff', '#E04A6E'];
  return `<span class="papel" aria-hidden="true"></span><svg class="lineas" aria-hidden="true" viewBox="0 0 400 110" preserveAspectRatio="none" fill="none" stroke-linecap="round">${LINEAS[n % LINEAS.length](c1, c2)}</svg>`;
}
const colorPerfil = p => ({ alumnado: '#F2B840', familia: '#F9C7D3', profesional: '#45C8D2' }[p] || '#CDE07A');
function tarjetaCurso(us, c) {
  const e = estadoCurso(us.u, c);
  const estado = e.terminado ? 'Terminado · certificado' : e.empezado ? `En marcha · ${e.pct} %` : 'Sin empezar';
  return `<a class="curso-tarj" href="#/curso/${c.id}">
    <span class="color" style="background:${c.color || colorPerfil(c.perfil)}">${relieve(c, c.color || colorPerfil(c.perfil))}${insignia(c)}<span class="chip">${h(estado)}</span></span>
    <span class="cuerpo"><strong>${h(c.titulo)}</strong><span class="meta">${PERFILES[c.perfil]} · ${c.modulos.length} módulos · ${c.horas} h</span>
    ${e.empezado && !e.terminado ? `<span class="progreso"><i style="width:${e.pct}%"></i></span>` : ''}</span>
  </a>`;
}

/* ---------- vistas ---------- */
function vEntrar(error) {
  return `<div class="turq entrar">
  <div class="papel"></div>
  <svg class="deco" aria-hidden="true" width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="none" fill="none" stroke-linecap="round" style="left:0;top:0">
    <path d="M-20 470 C 60 420, 120 500, 200 460 C 270 425, 330 400, 410 420" stroke="#E04A6E" stroke-width="8" vector-effect="non-scaling-stroke"/>
    <path d="M-20 790 C 60 750, 140 830, 230 800 C 300 778, 350 760, 410 770" stroke="#CDE07A" stroke-width="22" vector-effect="non-scaling-stroke"/>
    <path d="M-20 840 C 80 815, 170 855, 260 830 C 320 815, 360 822, 410 815" stroke="#F2B840" stroke-width="7" stroke-dasharray="16 18" vector-effect="non-scaling-stroke"/>
  </svg>
  ${ESTRELLA(44, 'left:7%;top:10%', '#F2B840')}${ESTRELLA(26, 'right:9%;top:8%', '#fff')}${ESTRELLA(30, 'right:6%;bottom:14%', '#fff')}
  <div class="deco" aria-hidden="true" style="right:10%;top:22%;width:40px;height:40px;border-radius:50%;border:7px solid #CDE07A"></div>
  <div class="deco" aria-hidden="true" style="left:12%;top:26%;width:16px;height:16px;border-radius:50%;background:#E04A6E"></div>
  <div class="logo-circulo"><img src="img/logo.png" alt="Asociación NEO"></div>
  <form class="tarjeta-entrar" data-form="entrar" autocomplete="on">
    <h1 class="titulo" style="font-size:24px">Entra en el aula</h1>
    ${error ? `<p class="aviso-error" role="alert">${h(error)}</p>` : ''}
    <div class="campo"><label for="usuario">Usuario</label><input id="usuario" name="usuario" autocomplete="username" autocapitalize="none" required></div>
    <div class="campo"><label for="pass">Contraseña</label><input id="pass" name="pass" type="password" autocomplete="current-password" required></div>
    <button class="btn ancho" type="submit">Entrar</button>
    <p class="nota" style="text-align:center;margin:0">¿No tienes usuario o lo has olvidado? Pídeselo al equipo de NEO.</p>
  </form>
  <a class="btn claro ancho" style="max-width:420px;box-shadow:6px 6px 0 #A9CB3F" href="#/codigo">Tengo un código de mi clase</a>
  ${window.AULA_CONFIG && window.AULA_CONFIG.modoPrueba ? `<div class="demo"><p>Versión de prueba · entra como:</p><div class="fila">
    <button class="btn claro pequeno" type="button" data-demo="lucia.martin|sol-mar-27">Alumna</button>
    <button class="btn claro pequeno" type="button" data-demo="maria.lopez|luna-rio-14">Familia</button>
    <button class="btn claro pequeno" type="button" data-demo="carlos.ruiz|faro-ola-31">Profesional</button>
    <button class="btn claro pequeno" type="button" data-demo="equipo|neo2026">Equipo NEO</button></div>
    <p style="margin:12px 0 6px">Gestión NEO:</p><div class="fila">
    <button class="btn claro pequeno" type="button" data-demo="directiva|junta-neo-26">Directiva</button></div><p style="margin:8px 0 0;font-weight:600">Código de clase de prueba: <b>ACOSO-DEMO</b></p></div>` : ''}
</div>`;
}

function vCodigo(pre, error) {
  return `<div class="turq entrar">
  <div class="papel"></div>${ESTRELLA(44, 'left:7%;top:10%', '#F2B840')}${ESTRELLA(26, 'right:9%;top:8%', '#fff')}
  <div class="logo-circulo" style="width:110px;height:110px"><img src="img/logo.png" alt="Asociación NEO"></div>
  <form class="tarjeta-entrar" data-form="codigo">
    <h1 class="titulo" style="font-size:24px">Entra con tu código</h1>
    ${error ? `<p class="aviso-error" role="alert">${h(error)}</p>` : ''}
    <div class="campo"><label for="cod">Código de tu clase</label><input id="cod" name="codigo" value="${h(pre || '')}" autocapitalize="characters" autocomplete="off" placeholder="Ej.: ACOSO-7KQ2" required style="text-transform:uppercase;font-weight:800;letter-spacing:.04em"></div>
    <div class="campo"><label for="apodo">Un apodo para ti</label><input id="apodo" name="apodo" maxlength="20" autocomplete="off" placeholder="Ej.: Estrella veloz" required></div>
    <p class="nota" style="margin:0">No te pedimos tu nombre ni tus datos. <b>No uses tu nombre real como apodo.</b></p>
    <button class="btn ancho" type="submit">Empezar</button>
  </form>
  <form class="tarjeta-entrar" data-form="vuelta" style="box-shadow:6px 6px 0 #F2B840;gap:10px">
    <div class="campo"><label for="vuelta">¿Ya empezaste? Escribe tu clave de vuelta</label><input id="vuelta" name="vuelta" autocapitalize="characters" autocomplete="off" placeholder="Ej.: NUBE-48-K7" style="text-transform:uppercase;font-weight:800"></div>
    <button class="btn claro ancho" type="submit">Seguir donde lo dejé</button>
  </form>
  <a class="volver" href="#/inicio">${ICON.atras}Entrar con usuario y contraseña</a>
</div>`;
}

function claveBloque(us) {
  return `<section class="bloque" style="box-shadow:6px 6px 0 #F2B840"><span class="etiqueta">Tu clave de vuelta</span>
    <p style="font-weight:900;font-size:26px;letter-spacing:.04em">${h(us.vuelta)}</p>
    <p class="nota" style="margin:0">Apúntala o hazle una foto. Con ella puedes seguir el curso en otro móvil o si se cierra la sesión.</p></section>`;
}
function vBienvenida() {
  const us = yo(); const c = curso(us.curso);
  const cuerpo = `<div class="estrecho" style="display:flex;flex-direction:column;gap:14px;width:100%">${claveBloque(us)}
    <a class="btn ancho" href="#/curso/${c.id}">Empezar «${h(c.titulo)}»</a></div>`;
  return pagina('inicio', cabecera({ activo: 'inicio', titulo: `¡Hola, ${h(us.apodo)}!` }), cuerpo);
}

function vInicio() {
  const us = yo();
  const cs = cursosDe(us);
  const estados = cs.map(c => ({ c, e: estadoCurso(us.u, c) }));
  const puntos = estados.reduce((a, x) => a + x.e.puntos, 0);
  const enMarcha = estados.filter(x => x.e.empezado && !x.e.terminado);
  const certs = estados.filter(x => x.e.terminado).length;
  const chips = us.anon ? `<span class="chip">Código ${h(us.codigo)}</span>` : (us.equipo ? ['<span class="perfil-chip p-equipo">Equipo NEO</span>'] : []).concat(us.perfiles.map(p => `<span class="chip">${PERFILES[p]}</span>`)).join(' ');
  const extra = `<div>${chips}</div>
    <div class="stats"><div class="stat"><b>${puntos}</b><span>puntos</span></div><div class="stat"><b>${enMarcha.length}</b><span>en marcha</span></div><div class="stat"><b>${certs}</b><span>${certs === 1 ? 'certificado' : 'certificados'}</span></div></div>`;
  let cuerpo = window.GESTION ? window.GESTION.avisoInicio(us) : '';
  const seguir = enMarcha[0];
  if (seguir) {
    const sig = seguir.c.modulos.find(m => !seguir.e.p.mods[m.id]);
    cuerpo += `<a class="seguir" href="#/modulo/${seguir.c.id}/${sig.id}"><span class="txt"><small>Sigue donde lo dejaste</small><strong>${h(seguir.c.titulo)}</strong>
      <span style="display:flex;align-items:center;gap:10px"><span class="progreso" style="flex:1"><i style="width:${seguir.e.pct}%"></i></span><b style="font-size:13px">${seguir.e.hechos} de ${seguir.e.total}</b></span></span>
      <span class="btn turquesa pequeno">Continuar</span></a>`;
  }
  cuerpo += `<h2 class="seccion">Mis cursos</h2>`;
  if (us.anon) cuerpo = claveBloque(us) + cuerpo;
  cuerpo += cs.length ? `<div class="rejilla">${cs.map(c => tarjetaCurso(us, c)).join('')}</div>` : '';
  if (us.perfiles.includes('familia') && !cs.some(c => c.perfil === 'familia')) {
    cuerpo += `<div class="vacio"><b>Escuela de familias · muy pronto</b><br>Estamos preparando micro talleres para familias. Te avisaremos cuando estén listos.</div>`;
  }
  if (!cs.length && !us.perfiles.includes('familia')) cuerpo += `<div class="vacio">Todavía no tienes cursos asignados. Habla con el equipo de NEO.</div>`;
  return pagina('inicio', cabecera({ activo: 'inicio', titulo: `Hola, ${h(us.nombre)}`, extra }), cuerpo);
}

function vCursos() {
  const us = yo();
  const cs = cursosDe(us);
  const grupos = ['alumnado', 'profesional', 'familia'].map(p => ({ p, cs: cs.filter(c => c.perfil === p) })).filter(g => g.cs.length);
  const cuerpo = grupos.map(g => `<h2 class="seccion">${PERFILES[g.p]}</h2><div class="rejilla">${g.cs.map(c => tarjetaCurso(us, c)).join('')}</div>`).join('')
    || '<div class="vacio">Todavía no tienes cursos asignados.</div>';
  return pagina('cursos', cabecera({ activo: 'cursos', titulo: 'Mis cursos' }), cuerpo);
}

function vCurso(cid) {
  const us = yo(); const c = curso(cid);
  if (!c || !cursosDe(us).includes(c)) return vNoEncontrado();
  const e = estadoCurso(us.u, c);
  const sig = c.modulos.find(m => !e.p.mods[m.id]);
  const extra = `<p style="margin:0;font-weight:600;font-size:15px;line-height:1.5;max-width:640px">${h(c.descripcion)}</p>
    <div style="display:flex;align-items:center;gap:10px;max-width:640px"><span class="progreso" style="flex:1;background:rgba(255,255,255,.55)"><i style="width:${e.pct}%;background:#0B2E32"></i></span><b style="font-size:13px">${e.pct} %</b></div>`;
  let cuerpo = '<div class="estrecho" style="display:flex;flex-direction:column;gap:10px;width:100%">';
  if (c.formato) cuerpo += `<div class="bloque" style="flex-direction:row;align-items:center;gap:12px"><span class="chip amarillo">${h(c.formato.etiqueta)}</span><span style="font-weight:600;font-size:14px;line-height:1.4">${h(c.formato.texto)}</span></div>`;
  c.modulos.forEach((m, i) => {
    const hecho = !!e.p.mods[m.id];
    const cls = hecho ? 'hecho' : (sig && sig.id === m.id ? 'sigue' : '');
    cuerpo += `<a class="mod ${cls}" href="#/modulo/${c.id}/${m.id}"><span class="num">${hecho ? ICON.check : i + 1}</span><span class="t"><b>${h(m.titulo)}</b><small>${h(m.resumen || '')}</small></span>${hecho ? '<b style="font-size:12px;color:#4E6B1A">Hecho</b>' : cls === 'sigue' ? '<span class="btn turquesa pequeno">Seguir</span>' : ''}</a>`;
  });
  cuerpo += e.terminado
    ? `<a class="cert-tarj" href="#/certificado/${c.id}">${ICON.medalla}<b style="flex:1">¡Curso terminado! Ver mi certificado</b></a>`
    : `<div class="meta-cert">${ICON.medalla}<span>Termina los ${c.modulos.length} módulos y consigue tu certificado de ${c.horas} horas</span></div>`;
  if (sig) cuerpo += `<a class="btn ancho" style="margin-top:6px" href="#/modulo/${c.id}/${sig.id}">${e.hechos ? 'Seguir con el módulo ' + (c.modulos.indexOf(sig) + 1) : 'Empezar'}</a>`;
  cuerpo += '</div>';
  return pagina('cursos', cabecera({ activo: 'cursos', volver: '#/cursos', volverTxt: 'Mis cursos', chip: `${PERFILES[c.perfil]} · ${c.horas} horas`, titulo: h(c.titulo), extra, icono: insignia(c, 64) }), cuerpo);
}

/* ---- utilidades de actividades ---- */
const HUECO = /\[\[([^\]]+)\]\]/g;
function huecos(texto) { const out = []; texto.replace(HUECO, (m, g) => { const ops = g.split('|'); out.push({ ok: ops[0], ops: ops.slice().sort((a, b) => a.localeCompare(b, 'es')) }); return m; }); return out; }
function ordenInicial(n) { const o = []; for (let i = 0; i < n; i++) o.push((i * 2 + 1) % n); return new Set(o).size === n && o.some((v, i) => v !== i) ? o : Array.from({ length: n }, (_, i) => n - 1 - i); }
const verModelo = new Set();
const ESCALA = ['Muy de acuerdo', 'Bastante de acuerdo', 'Poco de acuerdo', 'Nada de acuerdo'];

/* ---- bloques de contenido ---- */
function bloque(c, m, b, i, p) {
  const k = m.id + ':' + i; const r = p.resp[k];
  const da = `data-c="${c.id}" data-m="${m.id}" data-i="${i}"`;
  switch (b.t) {
    case 'texto':
      return `<section class="bloque">${b.titulo ? `<h3>${h(b.titulo)}</h3>` : ''}<div class="texto">${b.html}</div></section>`;
    case 'clave':
      return `<section class="bloque clave" style="box-shadow:6px 6px 0 ${b.color || '#E04A6E'};--ac:${b.color || '#E04A6E'}"><span class="etiqueta">La clave</span><p class="frase">${h(b.txt)}</p></section>`;
    case 'video':
      if (!b.yt) return `<section class="video" aria-label="${h(b.titulo)}"><div class="hueco"><span class="play">${ICON.play}</span>${h(b.titulo)}<br>(vídeo pendiente de elegir)</div></section>`;
      return `<section class="bloque video-bloque"><span class="etiqueta">Vídeo</span><h3>${h(b.titulo)}</h3>
        <div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${h(b.yt)}" title="${h(b.titulo)}" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
        ${b.nota ? `<p style="font-size:14px;color:#3D5A5E">${h(b.nota)}</p>` : ''}
        <p class="nota" style="margin:0;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center">${b.fuente ? `<span>Fuente: ${h(b.fuente)}</span>` : ''}<a href="https://www.youtube.com/watch?v=${h(b.yt)}" target="_blank" rel="noopener" style="font-weight:800">Ver en YouTube ↗</a></p></section>`;
    case 'imagen': {
      const svg = (window.ILUS || {})[b.ilus];
      return svg ? `<figure class="bloque ilus" style="margin:0">${svg}${b.pie ? `<figcaption class="nota" style="margin:0">${h(b.pie)}</figcaption>` : ''}</figure>` : '';
    }
    case 'roles':
      return `<section class="bloque">${b.titulo ? `<h3>${h(b.titulo)}</h3>` : ''}<div class="roles">${b.items.map(x => `<div class="rol"><span class="et" style="background:${x.color};color:${x.oscuro ? '#fff' : '#0B2E32'}">${h(x.et)}</span><span>${h(x.txt)}</span></div>`).join('')}</div></section>`;
    case 'tarjetas':
      return `<section class="bloque">${b.titulo ? `<h3>${h(b.titulo)}</h3>` : ''}<div class="tarjetas">${b.items.map((x, j) => `<div><span class="n" style="background:${x.color || ['#F9C7D3', '#F2B840', '#CDE07A', '#9FDCE2', '#F9C7D3', '#F2B840'][j % 6]}">${h(x.n || String(j + 1).padStart(2, '0'))}</span><b>${h(x.t)}</b><small>${h(x.d)}</small></div>`).join('')}</div></section>`;
    case 'recursos':
      return `<section class="bloque">${b.titulo ? `<h3>${h(b.titulo)}</h3>` : ''}<div class="recursos">${b.items.map((x, j) => `<a href="tel:${x.tel}" style="background:${j % 2 ? '#F2B840' : '#F9C7D3'}"><b>${h(x.num)}</b><span>${h(x.d)}</span></a>`).join('')}</div></section>`;
    case 'clasificar': {
      const st = r || { i: 0, ac: 0, e: null };
      if (st.fin) return `<section class="bloque" style="box-shadow:6px 6px 0 #A9CB3F"><span class="etiqueta">${h(b.titulo || 'Juego')}</span><p class="marcador">${st.ac}/${b.casos.length}</p><p style="text-align:center;font-weight:800">aciertos · +${st.ac * 10} puntos</p><button class="btn claro pequeno" style="align-self:center" data-accion="reiniciar" ${da}>Jugar otra vez</button></section>`;
      const caso = b.casos[st.i]; const resp = st.e != null; const bien = resp && st.e === caso.ok;
      const boton = (j, txt, bg) => `<button type="button" data-accion="clasificar" data-v="${j}" ${da} ${resp ? 'disabled' : ''} style="background:${bg};border-color:${resp && caso.ok === j ? '#0B2E32' : 'transparent'};opacity:${resp && st.e !== j && caso.ok !== j ? .45 : 1}">${h(txt)}</button>`;
      return `<section class="bloque"><span class="etiqueta">${h(b.titulo || 'Juego')} · caso ${st.i + 1} de ${b.casos.length}</span>
        ${b.instruccion ? `<p style="font-size:14px;color:#3D5A5E">${h(b.instruccion)}</p>` : ''}
        <div class="caso"><p>${h(caso.t)}</p></div>
        <div class="dos">${boton(0, b.opciones[0], '#F2B840')}${boton(1, b.opciones[1], '#F9C7D3')}</div>
        ${resp ? `<div class="respuesta ${bien ? 'bien' : 'mal'}"><b>${bien ? '¡Bien visto!' : 'Ojo: la respuesta es «' + h(b.opciones[caso.ok]) + '»'}</b><p>${h(caso.ex)}</p></div>
        <button class="btn" data-accion="siguiente-caso" ${da}>${st.i + 1 < b.casos.length ? 'Siguiente caso' : 'Ver resultado'}</button>` : ''}</section>`;
    }
    case 'decision': {
      const resp = r != null; const op = resp ? b.opciones[r] : null;
      return `<section class="bloque oscuro"><span class="etiqueta">${h(b.titulo || '¿Qué harías tú?')}</span><p style="font-weight:700;font-size:16px">${h(b.situacion)}</p>
        <div class="opciones">${b.opciones.map((o, j) => `<button type="button" class="opcion ${resp && r === j ? 'elegida' : ''}" data-accion="decision" data-v="${j}" ${da}>${h(o.t)}</button>`).join('')}</div>
        ${resp ? `<div class="respuesta ${op.tono}"><b>${h(op.fbt)}</b><p>${h(op.fb)}</p></div>` : ''}</section>`;
    }
    case 'test': {
      const st = r || { i: 0, ac: 0, e: null };
      if (st.fin) return `<section class="bloque" style="box-shadow:6px 6px 0 #A9CB3F"><span class="etiqueta">${h(b.titulo || 'Cuestionario')}</span><p class="marcador">${st.ac}/${b.preguntas.length}</p><p style="text-align:center;font-weight:800">respuestas correctas · +${st.ac * 10} puntos</p><button class="btn claro pequeno" style="align-self:center" data-accion="reiniciar" ${da}>Repetir</button></section>`;
      const q = b.preguntas[st.i]; const resp = st.e != null;
      return `<section class="bloque"><span class="etiqueta">${h(b.titulo || 'Cuestionario')} · pregunta ${st.i + 1} de ${b.preguntas.length}</span><p style="font-weight:800">${h(q.q)}</p>
        <div class="opciones">${q.op.map((o, j) => `<button type="button" class="opcion ${resp && j === q.ok ? 'bien' : resp && j === st.e ? 'mal' : ''}" data-accion="test" data-v="${j}" ${da} ${resp ? 'disabled' : ''}>${h(o)}</button>`).join('')}</div>
        ${resp && q.ex ? `<p style="font-size:14px;color:#3D5A5E">${h(q.ex)}</p>` : ''}
        ${resp ? `<button class="btn pequeno turquesa" style="align-self:flex-end;color:#0B2E32" data-accion="siguiente-pregunta" ${da}>${st.i + 1 < b.preguntas.length ? 'Siguiente' : 'Ver resultado'}</button>` : ''}</section>`;
    }
    case 'reflexion':
      return `<section class="bloque" style="box-shadow:6px 6px 0 #F2B840"><div class="campo"><label for="t-${k}">${h(b.pregunta)}</label>
        <textarea id="t-${k}" rows="4" placeholder="Escribe tu respuesta…" data-guardar="texto" ${da}>${h(r || '')}</textarea></div><span class="guardado" data-estado="${k}"></span></section>`;
    case 'campos':
    case 'tarea': {
      const v = r || {};
      return `<section class="bloque"${b.t === 'tarea' ? ' style="box-shadow:6px 6px 0 #45C8D2"' : ''}><h3>${h(b.titulo)}</h3>${b.txt ? `<p style="font-size:14px;color:#3D5A5E">${h(b.txt)}</p>` : ''}
        ${b.campos.map((f, j) => `<div class="campo"><label for="f-${k}-${j}">${h(f.l)}</label>${f.largo
          ? `<textarea id="f-${k}-${j}" rows="3" placeholder="${h(f.ph || '')}" data-guardar="campo" data-f="${j}" ${da}>${h(v[j] || '')}</textarea>`
          : `<input id="f-${k}-${j}" placeholder="${h(f.ph || '')}" value="${h(v[j] || '')}" data-guardar="campo" data-f="${j}" ${da}>`}</div>`).join('')}
        <span class="guardado" data-estado="${k}"></span></section>`;
    }
    case 'completar': {
      const st = r || { sel: {} }; const hs = huecos(b.texto); let j = -1;
      const html = b.texto.replace(HUECO, () => { j++; const hq = hs[j]; const v = st.sel[j] || '';
        const cls = st.hecho ? (v === hq.ok ? 'bien' : 'mal') : '';
        return `<select class="hueco ${cls}" aria-label="Hueco ${j + 1}" data-sel="${j}" ${da} ${st.hecho ? 'disabled' : ''}><option value="">…</option>${hq.ops.map(o => `<option${o === v ? ' selected' : ''}>${h(o)}</option>`).join('')}</select>${st.hecho && v !== hq.ok ? `<span class="correcta">${h(hq.ok)}</span>` : ''}`; });
      return `<section class="bloque"><span class="etiqueta">${h(b.titulo || 'Completa')}</span>${b.instruccion ? `<p style="font-size:14px;color:#3D5A5E">${h(b.instruccion)}</p>` : ''}
        <div class="completar">${html}</div>
        ${st.hecho ? `<div class="respuesta ${st.ac === hs.length ? 'bien' : 'medio'}"><b>${st.ac} de ${hs.length} bien</b>${b.ex ? `<p>${h(b.ex)}</p>` : ''}</div><button class="btn claro pequeno" style="align-self:flex-start" data-accion="reintentar" ${da}>Volver a intentarlo</button>`
          : `<button class="btn pequeno" style="align-self:flex-start" data-accion="comprobar" ${da}>Comprobar</button>`}</section>`;
    }
    case 'emparejar': {
      const st = r || { sel: {} }; const derechas = [...new Set(b.pares.map(x => x.b))].sort((a, c) => a.localeCompare(c, 'es'));
      return `<section class="bloque"><span class="etiqueta">${h(b.titulo || 'Relaciona')}</span>${b.instruccion ? `<p style="font-size:14px;color:#3D5A5E">${h(b.instruccion)}</p>` : ''}
        <div class="emparejar">${b.pares.map((x, q) => { const v = st.sel[q] || ''; const cls = st.hecho ? (v === x.b ? 'bien' : 'mal') : '';
          return `<div class="par ${cls}"><span class="izq">${h(x.a)}</span><select aria-label="${h(x.a)}" data-sel="${q}" ${da} ${st.hecho ? 'disabled' : ''}><option value="">Elige…</option>${derechas.map(o => `<option${o === v ? ' selected' : ''}>${h(o)}</option>`).join('')}</select>${st.hecho && v !== x.b ? `<span class="correcta">${h(x.b)}</span>` : ''}</div>`; }).join('')}</div>
        ${st.hecho ? `<div class="respuesta ${st.ac === b.pares.length ? 'bien' : 'medio'}"><b>${st.ac} de ${b.pares.length} bien</b>${b.ex ? `<p>${h(b.ex)}</p>` : ''}</div><button class="btn claro pequeno" style="align-self:flex-start" data-accion="reintentar" ${da}>Volver a intentarlo</button>`
          : `<button class="btn pequeno" style="align-self:flex-start" data-accion="comprobar" ${da}>Comprobar</button>`}</section>`;
    }
    case 'ordenar': {
      const st = r || { orden: ordenInicial(b.pasos.length) }; const n = b.pasos.length;
      return `<section class="bloque"><span class="etiqueta">${h(b.titulo || 'Ordena')}</span>${b.instruccion ? `<p style="font-size:14px;color:#3D5A5E">${h(b.instruccion)}</p>` : ''}
        <ol class="ordenar">${st.orden.map((pi, pos) => `<li class="${st.hecho ? (pi === pos ? 'bien' : 'mal') : ''}"><span class="num-o">${pos + 1}</span><span class="txt-o">${h(b.pasos[pi])}</span>${st.hecho ? '' : `<span class="flechas"><button type="button" aria-label="Subir" data-accion="subir" data-p="${pos}" ${da} ${pos === 0 ? 'disabled' : ''}>↑</button><button type="button" aria-label="Bajar" data-accion="bajar" data-p="${pos}" ${da} ${pos === n - 1 ? 'disabled' : ''}>↓</button></span>`}</li>`).join('')}</ol>
        ${st.hecho ? `<div class="respuesta ${st.ac === n ? 'bien' : 'medio'}"><b>${st.ac === n ? '¡Orden perfecto!' : st.ac + ' de ' + n + ' en su sitio'}</b>${st.ac === n ? (b.ex ? `<p>${h(b.ex)}</p>` : '') : `<p>El orden correcto es: ${b.pasos.map((x, k) => (k + 1) + '. ' + h(x)).join(' · ')}</p>`}</div><button class="btn claro pequeno" style="align-self:flex-start" data-accion="reintentar" ${da}>Volver a intentarlo</button>`
          : `<button class="btn pequeno" style="align-self:flex-start" data-accion="comprobar" ${da}>Comprobar</button>`}</section>`;
    }
    case 'opinion': {
      const st = r || {}; const ops = b.opciones || ESCALA;
      return `<section class="bloque opinion-b" style="box-shadow:6px 6px 0 #45C8D2"><span class="etiqueta">${h(b.titulo || '¿Tú qué opinas?')}</span>
        ${b.situacion ? `<div class="caso" style="box-shadow:none"><p style="font-size:16px !important">${h(b.situacion)}</p></div>` : ''}
        <p style="font-weight:800">${h(b.pregunta)}</p>
        <div class="escala">${ops.map((o, q) => `<button type="button" class="opcion ${st.v === q ? 'elegida' : ''}" data-accion="opinar" data-v="${q}" ${da}>${h(o)}</button>`).join('')}</div>
        ${st.v != null ? `<div class="campo"><label for="op-${k}">¿Por qué? (opcional)</label><textarea id="op-${k}" rows="2" data-guardar="opinion" ${da}>${h(st.txt || '')}</textarea></div>
          ${b.pensar ? `<div class="respuesta medio"><b>Para pensar</b><p>${h(b.pensar)}</p></div>` : ''}<span class="guardado" data-estado="${k}"></span>` : ''}
        <p class="nota" style="margin:0">Aquí no hay respuestas buenas ni malas.</p></section>`;
    }
    case 'abierta': {
      const visto = verModelo.has(k);
      return `<section class="bloque" style="box-shadow:6px 6px 0 #F2B840"><div class="campo"><label for="t-${k}">${h(b.pregunta)}</label>
        <textarea id="t-${k}" rows="4" placeholder="Escribe tu respuesta…" data-guardar="texto" ${da}>${h(r || '')}</textarea></div><span class="guardado" data-estado="${k}"></span>
        ${b.modelo ? (visto ? `<div class="respuesta bien"><b>Una respuesta posible</b><p>${h(b.modelo)}</p></div>` : `<button class="btn claro pequeno" style="align-self:flex-start" data-accion="ver-modelo" ${da}>Ver una respuesta posible</button>`) : ''}</section>`;
    }
    default: return '';
  }
}

function vModulo(cid, mid) {
  const us = yo(); const c = curso(cid);
  if (!c || !cursosDe(us).includes(c)) return vNoEncontrado();
  const idx = c.modulos.findIndex(m => m.id === mid); const m = c.modulos[idx];
  if (!m) return vNoEncontrado();
  const p = DB.prog(us.u, c.id);
  const hecho = !!p.mods[m.id];
  const pendientes = m.bloques.filter((b, i) => !bloqueHecho(b, p.resp[m.id + ':' + i])).length;
  const sig = c.modulos[idx + 1];
  let pie;
  if (hecho) pie = sig ? `<a class="btn ancho" href="#/modulo/${c.id}/${sig.id}">Ir al módulo ${idx + 2}</a>` : (estadoCurso(us.u, c).terminado ? `<a class="btn ancho rosa" href="#/certificado/${c.id}">Ver mi certificado</a>` : `<a class="btn ancho" href="#/curso/${c.id}">Volver al curso</a>`);
  else pie = pendientes ? `<button class="btn ancho" disabled>Completa ${pendientes === 1 ? 'la actividad' : 'las ' + pendientes + ' actividades'} para terminar</button>` : `<button class="btn ancho" data-accion="terminar-modulo" data-c="${c.id}" data-m="${m.id}">${sig ? 'Terminar y seguir' : 'Terminar el curso'}</button>`;
  const cuerpo = `<div class="estrecho" style="display:flex;flex-direction:column;gap:14px;width:100%">${m.bloques.map((b, i) => bloque(c, m, b, i, p)).join('')}<div class="pie-modulo">${pie}</div></div>`;
  return pagina('cursos', cabecera({ activo: 'cursos', volver: `#/curso/${c.id}`, volverTxt: c.titulo.length > 28 ? 'El curso' : c.titulo, chip: `Módulo ${idx + 1} de ${c.modulos.length}${hecho ? ' · hecho' : ''}`, titulo: h(m.titulo), icono: insignia(c, 48) }), cuerpo);
}

function vCertificado(cid, uid) {
  const yoU = yo(); const u = uid && yoU.equipo ? uid : yoU.u; const us = DB.usuario(u); const c = curso(cid);
  if (!c || !us) return vNoEncontrado();
  const e = estadoCurso(u, c);
  if (!e.terminado) return pagina('logros', cabecera({ activo: 'logros', volver: `#/curso/${c.id}`, volverTxt: 'El curso', titulo: 'Aún no' }), `<div class="vacio">Termina todos los módulos del curso para conseguir el certificado.</div>`);
  if (!e.p.fin) { e.p.fin = Date.now(); DB.guardar(); }
  const cert = `<div class="certificado">
    <img class="logo" src="img/logo.png" alt="Asociación NEO">
    <span class="sello">Certificado</span>
    <small>La Asociación NEO (Infancia, Educación y Ocio) certifica que</small>
    <span class="nombre" data-nombre-cert>${us.anon ? h(nombreCert || 'Tu nombre') : h(us.nombre) + ' ' + h(us.apellidos || '')}</span>
    <small>ha completado el curso</small>
    <span class="curso">${h(c.titulo)}</span>
    <small>${c.horas} horas · ${fLarga(e.p.fin)}</small>
    <div class="firmas"><div style="text-align:left"><div class="linea"></div>Presidencia de Asociación NEO</div><div style="text-align:right">Código de verificación<br><b style="color:#0B2E32;font-size:13px">${codigoCert(u, c.id)}</b></div></div>
  </div>`;
  const pedirNombre = us.anon && u === yoU.u ? `<section class="bloque estrecho" style="width:100%"><div class="campo"><label for="nom-cert">Escribe tu nombre para el certificado</label><input id="nom-cert" data-nombre-input value="${h(nombreCert)}" autocomplete="off"></div><p class="nota" style="margin:0">Solo aparece en tu certificado. No lo guardamos.</p></section>` : '';
  const cuerpo = `${pedirNombre}${cert}<div class="estrecho" style="display:flex;flex-direction:column;gap:10px;width:100%;margin:10px auto 0">
    <button class="btn ancho" data-accion="imprimir">Descargar certificado (PDF)</button>
    <p class="nota" style="text-align:center;margin:0">Se abrirá la ventana de imprimir: elige «Guardar como PDF».</p>
    <a class="btn ancho claro" href="#/logros">Ver mis logros</a></div>`;
  return pagina('logros', cabecera({ activo: 'logros', volver: '#/logros', volverTxt: 'Mis logros', titulo: '¡Curso completado!', extra: `<p style="margin:0;font-weight:700">Has sumado ${e.puntos} puntos en este curso</p>` }), cuerpo);
}

function vLogros() {
  const us = yo();
  const est = cursosDe(us).map(c => ({ c, e: estadoCurso(us.u, c) }));
  const puntos = est.reduce((a, x) => a + x.e.puntos, 0);
  const mods = est.reduce((a, x) => a + x.e.hechos, 0);
  const certs = est.filter(x => x.e.terminado);
  let cuerpo = `<div class="stats"><div class="stat"><b>${puntos}</b><span>puntos</span></div><div class="stat"><b>${mods}</b><span>módulos hechos</span></div><div class="stat"><b>${certs.length}</b><span>certificados</span></div></div>`;
  cuerpo += `<h2 class="seccion">Mis certificados</h2>`;
  cuerpo += certs.length ? certs.map(x => `<a class="cert-tarj" href="#/certificado/${x.c.id}">${ICON.medalla}<span style="flex:1;display:flex;flex-direction:column"><b>${h(x.c.titulo)}</b><small style="font-weight:600;color:#3D5A5E">${x.c.horas} horas</small></span><span class="btn pequeno">Ver</span></a>`).join('')
    : '<div class="vacio">Cuando termines un curso, aquí aparecerá tu certificado.</div>';
  return pagina('logros', cabecera({ activo: 'logros', titulo: 'Mis logros' }), cuerpo);
}

function vPerfil() {
  const us = yo();
  if (us.anon) return pagina('perfil', cabecera({ activo: 'perfil', titulo: 'Mi perfil' }), `<div class="estrecho" style="display:flex;flex-direction:column;gap:14px;width:100%">
    <section class="bloque"><h3>${h(us.apodo)}</h3><p>Has entrado con el código <b>${h(us.codigo)}</b>. No guardamos tu nombre ni tus datos.</p></section>
    ${claveBloque(us)}
    <button class="btn ancho rosa" data-accion="salir">Cerrar sesión</button>
    <p class="nota" style="text-align:center;margin:0">Si cierras la sesión, necesitarás tu clave de vuelta para seguir.</p></div>`);
  const cuerpo = `<div class="estrecho" style="display:flex;flex-direction:column;gap:14px;width:100%">
    <section class="bloque"><h3>Mis datos</h3><p><b>${h(us.nombre)} ${h(us.apellidos || '')}</b><br>Usuario: ${h(us.u)}</p>
      <div>${us.equipo ? '<span class="perfil-chip p-equipo">Equipo NEO</span>' : ''}${us.perfiles.map(p => `<span class="perfil-chip p-${p}">${PERFILES[p]}</span>`).join('')}</div></section>
    <section class="bloque"><h3>Tener el aula como app</h3><div class="texto"><p><b>Android (Chrome):</b> menú ⋮ → «Instalar aplicación».</p><p><b>iPhone (Safari):</b> botón Compartir → «Añadir a pantalla de inicio».</p><p><b>Ordenador (Chrome o Edge):</b> icono de instalar en la barra de direcciones.</p></div></section>
    <section class="bloque"><h3>¿Necesitas ayuda?</h3><p>Escribe al equipo de NEO: <a href="mailto:info@neoasociacion.org">info@neoasociacion.org</a></p></section>
    <button class="btn ancho rosa" data-accion="salir">Cerrar sesión</button>
    ${window.AULA_CONFIG && window.AULA_CONFIG.modoPrueba ? '<button class="btn ancho claro" data-accion="reiniciar-datos">Borrar los datos de prueba</button>' : ''}
  </div>`;
  return pagina('perfil', cabecera({ activo: 'perfil', titulo: 'Mi perfil' }), cuerpo);
}

function vNoEncontrado() {
  return pagina('inicio', cabecera({ activo: '', volver: '#/inicio', volverTxt: 'Inicio', titulo: 'No encontrado' }), '<div class="vacio">Esta página no existe o no tienes acceso.</div>');
}

/* ---------- panel del equipo ---------- */
function panel(activo, titulo, sub, cuerpo, acciones = '') {
  const items = [['personas', 'Personas', '#/panel'], ['alta', 'Dar de alta', '#/panel/alta'], ['codigos', 'Códigos de clase', '#/panel/codigos'], ['cursos', 'Cursos', '#/panel/cursos'], ['certificados', 'Certificados', '#/panel/certificados']];
  return `<div class="panel">
  <aside class="turq"><div class="papel"></div>${ESTRELLA(34, 'right:18px;bottom:60px', '#F2B840')}
    <a class="marca" href="#/inicio"><span class="logo-mini"><img src="img/logo.png" alt=""></span><span>AULA NEO</span></a>
    <span style="font-weight:700;font-size:12px;margin-top:-12px">Panel del equipo</span>
    <nav aria-label="Panel">${items.map(([k, t, href]) => `<a href="${href}" class="${k === activo ? 'activo' : ''}">${t}</a>`).join('')}${yo().gestion ? '<a href="#/gestion">Gestión NEO</a>' : ''}<a href="#/inicio">← Volver al aula</a></nav>
  </aside>
  <main>
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px"><div><h1 class="titulo" style="font-size:30px">${titulo}</h1>${sub ? `<p class="nota" style="margin:4px 0 0">${sub}</p>` : ''}</div><div class="acciones">${acciones}</div></div>
    ${cuerpo}
  </main></div>`;
}
const chipsPerfil = us => (us.equipo ? '<span class="perfil-chip p-equipo">Equipo</span>' : '') + us.perfiles.map(p => `<span class="perfil-chip p-${p}">${PERFILES[p]}</span>`).join('');
function resumenPersona(us) {
  const est = cursosDe(us).filter(c => !us.equipo).map(c => estadoCurso(us.u, c));
  return { puntos: est.reduce((a, e) => a + e.puntos, 0), marcha: est.filter(e => e.empezado && !e.terminado).length, hechos: est.filter(e => e.terminado).length };
}
function vPanel() {
  const anon = DB.usuarios().filter(u => u.anon).length;
  const todos = DB.usuarios().filter(u => !u.anon).sort((a, b) => (a.equipo - b.equipo) || a.nombre.localeCompare(b.nombre));
  const cuenta = p => todos.filter(u => u.perfiles.includes(p)).length;
  const certs = todos.reduce((a, u) => a + resumenPersona(u).hechos, 0);
  const stats = `<div class="stats">${['profesional', 'familia', 'alumnado'].map(p => `<div class="stat"><b>${cuenta(p)}</b><span>${PERFILES[p]}</span></div>`).join('')}<div class="stat"><b>${certs}</b><span>certificados</span></div><div class="stat"><b>${anon}</b><span>con código de clase</span></div></div>`;
  const filas = todos.map(us => {
    const r = resumenPersona(us);
    return `<tr><td><b>${h(us.nombre)} ${h(us.apellidos || '')}</b><br><small class="nota">${h(us.u)}</small></td><td>${chipsPerfil(us)}</td>
      <td>${us.equipo ? '—' : `${r.marcha} en marcha · ${r.hechos} terminados`}</td><td><b>${us.equipo ? '—' : r.puntos}</b></td><td class="nota">${hace(us.ultimo)}</td>
      <td><div class="acciones"><a class="btn pequeno claro" href="#/panel/persona/${encodeURIComponent(us.u)}">Ver</a>${us.tel ? `<a class="btn pequeno" style="background:#F3F8DF;color:#3E5A10" target="_blank" rel="noopener" href="${waAcceso(us)}">WhatsApp</a>` : ''}</div></td></tr>`;
  }).join('');
  return panel('personas', 'Personas', 'Solo entra quien tiene usuario. Vosotras decidís quién y con qué perfil.',
    `${stats}<div class="tabla-caja"><table><thead><tr><th>Persona</th><th>Perfil</th><th>Progreso</th><th>Puntos</th><th>Último acceso</th><th>Acciones</th></tr></thead><tbody>${filas}</tbody></table></div>`,
    `<a class="btn rosa pequeno" href="#/panel/alta">+ Dar de alta</a>`);
}
function urlAula() { return location.origin + location.pathname; }
function waAcceso(us) {
  const tel = String(us.tel || '').replace(/\D/g, ''); const num = tel.length === 9 ? '34' + tel : tel;
  const txt = `Hola, ${us.nombre}. Ya tienes acceso al Aula NEO.\n\nEntra en: ${urlAula()}\nUsuario: ${us.u}\nContraseña: ${us.pass}\n\nPuedes instalarla en el móvil como una app. Cualquier duda, escríbenos.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(txt)}`;
}
const PALABRAS = ['sol', 'mar', 'luna', 'rio', 'nube', 'faro', 'ola', 'cielo', 'playa', 'roca', 'brisa', 'arena'];
const passNueva = () => `${PALABRAS[Math.random() * 12 | 0]}-${PALABRAS[Math.random() * 12 | 0]}-${10 + (Math.random() * 90 | 0)}`;
function usuarioNuevo(nombre, apellidos) {
  const base = norm(nombre.split(' ')[0] + ' ' + (apellidos || '').split(' ')[0]) || 'usuario';
  let u = base, n = 2; while (DB.usuario(u)) u = base + n++;
  return u;
}
let altaHecha = null;
function vAlta() {
  if (altaHecha) {
    const us = DB.usuario(altaHecha);
    const cuerpo = `<div class="bloque estrecho" style="gap:14px"><h3>Cuenta creada</h3>
      <div class="acceso-gen"><span class="nota">Usuario</span><b>${h(us.u)}</b><span class="nota">Contraseña</span><b>${h(us.pass)}</b></div>
      <div class="acciones">${us.tel ? `<a class="btn" target="_blank" rel="noopener" href="${waAcceso(us)}">Enviar acceso por WhatsApp</a>` : ''}<button class="btn claro" data-accion="copiar-acceso" data-u="${h(us.u)}">Copiar acceso</button><button class="btn claro" data-accion="otra-alta">Dar de alta a otra persona</button></div></div>`;
    return panel('alta', 'Dar de alta', '', cuerpo);
  }
  const cuerpo = `<form class="bloque estrecho" data-form="alta" style="gap:16px">
    <div class="fila"><div class="campo"><label for="a-n">Nombre</label><input id="a-n" name="nombre" required></div><div class="campo"><label for="a-a">Apellidos</label><input id="a-a" name="apellidos" required></div></div>
    <div class="fila"><div class="campo"><label for="a-t">Teléfono (para enviar el acceso)</label><input id="a-t" name="tel" type="tel" inputmode="tel"></div><div class="campo"><label for="a-e">Correo (opcional)</label><input id="a-e" name="email" type="email"></div></div>
    <fieldset style="border:0;margin:0;padding:0"><legend style="font-weight:800;margin-bottom:10px">Perfil (puede tener varios)</legend><div class="casillas">
      <label style="background:#E3F4F6"><input type="checkbox" name="perfil" value="profesional">Profesional</label>
      <label style="background:#FDEDF1"><input type="checkbox" name="perfil" value="familia">Familia</label>
      <label style="background:#FDF4DE"><input type="checkbox" name="perfil" value="alumnado">Alumnado</label>
      <label style="background:#0B2E32;color:#fff"><input type="checkbox" name="equipo" value="1">Equipo NEO (acceso al panel)</label>${yo() && yo().gestion ? '<label style="background:#E04A6E;color:#fff"><input type="checkbox" name="gestion" value="1">Directiva (acceso a Gestión NEO)</label>' : ''}</div></fieldset>
    <div style="background:#FFFBF0;border:2px dashed #F2B840;border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:8px">
      <label style="display:flex;gap:10px;align-items:center;font-weight:700"><input type="checkbox" name="menor" style="width:20px;height:20px;accent-color:#0B2E32">Es menor de edad</label>
      <label style="display:flex;gap:10px;align-items:center;font-weight:600"><input type="checkbox" name="consentimiento" style="width:20px;height:20px;accent-color:#0B2E32">La familia ha firmado el consentimiento (obligatorio si es menor)</label></div>
    <p class="aviso-error" data-error hidden></p>
    <button class="btn" type="submit">Crear cuenta</button>
    <p class="nota" style="margin:0">El usuario se crea a partir del nombre y la contraseña se genera sola. Podréis enviarla por WhatsApp.</p>
  </form>`;
  return panel('alta', 'Dar de alta', 'Crea la cuenta y envía el acceso.', cuerpo);
}
function vPersona(u) {
  const us = DB.usuario(u); if (!us) return panel('personas', 'No encontrada', '', '<div class="vacio">Esta persona no existe.</div>');
  const cs = cursosDe(us).filter(() => !us.equipo);
  const filas = cs.map(c => { const e = estadoCurso(us.u, c); return `<tr><td><b>${h(c.titulo)}</b></td><td>${e.hechos}/${e.total} módulos</td><td>${e.puntos}</td><td>${e.terminado ? `<a class="btn pequeno" href="#/certificado/${c.id}/${encodeURIComponent(us.u)}">Certificado</a>` : e.empezado ? 'En marcha' : 'Sin empezar'}</td></tr>`; }).join('');
  const cuerpo = `<section class="bloque estrecho"><p><b>Usuario:</b> ${h(us.u)} · <b>Contraseña:</b> ${h(us.pass)}</p><p>${chipsPerfil(us)}</p>
      ${us.tel ? `<p><b>Teléfono:</b> ${h(us.tel)}</p>` : ''}${us.menor ? `<p><b>Menor de edad</b> · consentimiento ${us.consentimiento ? 'firmado' : 'pendiente'}</p>` : ''}<p class="nota">Alta: ${fLarga(us.alta)} · último acceso: ${hace(us.ultimo)}</p>
      <div class="acciones">${us.tel ? `<a class="btn pequeno" target="_blank" rel="noopener" href="${waAcceso(us)}">Reenviar acceso por WhatsApp</a>` : ''}<button class="btn pequeno claro" data-accion="nueva-pass" data-u="${h(us.u)}">Nueva contraseña</button>${us.u !== yo().u ? `<button class="btn pequeno rosa" data-accion="baja" data-u="${h(us.u)}">Dar de baja</button>` : ''}</div></section>
    ${cs.length ? `<div class="tabla-caja"><table><thead><tr><th>Curso</th><th>Progreso</th><th>Puntos</th><th>Estado</th></tr></thead><tbody>${filas}</tbody></table></div>` : ''}`;
  return panel('personas', `${h(us.nombre)} ${h(us.apellidos || '')}`, '', cuerpo, `<a class="btn pequeno claro" href="#/panel">← Personas</a>`);
}
function vPanelCodigos() {
  const gs = Object.values(DB.grupos()).sort((a, b) => b.creado - a.creado);
  const anon = DB.usuarios().filter(u => u.anon);
  const filas = gs.map(g => {
    const c = curso(g.curso); const del = anon.filter(u => u.codigo === g.codigo);
    const fin = c ? del.filter(u => estadoCurso(u.u, c).terminado).length : 0;
    return `<tr><td style="white-space:nowrap"><b style="font-size:16px;letter-spacing:.03em">${h(g.codigo)}</b></td><td>${c ? h(c.titulo) : '—'}</td><td>${h(g.centro)}${g.grupo ? ' · ' + h(g.grupo) : ''}${g.fecha ? `<br><small class="nota">${h(g.fecha)}</small>` : ''}</td><td>${del.length}</td><td>${fin}</td>
      <td>${g.activo ? '<span class="perfil-chip p-alumnado">Activo</span>' : '<span class="perfil-chip" style="background:#EEF2F3">Cerrado</span>'}</td>
      <td><div class="acciones"><a class="btn pequeno" href="#/panel/codigo/${encodeURIComponent(g.codigo)}">Mostrar en grande</a><button class="btn pequeno claro" data-accion="${g.activo ? 'cerrar-codigo' : 'abrir-codigo'}" data-g="${h(g.codigo)}">${g.activo ? 'Cerrar' : 'Abrir'}</button></div></td></tr>`;
  }).join('');
  const opciones = CURSOS.map(c => `<option value="${c.id}"${c.id === 'acoso' ? ' selected' : ''}>${h(c.titulo)} (${PERFILES[c.perfil]})</option>`).join('');
  const form = `<form class="bloque" data-form="nuevo-codigo" style="gap:14px"><h3>Crear un código para una charla</h3>
    <div class="fila"><div class="campo"><label for="g-c">Curso</label><select id="g-c" name="curso">${opciones}</select></div>
    <div class="campo"><label for="g-cen">Centro</label><input id="g-cen" name="centro" required placeholder="Ej.: IES Vicente Espinel"></div></div>
    <div class="fila"><div class="campo"><label for="g-g">Grupo</label><input id="g-g" name="grupo" placeholder="Ej.: 2.º ESO B"></div>
    <div class="campo"><label for="g-f">Fecha de la charla</label><input id="g-f" name="fecha" type="date"></div></div>
    <button class="btn rosa" type="submit" style="align-self:flex-start">Crear código</button></form>`;
  return panel('codigos', 'Códigos de clase', 'Para charlas en centros: el alumnado entra con el código y un apodo, sin datos personales.',
    form + (gs.length ? `<div class="tabla-caja"><table><thead><tr><th>Código</th><th>Curso</th><th>Centro y grupo</th><th>Entradas</th><th>Terminados</th><th>Estado</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>` : ''));
}
function vCodigoGrande(cod) {
  const g = DB.grupo(cod); if (!g) return panel('codigos', 'No encontrado', '', '<div class="vacio">Este código no existe.</div>');
  const c = curso(g.curso); const enlace = urlAula() + '#/codigo/' + g.codigo;
  setTimeout(() => pintarQR(enlace), 0);
  return `<div class="turq entrar" style="gap:22px;text-align:center"><div class="papel"></div>${ESTRELLA(44, 'left:7%;top:10%', '#F2B840')}${ESTRELLA(30, 'right:8%;top:12%', '#fff')}
    <h1 class="titulo blanco" style="font-size:clamp(28px,4vw,46px)">${h(c ? c.titulo : '')}</h1>
    <div class="tarjeta-entrar" style="max-width:560px;align-items:center;gap:10px">
      <span class="etiqueta">Entra en el Aula NEO con este código</span>
      <b style="font-size:clamp(40px,8vw,72px);font-weight:900;letter-spacing:.04em;line-height:1">${h(g.codigo)}</b>
      <div id="qr" style="width:220px;height:220px;display:flex;align-items:center;justify-content:center" aria-label="Código QR para entrar"></div>
      <span class="nota" style="word-break:break-all">${h(enlace)}</span>
    </div>
    <a class="btn claro" href="#/panel/codigos">Volver al panel</a></div>`;
}
function pintarQR(texto) {
  const caja = document.getElementById('qr'); if (!caja) return;
  const dibuja = () => { caja.innerHTML = ''; try { new window.QRCode(caja, { text: texto, width: 220, height: 220, colorDark: '#0B2E32', colorLight: '#ffffff' }); } catch (e) { caja.textContent = ''; } };
  if (window.QRCode) return dibuja();
  const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; s.onload = dibuja; s.onerror = () => { caja.style.display = 'none'; }; document.head.appendChild(s);
}

function vPanelCursos() {
  const todos = DB.usuarios();
  const filas = CURSOS.map(c => {
    const con = todos.filter(u => (u.anon ? u.curso === c.id : u.perfiles.includes(c.perfil)));
    const term = con.filter(u => estadoCurso(u.u, c).terminado).length;
    const marcha = con.filter(u => { const e = estadoCurso(u.u, c); return e.empezado && !e.terminado; }).length;
    return `<tr><td><span style="display:flex;align-items:center;gap:10px"><span class="insignia" style="width:36px;height:36px;background:${c.color};box-shadow:none">${iconoCurso(c, 18)}</span><b>${h(c.titulo)}</b></span></td><td><span class="perfil-chip p-${c.perfil}">${PERFILES[c.perfil]}</span></td><td>${c.modulos.length}</td><td>${c.horas} h</td><td>${con.length}</td><td>${marcha}</td><td>${term}</td><td><a class="btn pequeno claro" href="#/curso/${c.id}">Ver</a></td></tr>`;
  }).join('');
  return panel('cursos', 'Cursos', 'Cada curso lo ven las personas de su perfil. Para cambiar contenidos, pedídselo a Claude.',
    `<div class="tabla-caja"><table><thead><tr><th>Curso</th><th>Perfil</th><th>Módulos</th><th>Horas</th><th>Personas</th><th>En marcha</th><th>Terminados</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>`);
}
function vPanelCerts() {
  const filas = [];
  DB.usuarios().forEach(us => cursosDe(us).forEach(c => { if (!us.equipo && estadoCurso(us.u, c).terminado) filas.push({ us, c, fin: DB.prog(us.u, c.id).fin }); }));
  filas.sort((a, b) => (b.fin || 0) - (a.fin || 0));
  const cuerpo = filas.length ? `<div class="tabla-caja"><table><thead><tr><th>Persona</th><th>Curso</th><th>Horas</th><th>Código</th><th></th></tr></thead><tbody>${filas.map(f => `<tr><td><b>${f.us.anon ? 'Anónimo · ' + h(f.us.apodo) : h(f.us.nombre) + ' ' + h(f.us.apellidos || '')}</b>${f.us.anon ? `<br><small class="nota">Código ${h(f.us.codigo)}</small>` : ''}</td><td>${h(f.c.titulo)}</td><td>${f.c.horas} h</td><td>${codigoCert(f.us.u, f.c.id)}</td><td><a class="btn pequeno claro" href="#/certificado/${f.c.id}/${encodeURIComponent(f.us.u)}">Ver</a></td></tr>`).join('')}</tbody></table></div>`
    : '<div class="vacio">Todavía no hay certificados emitidos.</div>';
  return panel('certificados', 'Certificados', 'Se generan solos cuando alguien termina todos los módulos de un curso.', cuerpo);
}

/* ---------- router ---------- */
function ruta() {
  const partes = (location.hash || '#/inicio').replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const us = yo();
  const [a, b, c] = partes;
  if (a === 'firmar' && window.GESTION) return window.GESTION.vFirmar(b);
  if (!us && a === 'arranque' && NUBE) return vArranque();
  if (!us) return a === 'codigo' ? vCodigo(b) : vEntrar();
  if (a === 'bienvenida') return vBienvenida();
  if (window.GESTION && !us.anon) { const v = window.GESTION.ruta(partes, us); if (v != null) return v; }
  if (a === 'panel') {
    if (!us.equipo) return vNoEncontrado();
    if (b === 'alta') return vAlta();
    if (b === 'persona') return vPersona(c);
    if (b === 'cursos') return vPanelCursos();
    if (b === 'codigos') return vPanelCodigos();
    if (b === 'codigo') return vCodigoGrande(c);
    if (b === 'certificados') return vPanelCerts();
    return vPanel();
  }
  if (a === 'cursos') return vCursos();
  if (a === 'curso') return vCurso(b);
  if (a === 'modulo') return vModulo(b, c);
  if (a === 'certificado') return vCertificado(b, c);
  if (a === 'logros') return vLogros();
  if (a === 'perfil') return vPerfil();
  return vInicio();
}
let rutaAnterior = '';
let nombreCert = '';
function pintar(mantenerScroll) {
  const y = window.scrollY;
  $app.innerHTML = ruta();
  if (mantenerScroll) window.scrollTo(0, y);
  else if (location.hash !== rutaAnterior) window.scrollTo(0, 0);
  rutaAnterior = location.hash;
  const t = $app.querySelector('h1'); document.title = (t ? t.textContent + ' · ' : '') + 'Aula NEO';
  if (window.GESTION) window.GESTION.despues();
}
window.addEventListener('hashchange', () => {
  /* la página de firma carga solo los datos de ese enlace: al salir de ella o cambiar de enlace, se recarga la app */
  if (NUBE && NUBE.enFirma()) { location.reload(); return; }
  if (!location.hash.startsWith('#/panel/alta')) altaHecha = null; pintar(false);
});

/* ---------- acciones ---------- */
function respuesta(el) { const c = curso(el.dataset.c); const m = c.modulos.find(x => x.id === el.dataset.m); const i = +el.dataset.i; return { c, m, i, b: m.bloques[i], p: DB.prog(yo().u, c.id), k: m.id + ':' + i }; }
$app.addEventListener('click', ev => {
  const demo = ev.target.closest('[data-demo]');
  if (demo) { const [u, p] = demo.dataset.demo.split('|'); $app.querySelector('#usuario').value = u; $app.querySelector('#pass').value = p; return; }
  const el = ev.target.closest('[data-accion]'); if (!el) return;
  const acc = el.dataset.accion;
  if (acc === 'salir') {
    const fin = () => { sesion = null; nombreCert = ''; try { localStorage.removeItem('aulaneo-sesion'); } catch (e) {} location.hash = '#/inicio'; pintar(); };
    if (NUBE) { el.disabled = true; NUBE.salir().then(fin, fin); } else fin();
    return;
  }
  if (acc === 'imprimir') { window.print(); return; }
  if (acc === 'reiniciar-datos') { if (!segundaVez(el)) return; DB.reiniciar(); pintar(); return; }
  if (acc === 'cerrar-codigo' || acc === 'abrir-codigo') { const g = DB.grupo(el.dataset.g); g.activo = acc === 'abrir-codigo'; DB.guardar(); pintar(true); return; }
  if (acc === 'otra-alta') { altaHecha = null; pintar(); return; }
  if (acc === 'copiar-acceso') { const us = DB.usuario(el.dataset.u); const t = `Aula NEO · ${urlAula()}\nUsuario: ${us.u}\nContraseña: ${us.pass}`; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { el.textContent = 'Copiado'; }, () => { el.textContent = 'No se pudo copiar'; }); return; }
  if (acc === 'nueva-pass') {
    const us = DB.usuario(el.dataset.u);
    if (!NUBE) { us.pass = passNueva(); DB.guardarUsuario(us); pintar(true); return; }
    if (!us.pass) { alert('Esta persona eligió su propia contraseña y no se puede cambiar desde aquí.'); return; }
    el.disabled = true; el.textContent = 'Cambiando…';
    NUBE.nuevaPass(us, passNueva()).then(() => pintar(true), e => { el.disabled = false; el.textContent = 'Nueva contraseña'; NUBE.aviso('No se ha podido cambiar la contraseña. ' + NUBE.errorTxt(e), true); });
    return;
  }
  if (acc === 'baja') {
    if (!segundaVez(el)) return;
    if (!NUBE) { DB.borrar(el.dataset.u); location.hash = '#/panel'; return; }
    el.disabled = true; NUBE.baja(DB.usuario(el.dataset.u)).then(() => { location.hash = '#/panel'; pintar(); }, e => { el.disabled = false; NUBE.aviso('No se ha podido dar de baja. ' + NUBE.errorTxt(e), true); });
    return;
  }
  if (acc === 'terminar-modulo') {
    const p = DB.prog(yo().u, el.dataset.c); p.mods[el.dataset.m] = Date.now();
    const c = curso(el.dataset.c); const idx = c.modulos.findIndex(m => m.id === el.dataset.m); const sig = c.modulos[idx + 1];
    if (c.modulos.every(m => p.mods[m.id])) p.fin = p.fin || Date.now();
    DB.guardar();
    location.hash = sig ? `#/modulo/${c.id}/${sig.id}` : `#/certificado/${c.id}`;
    return;
  }
  const { b, p, k } = respuesta(el);
  let r = p.resp[k];
  if (acc === 'clasificar') { r = r || { i: 0, ac: 0, e: null }; if (r.e == null) { r.e = +el.dataset.v; if (r.e === b.casos[r.i].ok) r.ac++; } }
  else if (acc === 'siguiente-caso') { r.i++; r.e = null; if (r.i >= b.casos.length) r.fin = true; }
  else if (acc === 'test') { r = r || { i: 0, ac: 0, e: null }; if (r.e == null) { r.e = +el.dataset.v; if (r.e === b.preguntas[r.i].ok) r.ac++; } }
  else if (acc === 'siguiente-pregunta') { r.i++; r.e = null; if (r.i >= b.preguntas.length) r.fin = true; }
  else if (acc === 'decision') { r = +el.dataset.v; }
  else if (acc === 'reiniciar') { r = { i: 0, ac: 0, e: null }; }
  else if (acc === 'comprobar') {
    r = r || {};
    if (b.t === 'completar') { const hs = huecos(b.texto); r.sel = r.sel || {}; r.ac = hs.filter((x, j) => r.sel[j] === x.ok).length; }
    if (b.t === 'emparejar') { r.sel = r.sel || {}; r.ac = b.pares.filter((x, j) => r.sel[j] === x.b).length; }
    if (b.t === 'ordenar') { r.orden = r.orden || ordenInicial(b.pasos.length); r.ac = r.orden.filter((pi, pos) => pi === pos).length; }
    r.hecho = true;
  }
  else if (acc === 'reintentar') { r = b.t === 'ordenar' ? { orden: ordenInicial(b.pasos.length) } : { sel: {} }; }
  else if (acc === 'subir' || acc === 'bajar') {
    r = r || { orden: ordenInicial(b.pasos.length) }; const pos = +el.dataset.p; const otro = acc === 'subir' ? pos - 1 : pos + 1;
    if (otro >= 0 && otro < r.orden.length) { const tmp = r.orden[pos]; r.orden[pos] = r.orden[otro]; r.orden[otro] = tmp; }
  }
  else if (acc === 'opinar') { r = r || {}; r.v = +el.dataset.v; }
  else if (acc === 'ver-modelo') { verModelo.add(k); pintar(true); return; }
  p.resp[k] = r; DB.guardar(); pintar(true);
});
function entrarComo(us, destino) {
  sesion = us.u; try { localStorage.setItem('aulaneo-sesion', us.u); } catch (e) {}
  if (location.hash === destino) pintar(); else location.hash = destino;
}
function esperando(f) { const b = f.querySelector('[type=submit]'); if (b) { b.disabled = true; b.textContent = 'Un momento…'; } }
function vArranque(error) {
  return `<div class="turq entrar"><div class="papel"></div>
  <div class="logo-circulo" style="width:110px;height:110px"><img src="img/logo.png" alt="Asociación NEO"></div>
  <form class="tarjeta-entrar" data-form="arranque" autocomplete="off">
    <h1 class="titulo" style="font-size:22px">Primera cuenta de la directiva</h1>
    <p class="nota" style="margin:0">Esto solo aparece una vez, la primera vez que se abre el aula. Esta cuenta tendrá acceso a todo: aula, panel y Gestión NEO. Después podréis crear las demás desde el panel.</p>
    ${error ? `<p class="aviso-error" role="alert">${h(error)}</p>` : ''}
    <div class="fila"><div class="campo"><label for="ar-n">Nombre</label><input id="ar-n" name="nombre" required></div><div class="campo"><label for="ar-a">Apellidos</label><input id="ar-a" name="apellidos" required></div></div>
    <div class="campo"><label for="ar-u">Usuario (para entrar)</label><input id="ar-u" name="usuario" required autocapitalize="none" placeholder="Ej.: juan.munoz"></div>
    <div class="campo"><label for="ar-p">Contraseña (mínimo 8 caracteres)</label><input id="ar-p" name="pass" type="password" autocomplete="new-password" required></div>
    <div class="campo"><label for="ar-p2">Repite la contraseña</label><input id="ar-p2" name="pass2" type="password" autocomplete="new-password" required></div>
    <p class="aviso-error" data-error hidden></p>
    <button class="btn ancho" type="submit">Crear la cuenta</button>
  </form></div>`;
}
/* confirmación dentro de la página: el primer toque pide confirmar, el segundo lo hace */
function segundaVez(el) { if (el.dataset.seguro === '1') return true; el.dataset.seguro = '1'; el.textContent = '¿Seguro? Pulsa otra vez'; return false; }
let tGuardar = null;
$app.addEventListener('input', ev => {
  if (ev.target.matches('[data-nombre-input]')) { nombreCert = ev.target.value; const n = $app.querySelector('[data-nombre-cert]'); if (n) n.textContent = nombreCert || 'Tu nombre'; return; }
  const sel = ev.target.closest('[data-sel]');
  if (sel) { const x = respuesta(sel); x.p.resp[x.k] = x.p.resp[x.k] || { sel: {} }; x.p.resp[x.k].sel = x.p.resp[x.k].sel || {}; x.p.resp[x.k].sel[sel.dataset.sel] = sel.value; DB.guardar(); return; }
  const el = ev.target.closest('[data-guardar]'); if (!el) return;
  const { p, k } = respuesta(el);
  if (el.dataset.guardar === 'texto') p.resp[k] = el.value;
  else if (el.dataset.guardar === 'opinion') { p.resp[k] = p.resp[k] || {}; p.resp[k].txt = el.value; }
  else { p.resp[k] = p.resp[k] || {}; p.resp[k][el.dataset.f] = el.value; }
  const est = $app.querySelector(`[data-estado="${k}"]`); if (est) est.textContent = 'Guardando…';
  clearTimeout(tGuardar);
  tGuardar = setTimeout(() => { DB.guardar(); if (est) est.textContent = 'Guardado'; actualizarPie(el); }, 500);
});
function actualizarPie(el) {
  /* cuando una actividad de texto queda completa, el botón de terminar se actualiza sin perder el foco */
  const foco = document.activeElement && document.activeElement.id; const pos = document.activeElement && document.activeElement.selectionStart;
  const antes = $app.querySelector('.pie-modulo'); if (!antes) return;
  const tmp = document.createElement('div'); tmp.innerHTML = ruta();
  const nuevo = tmp.querySelector('.pie-modulo'); if (nuevo && nuevo.innerHTML !== antes.innerHTML) antes.innerHTML = nuevo.innerHTML;
  if (foco) { const f = document.getElementById(foco); if (f && document.activeElement !== f) { f.focus(); if (pos != null && f.setSelectionRange) f.setSelectionRange(pos, pos); } }
}
$app.addEventListener('submit', ev => {
  const f = ev.target; ev.preventDefault();
  if (f.dataset.form === 'entrar') {
    const destino = us => (window.GESTION && window.GESTION.destino(us)) || (us.equipo && !us.perfiles.length ? '#/panel' : '#/inicio');
    if (NUBE) {
      esperando(f);
      NUBE.entrar(f.usuario.value, f.pass.value).then(r => {
        if (r.error) { $app.innerHTML = vEntrar(r.error); return; }
        if (r.us.gestion && window.GESTION) window.GESTION.reconciliar();
        entrarComo(r.us, destino(r.us));
      });
      return;
    }
    const us = DB.entrar(f.usuario.value, f.pass.value);
    if (!us) { $app.innerHTML = vEntrar('Usuario o contraseña incorrectos.'); return; }
    entrarComo(us, destino(us));
  }
  if (f.dataset.form === 'codigo') {
    const cod = f.codigo.value, apodo = f.apodo.value.trim().slice(0, 20);
    const seguir = g => {
      if (g && g.error) { $app.innerHTML = vCodigo(cod, g.error); return; }
      if (!g) { $app.innerHTML = vCodigo(cod, 'Ese código no existe. Revísalo o pregunta a tu profe.'); return; }
      if (!g.activo) { $app.innerHTML = vCodigo(cod, 'Este código ya está cerrado. Pregunta a tu profe.'); return; }
      if (!NUBE) { entrarComo(DB.anonimo(g.codigo, apodo), '#/bienvenida'); return; }
      NUBE.anonimo(g, apodo, claveVuelta).then(us => entrarComo(us, '#/bienvenida'), e => { $app.innerHTML = vCodigo(cod, NUBE.errorTxt(e)); });
    };
    if (NUBE) { esperando(f); NUBE.grupo(cod).then(seguir); } else seguir(DB.grupo(cod));
    return;
  }
  if (f.dataset.form === 'vuelta') {
    const seguir = us => { if (!us) { $app.innerHTML = vCodigo('', 'No encontramos esa clave de vuelta. Revísala.'); return; } entrarComo(us, '#/inicio'); };
    if (NUBE) { esperando(f); NUBE.porVuelta(f.vuelta.value).then(seguir); } else seguir(DB.porVuelta(f.vuelta.value));
    return;
  }
  if (f.dataset.form === 'arranque') {
    const err = f.querySelector('[data-error]'); const mal = t => { err.hidden = false; err.textContent = t; };
    const u = norm(f.usuario.value);
    if (!u) return mal('Escribe un nombre de usuario.');
    if (f.pass.value.length < 8) return mal('La contraseña tiene que tener al menos 8 caracteres.');
    if (f.pass.value !== f.pass2.value) return mal('Las dos contraseñas no coinciden.');
    esperando(f);
    NUBE.arrancar({ u, pass: f.pass.value, nombre: f.nombre.value.trim(), apellidos: f.apellidos.value.trim() })
      .then(us => entrarComo(us, '#/gestion/contratos'), e => { $app.innerHTML = vArranque(e.code === 'auth/email-already-in-use' ? 'Ese usuario ya existe.' : e.code === 'auth/weak-password' ? 'La contraseña es demasiado débil.' : NUBE.errorTxt(e)); });
    return;
  }
  if (f.dataset.form === 'nuevo-codigo') {
    const cid = f.curso.value; const pre = cid.replace(/[^a-z]/gi, '').slice(0, 5).toUpperCase();
    let cod; do { cod = pre + '-' + azar(4); } while (DB.grupo(cod));
    DB.grupos()[cod] = { codigo: cod, curso: cid, centro: f.centro.value.trim(), grupo: f.grupo.value.trim(), fecha: f.fecha.value, creado: Date.now(), activo: true };
    DB.guardar(); location.hash = '#/panel/codigo/' + cod; return;
  }
  if (f.dataset.form === 'alta') {
    const err = f.querySelector('[data-error]');
    const perfiles = [...f.querySelectorAll('[name=perfil]:checked')].map(x => x.value);
    const equipo = f.equipo.checked;
    if (!perfiles.length && !equipo) { err.hidden = false; err.textContent = 'Marca al menos un perfil.'; return; }
    if (f.menor.checked && !f.consentimiento.checked) { err.hidden = false; err.textContent = 'Para dar de alta a un menor hace falta el consentimiento firmado de la familia.'; return; }
    const nombre = f.nombre.value.trim(), apellidos = f.apellidos.value.trim();
    const us = { u: usuarioNuevo(nombre, apellidos), pass: passNueva(), nombre, apellidos, tel: f.tel.value.trim(), email: f.email.value.trim(), perfiles, equipo, menor: f.menor.checked, consentimiento: f.consentimiento.checked, alta: Date.now() };
    if (f.gestion && f.gestion.checked) { us.gestion = true; us.equipo = true; }
    if (!NUBE) { DB.crear(us); altaHecha = us.u; pintar(); return; }
    const boton = f.querySelector('[type=submit]'); boton.disabled = true; boton.textContent = 'Creando…';
    NUBE.crear(us).then(() => { altaHecha = us.u; pintar(); }, e => { boton.disabled = false; boton.textContent = 'Crear cuenta'; err.hidden = false; err.textContent = 'No se ha podido crear la cuenta. ' + NUBE.errorTxt(e); });
  }
});

/* ---------- arranque ---------- */
if (window.GESTION) window.GESTION.init({ h, norm, fLarga, hace, DB, yo, pintar, leer, guardar: escribir, ESTRELLA, cabecera, pagina, segundaVez, passNueva, usuarioNuevo, urlAula });
if (NUBE) {
  sesion = null;
  $app.innerHTML = '<div class="turq entrar"><div class="papel"></div><div class="logo-circulo"><img src="img/logo.png" alt="Asociación NEO"></div><p class="titulo blanco" style="font-size:20px">Cargando…</p></div>';
  NUBE.iniciar().then(async r => {
    if (r && r.u) {
      sesion = r.u; const us = yo();
      if (us && us.gestion && window.GESTION) window.GESTION.reconciliar();
    } else if (!r && !/^#\/(codigo|firmar|arranque)/.test(location.hash) && !(await NUBE.hayArranque())) location.hash = '#/arranque';
    pintar();
    if (r && r.error) NUBE.aviso(r.error, true);
  });
  window.addEventListener('focus', () => { const us = yo(); if (us && us.gestion && window.GESTION) window.GESTION.reconciliar(); });
} else pintar();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.AULA_CONFIG.sinApp) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
})();
