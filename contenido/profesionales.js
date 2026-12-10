/* Aula NEO · cursos de profesionales (segunda tanda). Mismo formato que cursos.js. */
(function () {
window.CURSOS.push(

/* ---------- Cuidar a quien cuida ---------- */
{ id: 'cuidar', perfil: 'profesional', horas: 5, color: '#CDE07A',
  titulo: 'Cuidar a quien cuida',
  descripcion: 'Desgaste, límites y autocuidado para monitores, educadores y voluntariado.',
  modulos: [
    { id: 'desgaste', titulo: 'Cuando el trabajo pesa', resumen: 'Señales de desgaste · Juego', bloques: [
      { t: 'texto', html: '<p>Trabajar con infancia y familias en situaciones difíciles es muy gratificante, pero también desgasta. El <b>desgaste profesional</b> suele aparecer poco a poco y se nota en tres cosas: <b>agotamiento emocional</b> (no puedo más), <b>distancia o cinismo</b> con las personas que acompañamos (me da igual, total…) y la sensación de que <b>lo que hago no sirve</b>.</p><p>También existe la <b>fatiga por compasión</b>: el cansancio de cargar con el sufrimiento de otras personas.</p>' },
      { t: 'clasificar', titulo: '¿Cansancio normal o señal de alarma?', opciones: ['Cansancio normal', 'Señal de alarma'], casos: [
        { t: 'Llegar cansada a casa después de una tarde intensa de actividades.', ok: 0, ex: 'Es el cansancio de un trabajo exigente. Se recupera descansando.' },
        { t: 'Pensar en los chavales durante toda la noche y no poder desconectar casi nunca.', ok: 1, ex: 'Cuando no hay forma de desconectar, es una señal de que algo hay que cambiar.' },
        { t: 'Sentir que ya te da igual lo que les pase a los niños del grupo.', ok: 1, ex: 'Esa distancia suele ser una forma de protegerse del agotamiento. Merece atención.' },
        { t: 'Tener un mal día después de un conflicto fuerte con una familia.', ok: 0, ex: 'Es normal. Hablarlo con el equipo ayuda a que no se quede dentro.' }
      ] },
      { t: 'reflexion', pregunta: '¿Qué señales notas tú cuando empiezas a estar desgastada o desgastado?' }
    ] },
    { id: 'limites', titulo: 'Límites que cuidan', resumen: 'Decir que no · Caso', bloques: [
      { t: 'texto', html: '<p>Poner límites no es querer menos a quienes acompañamos: es la forma de poder seguir haciéndolo bien. Límites de <b>horario</b> (el móvil del trabajo no se mira a las 23 h), de <b>rol</b> (no somos su terapeuta ni su familia) y de <b>responsabilidad</b> (no todo depende de mí).</p>' },
      { t: 'decision', situacion: 'Una madre del grupo te escribe al WhatsApp personal a las once de la noche para contarte un problema que no es urgente.', opciones: [
        { t: 'Le respondo ya y estamos hablando una hora', tono: 'mal', fbt: 'Hoy ayudas, mañana te quemas', fb: 'Si siempre contestas a cualquier hora, se convierte en lo esperado. Y tú no descansas.' },
        { t: 'Le contesto al día siguiente en horario y le explico cuándo puede escribirme', tono: 'bien', fbt: 'Límite claro y amable', fb: 'Atiendes el problema y cuidas tu descanso. Si fuera urgente, hay otros recursos para eso.' },
        { t: 'No le contesto nunca', tono: 'medio', fbt: 'Te cuidas, pero…', fb: 'Ella se queda sin respuesta. Mejor contestar en horario y explicar el límite.' }
      ] },
      { t: 'clave', txt: 'No todo depende de mí: trabajo en equipo', color: '#A9CB3F' }
    ] },
    { id: 'equipo', titulo: 'El equipo como red', resumen: 'Cuidado colectivo', bloques: [
      { t: 'tarjetas', titulo: 'Lo que cuida en un equipo', items: [
        { t: 'Hablar de los casos', d: 'Un espacio para soltar lo que pesa, no solo para organizar.' },
        { t: 'Repartir lo difícil', d: 'Que los casos más duros no recaigan siempre en la misma persona.' },
        { t: 'Reconocer', d: 'Decirnos lo que hacemos bien.' },
        { t: 'Supervisión', d: 'Alguien de fuera que ayude a mirar con perspectiva.' }
      ] },
      { t: 'campos', titulo: 'Tu equipo', campos: [
        { l: 'Algo que ya hacéis que os cuida', ph: '' },
        { l: 'Algo que podríais empezar a hacer', ph: 'Ej.: 10 minutos al final de cada semana para hablar de cómo estamos' }
      ] }
    ] },
    { id: 'plan', titulo: 'Mi plan de autocuidado', resumen: 'Tarea final · Cuestionario', bloques: [
      { t: 'texto', html: '<p>El autocuidado no es un lujo ni un baño de espuma: son <b>hábitos pequeños y realistas</b> que te sostienen. Mejor uno que cumplas que diez que se queden en el papel.</p>' },
      { t: 'tarea', titulo: 'Mi plan', campos: [
        { l: 'Una señal que me avisa de que estoy al límite', ph: '' },
        { l: 'Un límite que voy a poner (horario, rol, responsabilidad)', ph: '', largo: true },
        { l: 'Algo pequeño que haré cada semana para mí', ph: '' },
        { l: 'A quién pediré ayuda si lo necesito', ph: '' }
      ] },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: '¿Cuál de estas es una señal de desgaste?', op: ['Cansarse después de una tarde intensa', 'Sentir que ya te da igual lo que les pase', 'Tener un mal día puntual'], ok: 1 },
        { q: 'Poner límites con las familias…', op: ['Es querer menos', 'Permite seguir acompañando bien', 'No es profesional'], ok: 1 },
        { q: 'El autocuidado funciona mejor si es…', op: ['Ambicioso', 'Pequeño y realista', 'Solo en vacaciones'], ok: 1 }
      ] }
    ] }
  ] },

/* ---------- La IA como ayudante ---------- */
{ id: 'ia-ayudante', perfil: 'profesional', horas: 5, color: '#45C8D2',
  titulo: 'La IA como ayudante',
  descripcion: 'Usar la inteligencia artificial para preparar actividades, adaptar materiales y crear juegos, con cabeza.',
  modulos: [
    { id: 'que-es', titulo: 'Qué es (y qué no es) la IA', resumen: 'Lo básico · Juego', bloques: [
      { t: 'texto', html: '<p>Las herramientas de IA que escriben textos o crean imágenes aprenden de enormes cantidades de ejemplos y generan respuestas que «suenan bien». Son muy útiles como <b>ayudante</b>, pero <b>no saben si lo que dicen es verdad</b>: a veces se inventan datos con total seguridad.</p><p>Por eso la regla de oro es sencilla: la IA propone, <b>tú revisas y decides</b>.</p>' },
      { t: 'clasificar', titulo: '¿Buen uso?', opciones: ['Buen uso', 'Cuidado'], casos: [
        { t: 'Pedirle diez ideas de juegos cooperativos para 15 niños de 8 años en un patio.', ok: 0, ex: 'Perfecto para arrancar. Luego eliges y adaptas.' },
        { t: 'Copiar en la IA el informe de un niño con su nombre y su situación familiar.', ok: 1, ex: 'Nunca metas datos personales de menores ni de familias. Si lo necesitas, quita nombres y detalles.' },
        { t: 'Pedirle que adapte un texto a lectura fácil para una familia que lee con dificultad.', ok: 0, ex: 'Muy útil. Revisa que no haya cambiado el sentido.' },
        { t: 'Usar sus datos sobre una ayuda pública sin comprobarlos en la web oficial.', ok: 1, ex: 'Puede inventarse plazos o requisitos. Comprueba siempre en la fuente oficial.' }
      ] },
      { t: 'clave', txt: 'La IA propone, tú revisas y decides', color: '#F2B840' }
    ] },
    { id: 'pedir', titulo: 'Cómo pedirle las cosas', resumen: 'Las cuatro piezas', bloques: [
      { t: 'texto', html: '<p>Cuanto mejor le explicas lo que necesitas, mejor responde. Una buena petición tiene cuatro piezas:</p>' },
      { t: 'tarjetas', titulo: 'Las cuatro piezas', items: [
        { n: '1', t: 'Quién eres', d: '«Soy monitora de ocio con un grupo de…»' },
        { n: '2', t: 'Qué quieres', d: '«Necesito una dinámica para…»' },
        { n: '3', t: 'Contexto', d: 'Edades, número, espacio, tiempo, materiales.' },
        { n: '4', t: 'Formato', d: '«En una lista de pasos», «en una tabla»…' }
      ] },
      { t: 'decision', titulo: '¿Qué petición funcionará mejor?', situacion: 'Necesitas una actividad para el primer día con un grupo nuevo.', opciones: [
        { t: '«Dame una dinámica.»', tono: 'mal', fbt: 'Demasiado general', fb: 'Te dará algo genérico que probablemente no encaje con tu grupo.' },
        { t: '«Soy monitor de un grupo de 12 chavales de 12-14 años que no se conocen. Quiero una dinámica de presentación de 20 minutos, sin material, en una sala pequeña. Dámela en pasos.»', tono: 'bien', fbt: 'Así sí', fb: 'Con quién eres, qué quieres, contexto y formato, la respuesta será mucho más útil.' }
      ] },
      { t: 'campos', titulo: 'Escribe tu petición', txt: 'Para algo que necesites esta semana.', campos: [
        { l: 'Mi petición a la IA', ph: 'Soy… Necesito… El grupo es… Dámelo en…', largo: true }
      ] }
    ] },
    { id: 'usos', titulo: 'Usos que ahorran tiempo', resumen: 'Ideas · Límites', bloques: [
      { t: 'tarjetas', titulo: 'Para qué te puede servir', items: [
        { t: 'Ideas', d: 'Juegos, dinámicas, temas para talleres.' },
        { t: 'Adaptar', d: 'Lectura fácil, otros idiomas, otras edades.' },
        { t: 'Preguntas', d: 'Cuestionarios y juegos tipo concurso.' },
        { t: 'Textos', d: 'Carteles, avisos a familias, borradores.' }
      ] },
      { t: 'texto', titulo: 'Y lo que conviene cuidar', html: '<ul><li><b>Datos personales:</b> nunca nombres, fotos ni situaciones de menores o familias.</li><li><b>Imágenes:</b> no uses la IA para crear fotos de personas reales del grupo.</li><li><b>Sesgos:</b> la IA puede repetir estereotipos. Revisa a quién representa y cómo.</li><li><b>Tu criterio:</b> conoces a tu grupo; la IA no.</li></ul>' },
      { t: 'test', titulo: 'Comprueba', preguntas: [
        { q: '¿Qué NO deberías meter en una herramienta de IA?', op: ['La edad aproximada del grupo', 'El nombre y la situación familiar de un niño', 'El tiempo que dura la actividad'], ok: 1 },
        { q: 'Si la IA te da un plazo para pedir una ayuda…', op: ['Lo das por bueno', 'Lo compruebas en la web oficial', 'Lo publicas en el grupo de familias'], ok: 1 }
      ] }
    ] },
    { id: 'final', titulo: 'Trabajo final: tu actividad con IA', resumen: 'Tarea final', bloques: [
      { t: 'tarea', titulo: 'Prepara una actividad con ayuda de la IA', txt: 'Usa cualquier herramienta de IA y cuéntanos el proceso.', campos: [
        { l: 'Qué le pediste (tu petición)', ph: '', largo: true },
        { l: 'Qué te propuso (resumen)', ph: '', largo: true },
        { l: 'Qué cambiaste tú y por qué', ph: 'Lo que no encajaba con tu grupo', largo: true }
      ] },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'La IA que genera textos…', op: ['Siempre dice la verdad', 'Puede inventarse datos con seguridad', 'Conoce a tu grupo'], ok: 1 },
        { q: 'Una buena petición incluye…', op: ['Solo la tarea', 'Quién eres, qué quieres, contexto y formato', 'Muchas palabras técnicas'], ok: 1 },
        { q: 'La última palabra sobre una actividad la tiene…', op: ['La IA', 'Quien conoce al grupo', 'Internet'], ok: 1 }
      ] }
    ] }
  ] },

/* ---------- Lo que hay detrás ---------- */
{ id: 'detras', perfil: 'profesional', horas: 5, color: '#F9C7D3',
  titulo: 'Lo que hay detrás',
  descripcion: 'Entender conductas difíciles desde el trauma y la adversidad infantil, y cómo acompañar desde el ocio.',
  modulos: [
    { id: 'adversidad', titulo: 'Infancias que pesan', resumen: 'Adversidad y estrés · Juego', bloques: [
      { t: 'texto', html: '<p>Muchos niños, niñas y adolescentes con los que trabajamos han vivido <b>experiencias adversas</b>: violencia en casa, abandono, pérdidas, consumo de un familiar, pobreza extrema, cambios constantes. Cuando el estrés es intenso y se repite sin un adulto que proteja, el cuerpo aprende a vivir <b>en alerta</b>.</p><p>Esa alerta explica muchas conductas que nos desconciertan. No las justifica, pero cambia la pregunta: de «¿qué le pasa a este niño?» a <b>«¿qué le ha pasado?»</b>.</p>' },
      { t: 'clave', txt: 'No es «¿qué le pasa?», sino «¿qué le ha pasado?»' },
      { t: 'clasificar', titulo: '¿Lectura útil?', instruccion: '¿Qué mirada ayuda más a acompañar?', opciones: ['Ayuda', 'No ayuda'], casos: [
        { t: '«Se pone agresivo cuando le levanto la voz: puede que haya aprendido que los gritos son peligro.»', ok: 0, ex: 'Leer la reacción como alarma te permite cambiar tu forma de intervenir.' },
        { t: '«Lo hace para fastidiarme.»', ok: 1, ex: 'Puede parecerlo, pero esa lectura nos lleva al pulso y casi nunca ayuda.' },
        { t: '«Se bloquea y no contesta: quizá se ha desconectado porque algo le ha superado.»', ok: 0, ex: 'Quedarse «congelado» también es una respuesta al estrés.' }
      ] }
    ] },
    { id: 'alarma', titulo: 'El cerebro en alarma', resumen: 'Luchar, huir, bloquearse', bloques: [
      { t: 'tarjetas', titulo: 'Tres respuestas automáticas', items: [
        { t: 'Luchar', d: 'Gritos, golpes, desafío.' },
        { t: 'Huir', d: 'Se va, se esconde, evita.' },
        { t: 'Bloquearse', d: 'Se queda en blanco, no responde, parece ausente.' }
      ] },
      { t: 'texto', html: '<p>Todas las personas tenemos una <b>ventana de tolerancia</b>: un margen en el que podemos sentir emociones y seguir pensando. Quien ha vivido mucha adversidad suele tener esa ventana más estrecha: con poco, se sale.</p><p>Fuera de la ventana no se puede razonar. Por eso primero hay que <b>regular</b> (calmar, dar seguridad) y después hablar.</p>' },
      { t: 'decision', situacion: 'Una niña de 9 años empieza a tirar sillas cuando le dices que se acaba el juego.', opciones: [
        { t: 'Le explico con detalle por qué el juego tenía que acabar', tono: 'mal', fbt: 'Ahora no puede escuchar', fb: 'Está fuera de su ventana. Las explicaciones, después.' },
        { t: 'Aparto al grupo, me pongo cerca, hablo poco y despacio, y espero a que baje', tono: 'bien', fbt: 'Primero regular', fb: 'Das seguridad sin presionar. Cuando se calme, podréis hablar y reparar.' },
        { t: 'Le digo que si sigue se queda sin la excursión', tono: 'medio', fbt: 'Puede subir la alarma', fb: 'Una amenaza en ese momento suele aumentar la reacción.' }
      ] }
    ] },
    { id: 'seguro', titulo: 'Crear un espacio seguro', resumen: 'Claves para el día a día', bloques: [
      { t: 'tarjetas', titulo: 'Lo que ayuda en el ocio', items: [
        { t: 'Previsible', d: 'Rutinas, avisar de los cambios, mismas caras.' },
        { t: 'Conexión', d: 'Un adulto que recibe, nombra y está.' },
        { t: 'Elección', d: 'Pequeñas decisiones devuelven control.' },
        { t: 'Calma adulta', d: 'Tu tono regula más que tus palabras.' }
      ] },
      { t: 'texto', html: '<p>No hace falta conocer la historia de cada niño para trabajar así: estas claves ayudan a todo el grupo. Y no estamos para hacer terapia, sino para ser <b>un lugar seguro</b>. Si sospechas que un menor está en peligro, sigue el protocolo de tu entidad y comunícalo.</p>' },
      { t: 'campos', titulo: 'Tu espacio', campos: [
        { l: 'Algo que ya hacéis que da seguridad al grupo', ph: '' },
        { l: 'Un cambio pequeño para hacerlo más previsible', ph: 'Ej.: un panel con lo que haremos cada tarde' }
      ] }
    ] },
    { id: 'final', titulo: 'Trabajo final: un caso', resumen: 'Tarea final · Cuestionario', bloques: [
      { t: 'tarea', titulo: 'Mira un caso con otros ojos', txt: 'Piensa en un niño, niña o adolescente de tu grupo (sin nombres ni datos que le identifiquen).', campos: [
        { l: 'La conducta que te cuesta', ph: '', largo: true },
        { l: '¿Qué le puede haber pasado o qué puede necesitar?', ph: '', largo: true },
        { l: 'Qué harás distinto antes, durante y después', ph: '', largo: true }
      ] },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Fuera de su ventana de tolerancia, un niño…', op: ['Aprende mejor', 'No puede razonar; primero hay que calmar', 'Está manipulando'], ok: 1 },
        { q: 'Quedarse en blanco y no responder puede ser…', op: ['Falta de respeto', 'Una respuesta de bloqueo ante el estrés', 'Aburrimiento siempre'], ok: 1 },
        { q: 'Para trabajar con enfoque de trauma hace falta…', op: ['Conocer la historia de cada niño', 'Crear un entorno previsible y seguro para todo el grupo', 'Ser terapeuta'], ok: 1 }
      ] }
    ] }
  ] }
);
})();
