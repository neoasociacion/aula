/* Aula NEO · herramienta para ampliar cursos sin tocar su archivo base.
   AMPLIAR('id-curso', {
     extra: { 'id-modulo': [bloques que se añaden al final de ese módulo] },
     inicio: { 'id-modulo': [bloques que se añaden tras el texto de entrada] },
     nuevos: [módulos que se añaden antes del último módulo (el reto o trabajo final)]
   }) */
window.AMPLIAR = function (id, cambios) {
  const c = (window.CURSOS || []).find(x => x.id === id);
  if (!c) { console.warn('AMPLIAR: no existe el curso', id); return; }
  Object.entries(cambios.extra || {}).forEach(([mid, bloques]) => {
    const m = c.modulos.find(x => x.id === mid);
    if (m) m.bloques.push(...bloques); else console.warn('AMPLIAR: no existe el módulo', id, mid);
  });
  Object.entries(cambios.inicio || {}).forEach(([mid, bloques]) => {
    /* tras el primer bloque de texto del módulo (o al principio si no hay) */
    const m = c.modulos.find(x => x.id === mid);
    if (!m) { console.warn('AMPLIAR: no existe el módulo', id, mid); return; }
    const pos = m.bloques[0] && m.bloques[0].t === 'texto' ? 1 : 0;
    m.bloques.splice(pos, 0, ...bloques);
  });
  if (cambios.nuevos && cambios.nuevos.length) c.modulos.splice(c.modulos.length - 1, 0, ...cambios.nuevos);
};
