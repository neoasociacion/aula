/* Aula NEO · cursos
   Cada curso: id, titulo, perfil (alumnado | familia | profesional), horas, descripcion, modulos.
   Cada módulo tiene bloques. Tipos de bloque:
     texto {titulo?, html} · clave {txt, color?} · video {titulo, yt?} · roles {titulo?, items:[{et,txt,color,oscuro?}]}
     tarjetas {titulo?, items:[{t,d,n?,color?}]} · recursos {titulo?, items:[{num,tel,d}]}
     clasificar {titulo, instruccion?, opciones:[a,b], casos:[{t, ok:0|1, ex}]}
     decision {titulo?, situacion, opciones:[{t, tono:'bien'|'medio'|'mal', fbt, fb}]}
     test {titulo?, preguntas:[{q, op:[...], ok, ex?}]}
     reflexion {pregunta} · campos {titulo, txt?, campos:[{l, ph?, largo?}]} · tarea (igual que campos, vale más puntos)
   Las actividades (clasificar, decision, test, reflexion, campos, tarea) hay que hacerlas para terminar el módulo. */
window.CURSOS = [

/* =====================================================================
   ALUMNADO · ¿Es broma o es acoso?
   ===================================================================== */
{
  id: 'acoso', perfil: 'alumnado', horas: 5, color: '#F9C7D3',
  titulo: '¿Es broma o es acoso?',
  descripcion: 'Aprende a distinguir una broma del acoso y qué puedes hacer tú cuando lo ves.',
  formato: { etiqueta: 'Charla 1 h + actividades 4 h', texto: 'Después de la charla en clase, haz aquí las actividades a tu ritmo.' },
  modulos: [
    { id: 'broma', titulo: '¿Broma o acoso?', resumen: 'Juego · 6 casos', bloques: [
      { t: 'texto', html: '<p>No todo lo que molesta es acoso, y no todo lo que hace gracia es una broma. Vamos a entrenar el ojo con casos reales.</p>' },
      { t: 'clasificar', titulo: 'Juego', instruccion: 'Lee cada caso y decide.', opciones: ['Es broma', 'Es acoso'], casos: [
        { t: 'Un amigo te pone un mote que no te gusta. Todos se ríen y lo repiten cada día.', ok: 1, ex: 'Se repite y te hace daño. Aunque «sea un amigo» y todos se rían, ya no es una broma.' },
        { t: 'Un compañero se ríe una vez de tu corte de pelo. Le dices que no te ha gustado y te pide perdón.', ok: 0, ex: 'Fue algo puntual y, cuando le dijiste que te molestaba, paró. Un mal momento no es acoso.' },
        { t: 'Te sacan del grupo de WhatsApp de clase y crean otro igual, pero sin ti.', ok: 1, ex: 'Excluir a alguien a propósito es acoso social, aunque no haya insultos.' },
        { t: 'En el recreo, un grupo siempre te ignora y dice a los demás que no se junten contigo.', ok: 1, ex: 'Se repite, hay intención de dejarte fuera y son varios contra una persona: hay desequilibrio.' },
        { t: 'Tu mejor amiga te enseña una foto graciosa tuya. Solo la habéis visto vosotras y os reís las dos.', ok: 0, ex: 'Os reís las dos, nadie más la ve y no hay intención de hacerte daño. Eso es una broma.' },
        { t: 'Alguien abre una cuenta falsa con tu nombre y tu foto para burlarse de ti.', ok: 1, ex: 'Suplantar a alguien para reírse de esa persona es ciberacoso, aunque pase una vez: queda y lo ve mucha gente.' }
      ] },
      { t: 'clave', txt: 'Repetición + intención de hacer daño + desequilibrio de poder' },
      { t: 'texto', titulo: 'Ponemos nombres', html: '<p>Hay acoso cuando se repite en el tiempo, hay intención de hacer daño y una persona tiene más poder que otra. Puede ser:</p><ul><li><b>Físico:</b> empujar, pegar.</li><li><b>Verbal:</b> insultos, motes.</li><li><b>Social:</b> ignorar, excluir («no te juntes con él»).</li><li><b>Psicológico:</b> hacer sentir mal, humillar.</li></ul>' }
    ] },
    { id: 'circulo', titulo: 'El círculo del acoso', resumen: 'Vídeo · Los papeles · Pregunta', bloques: [
      { t: 'video', titulo: 'Vídeo: los papeles en el acoso' },
      { t: 'roles', titulo: 'Los papeles', items: [
        { et: 'Víctima', txt: 'Recibe el daño. Le cuesta pedir ayuda.', color: '#F9C7D3' },
        { et: 'Agresor', txt: 'Hace daño y busca que otros lo vean.', color: '#0B2E32', oscuro: true },
        { et: 'Observadores', txt: 'Se ríen, miran y callan… o defienden y avisan.', color: '#F2B840' }
      ] },
      { t: 'decision', titulo: 'Reflexionemos', situacion: 'Si nadie se riera… ¿seguiría pasando?', opciones: [
        { t: 'Sí, seguiría igual', tono: 'medio', fbt: 'Piénsalo otra vez', fb: 'Quien acosa suele buscar público. Si nadie se ríe ni lo comparte, pierde mucha fuerza.' },
        { t: 'Seguramente no', tono: 'bien', fbt: '¡Eso es!', fb: 'Quien acosa busca público. Si nadie se ríe ni lo comparte, pierde su fuerza.' }
      ] },
      { t: 'clave', txt: 'El silencio es una forma de colaborar con la agresión', color: '#F2B840' }
    ] },
    { id: 'ciber', titulo: 'Ciberacoso', resumen: 'Lectura · ¿Qué harías tú?', bloques: [
      { t: 'tarjetas', titulo: '¿Qué cambia cuando pasa por el móvil?', items: [
        { t: 'Gran difusión', d: 'Lo puede ver mucha gente.' },
        { t: 'Sin descanso', d: 'Pasa las 24 horas, también en casa.' },
        { t: 'Anonimato', d: 'A veces no sabes quién es.' },
        { t: 'Permanencia', d: 'Fotos y mensajes se quedan guardados.' }
      ] },
      { t: 'texto', titulo: 'Ejemplos', html: '<ul><li>Insultos o amenazas por redes.</li><li>Crear grupos para reírse de alguien.</li><li>Compartir fotos o vídeos sin permiso.</li><li>Suplantar la identidad.</li><li>Dejar fuera a alguien a propósito.</li></ul>' },
      { t: 'decision', situacion: 'Al grupo de clase llega un vídeo de un compañero haciendo el ridículo. Todos ponen risas.', opciones: [
        { t: 'Lo reenvío, es gracioso', tono: 'mal', fbt: 'Así crece el acoso', fb: 'Al reenviarlo, tú también haces daño. No solo hace daño quien empieza: también quien comparte, reenvía o da like.' },
        { t: 'No hago nada', tono: 'medio', fbt: 'No compartir ya ayuda…', fb: 'Pero tu compañero sigue solo. Puedes ir un paso más allá: avisar a alguien de confianza o escribirle.' },
        { t: 'No lo comparto, le escribo y aviso a un adulto', tono: 'bien', fbt: '¡Cortas la cadena!', fb: 'No compartes, apoyas a tu compañero y avisas. Si nadie lo comparte, el vídeo deja de hacer daño.' }
      ] },
      { t: 'clave', txt: 'No solo hace daño quien empieza: también quien comparte, reenvía o da like' }
    ] },
    { id: 'ayuda', titulo: 'Pedir ayuda sin ser chivato', resumen: 'Mi mapa de confianza', bloques: [
      { t: 'clave', txt: 'Pedir ayuda es proteger a alguien (o a ti)', color: '#A9CB3F' },
      { t: 'texto', html: '<p><b>Ser valiente no es pegarse: es hacer algo cuando ves una injusticia.</b> Contarlo no te convierte en chivato. Un chivato busca meter en líos; tú buscas que alguien deje de sufrir.</p>' },
      { t: 'campos', titulo: 'Mi mapa de confianza', txt: '¿A quién se lo contarías? Escribe un nombre en cada sitio.', campos: [
        { l: 'En el centro', ph: 'Tutor/a, orientador/a, profe de confianza…' },
        { l: 'En casa', ph: 'Mi madre, mi abuelo…' },
        { l: 'Otra persona', ph: 'Monitor/a, entrenador/a…' }
      ] },
      { t: 'recursos', titulo: 'Teléfonos de ayuda', items: [
        { num: '116 111', tel: '116111', d: 'Ayuda a la infancia y la adolescencia' },
        { num: '900 018 018', tel: '900018018', d: 'Contra el acoso escolar · gratis, 24 h' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Reflexión · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: '¿Qué te gustaría que hicieran los demás si fueras tú quien lo sufre?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: '¿Qué tres cosas hacen que algo sea acoso?', op: ['Repetición, intención de hacer daño y desequilibrio', 'Que pase en el recreo y haya testigos', 'Que haya golpes o empujones'], ok: 0 },
        { q: 'Si das like a una publicación que humilla a alguien…', op: ['No tiene importancia, es solo un like', 'También estás participando', 'La culpa es solo de quien la subió'], ok: 1 },
        { q: 'Contarle a un adulto que están acosando a alguien es…', op: ['Ser chivato', 'Meterse donde no te llaman', 'Proteger a esa persona'], ok: 2 },
        { q: '¿Qué hace diferente al ciberacoso?', op: ['Que siempre es anónimo', 'Que se difunde mucho, no para y queda guardado', 'Que no hace tanto daño'], ok: 1 }
      ] }
    ] }
  ]
},

/* =====================================================================
   PROFESIONALES · Ocio educativo y bienestar social
   ===================================================================== */
{
  id: 'ocio-educativo', perfil: 'profesional', horas: 5, color: '#45C8D2',
  titulo: 'Ocio educativo y bienestar social',
  descripcion: 'El ocio como herramienta de acompañamiento, prevención y bienestar para la infancia y la juventud.',
  formato: { etiqueta: '4 sesiones + trabajo final', texto: 'Puede hacerse solo en el aula o acompañando las sesiones presenciales del ciclo.' },
  modulos: [
    { id: 'bienestar', titulo: 'Ocio educativo y bienestar infantil', resumen: 'Qué es y qué no es · Juego', bloques: [
      { t: 'texto', html: '<p>El ocio educativo no es «rellenar» el tiempo libre ni llevar la escuela a la tarde. Es un tiempo que niñas, niños y jóvenes <b>eligen y disfrutan</b>, en el que una persona adulta acompaña con una <b>intención educativa</b>: que se relacionen, participen, descubran y se sientan parte de algo.</p><p>Cuando está bien planteado, el ocio refuerza la autoestima, las habilidades sociales y el sentido de pertenencia. Por eso es también una herramienta de bienestar.</p>' },
      { t: 'tarjetas', titulo: 'Lo que lo hace educativo', items: [
        { t: 'Intención', d: 'Sabemos qué queremos que pase, más allá de que se entretengan.' },
        { t: 'Disfrute', d: 'Si no es divertido, deja de ser ocio.' },
        { t: 'Participación', d: 'Deciden, proponen y se implican.' },
        { t: 'Vínculo', d: 'Hay una persona adulta de referencia que acompaña.' }
      ] },
      { t: 'clasificar', titulo: '¿Es ocio educativo?', opciones: ['Sí', 'Todavía no'], casos: [
        { t: 'Poner una película para que el grupo esté tranquilo mientras se prepara la merienda.', ok: 1, ex: 'Puede ser un buen rato, pero no hay intención ni participación. Comentarla después, o que la elijan ellos, ya lo cambia.' },
        { t: 'Una gymkana en la que el grupo diseña algunas pruebas y al final comentan cómo se han sentido.', ok: 0, ex: 'Hay disfrute, participación y un momento para reflexionar. Es ocio educativo.' },
        { t: 'Una tarde de deberes con juegos de mesa al final como premio.', ok: 1, ex: 'Es refuerzo escolar con premio. El juego aquí es recompensa, no un espacio educativo en sí.' },
        { t: 'Un taller de cocina donde cada semana un equipo elige la receta y se reparte las tareas.', ok: 0, ex: 'Eligen, se organizan y cooperan. Es ocio con intención educativa.' },
        { t: 'Partido de fútbol libre en el que juegan siempre los mismos y el resto mira.', ok: 1, ex: 'Si una parte del grupo se queda fuera, falta acompañamiento. Con equipos mixtos y roles para todo el mundo, cambia.' }
      ] },
      { t: 'reflexion', pregunta: 'Piensa en una actividad que hagas con tu grupo. ¿Qué le falta (o qué tiene) para ser ocio educativo?' }
    ] },
    { id: 'claves', titulo: 'Claves para un ocio educativo en familia y comunidad', resumen: 'Barrio · Familias · Plan', bloques: [
      { t: 'texto', html: '<p>El ocio no pasa solo en la entidad. Pasa en casa, en la plaza, en la biblioteca, en el parque. Cuando ayudamos a las familias y al barrio a mirar su tiempo libre con otros ojos, el efecto se multiplica.</p><p>No hace falta dinero para un buen ocio. Hace falta <b>tiempo compartido</b>, algo de <b>planificación</b> y conocer los <b>recursos cercanos</b>.</p>' },
      { t: 'tarjetas', titulo: 'Claves para trasladarlo', items: [
        { t: 'Cercano', d: 'Recursos del barrio, gratuitos o de bajo coste.' },
        { t: 'Compartido', d: 'Adultos que juegan, no solo que vigilan.' },
        { t: 'Sencillo', d: 'Ideas que una familia pueda repetir sin ayuda.' },
        { t: 'Visible', d: 'Contarlo: agenda del barrio, grupos de familias.' }
      ] },
      { t: 'decision', situacion: 'Una madre te dice: «En casa no tenemos dinero para actividades, así que los fines de semana están con el móvil».', opciones: [
        { t: 'Le explico los riesgos de las pantallas', tono: 'mal', fbt: 'Puede sentirse juzgada', fb: 'Ya sabe que no es lo ideal. Si empezamos por ahí, es fácil que se cierre.' },
        { t: 'Le propongo dos o tres planes gratis del barrio y uno para hacer en casa', tono: 'bien', fbt: 'Le das salidas reales', fb: 'Partes de su realidad y le ofreces opciones concretas y posibles. Eso sí cambia el fin de semana.' },
        { t: 'Le digo que lo apunte a todas las actividades de la entidad', tono: 'medio', fbt: 'Ayuda, pero no del todo', fb: 'Está bien ofrecerlo, pero el objetivo es que la familia también tenga recursos propios para su tiempo juntos.' }
      ] },
      { t: 'campos', titulo: 'Tu mapa de ocio del barrio', txt: 'Anota recursos reales cerca de donde trabajas.', campos: [
        { l: 'Un espacio al aire libre', ph: 'Plaza, parque, playa…' },
        { l: 'Un recurso público', ph: 'Biblioteca, centro cultural, polideportivo…' },
        { l: 'Una actividad gratuita que se repita', ph: 'Cuentacuentos, cine de verano…' }
      ] }
    ] },
    { id: 'prevencion', titulo: 'Ocio, prevención y acompañamiento social', resumen: 'Factores de protección · Caso', bloques: [
      { t: 'texto', html: '<p>El ocio educativo no evita los problemas por sí solo, pero <b>refuerza factores de protección</b>: una persona adulta de confianza, un grupo de iguales positivo, sentirse parte de algo y tener habilidades para resolver conflictos.</p><p>Además, el tiempo libre es donde niñas, niños y jóvenes se muestran como son. Quien acompaña su ocio a menudo <b>detecta antes</b> que nadie cuando algo no va bien.</p>' },
      { t: 'tarjetas', titulo: 'Factores de protección', items: [
        { t: 'Adulto referente', d: 'Alguien que escucha y está.' },
        { t: 'Grupo positivo', d: 'Iguales con los que compartir algo sano.' },
        { t: 'Pertenencia', d: 'Un sitio donde se le espera.' },
        { t: 'Habilidades', d: 'Gestionar emociones y conflictos.' }
      ] },
      { t: 'decision', situacion: 'Un chico que viene todas las semanas deja de aparecer. Cuando vuelve, está más callado y se aparta del grupo.', opciones: [
        { t: 'Le dejo su espacio, ya hablará', tono: 'medio', fbt: 'Respetas, pero te quedas corto', fb: 'Respetar su ritmo está bien, pero conviene abrir una puerta: un momento a solas, una pregunta sencilla.' },
        { t: 'Busco un momento tranquilo, le pregunto cómo está y lo comento con el equipo', tono: 'bien', fbt: 'Acompañas y coordinas', fb: 'Muestras interés sin presionar y no te quedas solo con la preocupación. Si hace falta, se valora avisar a la familia u otros recursos.' },
        { t: 'Le pregunto delante del grupo qué le pasa', tono: 'mal', fbt: 'Le expones', fb: 'Delante del grupo es difícil contar algo. Mejor un momento a solas.' }
      ] },
      { t: 'test', titulo: 'Comprueba', preguntas: [
        { q: '¿Cuál de estos es un factor de protección?', op: ['Tener muchas actividades extraescolares', 'Contar con una persona adulta de referencia', 'Pasar poco tiempo en la calle'], ok: 1 },
        { q: '¿Por qué el ocio permite detectar antes las dificultades?', op: ['Porque hay menos normas', 'Porque se muestran como son y hay vínculo', 'Porque hay más tiempo para vigilar'], ok: 1 }
      ] }
    ] },
    { id: 'red', titulo: 'Buenas prácticas y trabajo en red', resumen: 'Coordinación · Mi red', bloques: [
      { t: 'texto', html: '<p>Ninguna entidad llega sola a todo. El colegio, los servicios sociales, otras asociaciones del barrio y las familias ven partes distintas de la misma vida. <b>Coordinarse</b> evita duplicar, permite derivar a tiempo y da coherencia a lo que vive cada niño o niña.</p><ul><li>Conocer quién hace qué en el territorio.</li><li>Tener una persona de contacto en cada recurso.</li><li>Compartir lo necesario, con permiso y cuidando los datos.</li><li>Hacer cosas juntas: una fiesta, un día de calle, una campaña.</li></ul>' },
      { t: 'clave', txt: 'Trabajar en red es saber a quién llamar antes de necesitarlo', color: '#A9CB3F' },
      { t: 'campos', titulo: 'Tu red', txt: 'Escribe tres recursos con los que te coordinas (o deberías).', campos: [
        { l: 'Recurso 1 y para qué', ph: 'Ej.: el colegio, para el seguimiento escolar' },
        { l: 'Recurso 2 y para qué', ph: 'Ej.: servicios sociales del distrito' },
        { l: 'Recurso 3 y para qué', ph: 'Ej.: otra asociación del barrio' }
      ] },
      { t: 'test', titulo: 'Comprueba', preguntas: [
        { q: 'Antes de compartir información de un menor con otro recurso…', op: ['Se comparte todo para ir más rápido', 'Se comparte lo necesario, con permiso y cuidando los datos', 'Nunca se comparte nada'], ok: 1 }
      ] }
    ] },
    { id: 'final', titulo: 'Trabajo final: diseña una actividad', resumen: 'Tu propuesta', bloques: [
      { t: 'texto', html: '<p>Diseña una actividad de ocio educativo para tu grupo, aplicando lo que has visto: intención, disfrute, participación y vínculo.</p>' },
      { t: 'tarea', titulo: 'Mi actividad', campos: [
        { l: 'Nombre de la actividad', ph: 'Ej.: Detectives del barrio' },
        { l: 'Para quién (edad, tamaño del grupo)', ph: 'Ej.: 15 niñas y niños de 8 a 11 años' },
        { l: 'Qué quieres conseguir', ph: 'Ej.: que conozcan recursos del barrio y cooperen', largo: true },
        { l: 'Cómo se desarrolla', ph: 'Pasos principales', largo: true },
        { l: 'Cómo participan en las decisiones', ph: 'Qué eligen o proponen ellos', largo: true }
      ] }
    ] }
  ]
},

/* =====================================================================
   PROFESIONALES · Del «opina» al «decide»
   ===================================================================== */
{
  id: 'participacion', perfil: 'profesional', horas: 5, color: '#CDE07A',
  titulo: 'Del «opina» al «decide»',
  descripcion: 'Participación infantil de verdad: cómo pasar de preguntarles a que decidan.',
  modulos: [
    { id: 'escalera', titulo: '¿Participan de verdad?', resumen: 'La escalera · Juego', bloques: [
      { t: 'texto', html: '<p>Preguntar «¿os parece bien?» cuando ya está todo decidido no es participación. Roger Hart lo explicó con una <b>escalera de la participación</b>: en los peldaños de abajo, niñas y niños están, pero no deciden (manipulación, decoración, participación simbólica). En los de arriba, proponen, deciden y comparten la responsabilidad con las personas adultas.</p>' },
      { t: 'tarjetas', titulo: 'Para situarte', items: [
        { t: 'Decoración', d: 'Están en la foto, pero no saben para qué.' },
        { t: 'Simbólica', d: 'Opinan, pero su opinión no cambia nada.' },
        { t: 'Consultados', d: 'Se les pregunta y se tiene en cuenta.' },
        { t: 'Deciden', d: 'Proponen, eligen y lo llevan a cabo, con apoyo.' }
      ] },
      { t: 'clasificar', titulo: '¿Participación real?', opciones: ['Real', 'De fachada'], casos: [
        { t: 'Los niños salen en el vídeo de la entidad con camisetas, pero no saben de qué trata la campaña.', ok: 1, ex: 'Es decoración: están, pero no participan.' },
        { t: 'El grupo vota entre tres salidas posibles y se hace la que gana.', ok: 0, ex: 'Su decisión cambia lo que pasa. Es participación real, aunque las opciones las pusierais vosotros.' },
        { t: 'Se pide al grupo que diga qué le gustaría hacer, pero la programación ya estaba cerrada.', ok: 1, ex: 'Si la respuesta no puede cambiar nada, es participación simbólica.' },
        { t: 'Un grupo de chicas propone una liga de juegos de mesa y la organiza con ayuda del monitor.', ok: 0, ex: 'La iniciativa es suya y las personas adultas acompañan. Es de lo más alto de la escalera.' }
      ] },
      { t: 'reflexion', pregunta: '¿En qué peldaño crees que está tu grupo la mayor parte del tiempo? ¿Por qué?' }
    ] },
    { id: 'derecho', titulo: 'Un derecho, no un premio', resumen: 'Artículo 12 · Caso', bloques: [
      { t: 'texto', html: '<p>La Convención sobre los Derechos del Niño reconoce en su <b>artículo 12</b> el derecho de niñas y niños a expresar su opinión en los asuntos que les afectan y a que esa opinión se tenga en cuenta, según su edad y madurez.</p><p>Por eso la participación no se «gana» portándose bien: es un derecho. Lo que sí podemos hacer es adaptar el <b>cómo</b> a cada edad.</p>' },
      { t: 'clave', txt: 'Que les escuchemos no es suficiente: su opinión tiene que poder cambiar algo', color: '#A9CB3F' },
      { t: 'decision', situacion: 'El grupo propone cambiar la merienda del viernes por una pequeña fiesta. Tú ya tenías otra actividad preparada.', opciones: [
        { t: 'Les digo que ya está decidido', tono: 'mal', fbt: 'Mensaje: «opinar no sirve»', fb: 'Si nunca cambia nada, dejarán de proponer.' },
        { t: 'Negociamos: la actividad este viernes y la fiesta el próximo, que organizan ellos', tono: 'bien', fbt: 'Su propuesta cuenta', fb: 'Respetas tu planificación y su propuesta se hace realidad. Además, les das responsabilidad.' },
        { t: 'Hago la fiesta y la organizo yo', tono: 'medio', fbt: 'Les escuchas, pero…', fb: 'Les haces caso, pero se pierde la oportunidad de que la organicen ellos.' }
      ] }
    ] },
    { id: 'herramientas', titulo: 'Herramientas para que decidan', resumen: 'Asamblea, votos, buzón… · Plan', bloques: [
      { t: 'tarjetas', titulo: 'Caja de herramientas', items: [
        { t: 'Asamblea', d: 'Corta, con turno de palabra y una persona que modera (que no siempre sea adulta).' },
        { t: 'Votos visuales', d: 'Gomets, piedras, manos: para quien aún no lee o no se atreve a hablar.' },
        { t: 'Buzón', d: 'Para propuestas y quejas, con respuesta siempre.' },
        { t: 'Roles rotativos', d: 'Encargados de material, tiempo, bienvenida…' },
        { t: 'Mini presupuesto', d: 'Una pequeña cantidad que el grupo decide cómo gastar.' },
        { t: 'Consejo infantil', d: 'Representantes que llevan la voz del grupo.' }
      ] },
      { t: 'campos', titulo: 'Tu plan', txt: 'Elige una herramienta y cómo la vas a usar este mes.', campos: [
        { l: 'Herramienta', ph: 'Ej.: buzón de propuestas' },
        { l: 'Qué podrán decidir', ph: 'Ej.: la actividad del último viernes de mes' },
        { l: 'Cómo les vas a devolver la respuesta', ph: 'Ej.: en la asamblea del lunes', largo: true }
      ] }
    ] },
    { id: 'limites', titulo: 'Cuando deciden (y no sale como querías)', resumen: 'Límites claros · Caso', bloques: [
      { t: 'texto', html: '<p>Participar no es «hacer lo que quieran». Funciona mejor cuando desde el principio se sabe <b>qué se decide y qué no</b> (la seguridad o el presupuesto, por ejemplo, no se votan), y cuando siempre hay una <b>respuesta</b>: lo que se hará, lo que no y por qué.</p><p>Y si lo que deciden no sale bien, también se aprende: se evalúa juntos y se mejora la próxima vez.</p>' },
      { t: 'decision', situacion: 'El grupo eligió organizar un torneo y salió fatal: discusiones, gente que se fue enfadada.', opciones: [
        { t: 'La próxima vez lo organizo yo', tono: 'mal', fbt: 'Se pierde el aprendizaje', fb: 'Si al primer error se les quita la decisión, aprenden que participar es arriesgado.' },
        { t: 'Hacemos una asamblea: qué pasó, qué cambiaríamos y lo volvemos a intentar', tono: 'bien', fbt: 'Evaluáis juntos', fb: 'El error se convierte en aprendizaje y el grupo gana en responsabilidad.' }
      ] },
      { t: 'test', titulo: 'Comprueba', preguntas: [
        { q: '¿Qué conviene dejar claro antes de que el grupo decida?', op: ['Nada, para no condicionar', 'Qué se puede decidir y qué no', 'Qué opción prefiere la persona adulta'], ok: 1 },
        { q: 'Una propuesta del buzón no se puede hacer. ¿Qué hacemos?', op: ['No decir nada', 'Explicar por qué y buscar una alternativa', 'Retirar el buzón'], ok: 1 }
      ] }
    ] },
    { id: 'final', titulo: 'Reto final: tu proceso participativo', resumen: 'Diseño · Cuestionario', bloques: [
      { t: 'tarea', titulo: 'Diseña un proceso participativo', txt: 'Para una decisión real de tu grupo en las próximas semanas.', campos: [
        { l: 'Qué van a decidir', ph: 'Ej.: el nombre y la actividad del día de fin de curso' },
        { l: 'Qué no se decide (límites)', ph: 'Ej.: la fecha y el presupuesto', largo: true },
        { l: 'Cómo participan todas y todos', ph: 'Herramientas, pasos, tiempos', largo: true },
        { l: 'Cómo devolveréis la respuesta y evaluaréis', ph: '', largo: true }
      ] },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Que salgan en la foto de una campaña sin saber de qué trata es…', op: ['Participación real', 'Decoración', 'Consulta'], ok: 1 },
        { q: 'El artículo 12 de la Convención reconoce el derecho a…', op: ['Elegir el colegio', 'Expresar su opinión y que se tenga en cuenta', 'Votar en las elecciones'], ok: 1 },
        { q: '¿Qué herramienta ayuda a participar a quien aún no lee o no se atreve a hablar?', op: ['Votos visuales', 'Un acta escrita', 'Un debate largo'], ok: 0 }
      ] }
    ] }
  ]
},

/* =====================================================================
   PROFESIONALES · Grupos que retan
   ===================================================================== */
{
  id: 'grupos', perfil: 'profesional', horas: 5, color: '#F2B840',
  titulo: 'Grupos que retan',
  descripcion: 'Acompañar al grupo cuando las cosas se complican: normas, momentos de tensión y reparación, sin castigos.',
  modulos: [
    { id: 'mirar', titulo: 'Mirar al grupo, no solo a la persona', resumen: 'Qué hay detrás · Fases del grupo', bloques: [
      { t: 'texto', html: '<p>Detrás de una conducta que nos reta casi siempre hay una <b>necesidad</b>: atención, pertenencia, sentirse capaz, descargar algo que pasa fuera. No la justifica, pero ayuda a responder mejor.</p><p>Y el grupo también pasa por <b>fases</b>: al principio todo es cortesía, luego llegan los choques y las pruebas de límites, después se asientan las normas y, por fin, el grupo funciona. El conflicto es parte del camino.</p>' },
      { t: 'tarjetas', titulo: 'Fases de un grupo', items: [
        { t: 'Formación', d: 'Se conocen, todo es prudencia.' },
        { t: 'Conflicto', d: 'Se prueban límites y roles.' },
        { t: 'Normas', d: 'Se acuerda cómo estar juntos.' },
        { t: 'Funcionamiento', d: 'El grupo coopera y se autorregula.' }
      ] },
      { t: 'clasificar', titulo: '¿Qué puede haber detrás?', instruccion: 'Elige la explicación más útil para intervenir.', opciones: ['Busca atención', 'Busca pertenencia'], casos: [
        { t: 'Una niña interrumpe cada explicación con chistes, mirando a ver quién se ríe.', ok: 0, ex: 'Busca ser vista. Darle un papel protagonista en positivo (ayudante, presentadora) suele reducirlo.' },
        { t: 'Un chico nuevo se une a los que rompen las normas, aunque antes era tranquilo.', ok: 1, ex: 'Quiere encajar. Ayudarle a encontrar su sitio en el grupo por otras vías es clave.' },
        { t: 'Un niño hace ruido cada vez que el monitor atiende a otro.', ok: 0, ex: 'Reclama atención. Anticiparse con atención positiva antes de que la pida suele funcionar.' }
      ] },
      { t: 'reflexion', pregunta: 'Piensa en una conducta de tu grupo que te cueste. ¿Qué necesidad podría haber detrás?' }
    ] },
    { id: 'normas', titulo: 'Normas que el grupo hace suyas', resumen: 'Pocas, claras y en positivo', bloques: [
      { t: 'texto', html: '<p>Las normas funcionan mejor cuando son <b>pocas, claras, en positivo</b> y construidas con el grupo. «Nos escuchamos cuando alguien habla» se entiende y se defiende mejor que «Prohibido interrumpir».</p><p>Y las consecuencias, conocidas de antemano y <b>relacionadas con lo que pasó</b>: si se rompe el material, se arregla o se repone; no se pierde la excursión.</p>' },
      { t: 'clave', txt: 'Una norma que el grupo ha creado la defiende el propio grupo', color: '#A9CB3F' },
      { t: 'campos', titulo: 'Pásalo a positivo', txt: 'Reescribe estas normas en positivo.', campos: [
        { l: '«No se grita»', ph: 'Ej.: Hablamos con voz tranquila' },
        { l: '«Prohibido insultar»', ph: '' },
        { l: '«No se sale sin permiso»', ph: '' }
      ] },
      { t: 'test', titulo: 'Comprueba', preguntas: [
        { q: 'Un niño pinta la pared durante la actividad. ¿Qué consecuencia está relacionada?', op: ['Se queda sin recreo', 'Ayuda a limpiarla', 'No viene a la excursión'], ok: 1 }
      ] }
    ] },
    { id: 'momento', titulo: 'En el momento: bajar el tono', resumen: 'Estrategias · Casos', bloques: [
      { t: 'tarjetas', titulo: 'Cuando sube la tensión', items: [
        { t: 'Anticipa', d: 'Avisa de los cambios y los finales.' },
        { t: 'Baja tu voz', d: 'Si tú subes, el grupo sube.' },
        { t: 'Sin público', d: 'Habla aparte, no delante de todos.' },
        { t: 'Da opciones', d: '«¿Prefieres esto o aquello?» devuelve el control.' },
        { t: 'No entres al pulso', d: 'No hace falta ganar la discusión ahora.' }
      ] },
      { t: 'decision', situacion: 'En mitad de un juego, una chica tira el material al suelo y dice: «¡Esto es una mierda, no juego!».', opciones: [
        { t: 'Le exijo delante de todos que lo recoja ya', tono: 'mal', fbt: 'Empieza el pulso', fb: 'Con público, ceder es perder la cara. Lo más probable es que la tensión suba.' },
        { t: 'Sigo con el grupo y, al rato, me acerco a hablar con ella aparte', tono: 'bien', fbt: 'Das tiempo y espacio', fb: 'El grupo sigue, ella se calma y puedes hablar sin público. Recoger el material puede venir después.' },
        { t: 'Hago como que no ha pasado nada', tono: 'medio', fbt: 'Se calma, pero queda pendiente', fb: 'Ignorar en el momento puede servir, pero luego hay que hablarlo.' }
      ] },
      { t: 'decision', situacion: 'Dos chicos empiezan a empujarse y el resto hace corro.', opciones: [
        { t: 'Me pongo en medio y levanto la voz', tono: 'medio', fbt: 'Paras, pero arriesgas', fb: 'A veces es necesario por seguridad, pero hacerlo con calma y deshaciendo el corro funciona mejor.' },
        { t: 'Deshago el corro, separo con calma y hablo con cada uno por separado', tono: 'bien', fbt: 'Quitas el público y el riesgo', fb: 'Sin público baja la presión y cada uno puede contar su versión.' }
      ] }
    ] },
    { id: 'reparar', titulo: 'Después: reparar y volver al vínculo', resumen: 'Conversación reparadora', bloques: [
      { t: 'texto', html: '<p>Cuando pasa la tormenta llega lo más educativo. Una <b>conversación reparadora</b> no busca culpables, sino entender y arreglar:</p><ul><li>¿Qué pasó?</li><li>¿Qué pensabas o sentías en ese momento?</li><li>¿A quién ha afectado y cómo?</li><li>¿Qué puedes hacer para arreglarlo?</li></ul><p>Y después, volver a la normalidad: el vínculo no se rompe por un mal día.</p>' },
      { t: 'clave', txt: 'La conducta se corrige; la relación se cuida', color: '#F2B840' },
      { t: 'test', titulo: 'Comprueba', preguntas: [
        { q: '¿Qué busca una conversación reparadora?', op: ['Encontrar al culpable', 'Entender lo que pasó y arreglar el daño', 'Que pida perdón delante de todos'], ok: 1 },
        { q: 'Al día siguiente de un conflicto fuerte, lo mejor es…', op: ['Recordarle lo que pasó', 'Recibirle con normalidad', 'Vigilarle más que al resto'], ok: 1 }
      ] }
    ] },
    { id: 'final', titulo: 'Reto final: tu caso', resumen: 'Plan · Cuestionario', bloques: [
      { t: 'tarea', titulo: 'Tu plan para un caso real', txt: 'Piensa en una situación difícil de tu grupo (sin nombres).', campos: [
        { l: 'Qué pasa', ph: 'Describe la situación', largo: true },
        { l: 'Qué puede haber detrás', ph: 'Necesidades, momento del grupo…', largo: true },
        { l: 'Qué harás antes, durante y después', ph: 'Anticipar, bajar el tono, reparar', largo: true }
      ] },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: '«Nos escuchamos cuando alguien habla» es una norma…', op: ['En negativo', 'En positivo', 'Demasiado larga'], ok: 1 },
        { q: 'Hablar aparte, sin público, sirve para…', op: ['Que nadie se entere', 'Bajar la presión y evitar el pulso', 'Castigar sin que lo vean'], ok: 1 },
        { q: 'Que un grupo nuevo choque y pruebe límites es…', op: ['Señal de que va mal', 'Una fase normal del grupo', 'Culpa del monitor'], ok: 1 }
      ] }
    ] }
  ]
},

/* =====================================================================
   PROFESIONALES · Que nadie se quede mirando
   ===================================================================== */
{
  id: 'inclusion', perfil: 'profesional', horas: 5, color: '#F9C7D3',
  titulo: 'Que nadie se quede mirando',
  descripcion: 'Adaptar juegos y actividades que ya conoces para que participe todo el grupo.',
  modulos: [
    { id: 'step', titulo: 'Cambiar la actividad, no a la persona', resumen: 'Las cuatro palancas', bloques: [
      { t: 'texto', html: '<p>Cuando alguien se queda fuera, solemos pensar en qué le pasa a esa persona. Es más útil preguntarse <b>qué podemos cambiar de la actividad</b>. Hay cuatro palancas que casi siempre se pueden mover:</p>' },
      { t: 'tarjetas', titulo: 'Las cuatro palancas', items: [
        { t: 'Espacio', d: 'Más grande o más pequeño, zonas, distancias.' },
        { t: 'Tarea', d: 'Reglas, tiempos, cómo se gana.' },
        { t: 'Material', d: 'Pelotas más blandas, apoyos visuales, colores.' },
        { t: 'Personas', d: 'Parejas, equipos, roles distintos.' }
      ] },
      { t: 'clave', txt: 'Antes de excluir a alguien de un juego, cambia una regla', color: '#A9CB3F' },
      { t: 'reflexion', pregunta: 'Piensa en un juego en el que alguien suele quedarse mirando. ¿Qué palanca moverías?' }
    ] },
    { id: 'panuelo', titulo: 'Un juego, cinco adaptaciones', resumen: 'El pañuelo · Juego', bloques: [
      { t: 'texto', html: '<p>Tomemos un clásico: <b>el pañuelo</b>. Dos equipos, cada jugador con un número; quien está en el centro dice un número y los dos corren a coger el pañuelo. ¿Quién se queda fuera y cómo lo cambiamos?</p>' },
      { t: 'clasificar', titulo: '¿Sirve esta adaptación?', instruccion: 'Decide si la adaptación incluye o deja fuera.', opciones: ['Incluye', 'Deja fuera'], casos: [
        { t: 'Para una niña en silla de ruedas: se juega por parejas y el pañuelo se coloca a menos distancia de su lado.', ok: 0, ex: 'Se ajustan espacio y personas para que pueda competir de verdad.' },
        { t: 'Para un niño que no entiende bien el idioma: se le deja de árbitro para que no se líe.', ok: 1, ex: 'Queda mirando otra vez. Mejor usar números con los dedos o colores en lugar de palabras.' },
        { t: 'Para un chico muy tímido: en vez de salir solo, salen dos del mismo número de la mano.', ok: 0, ex: 'Baja la exposición y sigue participando.' },
        { t: 'Para un niño con sensibilidad al ruido: se dicen los números con tarjetas en lugar de gritar.', ok: 0, ex: 'Se cambia el material y el ambiente; el juego sigue siendo el mismo.' },
        { t: 'Para mezclar edades: los mayores juegan con los ojos tapados y los pequeños no.', ok: 1, ex: 'Puede ser peligroso. Mejor que los mayores salgan desde más lejos o a la pata coja.' }
      ] }
    ] },
    { id: 'comunicar', titulo: 'Explicar para que todo el mundo entienda', resumen: 'Claves · Caso', bloques: [
      { t: 'tarjetas', titulo: 'Al explicar un juego', items: [
        { t: 'Corto', d: 'Tres reglas mejor que diez.' },
        { t: 'Enséñalo', d: 'Una ronda de prueba vale más que un discurso.' },
        { t: 'Apoyo visual', d: 'Pictogramas, colores, gestos.' },
        { t: 'Comprueba', d: '«¿Quién me enseña qué hay que hacer?»' }
      ] },
      { t: 'decision', situacion: 'Explicas un juego nuevo. Tres niños empiezan a molestar a los dos minutos.', opciones: [
        { t: 'Les llamo la atención y sigo explicando', tono: 'medio', fbt: 'Puede que no sea mala conducta', fb: 'A veces molestan porque no están entendiendo. Prueba a acortar y a enseñarlo jugando.' },
        { t: 'Corto la explicación y hacemos una ronda de prueba', tono: 'bien', fbt: 'Aprenden jugando', fb: 'Muchas personas entienden mejor viendo y haciendo. Las dudas se resuelven sobre la marcha.' }
      ] }
    ] },
    { id: 'roles', titulo: 'Un papel para cada persona', resumen: 'Roles con sentido', bloques: [
      { t: 'texto', html: '<p>Hay días en que alguien no puede o no quiere hacer el papel principal. La solución no es «siéntate y mira», sino un <b>rol con sentido</b>, que influya en el juego:</p><ul><li>Estratega del equipo, que decide quién sale.</li><li>Árbitro o árbitra con tarjetas de colores.</li><li>Narrador o narradora que cuenta la partida.</li><li>Encargado del marcador o del tiempo.</li></ul>' },
      { t: 'decision', situacion: 'Un niño con muletas quiere estar en el partido de fútbol, pero no puede correr.', opciones: [
        { t: 'Le hago portero fijo', tono: 'medio', fbt: 'Mejor que nada, pero…', fb: 'Si es lo que él quiere, bien. Pregúntale y prueba también otros cambios: porterías más pequeñas, zonas protegidas.' },
        { t: 'Le pregunto cómo le gustaría participar y adaptamos alguna regla con el grupo', tono: 'bien', fbt: 'Decide él y decide el grupo', fb: 'Él sabe mejor que nadie lo que puede hacer, y el grupo aprende a adaptar.' },
        { t: 'Le pido que lleve el marcador desde el banquillo', tono: 'mal', fbt: 'Vuelve a quedarse mirando', fb: 'El marcador puede ser un rol, pero no si es la única opción para él.' }
      ] }
    ] },
    { id: 'final', titulo: 'Reto final: adapta tu actividad', resumen: 'Tu adaptación · Cuestionario', bloques: [
      { t: 'tarea', titulo: 'Adapta una actividad tuya', campos: [
        { l: 'Actividad o juego', ph: 'Ej.: el balón prisionero' },
        { l: 'Quién se suele quedar fuera y por qué', ph: '', largo: true },
        { l: 'Qué cambiarías (espacio, tarea, material, personas)', ph: '', largo: true }
      ] },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Antes de sacar a alguien de un juego, conviene…', op: ['Buscarle otra actividad aparte', 'Cambiar alguna regla del juego', 'Dejarle mirar'], ok: 1 },
        { q: '¿Cuál de estas NO es una de las cuatro palancas?', op: ['Espacio', 'Material', 'Premio'], ok: 2 },
        { q: 'Una ronda de prueba sirve para…', op: ['Perder tiempo', 'Que se entienda jugando', 'Elegir a los mejores'], ok: 1 }
      ] }
    ] }
  ]
}
,

/* =====================================================================
   FAMILIAS · Escuela de familias
   ===================================================================== */
{
  id: 'pantallas', perfil: 'familia', horas: 5, color: '#F2B840',
  titulo: 'Pantallas sin guerra',
  descripcion: 'Acuerdos en casa sobre móviles, tablets y videojuegos, sin peleas cada día.',
  formato: { etiqueta: 'Escuela de familias', texto: 'Micro taller: charla de 1 h y actividades para hacer en casa.' },
  modulos: [
    { id: 'enganche', titulo: '¿Por qué enganchan tanto?', resumen: 'Cómo están hechas · Juego', bloques: [
      { t: 'texto', html: '<p>Si a tu hijo o a tu hija le cuesta soltar el móvil, no es solo falta de voluntad. Muchas aplicaciones y juegos están <b>diseñados para que no paremos</b>: avisos constantes, vídeos que empiezan solos, premios cada pocos minutos.</p><p>Entenderlo ayuda a dejar de culparnos y a buscar soluciones que funcionen. Y vale también para las personas adultas.</p>' },
      { t: 'tarjetas', titulo: 'Trucos para engancharnos', items: [
        { t: 'Avisos', d: 'Sonidos y globos rojos que piden volver.' },
        { t: 'Sin final', d: 'Vídeos y publicaciones que no se acaban nunca.' },
        { t: 'Premios', d: 'Monedas, rachas y recompensas diarias.' },
        { t: 'Me gusta', d: 'Ganas de ver quién ha reaccionado.' }
      ] },
      { t: 'clasificar', titulo: '¿Ayuda o engancha?', opciones: ['Ayuda', 'Engancha'], casos: [
        { t: 'Quitar los avisos de los juegos y las redes.', ok: 0, ex: 'Menos avisos, menos llamadas a volver a la pantalla.' },
        { t: 'Dejar el móvil cargando en la habitación por la noche.', ok: 1, ex: 'Tenerlo al alcance en la cama es la forma más fácil de seguir mirando y dormir menos. Mejor cargarlo fuera.' },
        { t: 'Ver juntos un vídeo y decidir cuándo acaba antes de empezar.', ok: 0, ex: 'Poner el final antes de empezar evita la pelea después.' },
        { t: 'La reproducción automática de vídeos activada.', ok: 1, ex: 'Hace que un vídeo lleve a otro sin decidirlo. Se puede desactivar en los ajustes.' }
      ] }
    ] },
    { id: 'acuerdos', titulo: 'Acuerdos, no prohibiciones', resumen: 'Dónde, cuándo, cuánto · Nuestro pacto', bloques: [
      { t: 'texto', html: '<p>Prohibir del todo suele acabar en pelea o en escondidas. Funciona mejor un <b>acuerdo familiar</b>: pocas normas, claras, pensadas juntos y que <b>también cumplen las personas adultas</b>.</p><ul><li><b>Dónde:</b> sitios sin pantallas (la mesa, la cama).</li><li><b>Cuándo:</b> momentos libres de pantallas (comidas, la hora antes de dormir).</li><li><b>Cuánto:</b> un tiempo aproximado y cómo se avisa del final.</li><li><b>Qué:</b> qué juegos o aplicaciones, según la edad.</li></ul>' },
      { t: 'clave', txt: 'Las normas que cumplen también los adultos se respetan mucho más', color: '#A9CB3F' },
      { t: 'campos', titulo: 'Nuestro acuerdo', txt: 'Escribid juntos una norma para cada cosa.', campos: [
        { l: 'Un sitio sin pantallas', ph: 'Ej.: la mesa de comer' },
        { l: 'Un momento sin pantallas', ph: 'Ej.: la hora antes de dormir' },
        { l: 'Cómo avisamos de que se acaba el tiempo', ph: 'Ej.: aviso 10 minutos antes' }
      ] }
    ] },
    { id: 'pelea', titulo: 'Cuando llega la pelea', resumen: 'Qué hacer en el momento · Casos', bloques: [
      { t: 'tarjetas', titulo: 'Para que no estalle', items: [
        { t: 'Avisa antes', d: '«En 10 minutos se apaga.» Y otra vez a los 2.' },
        { t: 'Respeta el final', d: 'Cortar a mitad de partida enfada mucho más.' },
        { t: 'Ten un plan después', d: 'Saber qué viene ayuda a soltar.' },
        { t: 'Mantén la calma', d: 'Sin gritos ni sermones: lo acordado es lo acordado.' }
      ] },
      { t: 'decision', situacion: 'Es la hora acordada. Le dices que apague y grita: «¡Que estoy a mitad de partida!».', opciones: [
        { t: 'Le quito el móvil en ese momento', tono: 'mal', fbt: 'Empieza la guerra', fb: 'Quitarlo de golpe a mitad de algo suele terminar en gritos. Mejor avisar antes la próxima vez.' },
        { t: 'Le dejo terminar esa partida y después se apaga, como acordamos', tono: 'bien', fbt: 'Firme y razonable', fb: 'Respetas el final de la partida y mantienes el acuerdo. Para otra vez, el aviso antes ayudará.' },
        { t: 'Le dejo un rato más para no discutir', tono: 'medio', fbt: 'Hoy hay paz, mañana más pelea', fb: 'Si el acuerdo cambia cada vez que hay quejas, se aprende que quejarse funciona.' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'En casa · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: 'Probad vuestro acuerdo una semana. ¿Qué ha funcionado y qué cambiaríais?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: '¿Por qué cuesta tanto dejar el móvil?', op: ['Porque los niños no tienen fuerza de voluntad', 'Porque muchas aplicaciones están hechas para que no paremos', 'Porque los adultos no ponen normas'], ok: 1 },
        { q: '¿Qué ayuda más a que se cumplan las normas?', op: ['Que sean muchas y estrictas', 'Que las cumplan también los adultos', 'Cambiarlas según el día'], ok: 1 },
        { q: 'Para evitar la pelea al apagar, lo mejor es…', op: ['Avisar antes y respetar el final de la partida', 'Apagar el wifi sin decir nada', 'Castigar sin móvil una semana'], ok: 0 }
      ] }
    ] }
  ]
},
{
  id: 'emociones', perfil: 'familia', horas: 5, color: '#F9C7D3',
  titulo: 'Emociones grandes',
  descripcion: 'Rabietas, enfados y frustración de los 3 a los 10 años: cómo acompañar sin gritar y sin ceder.',
  formato: { etiqueta: 'Escuela de familias', texto: 'Micro taller: charla de 1 h y actividades para hacer en casa.' },
  modulos: [
    { id: 'rabieta', titulo: 'Qué pasa en una rabieta', resumen: 'Entenderla · Juego', bloques: [
      { t: 'texto', html: '<p>En una rabieta, el niño o la niña no está «tomándote el pelo». Su cerebro todavía está aprendiendo a frenar las emociones fuertes, y en ese momento <b>la emoción manda</b>. No puede razonar.</p><p>Por eso lo que más ayuda no es un sermón, sino una <b>persona adulta tranquila</b> a su lado. La calma se contagia, igual que los nervios.</p>' },
      { t: 'clave', txt: 'Primero calmar, después hablar' },
      { t: 'clasificar', titulo: '¿Ayuda a calmar?', opciones: ['Ayuda', 'No ayuda'], casos: [
        { t: 'Agacharte a su altura y hablar bajito.', ok: 0, ex: 'Tu tono tranquilo le ayuda a bajar el suyo.' },
        { t: 'Explicarle con muchas palabras por qué no tiene razón.', ok: 1, ex: 'En plena rabieta no puede escuchar razonamientos. Eso, mejor después.' },
        { t: 'Decirle «Ya está, no es para tanto».', ok: 1, ex: 'Para él o ella sí es para tanto. Quitarle importancia suele enfadar más.' },
        { t: 'Ponerle nombre: «Estás muy enfadado porque querías seguir jugando».', ok: 0, ex: 'Sentirse entendido calma. Y aprende a reconocer lo que siente.' }
      ] }
    ] },
    { id: 'momento', titulo: 'Acompañar sin ceder', resumen: 'Validar y mantener el límite', bloques: [
      { t: 'texto', html: '<p>Se puede ser <b>cariñoso y firme a la vez</b>. Entender lo que siente no significa darle lo que pide:</p><ul><li>«Entiendo que estés enfadada porque querías la chuche…»</li><li>«…y hoy no vamos a comprarla.»</li><li>«Estoy aquí contigo hasta que te calmes.»</li></ul><p>Si hay peligro (pegar, tirar cosas), primero proteger: apartar, sujetar con suavidad si hace falta.</p>' },
      { t: 'decision', situacion: 'En la cola del supermercado tu hijo de 4 años se tira al suelo llorando porque quiere un juguete.', opciones: [
        { t: 'Se lo compro para que pare', tono: 'mal', fbt: 'Para hoy, vuelve mañana', fb: 'Aprende que la rabieta funciona y la próxima vez será más fuerte.' },
        { t: 'Me agacho, le digo que entiendo que lo quiere, que hoy no, y espero a su lado', tono: 'bien', fbt: 'Cariño y límite', fb: 'Se siente entendido y el límite se mantiene. Puede tardar un poco, pero es lo que funciona.' },
        { t: 'Le grito que se levante, que todo el mundo nos mira', tono: 'medio', fbt: 'Normal que pase, pero…', fb: 'Le pasa a cualquiera. Aun así, los gritos suelen alargar la rabieta. Respira y baja la voz.' }
      ] },
      { t: 'clave', txt: 'Puedo entender lo que sientes y mantener el no', color: '#A9CB3F' }
    ] },
    { id: 'antes', titulo: 'Antes y después', resumen: 'Prevenir · Mi plan de calma', bloques: [
      { t: 'tarjetas', titulo: 'Lo que previene', items: [
        { t: 'Rutinas', d: 'Saber qué viene da seguridad.' },
        { t: 'Avisar', d: '«Cinco minutos más y nos vamos.»' },
        { t: 'Cuidar lo básico', d: 'Hambre y sueño son grandes enemigos.' },
        { t: 'Nombrar emociones', d: 'En los ratos tranquilos, hablar de cómo nos sentimos.' }
      ] },
      { t: 'texto', html: '<p>Cuando ya ha pasado, es el momento de hablar: qué pasó, cómo se sintió, qué puede hacer la próxima vez. Y de un abrazo. <b>Las personas adultas también nos desbordamos</b>: tener nuestro propio plan para calmarnos ayuda mucho.</p>' },
      { t: 'campos', titulo: 'Mi plan de calma', txt: 'Para ti, como madre, padre o persona que cuida.', campos: [
        { l: 'Cuando noto que me estoy enfadando, yo…', ph: 'Ej.: respiro tres veces y bajo la voz' },
        { l: 'Una frase que le diré en la próxima rabieta', ph: 'Ej.: Estoy aquí contigo' },
        { l: 'Una rutina que vamos a cuidar', ph: 'Ej.: avisar antes de salir del parque' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'En casa · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: 'Piensa en la última rabieta en casa. ¿Qué harías distinto ahora?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'En plena rabieta, lo primero es…', op: ['Explicarle por qué se equivoca', 'Ayudarle a calmarse', 'Castigarle'], ok: 1 },
        { q: 'Validar una emoción significa…', op: ['Darle lo que pide', 'Decirle que entiendes lo que siente', 'Ignorarle hasta que pare'], ok: 1 },
        { q: '¿Qué suele aumentar las rabietas?', op: ['El hambre y el sueño', 'Las rutinas', 'Avisar antes de los cambios'], ok: 0 }
      ] }
    ] }
  ]
},
{
  id: 'cole', perfil: 'familia', horas: 5, color: '#CDE07A',
  titulo: 'Entender el cole',
  descripcion: 'Quién es quién en el colegio y el instituto, iPasen, tutorías y ayudas que conviene conocer.',
  formato: { etiqueta: 'Escuela de familias', texto: 'Micro taller: charla de 1 h y actividades para hacer en casa.' },
  modulos: [
    { id: 'quien', titulo: 'Quién es quién', resumen: 'A quién preguntar · Juego', bloques: [
      { t: 'tarjetas', titulo: 'Las personas del centro', items: [
        { t: 'Tutor o tutora', d: 'Tu primera puerta para todo lo de tu hijo o hija.' },
        { t: 'Orientación', d: 'Dificultades de aprendizaje, cambios de etapa, apoyos.' },
        { t: 'Dirección y jefatura', d: 'Cuando algo no se resuelve con la tutoría.' },
        { t: 'Secretaría', d: 'Matrícula, certificados, papeles y ayudas.' },
        { t: 'AMPA', d: 'La asociación de madres y padres: actividades y voz de las familias.' },
        { t: 'Delegado/a de familias', d: 'Representa a las familias de la clase.' }
      ] },
      { t: 'clasificar', titulo: '¿A quién le preguntas?', opciones: ['Tutoría', 'Secretaría'], casos: [
        { t: 'Tu hija dice que en clase no la dejan jugar.', ok: 0, ex: 'Lo que pasa en clase y con los compañeros, primero con la tutoría.' },
        { t: 'Necesitas un certificado de matrícula para una ayuda.', ok: 1, ex: 'Los papeles y certificados los hace la secretaría.' },
        { t: 'No entiendes por qué ha bajado tanto la nota de tu hijo.', ok: 0, ex: 'La tutoría conoce la evolución y puede explicarlo.' },
        { t: 'Quieres saber cuándo se pide la ayuda del comedor.', ok: 1, ex: 'Plazos y solicitudes: secretaría (y en NEO os podemos ayudar).' }
      ] }
    ] },
    { id: 'ipasen', titulo: 'iPasen sin miedo', resumen: 'Para qué sirve · Comprobar', bloques: [
      { t: 'texto', html: '<p><b>iPasen</b> es la aplicación de la Junta de Andalucía para comunicarse con el centro. Con ella puedes:</p><ul><li>Ver las notas y los boletines.</li><li>Justificar las faltas de asistencia.</li><li>Mandar mensajes al tutor o la tutora.</li><li>Pedir cita para una tutoría.</li><li>Recibir los avisos del centro.</li></ul><p>Muchas tutorías se hacen ahora a distancia, así que tenerla activa es cada vez más importante. Si no sabes tu usuario o contraseña, pídelo en el centro o pregúntanos en NEO.</p>' },
      { t: 'decision', situacion: 'Tu hijo faltó ayer al instituto porque estaba con fiebre.', opciones: [
        { t: 'No hago nada, ya volverá hoy', tono: 'mal', fbt: 'La falta queda sin justificar', fb: 'Las faltas sin justificar cuentan. Avisa o justifícala por iPasen.' },
        { t: 'La justifico por iPasen', tono: 'bien', fbt: '¡Así de fácil!', fb: 'Desde el apartado de faltas de asistencia puedes justificarla en un momento.' }
      ] },
      { t: 'campos', titulo: 'Comprueba tu iPasen', campos: [
        { l: '¿Tienes iPasen instalado y puedes entrar?', ph: 'Sí / No / No sé la contraseña' },
        { l: '¿Qué te gustaría aprender a hacer con iPasen?', ph: 'Ej.: pedir cita con la tutora' }
      ] }
    ] },
    { id: 'ayudas', titulo: 'Ayudas que conviene conocer', resumen: 'Libros, comedor y más', bloques: [
      { t: 'tarjetas', titulo: 'En Andalucía', items: [
        { t: 'Libros gratis', d: 'En Primaria y ESO, en centros públicos y concertados. No depende de la renta.' },
        { t: 'Cheque-libro', d: 'Para 1.º y 2.º de Primaria se entrega a las familias para recoger los libros.' },
        { t: 'Comedor y aula matinal', d: 'Bonificados o gratis según la renta. Se piden al empezar el curso.' },
        { t: 'Becas', d: 'Para seguir estudiando después de la ESO hay becas del Ministerio y de la Junta.' }
      ] },
      { t: 'clave', txt: 'Los plazos son cortos: pregunta en septiembre', color: '#F2B840' },
      { t: 'texto', html: '<p>Las ayudas cambian cada curso. Ante la duda, pregunta en la secretaría del centro o en NEO: os ayudamos a buscar la información y con los papeles.</p>' },
      { t: 'test', titulo: 'Comprueba', preguntas: [
        { q: 'Los libros de texto gratis en Primaria y ESO…', op: ['Dependen de la renta', 'Son para todo el alumnado de centros sostenidos con fondos públicos', 'Solo son para Primaria'], ok: 1 },
        { q: '¿Cuándo se suele pedir la ayuda del comedor?', op: ['Al empezar el curso', 'En verano, después de las notas', 'En cualquier momento del año'], ok: 0 }
      ] }
    ] },
    { id: 'tutoria', titulo: 'Preparar una tutoría', resumen: 'Qué preguntar · Reto final', bloques: [
      { t: 'texto', html: '<p>Una tutoría va mejor si llegas con tus dudas apuntadas. No hace falta saber de educación: <b>tú conoces a tu hijo o hija mejor que nadie</b>. Y si te dicen algo que no entiendes, pide que te lo expliquen de otra forma. Es tu derecho.</p>' },
      { t: 'tarea', titulo: 'Mi guion para la próxima tutoría', campos: [
        { l: 'Qué quiero contar de mi hijo o hija', ph: 'Cómo está, qué le gusta, qué le preocupa', largo: true },
        { l: 'Qué quiero preguntar', ph: 'Ej.: cómo va con las matemáticas', largo: true },
        { l: 'Qué podemos hacer en casa', ph: 'Pídelo al final de la tutoría' }
      ] },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Si tu hija tiene un problema con sus compañeros, primero hablas con…', op: ['La dirección', 'La tutoría', 'La secretaría'], ok: 1 },
        { q: 'Con iPasen puedes…', op: ['Justificar faltas y pedir cita de tutoría', 'Cambiar de colegio', 'Pedir el título de la ESO'], ok: 0 },
        { q: 'Si en la tutoría no entiendes algo…', op: ['Mejor no preguntar', 'Pide que te lo expliquen de otra forma', 'Lo buscas después en internet'], ok: 1 }
      ] }
    ] }
  ]
}

];
