/* Aula NEO · conexión con Firebase (usuarios, datos, archivos y correos).
   Se activa cuando config.js tiene modoPrueba: false y firebase-config.js está cargado.
   El resto de la app trabaja igual que en la prueba, con un objeto en memoria («memoria»):
   - al entrar se cargan de Firestore solo los datos que esa persona puede ver (según su rol);
   - al guardar, se comparan con lo último guardado y se escriben solo los documentos que han cambiado.
   Roles (colección roles/{uid}): equipo (panel del aula) y gestion (directiva, Gestión NEO).
   Las reglas de seguridad (firestore.rules, storage.rules) son las que de verdad protegen los datos. */
(function () {
'use strict';
const CFG = window.AULA_CONFIG || {};
const N = window.NUBE = { activo: !CFG.modoPrueba && !!window.FIREBASE_CONFIG && !!window.firebase };
if (!N.activo) return;

const fb = window.firebase;
const app = fb.initializeApp(window.FIREBASE_CONFIG);
const auth = app.auth(), db = app.firestore(), st = app.storage();
const DOMINIO = 'aula.neoasociacion.org';
const correoDe = u => `${u}@${DOMINIO}`;
const json = o => JSON.stringify(o == null ? null : o);
const lee = s => { try { return JSON.parse(s); } catch (e) { return null; } };
const COLES = ['personal', 'socios', 'docs', 'lotes'];
const METAS = ['registro', 'correos', 'envios'];

let memoria = null;       /* lo que ve la app */
let ctx = null;           /* { u, uid, rol, anon, vuelta, firma } */
let snap = new Map();     /* ruta → JSON de lo último guardado */
N.memoria = () => memoria;
N.ctx = () => ctx;
N.esDirectiva = () => !!(ctx && ctx.rol && ctx.rol.gestion);
N.esEquipo = () => !!(ctx && ctx.rol && ctx.rol.equipo);

/* ---------- avisos ---------- */
function aviso(txt, malo) {
  let el = document.getElementById('nube-aviso');
  if (!el) { el = document.createElement('div'); el.id = 'nube-aviso'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = txt; el.className = malo ? 'malo' : ''; el.hidden = false;
  clearTimeout(aviso.t); aviso.t = setTimeout(() => { el.hidden = true; }, malo ? 9000 : 2500);
}
N.aviso = aviso;
const errorTxt = e => {
  const c = (e && e.code) || '';
  if (/network|unavailable/.test(c)) return 'Sin conexión. Revisa Internet y vuelve a intentarlo.';
  if (/permission/.test(c)) return 'No tienes permiso para hacer esto.';
  if (/too-many-requests/.test(c)) return 'Demasiados intentos. Espera unos minutos.';
  return 'Algo ha fallado. Vuelve a intentarlo.';
};
N.errorTxt = errorTxt;

/* ---------- memoria vacía ---------- */
const vacia = () => ({ usuarios: {}, progreso: {}, grupos: {} });
function gestionVacia() {
  const v = window.GESTION && window.GESTION.VERSION;
  return { v, config: { firmante: 'Juan Muñoz Galeote', cargo: 'Presidente', firmaNEO: null }, personal: [], socios: [], cuota: { importe: 20, nota: 'Cuota anual' }, docs: [], lotes: [], correos: [], envios: [], registro: [] };
}

/* ---------- carga según el rol ---------- */
async function rolDe(uid) { const r = await db.doc('roles/' + uid).get(); return r.exists ? r.data() : null; }
function usuarioDe(d) { const us = lee(d.datos) || {}; delete us.pass; return us; }
async function cargar() {
  const m = vacia(); snap = new Map();
  const apunta = (ruta, datos) => snap.set(ruta, json(datos));
  if (ctx.anon) {
    const r = await db.doc('anon/' + ctx.vuelta).get();
    if (!r.exists) throw Object.assign(new Error('sin clave'), { code: 'not-found' });
    const x = lee(r.data().datos) || {}; m.usuarios[x.usuario.u] = x.usuario; m.progreso[x.usuario.u] = x.progreso || {};
    ctx.u = x.usuario.u; apunta('anon/' + ctx.vuelta, r.data());
    memoria = m; return;
  }
  const yoDoc = await db.doc('usuarios/' + ctx.u).get();
  if (!yoDoc.exists) throw Object.assign(new Error('sin usuario'), { code: 'not-found' });
  if (ctx.rol && ctx.rol.equipo) {
    const [us, cl, pr, gr, an, ro] = await Promise.all(['usuarios', 'claves', 'progreso', 'grupos', 'anon', 'roles'].map(c => db.collection(c).get()));
    const roles = {}; ro.forEach(d => { roles[d.id] = d.data(); });
    us.forEach(d => { const x = usuarioDe(d.data()); x.uid = d.data().uid; const r = roles[x.uid]; x.equipo = !!(r && r.equipo); x.gestion = !!(r && r.gestion); m.usuarios[d.id] = x; apunta('usuarios/' + d.id, d.data()); });
    cl.forEach(d => { if (m.usuarios[d.id]) m.usuarios[d.id].pass = d.data().pass; apunta('claves/' + d.id, d.data()); });
    pr.forEach(d => { m.progreso[d.id] = lee(d.data().datos) || {}; if (m.usuarios[d.id] && d.data().ultimo) m.usuarios[d.id].ultimo = d.data().ultimo; apunta('progreso/' + d.id, d.data()); });
    gr.forEach(d => { m.grupos[d.id] = lee(d.data().datos); apunta('grupos/' + d.id, d.data()); });
    an.forEach(d => { const x = lee(d.data().datos); if (x && x.usuario) { m.usuarios[x.usuario.u] = x.usuario; m.progreso[x.usuario.u] = x.progreso || {}; } });
  } else {
    const x = usuarioDe(yoDoc.data()); x.uid = ctx.uid; m.usuarios[ctx.u] = x;
    const p = await db.doc('progreso/' + ctx.u).get();
    if (p.exists) { m.progreso[ctx.u] = lee(p.data().datos) || {}; apunta('progreso/' + ctx.u, p.data()); }
  }
  const yo = m.usuarios[ctx.u]; yo.equipo = !!(ctx.rol && ctx.rol.equipo); yo.gestion = !!(ctx.rol && ctx.rol.gestion);
  if (ctx.rol && ctx.rol.gestion) m.gestion = await cargarGestion(apunta);
  memoria = m;
}
async function cargarGestion(apunta) {
  const g = gestionVacia();
  const [aj, ...resto] = await Promise.all([db.doc('g_meta/ajustes').get(), ...METAS.map(k => db.doc('g_meta/' + k).get()), ...COLES.map(c => db.collection('g_' + c).get())]);
  if (aj.exists) { const a = lee(aj.data().datos) || {}; if (a.config) g.config = a.config; if (a.cuota) g.cuota = a.cuota; apunta('g_meta/ajustes', aj.data()); }
  METAS.forEach((k, i) => { const d = resto[i]; if (d.exists) { g[k] = lee(d.data().datos) || []; apunta('g_meta/' + k, d.data()); } });
  COLES.forEach((c, i) => {
    const filas = [];
    resto[METAS.length + i].forEach(d => { filas.push([d.data().o || 0, lee(d.data().datos)]); apunta(`g_${c}/${d.id}`, d.data()); });
    g[c] = filas.sort((a, b) => a[0] - b[0]).map(x => x[1]).filter(Boolean);
  });
  return g;
}

/* ---------- guardar: solo lo que ha cambiado ---------- */
function deseado() {
  const t = new Map(); const m = memoria; if (!m || !ctx) return t;
  if (ctx.firma) return t; /* la página de firma guarda por su cuenta (ver más abajo) */
  if (ctx.anon) {
    const us = m.usuarios[ctx.u]; if (us) t.set('anon/' + ctx.vuelta, { datos: json({ usuario: us, progreso: m.progreso[ctx.u] || {} }) });
    return t;
  }
  const yo = m.usuarios[ctx.u];
  t.set('progreso/' + ctx.u, { uid: ctx.uid, datos: json(m.progreso[ctx.u] || {}), ultimo: (yo && yo.ultimo) || null });
  if (ctx.rol && ctx.rol.equipo) {
    Object.values(m.usuarios).forEach(us => {
      if (us.anon || !us.uid) return;
      const limpio = Object.assign({}, us); delete limpio.pass; delete limpio.uid; delete limpio.ultimo; delete limpio.equipo; delete limpio.gestion;
      t.set('usuarios/' + us.u, { uid: us.uid, datos: json(limpio) });
      if (us.pass) t.set('claves/' + us.u, { pass: us.pass });
    });
    Object.values(m.grupos || {}).forEach(g => t.set('grupos/' + g.codigo, { datos: json(g), activo: !!g.activo, curso: g.curso }));
  }
  if (ctx.rol && ctx.rol.gestion && m.gestion) {
    const g = m.gestion;
    t.set('g_meta/ajustes', { datos: json({ config: g.config, cuota: g.cuota }) });
    METAS.forEach(k => t.set('g_meta/' + k, { datos: json(g[k] || []) }));
    COLES.forEach(c => (g[c] || []).forEach((x, i) => t.set(`g_${c}/${x.id}`, { o: i, datos: json(x) })));
  }
  return t;
}
const borrables = r => /^(g_(personal|socios|docs|lotes)|grupos)\//.test(r);
let tGuardar = null, guardando = Promise.resolve(), pendiente = false;
N.guardar = () => { clearTimeout(tGuardar); tGuardar = setTimeout(volcar, 400); };
N.guardarYa = () => { clearTimeout(tGuardar); return volcar(); };
function volcar() {
  guardando = guardando.then(async () => {
    const t = deseado(); const ops = [];
    t.forEach((v, r) => { const s = json(v); if (snap.get(r) !== s) ops.push(['set', r, v, s]); });
    if (N.esDirectiva() || N.esEquipo()) snap.forEach((s, r) => { if (borrables(r) && !t.has(r)) ops.push(['del', r]); });
    if (!ops.length) return;
    try {
      for (let i = 0; i < ops.length; i += 400) {
        const b = db.batch();
        ops.slice(i, i + 400).forEach(o => o[0] === 'set' ? b.set(db.doc(o[1]), o[2]) : b.delete(db.doc(o[1])));
        await b.commit();
      }
      ops.forEach(o => o[0] === 'set' ? snap.set(o[1], o[3]) : snap.delete(o[1]));
      pendiente = false;
    } catch (e) {
      console.error('No se pudo guardar', e); pendiente = true;
      aviso('No se ha podido guardar el último cambio. ' + errorTxt(e), true);
    }
    if (N.esDirectiva()) await tareasGestion();
  }).catch(e => console.error(e));
  return guardando;
}
window.addEventListener('online', () => { if (pendiente) N.guardar(); });
window.addEventListener('beforeunload', ev => { if (pendiente || tGuardar) { volcar(); } });

/* ---------- entrar y salir ---------- */
N.entrar = async function (usuario, pass) {
  const u = String(usuario || '').trim().toLowerCase();
  try { await auth.signInWithEmailAndPassword(correoDe(u), String(pass || '').trim()); }
  catch (e) { if (/user-not-found|wrong-password|invalid-credential|invalid-email|invalid-login/.test(e.code || '')) return { error: 'Usuario o contraseña incorrectos.' }; return { error: errorTxt(e) }; }
  try { await prepararNombrado(u); }
  catch (e) { await auth.signOut(); return { error: e.code === 'not-found' ? 'Esta cuenta no está activa. Pregunta al equipo de NEO.' : errorTxt(e) }; }
  const yo = memoria.usuarios[u]; yo.ultimo = Date.now(); N.guardar();
  return { us: yo };
};
async function prepararNombrado(u) {
  const uid = auth.currentUser.uid;
  ctx = { u, uid, rol: await rolDe(uid) };
  try { localStorage.setItem('aulaneo-sesion', u); localStorage.removeItem('aulaneo-vuelta'); } catch (e) {}
  await cargar();
}
N.salir = async function () {
  await volcar(); ctx = null; memoria = vacia(); snap = new Map();
  try { localStorage.removeItem('aulaneo-sesion'); localStorage.removeItem('aulaneo-vuelta'); } catch (e) {}
  await auth.signOut();
};
async function anonimoListo() { if (!auth.currentUser) await auth.signInAnonymously(); return auth.currentUser; }
N.grupo = async function (codigo) {
  const c = String(codigo || '').trim().toUpperCase(); if (!c || c.includes('/')) return null;
  try { await anonimoListo(); const r = await db.doc('grupos/' + c).get(); return r.exists ? lee(r.data().datos) : null; }
  catch (e) { return { error: errorTxt(e) }; }
};
N.anonimo = async function (g, apodo, claveVuelta) {
  const user = await anonimoListo();
  let vuelta = null;
  for (let i = 0; i < 6 && !vuelta; i++) { const v = claveVuelta(); const r = await db.doc('anon/' + v).get(); if (!r.exists) vuelta = v; }
  if (!vuelta) throw new Error('sin clave');
  const id = 'anon-' + Math.random().toString(36).slice(2, 10);
  const us = { u: id, anon: true, apodo: apodo || 'Anónimo', nombre: apodo || 'Anónimo', codigo: g.codigo, curso: g.curso, vuelta, perfiles: [], alta: Date.now(), ultimo: Date.now() };
  const datos = { datos: json({ usuario: us, progreso: {} }) };
  await db.doc('anon/' + vuelta).set(datos);
  ctx = { u: id, uid: user.uid, anon: true, vuelta };
  memoria = vacia(); memoria.usuarios[id] = us; memoria.progreso[id] = {}; snap = new Map([['anon/' + vuelta, json(datos)]]);
  try { localStorage.setItem('aulaneo-vuelta', vuelta); localStorage.setItem('aulaneo-sesion', id); } catch (e) {}
  return us;
};
N.porVuelta = async function (v) {
  const x = String(v || '').trim().toUpperCase(); if (!x || x.includes('/')) return null;
  try {
    const user = await anonimoListo(); ctx = { uid: user.uid, anon: true, vuelta: x }; await cargar();
    const us = memoria.usuarios[ctx.u]; us.ultimo = Date.now(); N.guardar();
    try { localStorage.setItem('aulaneo-vuelta', x); localStorage.setItem('aulaneo-sesion', us.u); } catch (e) {}
    return us;
  } catch (e) { ctx = null; memoria = vacia(); return null; }
};

/* ---------- cuentas que crea el equipo (sin cerrar la sesión de quien las crea) ---------- */
let app2 = null;
const auth2 = () => { app2 = app2 || fb.initializeApp(window.FIREBASE_CONFIG, 'altas'); return app2.auth(); };
N.crear = async function (us) {
  const a2 = auth2(); let base = us.u, n = 2, cred = null;
  while (!cred) {
    try { cred = await a2.createUserWithEmailAndPassword(correoDe(us.u), us.pass); }
    catch (e) { if (e.code === 'auth/email-already-in-use' && n < 30) { us.u = base + n++; continue; } throw e; }
  }
  us.uid = cred.user.uid; await a2.signOut();
  if (us.equipo || us.gestion) await db.doc('roles/' + us.uid).set({ u: us.u, equipo: true, gestion: !!us.gestion });
  memoria.usuarios[us.u] = us; await volcar();
  return us;
};
N.nuevaPass = async function (us, nueva) {
  const a2 = auth2();
  await a2.signInWithEmailAndPassword(correoDe(us.u), us.pass);
  await a2.currentUser.updatePassword(nueva); await a2.signOut();
  us.pass = nueva; await volcar();
};
N.baja = async function (us) {
  if (us.anon) {
    await db.doc('anon/' + us.vuelta).delete();
  } else {
    if (us.pass) { try { const a2 = auth2(); await a2.signInWithEmailAndPassword(correoDe(us.u), us.pass); await a2.currentUser.delete(); await a2.signOut(); } catch (e) { console.warn('No se pudo borrar la cuenta de acceso', e); } }
    const b = db.batch();
    ['usuarios', 'claves', 'progreso'].forEach(c => b.delete(db.doc(`${c}/${us.u}`)));
    if (us.uid && (us.equipo || us.gestion)) b.delete(db.doc('roles/' + us.uid));
    await b.commit();
    ['usuarios', 'claves', 'progreso'].forEach(c => snap.delete(`${c}/${us.u}`));
  }
  delete memoria.usuarios[us.u]; delete memoria.progreso[us.u];
};

/* ---------- primera cuenta de la directiva (solo se puede hacer una vez) ---------- */
N.hayArranque = async function () { try { return (await db.doc('ajustes/arranque').get()).exists; } catch (e) { return true; } };
N.arrancar = async function (d) {
  const u = d.u; const cred = await auth.createUserWithEmailAndPassword(correoDe(u), d.pass);
  const uid = cred.user.uid; const b = db.batch();
  b.set(db.doc('roles/' + uid), { u, equipo: true, gestion: true });
  b.set(db.doc('ajustes/arranque'), { uid, fecha: Date.now() });
  await b.commit();
  await db.doc('usuarios/' + u).set({ uid, datos: json({ u, nombre: d.nombre, apellidos: d.apellidos, perfiles: [], alta: Date.now() }) });
  await prepararNombrado(u);
  return memoria.usuarios[u];
};

/* ---------- archivos (Storage) ---------- */
const cache = new Map();
const tipoDe = b => b[0] === 0x25 && b[1] === 0x50 ? 'application/pdf' : b[0] === 0xFF && b[1] === 0xD8 ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 ? 'image/png' : 'application/octet-stream';
function rutaArchivo(id) {
  if (ctx && ctx.firma) {
    const f = ctx.firma; const d = f.docId;
    if (id === d) return `firmas/${f.token}/base.pdf`;
    if (id === d + '-relleno') return `firmas/${f.token}/relleno.pdf`;
    if (id === d + '-firmada') return `firmas/${f.token}/firmada.pdf`;
    return null;
  }
  return 'gestion/' + id;
}
async function subir(ruta, bytes) { await st.ref(ruta).put(bytes, { contentType: tipoDe(bytes) }); }
async function bajar(ruta) {
  try { const url = await st.ref(ruta).getDownloadURL(); const r = await fetch(url); if (!r.ok) return null; return new Uint8Array(await r.arrayBuffer()); }
  catch (e) { if (e && e.code === 'storage/object-not-found') return null; throw e; }
}
N.archivos = {
  async poner(id, bytes) {
    cache.set(id, bytes); const ruta = rutaArchivo(id); if (!ruta) return;
    try {
      await subir(ruta, bytes);
      /* la copia firmada también va a la carpeta del enlace, para que la persona descargue la versión final */
      if (!ctx.firma && /-firmada$/.test(id) && memoria.gestion) {
        const d = memoria.gestion.docs.find(x => x.id === id.replace(/-firmada$/, ''));
        if (d && d.publicado) await subir(`firmas/${d.publicado}/firmada.pdf`, bytes).catch(() => {});
      }
    } catch (e) { cache.delete(id); aviso('No se ha podido subir el archivo. ' + errorTxt(e), true); throw e; }
  },
  async coger(id) {
    if (cache.has(id)) return cache.get(id);
    const ruta = rutaArchivo(id); if (!ruta) return null;
    const b = await bajar(ruta).catch(() => null); if (b) cache.set(id, b); return b;
  },
  async vaciar() { cache.clear(); }
};
N.urlArchivo = id => st.ref('gestion/' + id).getDownloadURL();

/* ---------- enlaces de firma: lo que ve la persona que firma (sin cuenta) ---------- */
/* firmas/{token}: info (documento, persona y datos de NEO, en JSON) y lo que puede cambiar la persona:
   estado, visto, firmado, firmasCert, rellenado. Los PDF van en Storage, en firmas/{token}/. */
const nombreP = p => p ? `${p.nombre} ${p.apellidos}` : '';
function infoFirma(d, g) {
  const p = g.personal.find(x => x.id === d.persona) || {};
  const otros = g.docs.filter(x => x !== d && x.persona === d.persona && x.publicado && x.estado !== 'firmado' && x.estado !== 'firma-neo')
    .map(x => ({ token: x.publicado, tipo: x.tipo, titulo: x.titulo || '', periodo: x.periodo || '' }));
  const doc = {}; ['id', 'tipo', 'titulo', 'periodo', 'modo', 'rellenable', 'firmasNEO', 'subido', 'pedido', 'plantilla'].forEach(k => { if (d[k] != null) doc[k] = d[k]; });
  doc.persona = p.id; doc.token = d.token;
  return json({ doc, persona: { id: p.id, nombre: p.nombre, apellidos: p.apellidos, dni: p.dni, email: p.email, tel: p.tel }, config: { firmante: g.config.firmante, cargo: g.config.cargo }, otros });
}
async function publicar(d, g) {
  if (d.publicado === d.token) { await db.doc('firmas/' + d.token).set({ info: infoFirma(d, g), pedido: d.pedido || Date.now() }, { merge: true }); return; }
  const bytes = await N.archivos.coger(d.id); if (!bytes) throw new Error('No se encuentra el PDF de ' + d.id);
  await subir(`firmas/${d.token}/base.pdf`, bytes);
  await db.doc('firmas/' + d.token).set({ info: infoFirma(d, g), estado: 'firma', visto: null, firmado: null, firmasCert: null, rellenado: false, pedido: d.pedido || Date.now(), creado: Date.now() });
  d.publicado = d.token;
  /* los otros enlaces de la misma persona también muestran este documento pendiente */
  for (const x of g.docs) if (x !== d && x.persona === d.persona && x.publicado && x.estado !== 'firmado') await db.doc('firmas/' + x.publicado).set({ info: infoFirma(x, g) }, { merge: true }).catch(() => {});
}
N.abrirFirma = async function (token) {
  const t = String(token || ''); if (!/^[a-z0-9-]{8,64}$/i.test(t)) return false;
  if (!auth.currentUser) await auth.signInAnonymously();
  const r = await db.doc('firmas/' + t).get(); if (!r.exists) return false;
  const f = r.data(); const info = lee(f.info) || {};
  const d = Object.assign({}, info.doc, { id: info.doc.id, token: t, estado: f.estado, visto: f.visto, firmado: f.firmado, firmasCert: f.firmasCert, rellenado: !!f.rellenado });
  const otros = (info.otros || []).map((x, i) => ({ id: 'otro' + i, tipo: x.tipo, titulo: x.titulo, periodo: x.periodo, persona: info.persona.id, token: x.token, estado: 'firma' }));
  const g = gestionVacia(); Object.assign(g.config, info.config || {}); g.personal = [info.persona]; g.docs = [d].concat(otros);
  ctx = { firma: { token: t, docId: d.id, ultimo: json(propias(d)) }, uid: auth.currentUser.uid };
  memoria = vacia(); memoria.gestion = g; cache.clear();
  return true;
};
const propias = d => ({ estado: d.estado, visto: d.visto || null, firmado: d.firmado || null, firmasCert: d.firmasCert || null, rellenado: !!d.rellenado });
N.guardarFirma = async function () {
  if (!ctx || !ctx.firma || !memoria.gestion) return;
  const d = memoria.gestion.docs.find(x => x.id === ctx.firma.docId); if (!d) return;
  const p = propias(d); const s = json(p); if (s === ctx.firma.ultimo) return;
  try { await db.doc('firmas/' + ctx.firma.token).update(p); ctx.firma.ultimo = s; }
  catch (e) { console.error(e); aviso('No se ha podido avisar a NEO. ' + errorTxt(e), true); }
};
N.enFirma = () => !!(ctx && ctx.firma);

/* ---------- tareas de la directiva después de guardar: publicar enlaces y mandar correos ---------- */
let enTareas = false;
async function tareasGestion() {
  if (enTareas || !memoria || !memoria.gestion) return; enTareas = true; let cambio = false;
  const g = memoria.gestion;
  try {
    for (const c of g.correos.filter(c => !c.real && !c.ejemplo).reverse()) {
      const d = g.docs.find(x => x.id === c.doc); const p = d && g.personal.find(x => x.id === d.persona);
      try {
        if (!d || !p) { c.real = 'sin-datos'; cambio = true; continue; }
        if (c.enlace) { if (!d.token) { c.real = 'sin-enlace'; cambio = true; continue; } await publicar(d, g); }
        await db.collection('mail').add(await mensaje(c, d, p));
        c.real = Date.now(); cambio = true;
      } catch (e) { console.error('Correo sin enviar', e); c.real = 'error'; c.fallo = errorTxt(e); cambio = true; aviso(`No se ha podido enviar el correo a ${c.para}. ` + errorTxt(e), true); }
    }
    /* documentos con enlace cuyo contenido para la persona ha cambiado (p. ej. se ha recordado) */
    for (const d of g.docs) if (d.publicado && d.publicado === d.token && (d.estado === 'firma' || d.estado === 'visto') && d.pedido && d.pedidoPublicado !== d.pedido) { await publicar(d, g).catch(() => {}); d.pedidoPublicado = d.pedido; cambio = true; }
  } finally { enTareas = false; }
  if (cambio) N.guardar();
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function plantillaCorreo(titulo, parrafos, boton) {
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#0B2E32">
  <div style="background:#45C8D2;padding:22px 24px;border-radius:14px 14px 0 0"><b style="font-size:13px;letter-spacing:.08em;color:#0B2E32">ASOCIACIÓN NEO</b>
  <h1 style="margin:6px 0 0;font-size:22px;color:#fff">${esc(titulo)}</h1></div>
  <div style="background:#fff;border:1px solid #D7EEF0;border-top:0;padding:22px 24px;border-radius:0 0 14px 14px;line-height:1.55;font-size:15px">
  ${parrafos.map(p => `<p style="margin:0 0 14px">${p}</p>`).join('')}
  ${boton ? `<p style="margin:22px 0"><a href="${esc(boton[1])}" style="background:#0B2E32;color:#fff;text-decoration:none;padding:13px 22px;border-radius:999px;font-weight:bold;display:inline-block">${esc(boton[0])}</a></p><p style="font-size:12px;color:#5A7377;margin:0 0 14px">Si el botón no funciona, copia este enlace en el navegador:<br>${esc(boton[1])}</p>` : ''}
  <p style="margin:18px 0 0;font-size:13px;color:#5A7377">Asociación NEO (Infancia, Educación y Ocio) · info@neoasociacion.org</p></div></div>`;
}
async function mensaje(c, d, p) {
  const titulo = window.GESTION ? window.GESTION.tituloDoc(d) : (d.titulo || 'Documento');
  if (c.enlace) {
    const url = location.origin + location.pathname + '#/firmar/' + d.token;
    const quien = d.tipo === 'contrato' || d.tipo === 'anexofirma' ? 'NEO ya lo ha firmado con su certificado digital. Ahora te toca a ti.' : d.tipo === 'nomina' ? 'Revísala y fírmala con tu certificado digital como recibí. También puedes descargarla desde el mismo enlace.' : 'Por favor, léelo y fírmalo con tu certificado digital.';
    const html = plantillaCorreo('Documento para firmar', [`Hola, ${esc(p.nombre)}:`, `Te enviamos <b>${esc(titulo)}</b>. ${quien}`,
      'Ábrelo en un <b>ordenador con AutoFirma</b> (gratis en firmaelectronica.gob.es) y pulsa «Firmar con mi certificado digital». El documento nos llega firmado automáticamente, no tienes que reenviar nada.'], ['Abrir y firmar', url]);
    return { to: [c.para], message: { subject: c.asunto, html, text: `Hola, ${p.nombre}. Te enviamos ${titulo} para firmar con tu certificado digital: ${url}` } };
  }
  const firmada = /\(firmado\)/.test(c.adjunto || '');
  const url = await N.urlArchivo(firmada ? d.id + '-firmada' : d.id);
  const ext = d.mime === 'image/jpeg' ? '.jpg' : d.mime === 'image/png' ? '.png' : '.pdf';
  const html = plantillaCorreo(titulo, [`Hola, ${esc(p.nombre)}:`, `Te enviamos <b>${esc(titulo)}</b>. Lo tienes adjunto en este correo.`, 'Cualquier duda, responde a este correo.']);
  return { to: [c.para], message: { subject: c.asunto, html, text: `Hola, ${p.nombre}. Te enviamos ${titulo}. Lo tienes adjunto.`, attachments: [{ filename: (c.adjunto || titulo).replace(/\.pdf$/, '') + ext, path: url }] } };
}
N.leerFirma = async token => { const r = await db.doc('firmas/' + token).get(); return r.exists ? r.data() : null; };
N.bajarFirma = (token, nombre) => bajar(`firmas/${token}/${nombre}`);

/* ---------- al abrir la app: recuperar la sesión ---------- */
N.iniciar = function () {
  return new Promise(ok => {
    const fin = auth.onAuthStateChanged(async user => {
      fin();
      memoria = vacia();
      const hash = location.hash || '';
      try {
        if (/^#\/firmar\//.test(hash)) { const t = hash.split('/')[2]; ctx = null; if (!(await N.abrirFirma(decodeURIComponent(t || '')))) ctx = { firma: null }; return ok({ firma: true }); }
        if (!user) return ok(null);
        if (user.isAnonymous) {
          let v = null; try { v = localStorage.getItem('aulaneo-vuelta'); } catch (e) {}
          if (!v) return ok(null);
          ctx = { uid: user.uid, anon: true, vuelta: v }; await cargar(); return ok({ u: ctx.u });
        }
        const u = (user.email || '').split('@')[0]; await prepararNombrado(u);
        const yo = memoria.usuarios[u]; yo.ultimo = Date.now(); N.guardar();
        return ok({ u });
      } catch (e) {
        console.error('No se pudo cargar la sesión', e); ctx = null; memoria = vacia();
        if (e && /network|unavailable/.test(e.code || '')) return ok({ error: errorTxt(e) });
        try { await auth.signOut(); } catch (x) {}
        return ok(null);
      }
    });
  });
};
})();
