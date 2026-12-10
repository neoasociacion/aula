/* Aula NEO · vídeos e ilustraciones de los cursos (dic 2026).
   Vídeos: fuentes públicas comprobadas (INCIBE/IS4K, AEPD, PantallasAmigas, Madrid Salud, #YoDesactivo, TED).
   Ilustraciones: propias, en contenido/ilustraciones.js. */
(function () {
const img = (ilus, pie) => ({ t: 'imagen', ilus: ilus, pie: pie });
const vid = (yt, titulo, fuente, nota) => ({ t: 'video', yt: yt, titulo: titulo, fuente: fuente, nota: nota });

/* El hueco de vídeo del círculo del acoso pasa a ser una ilustración */
const acoso = window.CURSOS.find(c => c.id === 'acoso');
if (acoso) {
  const m = acoso.modulos.find(x => x.id === 'circulo');
  const i = m ? m.bloques.findIndex(b => b.t === 'video') : -1;
  if (i >= 0) m.bloques[i] = img('circulo-acoso', 'Quienes miran también forman parte del acoso: pueden hacerlo más grande o pararlo.');
}

/* ---------- Alumnado ---------- */
AMPLIAR('acoso', { inicio: { ciber: [vid('SEC_dOWFN5M', 'Qué es el ciberacoso y cómo prevenirlo', 'PantallasAmigas')] } });
AMPLIAR('dinero', { inicio: { trampa: [img('casa-gana'), vid('n7zHVowZqnA', '¿Por qué los juegos de azar son adictivos?', 'Programa La Contrapartida · Madrid Salud')] } });
AMPLIAR('redes', { inicio: { algoritmo: [img('burbuja')], huella: [vid('2PnYNAO_9CI', 'Tu identidad digital depende de ti', 'Internet Segura for Kids (INCIBE)')] } });
AMPLIAR('real-ia', { inicio: { bulos: [vid('SRFHgUX2sF0', 'Aprende a reconocer fake news', 'Internet Segura for Kids (INCIBE)')], comprobar: [img('para-busca-decide')] } });
AMPLIAR('contrasena', { inicio: { mitos: [img('amor-control')], digital: [vid('ub9rWnmiq_g', '10 formas de violencia de género digital', 'PantallasAmigas')] } });
AMPLIAR('fotos', { inicio: { difusion: [img('paras-pasas'), vid('3fzmw5shq9E', 'Fue acosado en el instituto porque su foto se hizo viral', 'Agencia Española de Protección de Datos')] } });
AMPLIAR('odio', { inicio: { responder: [vid('SkcKEsqgjHc', '#YoDesactivo: frena el discurso de odio en redes', 'Campaña #YoDesactivo')], yo: [img('sin-publico')] } });
AMPLIAR('filtro', { inicio: { escaparate: [img('filtro')] } });
AMPLIAR('chicos', { inicio: { frases: [img('mochila')] } });
AMPLIAR('no-estoy-bien', { inicio: { normal: [img('semaforo')] } });
AMPLIAR('mediacion', { inicio: { mediar: [img('mediacion')] } });

/* ---------- Profesionales ---------- */
AMPLIAR('ocio-educativo', { inicio: { bienestar: [img('casa-ocio')] } });
AMPLIAR('participacion', { inicio: { escalera: [img('escalera', 'Inspirada en la escalera de la participación de Roger Hart.')] } });
AMPLIAR('grupos', { inicio: { mirar: [img('fases-grupo')] } });
AMPLIAR('inclusion', { inicio: { step: [img('palancas')] } });
AMPLIAR('cuidar', { inicio: { desgaste: [img('bateria')] } });
AMPLIAR('ia-ayudante', { inicio: { 'que-es': [img('ia-propone')] } });
AMPLIAR('detras', { inicio: {
  adversidad: [vid('95ovIJ3dsNk', 'Cómo afecta el trauma infantil a la salud a lo largo de la vida', 'TED · Nadine Burke Harris', 'Está en inglés: activa los subtítulos en español en el icono de ajustes del vídeo.')],
  alarma: [img('ventana')]
} });

/* ---------- Familias ---------- */
AMPLIAR('pantallas', { inicio: { acuerdos: [img('casa-pantallas'), vid('0IQ885nS4-s', 'Hablando de Internet en familia', 'Internet Segura for Kids (INCIBE)')] } });
AMPLIAR('emociones', { inicio: { momento: [img('calmar-hablar')] } });
AMPLIAR('cole', { inicio: { quien: [img('quien-cole')] } });
})();
