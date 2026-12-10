/* Aula NEO · cursos de alumnado (charla de 1 h + actividades). Mismo formato que cursos.js. */
(function () {
const F = { etiqueta: 'Charla 1 h + actividades 4 h', texto: 'Después de la charla en clase, haz aquí las actividades a tu ritmo.' };
window.CURSOS.push(

/* ---------- Dinero fácil ---------- */
{ id: 'dinero', perfil: 'alumnado', horas: 5, color: '#F2B840', formato: F,
  titulo: 'Dinero fácil',
  descripcion: 'Apuestas, cajas de botín y «gurús» que prometen hacerte rico: cómo te enganchan y cómo no caer.',
  modulos: [
    { id: 'trampa', titulo: 'La trampa del «casi gano»', resumen: 'Cómo funcionan · Juego', bloques: [
      { t: 'texto', html: '<p>Las apuestas, las cajas de botín de los videojuegos y los sobres de cartas sorpresa funcionan parecido: pagas sin saber qué te va a tocar. El cerebro se engancha a esa sorpresa, sobre todo cuando <b>casi</b> ganas.</p><p>Y hay algo que no cambia nunca: <b>la casa siempre gana</b>. Si las apuestas dieran dinero a quien juega, las casas de apuestas no podrían pagar tanta publicidad.</p>' },
      { t: 'clasificar', titulo: '¿Es azar con dinero?', instruccion: '¿Estás pagando por algo que no sabes qué será?', opciones: ['Sí, es azar', 'No'], casos: [
        { t: 'Comprar con dinero real una caja de botín que te da una skin al azar.', ok: 0, ex: 'Pagas sin saber qué te tocará. Funciona igual que una apuesta.' },
        { t: 'Comprar una skin concreta que eliges en la tienda del juego.', ok: 1, ex: 'Sabes lo que compras. Puede ser caro, pero no es azar.' },
        { t: 'Apostar 5 € a quién marca el primer gol del partido.', ok: 0, ex: 'Es una apuesta. Además, en España apostar es ilegal para menores de edad.' },
        { t: 'Abrir un sobre de cartas con monedas que has ganado jugando, sin pagar.', ok: 1, ex: 'Hay azar, pero no pones dinero. El riesgo empieza cuando pagas para seguir abriendo.' }
      ] },
      { t: 'clave', txt: 'La casa siempre gana. Si no, no existiría', color: '#F2B840' }
    ] },
    { id: 'gurus', titulo: 'Gurús del dinero rápido', resumen: 'Influencers · Señales de alarma', bloques: [
      { t: 'texto', html: '<p>En redes hay gente que enseña coches, viajes y fajos de billetes y promete que tú también puedes ganar mucho sin esfuerzo: con criptomonedas, con «trading» o con un curso que te venden. Muchas veces el negocio no es lo que enseñan, sino <b>venderte a ti</b> el curso, el grupo privado o el código de referido.</p>' },
      { t: 'tarjetas', titulo: 'Señales de alarma', items: [
        { t: 'Mucho y rápido', d: 'Nadie gana mucho dinero rápido sin riesgo.' },
        { t: 'Solo hoy', d: 'Las prisas son para que no pienses.' },
        { t: 'Trae amigos', d: 'Si ganas por meter a otros, desconfía.' },
        { t: 'Paga primero', d: 'Te piden dinero para enseñarte a ganar dinero.' }
      ] },
      { t: 'decision', situacion: 'Un influencer al que sigues dice que con su curso de 99 € ganarás 1.000 € al mes desde el móvil.', opciones: [
        { t: 'Le pido el dinero a mi familia y me apunto', tono: 'mal', fbt: 'Cuidado', fb: 'Tiene casi todas las señales de alarma. Lo más probable es que el que gane sea él.' },
        { t: 'Busco opiniones fuera de su perfil y se lo comento a alguien de confianza', tono: 'bien', fbt: 'Así se hace', fb: 'Contrastar fuera de su perfil y hablarlo con alguien es la mejor defensa.' },
        { t: 'Comparto el vídeo con mis amigos por si les interesa', tono: 'medio', fbt: 'Mejor no', fb: 'Al compartirlo le haces publicidad gratis. Primero comprueba si es de fiar.' }
      ] }
    ] },
    { id: 'control', titulo: 'Cuando deja de ser un juego', resumen: 'Señales · Dónde pedir ayuda', bloques: [
      { t: 'texto', html: '<p>Jugar puede ser divertido. El problema empieza cuando ya no controlas tú: gastas más de lo que querías, intentas recuperar lo perdido, mientes sobre el dinero o te pones de mal humor si no puedes jugar.</p>' },
      { t: 'clasificar', titulo: '¿Señal de alarma?', opciones: ['Alarma', 'Normal'], casos: [
        { t: 'Apostar otra vez para recuperar lo que perdiste ayer.', ok: 0, ex: 'Intentar recuperar lo perdido es una de las señales más claras.' },
        { t: 'Jugar un rato con amigos un sábado por la tarde, sin dinero.', ok: 1, ex: 'Es ocio. Sin dinero y con tiempo limitado.' },
        { t: 'Coger dinero de casa sin decirlo para comprar monedas del juego.', ok: 0, ex: 'Esconderlo y coger dinero que no es tuyo es una señal seria. Habla con alguien.' }
      ] },
      { t: 'recursos', titulo: 'Si te preocupa a ti o a alguien cercano', items: [
        { num: '116 111', tel: '116111', d: 'Ayuda a la infancia y la adolescencia' },
        { num: '017', tel: '017', d: 'Ayuda en internet y tecnología · gratis y confidencial' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Reflexión · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: '¿Has visto publicidad de apuestas o de «dinero fácil» últimamente? ¿Dónde y qué te prometía?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Una caja de botín que compras con dinero real es…', op: ['Una compra normal', 'Una forma de azar parecida a apostar', 'Un regalo del juego'], ok: 1 },
        { q: '¿Quién gana a la larga en las apuestas?', op: ['Quien sabe mucho de fútbol', 'La casa de apuestas', 'Quien apuesta poco'], ok: 1 },
        { q: '¿Cuál es una señal de alarma?', op: ['Jugar con amigos sin dinero', 'Apostar para recuperar lo perdido', 'Ver un partido'], ok: 1 }
      ] }
    ] }
  ] },

/* ---------- Lo que las redes saben de ti ---------- */
{ id: 'redes', perfil: 'alumnado', horas: 5, color: '#45C8D2', formato: F,
  titulo: 'Lo que las redes saben de ti',
  descripcion: 'Por qué TikTok te enseña lo que te enseña y qué huella dejas tú en internet.',
  modulos: [
    { id: 'algoritmo', titulo: 'El algoritmo te conoce', resumen: 'Cómo decide · Juego', bloques: [
      { t: 'texto', html: '<p>Cada vídeo que ves entero, cada like, cada vez que te paras un segundo de más… le cuenta a la aplicación lo que te gusta. Con eso, el <b>algoritmo</b> decide qué enseñarte para que sigas mirando el máximo tiempo posible.</p><p>Por eso dos personas ven redes muy distintas. Y por eso a veces acabas en una <b>burbuja</b>: solo ves un tipo de vídeos y parece que todo el mundo piensa igual.</p>' },
      { t: 'clasificar', titulo: '¿Le da pistas al algoritmo?', opciones: ['Sí', 'No'], casos: [
        { t: 'Ver un vídeo hasta el final dos veces.', ok: 0, ex: 'Verlo entero (y repetirlo) es de las señales que más cuentan.' },
        { t: 'Pararte unos segundos en un vídeo aunque no le des like.', ok: 0, ex: 'También cuenta el tiempo que te quedas mirando.' },
        { t: 'Hablar con tu abuela en el salón sin el móvil.', ok: 1, ex: 'Lo que pasa fuera de la pantalla no lo ve. Aunque algunas aplicaciones usan otros datos, como tu ubicación.' },
        { t: 'Buscar algo en la lupa de la aplicación.', ok: 0, ex: 'Lo que buscas dice mucho de ti.' }
      ] },
      { t: 'clave', txt: 'Si es gratis, el producto eres tú (y tu tiempo)' }
    ] },
    { id: 'burbuja', titulo: 'Salir de la burbuja', resumen: 'Trucos · Caso', bloques: [
      { t: 'tarjetas', titulo: 'Para entrenar a tu algoritmo', items: [
        { t: 'No me interesa', d: 'Úsalo con lo que no quieres ver.' },
        { t: 'Busca distinto', d: 'Sigue cuentas de temas nuevos.' },
        { t: 'Revisa el tiempo', d: 'Mira cuánto llevas en el día en ajustes.' },
        { t: 'Desconfía del bucle', d: 'Si todo te enfada o te asusta, para.' }
      ] },
      { t: 'decision', situacion: 'Desde hace días solo te salen vídeos que dicen que todo va fatal y que la culpa es de un grupo de personas.', opciones: [
        { t: 'Sigo mirando, si sale tanto será verdad', tono: 'mal', fbt: 'La burbuja te engaña', fb: 'Que salga mucho no significa que sea verdad: significa que el algoritmo cree que te engancha.' },
        { t: 'Marco «no me interesa», busco otras fuentes y lo hablo con alguien', tono: 'bien', fbt: 'Sales de la burbuja', fb: 'Contrastar y cambiar lo que ves te devuelve el control.' }
      ] }
    ] },
    { id: 'huella', titulo: 'Tu huella', resumen: 'Lo que dejas · Privacidad', bloques: [
      { t: 'texto', html: '<p>Lo que publicas hoy puede verlo mañana tu profe, tu familia o quien te quiera contratar dentro de unos años. Una captura dura para siempre, aunque borres el original.</p><ul><li>Cuenta privada y revisa quién te sigue.</li><li>No publiques dónde estás en el momento ni tu colegio.</li><li>Antes de subir algo: ¿me importaría verlo en una pantalla gigante en el patio?</li></ul>' },
      { t: 'campos', titulo: 'Revisa tu perfil', txt: 'Hazlo en tu red social más usada.', campos: [
        { l: '¿Tu cuenta es privada?', ph: 'Sí / No / Ahora sí' },
        { l: '¿Hay algo publicado que hoy no subirías?', ph: 'No hace falta que digas qué' },
        { l: 'Un cambio que vas a hacer', ph: 'Ej.: quitar la ubicación' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Reflexión · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: 'Mira tu página principal de vídeos. ¿Qué crees que piensa el algoritmo de ti? ¿Acierta?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: '¿Qué busca el algoritmo de una red social?', op: ['Que aprendas', 'Que sigas mirando el mayor tiempo posible', 'Enseñarte lo más importante'], ok: 1 },
        { q: 'Si borras una publicación…', op: ['Desaparece para siempre', 'Puede que alguien ya tenga una captura', 'Nadie la ha visto'], ok: 1 },
        { q: 'Una burbuja en redes es…', op: ['Ver solo un tipo de contenido y opiniones', 'Un filtro de fotos', 'Un grupo privado'], ok: 0 }
      ] }
    ] }
  ] },

/* ---------- ¿Real o IA? ---------- */
{ id: 'real-ia', perfil: 'alumnado', horas: 5, color: '#CDE07A', formato: F,
  titulo: '¿Real o IA?',
  descripcion: 'Bulos, montajes y vídeos falsos: aprende a pararte antes de creer y de compartir.',
  modulos: [
    { id: 'bulos', titulo: 'Por qué nos creemos los bulos', resumen: 'Cómo funcionan · Juego', bloques: [
      { t: 'texto', html: '<p>Un bulo es una mentira que se hace pasar por noticia. Funciona porque toca emociones: <b>miedo, rabia o risa</b>. Cuando algo nos remueve, compartimos antes de pensar.</p><p>Ahora, además, la inteligencia artificial permite crear fotos, voces y vídeos falsos que parecen reales en pocos minutos.</p>' },
      { t: 'clasificar', titulo: '¿Sospechoso o fiable?', opciones: ['Sospechoso', 'Más fiable'], casos: [
        { t: 'Un audio de WhatsApp de «un amigo de un policía» que avisa de algo grave.', ok: 0, ex: 'Fuente imposible de comprobar y mucho miedo. Señales típicas de bulo.' },
        { t: 'Una noticia que aparece en varios medios conocidos, con fecha y fuentes.', ok: 1, ex: 'Si varios medios lo cuentan y citan de dónde sale, es más fiable.' },
        { t: 'Una captura de un supuesto tuit de un famoso, sin enlace.', ok: 0, ex: 'Una captura se puede inventar en segundos. Busca el original.' },
        { t: 'Un vídeo de un político diciendo algo increíble, solo en una cuenta desconocida.', ok: 0, ex: 'Podría ser un vídeo hecho con IA. Comprueba si lo publican medios fiables.' }
      ] },
      { t: 'clave', txt: 'Si te enfada mucho o te asusta mucho, para antes de compartir', color: '#F2B840' }
    ] },
    { id: 'pistas', titulo: 'Pistas para detectar lo falso', resumen: 'Imágenes, voces y vídeos', bloques: [
      { t: 'tarjetas', titulo: 'Mira bien', items: [
        { t: 'Manos y detalles', d: 'Dedos raros, letras sin sentido, fondos que se deforman.' },
        { t: 'Boca y voz', d: 'Labios que no encajan, voz demasiado plana.' },
        { t: 'Fuente', d: '¿Quién lo publicó primero? ¿Existe esa cuenta?' },
        { t: 'Búsqueda inversa', d: 'Busca la imagen en Google Lens para ver de dónde sale.' }
      ] },
      { t: 'texto', html: '<p>Ojo: cada vez es más difícil verlo a simple vista. Por eso la pista más útil no está en la imagen, sino en <b>comprobar la fuente</b>.</p>' },
      { t: 'decision', situacion: 'Te llega una foto de un compañero en una situación vergonzosa. Parece hecha con IA.', opciones: [
        { t: 'La reenvío, total es falsa', tono: 'mal', fbt: 'Hace el mismo daño', fb: 'Aunque sea falsa, humilla a una persona real. Crear o difundir montajes así puede ser delito.' },
        { t: 'No la paso, aviso a mi compañero y a un adulto', tono: 'bien', fbt: 'Eso es', fb: 'Cortas la cadena y ayudas a quien lo sufre.' }
      ] }
    ] },
    { id: 'comprobar', titulo: 'Comprobar antes de compartir', resumen: 'Los tres pasos', bloques: [
      { t: 'tarjetas', titulo: 'Tres pasos', items: [
        { n: '1', t: 'Para', d: 'Respira. ¿Qué emoción me provoca?' },
        { n: '2', t: 'Busca', d: '¿Lo cuentan otros medios? ¿Quién lo dice?' },
        { n: '3', t: 'Decide', d: 'Si no lo puedo comprobar, no lo comparto.' }
      ] },
      { t: 'campos', titulo: 'Prueba real', txt: 'Busca una noticia o vídeo que te haya llegado esta semana y aplica los tres pasos.', campos: [
        { l: '¿Qué era?', ph: 'Describe brevemente' },
        { l: '¿Qué encontraste al buscar?', ph: '' },
        { l: '¿Lo compartirías ahora?', ph: '' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Cuestionario', bloques: [
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: '¿Qué emociones usan más los bulos?', op: ['Aburrimiento', 'Miedo, rabia o risa', 'Calma'], ok: 1 },
        { q: 'La pista más fiable para saber si algo es real es…', op: ['Que tenga muchos likes', 'Comprobar la fuente', 'Que parezca de buena calidad'], ok: 1 },
        { q: 'Una foto falsa que humilla a alguien…', op: ['No hace daño porque es falsa', 'Hace daño igual y difundirla puede ser delito', 'Es una broma'], ok: 1 }
      ] }
    ] }
  ] },

/* ---------- Te quiero, pero dame tu contraseña ---------- */
{ id: 'contrasena', perfil: 'alumnado', horas: 5, color: '#F9C7D3', formato: F,
  titulo: 'Te quiero, pero dame tu contraseña',
  descripcion: 'Celos, control del móvil y relaciones sanas: lo que es amor y lo que no.',
  modulos: [
    { id: 'mitos', titulo: 'Mitos del amor', resumen: 'Lo que nos han contado · Juego', bloques: [
      { t: 'texto', html: '<p>Canciones, series y redes repiten ideas como «los celos son una prueba de amor» o «si me quiere, me lo cuenta todo». Suenan bonitas, pero pueden abrir la puerta al <b>control</b>.</p>' },
      { t: 'clasificar', titulo: '¿Sano o control?', opciones: ['Sano', 'Control'], casos: [
        { t: 'Tu pareja te pide la contraseña del móvil «para que no haya secretos».', ok: 1, ex: 'Tener intimidad no es tener secretos. Pedir la contraseña es una forma de control.' },
        { t: 'Os contáis cómo os ha ido el día porque os apetece.', ok: 0, ex: 'Compartir porque quieres, no porque te obligan, es sano.' },
        { t: 'Se enfada si no contestas a los mensajes en cinco minutos.', ok: 1, ex: 'Exigir respuesta inmediata es control.' },
        { t: 'Quedas con tus amigos y tu pareja te dice «pásalo bien».', ok: 0, ex: 'Respetar tu vida y tus amistades es una señal de relación sana.' },
        { t: 'Te dice qué ropa no debes ponerte para salir.', ok: 1, ex: 'Decidir por ti cómo vestir es control, aunque se diga «por tu bien».' }
      ] },
      { t: 'clave', txt: 'Los celos no son una prueba de amor' }
    ] },
    { id: 'digital', titulo: 'Control a través del móvil', resumen: 'Señales · Caso', bloques: [
      { t: 'tarjetas', titulo: 'Señales en el móvil', items: [
        { t: 'Revisa', d: 'Mira tu móvil o te pide pruebas de con quién hablas.' },
        { t: 'Localiza', d: 'Quiere saber dónde estás todo el rato.' },
        { t: 'Aísla', d: 'Te pide que borres o bloquees a gente.' },
        { t: 'Presiona', d: 'Te pide fotos o cosas que no quieres hacer.' }
      ] },
      { t: 'decision', situacion: 'Tu amiga te cuenta que su novio le revisa el móvil cada día y se enfada si habla con chicos. Ella dice que es porque la quiere mucho.', opciones: [
        { t: 'Le digo que tiene suerte, que se preocupa por ella', tono: 'mal', fbt: 'Refuerzas el mito', fb: 'Eso es control, no cariño. Puede que ella aún no lo vea.' },
        { t: 'Le escucho sin juzgarla, le digo que eso no es normal y que estoy con ella', tono: 'bien', fbt: 'La acompañas', fb: 'Sin presionarla, le das otra mirada y sabe que puede contar contigo. Si la cosa va a más, pedid ayuda a un adulto.' },
        { t: 'Le digo que lo deje ya o que no me hable más', tono: 'medio', fbt: 'Mejor sin ultimátums', fb: 'Si la presionas, puede alejarse de ti y quedarse más sola con él.' }
      ] }
    ] },
    { id: 'sano', titulo: 'Cómo es una relación sana', resumen: 'Ingredientes · Mis límites', bloques: [
      { t: 'tarjetas', titulo: 'Ingredientes', items: [
        { t: 'Confianza', d: 'No hace falta vigilar.' },
        { t: 'Respeto', d: 'Un «no» se acepta.' },
        { t: 'Espacio propio', d: 'Amistades, aficiones, tiempo para ti.' },
        { t: 'Igualdad', d: 'Las decisiones se toman entre los dos.' }
      ] },
      { t: 'campos', titulo: 'Mis límites', txt: 'Es para ti: nadie más lo verá.', campos: [
        { l: 'Algo que no aceptaría en una relación', ph: '' },
        { l: 'Algo que sí quiero en una relación', ph: '' }
      ] },
      { t: 'recursos', titulo: 'Si te pasa a ti o a alguien cercano', items: [
        { num: '016', tel: '016', d: 'Violencia contra las mujeres · gratis, no deja rastro en la factura' },
        { num: '116 111', tel: '116111', d: 'Ayuda a la infancia y la adolescencia' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Reflexión · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: 'Piensa en una canción o serie que te guste. ¿Muestra alguna idea de control como si fuera amor?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Pedir la contraseña del móvil a la pareja es…', op: ['Una prueba de confianza', 'Una forma de control', 'Normal si os queréis'], ok: 1 },
        { q: 'Si una amiga te cuenta que su pareja la controla…', op: ['Le dices que exagera', 'La escuchas sin juzgar y le dices que estás con ella', 'Se lo cuentas a toda la clase'], ok: 1 },
        { q: 'En una relación sana…', op: ['Cada uno tiene su espacio y sus amistades', 'Se comparte todo, también las contraseñas', 'Uno decide por los dos'], ok: 0 }
      ] }
    ] }
  ] },

/* ---------- Fotos que no vuelven (14+) ---------- */
{ id: 'fotos', perfil: 'alumnado', horas: 5, color: '#9FDCE2', formato: F,
  titulo: 'Fotos que no vuelven',
  descripcion: 'Imágenes íntimas, presión para enviarlas y qué hacer si se difunden. A partir de 14 años.',
  modulos: [
    { id: 'presion', titulo: 'La presión para enviar', resumen: 'Cómo aparece · Juego', bloques: [
      { t: 'texto', html: '<p>A veces la petición de una foto íntima llega con cariño («si me quieres…»), con insistencia o con amenazas. Ninguna de esas formas obliga a nada. <b>Decir que no siempre está bien</b>, aunque sea tu pareja.</p><p>Y cuidado con quien no conoces en persona: alguien que te halaga mucho, te pide secretos y quiere fotos puede no ser quien dice ser.</p>' },
      { t: 'clasificar', titulo: '¿Presión o respeto?', opciones: ['Presión', 'Respeto'], casos: [
        { t: '«Si no me la mandas es que no confías en mí.»', ok: 0, ex: 'Usar la confianza para conseguir algo es presión.' },
        { t: '«Vale, no pasa nada, cuando tú quieras hablamos de otra cosa.»', ok: 1, ex: 'Aceptar un no sin enfado es respeto.' },
        { t: 'Alguien que conociste en un juego online te pide una foto y que no se lo cuentes a nadie.', ok: 0, ex: 'Pedir secreto es una señal de alarma muy clara. Cuéntaselo a un adulto.' },
        { t: '«Si no me la mandas, le enseño a todos lo que me contaste.»', ok: 0, ex: 'Es una amenaza. No estás solo o sola: pide ayuda ya.' }
      ] },
      { t: 'clave', txt: 'Un «no» no se negocia', color: '#E04A6E' }
    ] },
    { id: 'difusion', titulo: 'Si una imagen se difunde', resumen: 'Qué hacer · Caso', bloques: [
      { t: 'texto', html: '<p>Si una imagen íntima se difunde, <b>la culpa nunca es de quien aparece</b>. Es de quien la difunde sin permiso, y eso puede ser delito, también para quien la reenvía.</p><ul><li><b>No pagues</b> ni envíes más si te amenazan.</li><li><b>Guarda pruebas</b>: capturas de los mensajes y de quién lo envía.</li><li><b>Cuéntaselo a un adulto de confianza.</b></li><li><b>Pide que la retiren</b> en la red social y en el Canal prioritario de la Agencia de Protección de Datos (aepd.es/canalprioritario).</li></ul>' },
      { t: 'decision', situacion: 'Te llega al móvil una foto íntima de una chica de tu instituto. Te la manda un amigo.', opciones: [
        { t: 'La reenvío al grupo, ya la tiene todo el mundo', tono: 'mal', fbt: 'Así se multiplica el daño', fb: 'Cada reenvío hace más daño y quien reenvía también puede cometer un delito.' },
        { t: 'La borro, no la paso y aviso a un adulto para que se pueda retirar', tono: 'bien', fbt: 'La paras', fb: 'Cortas la cadena y ayudas a que la retiren. Cualquiera puede avisar en el Canal prioritario, aunque no sea quien sale en la foto.' },
        { t: 'La borro y no digo nada', tono: 'medio', fbt: 'No la pasas, bien…', fb: 'Pero sigue circulando. Avisar a un adulto ayuda a frenarlo.' }
      ] },
      { t: 'recursos', titulo: 'Ayuda', items: [
        { num: '017', tel: '017', d: 'Ayuda en internet · gratis y confidencial, de 8 a 23 h' },
        { num: '116 111', tel: '116111', d: 'Ayuda a la infancia y la adolescencia' }
      ] }
    ] },
    { id: 'cuidarse', titulo: 'Cuidarte y cuidar', resumen: 'Mi plan', bloques: [
      { t: 'tarjetas', titulo: 'Para cuidarte', items: [
        { t: 'Piensa antes', d: 'Lo que envías ya no lo controlas.' },
        { t: 'Desconfía', d: 'Perfiles nuevos, halagos rápidos y secretos.' },
        { t: 'No estás solo', d: 'Pedir ayuda no te mete en líos.' },
        { t: 'No culpes', d: 'A quien lo sufre se le apoya, no se le juzga.' }
      ] },
      { t: 'campos', titulo: 'Mi plan', campos: [
        { l: 'Si alguien me presiona, le diré…', ph: '' },
        { l: 'Si pasa algo, se lo contaré a…', ph: '' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Cuestionario', bloques: [
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Si una foto íntima se difunde, la culpa es de…', op: ['Quien aparece en ella', 'Quien la difunde sin permiso', 'Nadie'], ok: 1 },
        { q: 'Si alguien te amenaza con difundir una foto…', op: ['Pagas para que no lo haga', 'Guardas pruebas y se lo cuentas a un adulto', 'Envías otra para calmarle'], ok: 1 },
        { q: 'Reenviar una imagen íntima de otra persona…', op: ['No tiene consecuencias si ya circula', 'Puede ser delito y multiplica el daño', 'Está bien si es de broma'], ok: 1 }
      ] }
    ] }
  ] },

/* ---------- Odio en un clic ---------- */
{ id: 'odio', perfil: 'alumnado', horas: 5, color: '#F9C7D3', formato: F,
  titulo: 'Odio en un clic',
  descripcion: 'Discursos de odio en redes: cómo reconocerlos y responder sin entrar en la pelea.',
  modulos: [
    { id: 'que', titulo: '¿Qué es el discurso de odio?', resumen: 'Reconocerlo · Juego', bloques: [
      { t: 'texto', html: '<p>El discurso de odio ataca a personas <b>por lo que son</b>: su origen, su color de piel, su religión, su orientación sexual, si tienen una discapacidad… No es lo mismo que una opinión o una crítica: busca humillar, excluir o señalar a un grupo.</p>' },
      { t: 'clasificar', titulo: '¿Crítica u odio?', opciones: ['Crítica', 'Odio'], casos: [
        { t: '«No me gusta cómo ha jugado este equipo hoy.»', ok: 0, ex: 'Es una opinión sobre algo que han hecho.' },
        { t: '«Los de ese país son todos unos ladrones.»', ok: 1, ex: 'Culpa a todo un grupo por su origen. Es discurso de odio.' },
        { t: 'Memes que se ríen de alguien por ser gay.', ok: 1, ex: 'Aunque sea en forma de broma, humilla por quién es.' },
        { t: '«Creo que esta ley no es buena por estos motivos.»', ok: 0, ex: 'Es una opinión argumentada, se esté de acuerdo o no.' }
      ] },
      { t: 'clave', txt: 'Criticar lo que alguien hace no es lo mismo que atacar lo que alguien es', color: '#A9CB3F' }
    ] },
    { id: 'responder', titulo: 'Responder sin entrar en la pelea', resumen: 'Opciones · Caso', bloques: [
      { t: 'tarjetas', titulo: 'Qué puedes hacer', items: [
        { t: 'No lo alimentes', d: 'No compartas ni des like, ni para criticarlo.' },
        { t: 'Denuncia', d: 'Usa la opción de reportar de la red.' },
        { t: 'Apoya', d: 'Escribe a quien lo recibe: no está solo.' },
        { t: 'Contradice con calma', d: 'Un dato o una pregunta, sin insultar.' }
      ] },
      { t: 'decision', situacion: 'En el grupo de clase alguien sube un meme que se ríe de una compañera por su religión.', opciones: [
        { t: 'Respondo insultando al que lo ha subido', tono: 'medio', fbt: 'Entiendes el enfado, pero…', fb: 'Entrar al insulto suele hacer más grande la pelea. Hay formas más eficaces.' },
        { t: 'Escribo «esto no tiene gracia» y le escribo a ella en privado', tono: 'bien', fbt: 'Pones un límite y apoyas', fb: 'Un mensaje claro y sin insultos frena a otros, y ella sabe que no está sola.' },
        { t: 'Pongo una risa para no quedar mal', tono: 'mal', fbt: 'Así crece', fb: 'Cada risa le dice al que lo sube que puede seguir.' }
      ] }
    ] },
    { id: 'yo', titulo: 'Lo que yo puedo cambiar', resumen: 'Mi compromiso', bloques: [
      { t: 'texto', html: '<p>Muchas veces no hace falta ser un héroe: basta con <b>no reír</b>, <b>no reenviar</b> y <b>no dejar sola</b> a la persona atacada. Cuando varias personas lo hacen, el odio pierde público.</p>' },
      { t: 'campos', titulo: 'Mi compromiso', campos: [
        { l: 'Algo que dejaré de hacer en redes', ph: 'Ej.: reírme de memes que humillan' },
        { l: 'Algo que haré cuando vea odio', ph: 'Ej.: reportarlo y escribir a la persona' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Reflexión · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: '¿Has visto alguna vez un mensaje de odio en tus redes? ¿Qué hiciste y qué harías ahora?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'El discurso de odio ataca a personas por…', op: ['Lo que hacen mal', 'Lo que son: origen, religión, orientación…', 'Sus opiniones de fútbol'], ok: 1 },
        { q: 'Compartir un mensaje de odio para criticarlo…', op: ['Ayuda a frenarlo', 'Le da más difusión', 'No cambia nada'], ok: 1 },
        { q: '¿Qué hace que el odio pierda fuerza?', op: ['Que nadie se ría ni lo comparta', 'Responder con más insultos', 'Ignorar a la persona atacada'], ok: 0 }
      ] }
    ] }
  ] },

/* ---------- Lo que el filtro no enseña ---------- */
{ id: 'filtro', perfil: 'alumnado', horas: 5, color: '#FDF4DE', formato: F,
  titulo: 'Lo que el filtro no enseña',
  descripcion: 'Comparación, filtros e imagen en redes: cómo afecta a cómo te ves.',
  modulos: [
    { id: 'escaparate', titulo: 'Las redes son un escaparate', resumen: 'Lo que no se ve · Juego', bloques: [
      { t: 'texto', html: '<p>En redes casi nadie enseña su peor día. Vemos la mejor foto de entre veinte, con buena luz, con filtro y, a veces, retocada. Y la comparamos con nuestra vida entera, la de verdad.</p>' },
      { t: 'clasificar', titulo: '¿Lo ves en la foto?', opciones: ['Se ve', 'No se ve'], casos: [
        { t: 'Las 30 fotos que se hizo antes de elegir esa.', ok: 1, ex: 'Solo ves la elegida.' },
        { t: 'El filtro que suaviza la piel y cambia la cara.', ok: 1, ex: 'Muchos filtros ya no se notan a simple vista.' },
        { t: 'Que esa marca le regaló la ropa a cambio de publicidad.', ok: 1, ex: 'No siempre se avisa de que es publicidad.' },
        { t: 'Que la persona está sonriendo.', ok: 0, ex: 'Eso sí se ve. Lo que no sabes es cómo se sentía.' }
      ] },
      { t: 'clave', txt: 'Comparas tu vida entera con su mejor foto', color: '#F2B840' }
    ] },
    { id: 'cuerpo', titulo: 'Tu cuerpo no es un filtro', resumen: 'Comparación · Caso', bloques: [
      { t: 'texto', html: '<p>Ver una y otra vez cuerpos «perfectos» hace que el nuestro nos parezca peor. Pero esos cuerpos son una minoría, están retocados o son el resultado de un trabajo, luz y ángulos. <b>Los cuerpos reales son diversos.</b></p><p>Si notas que mirar ciertas cuentas te hace sentir mal contigo, es una buena señal para dejar de seguirlas.</p>' },
      { t: 'decision', situacion: 'Después de un rato en redes te sientes peor con tu cuerpo.', opciones: [
        { t: 'Sigo mirando para ver cómo «mejorar»', tono: 'mal', fbt: 'El bucle sigue', fb: 'Más comparación suele traer más malestar.' },
        { t: 'Dejo de seguir esas cuentas y sigo otras que me hagan sentir bien', tono: 'bien', fbt: 'Cuidas lo que ves', fb: 'Tú decides qué entra en tu pantalla. Y si el malestar sigue, háblalo con alguien.' }
      ] }
    ] },
    { id: 'limpieza', titulo: 'Haz limpieza', resumen: 'Mi pantalla', bloques: [
      { t: 'campos', titulo: 'Revisa a quién sigues', txt: 'Mira las últimas cuentas que te han salido.', campos: [
        { l: 'Una cuenta que me hace sentir peor', ph: 'No hace falta decir cuál' },
        { l: 'Una cuenta que me hace sentir bien o me enseña algo', ph: '' },
        { l: 'Algo que me gusta de mí que no sale en ninguna foto', ph: '' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Cuestionario', bloques: [
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Cuando miras redes, comparas…', op: ['Vidas iguales', 'Tu vida entera con su mejor foto', 'Datos reales'], ok: 1 },
        { q: 'Si una cuenta te hace sentir mal contigo…', op: ['Hay que seguir mirándola', 'Puedes dejar de seguirla', 'Es culpa tuya'], ok: 1 },
        { q: 'Los cuerpos reales son…', op: ['Como los de las redes', 'Diversos', 'Todos iguales'], ok: 1 }
      ] }
    ] }
  ] },

/* ---------- Los chicos no lloran ---------- */
{ id: 'chicos', perfil: 'alumnado', horas: 5, color: '#CDE07A', formato: F,
  titulo: 'Los chicos no lloran (y otras mentiras)',
  descripcion: 'Presión del grupo, emociones y formas de ser chico sin tener que demostrar nada.',
  modulos: [
    { id: 'frases', titulo: 'Frases que pesan', resumen: 'Lo que se dice · Juego', bloques: [
      { t: 'texto', html: '<p>«No llores», «no seas nenaza», «aguántate como un hombre». Son frases que muchos chicos oyen desde pequeños. Enseñan a esconder lo que sienten y a demostrar todo el rato que son fuertes.</p><p>Eso tiene un coste: guardarse el miedo o la tristeza no hace que desaparezcan.</p>' },
      { t: 'clasificar', titulo: '¿Te ayuda o te encierra?', opciones: ['Ayuda', 'Encierra'], casos: [
        { t: '«Los hombres no lloran.»', ok: 1, ex: 'Llorar es humano. Esconderlo no hace a nadie más fuerte.' },
        { t: '«Si estás mal, puedes contármelo.»', ok: 0, ex: 'Abre la puerta a hablar.' },
        { t: '«Si no te pegas, eres un cobarde.»', ok: 1, ex: 'Ser valiente también es saber irse de una pelea.' },
        { t: '«Me gusta bailar y me da igual lo que digan.»', ok: 0, ex: 'Hacer lo que te gusta sin pedir permiso al grupo.' }
      ] },
      { t: 'clave', txt: 'Ser fuerte no es no sentir: es saber qué hacer con lo que sientes', color: '#A9CB3F' }
    ] },
    { id: 'grupo', titulo: 'La presión del grupo', resumen: 'Demostrar · Caso', bloques: [
      { t: 'texto', html: '<p>En algunos grupos hay que demostrar todo el rato: quién se atreve a más, quién es más duro, quién se ríe más fuerte de otro. A veces hacemos cosas que no queremos solo para no quedar mal.</p>' },
      { t: 'decision', situacion: 'Tus amigos se están riendo de un chico de clase porque «parece una chica». Te miran para que te rías tú también.', opciones: [
        { t: 'Me río para no quedar mal', tono: 'mal', fbt: 'Le das la razón al grupo', fb: 'Y al chico le llega otra risa más. Es justo la presión de la que hablamos.' },
        { t: 'No me río y cambio de tema', tono: 'medio', fbt: 'Ya es algo', fb: 'No participas. Si te atreves, decir «déjalo ya» ayuda todavía más.' },
        { t: 'Les digo «déjalo ya, no tiene gracia»', tono: 'bien', fbt: 'Valiente de verdad', fb: 'Hace falta valor. Muchas veces otros piensan lo mismo y solo esperaban a que alguien lo dijera.' }
      ] }
    ] },
    { id: 'emociones', titulo: 'Ponerle nombre a lo que sientes', resumen: 'Emociones · Para ti', bloques: [
      { t: 'tarjetas', titulo: 'Debajo del enfado puede haber…', items: [
        { t: 'Miedo', d: 'A quedar mal, a perder algo.' },
        { t: 'Tristeza', d: 'Por algo que ha pasado en casa o con amigos.' },
        { t: 'Vergüenza', d: 'Por un error o por algo que dijeron de ti.' },
        { t: 'Cansancio', d: 'De tener que demostrar siempre.' }
      ] },
      { t: 'campos', titulo: 'Para ti', txt: 'Nadie más lo verá.', campos: [
        { l: 'Una emoción que me cuesta enseñar', ph: '' },
        { l: 'Una persona con la que podría hablarla', ph: '' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Reflexión · Cuestionario', bloques: [
      { t: 'reflexion', pregunta: '¿Qué frase de este curso te has dicho alguna vez (o te han dicho)? ¿Cómo te la cambiarías?' },
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'Guardarse lo que sientes…', op: ['Hace que desaparezca', 'No lo hace desaparecer', 'Te hace más fuerte'], ok: 1 },
        { q: 'Ser valiente también es…', op: ['No echarse atrás nunca en una pelea', 'Decir «déjalo ya» cuando el grupo se pasa', 'No llorar'], ok: 1 },
        { q: 'Debajo del enfado puede haber…', op: ['Solo enfado', 'Miedo, tristeza o vergüenza', 'Nada'], ok: 1 }
      ] }
    ] }
  ] },

/* ---------- No estoy bien, ¿y ahora? ---------- */
{ id: 'no-estoy-bien', perfil: 'alumnado', horas: 5, color: '#9FDCE2', formato: F,
  titulo: 'No estoy bien, ¿y ahora?',
  descripcion: 'Reconocer cuándo algo nos supera, cuidarnos y pedir ayuda, para ti o para un amigo.',
  modulos: [
    { id: 'normal', titulo: 'Estar mal también es normal', resumen: 'Cuándo preocuparse · Juego', bloques: [
      { t: 'texto', html: '<p>Todo el mundo tiene días malos: un examen, una discusión, una ruptura. Sentirse triste, nervioso o enfadado es parte de la vida. Pero si ese malestar <b>dura semanas</b>, no te deja dormir, estudiar o estar con tus amigos, es momento de pedir ayuda.</p>' },
      { t: 'clasificar', titulo: '¿Un mal día o algo más?', opciones: ['Un mal día', 'Pedir ayuda'], casos: [
        { t: 'Estar de bajón la tarde después de suspender un examen.', ok: 0, ex: 'Es una reacción normal. Si se pasa en unos días, está bien.' },
        { t: 'Llevar semanas sin ganas de nada, ni de lo que antes te gustaba.', ok: 1, ex: 'Cuando dura y te quita las ganas de todo, es hora de hablarlo.' },
        { t: 'No poder dormir casi nunca porque das muchas vueltas a las cosas.', ok: 1, ex: 'Si se repite, merece la pena contárselo a alguien.' },
        { t: 'Estar nervioso la noche antes de un partido importante.', ok: 0, ex: 'Los nervios antes de algo importante son normales.' }
      ] },
      { t: 'clave', txt: 'Pedir ayuda no es ser débil: es cuidarte' }
    ] },
    { id: 'cuidarme', titulo: 'Cosas que ayudan', resumen: 'Para el día a día', bloques: [
      { t: 'tarjetas', titulo: 'Pequeñas cosas que ayudan', items: [
        { t: 'Dormir', d: 'Lo que más afecta al ánimo.' },
        { t: 'Moverte', d: 'Andar, bailar, deporte: lo que te guste.' },
        { t: 'Hablar', d: 'Contar lo que te pasa a alguien de confianza.' },
        { t: 'Desconectar', d: 'Ratos sin pantalla, sobre todo de noche.' }
      ] },
      { t: 'campos', titulo: 'Mi caja de herramientas', txt: 'Para ti. Piensa en lo que a ti te funciona.', campos: [
        { l: 'Algo que me calma cuando estoy nervioso o nerviosa', ph: '' },
        { l: 'Algo que me anima cuando estoy de bajón', ph: '' },
        { l: 'Una persona a la que puedo escribir', ph: '' }
      ] }
    ] },
    { id: 'amigo', titulo: 'Si es un amigo quien no está bien', resumen: 'Cómo ayudar · Caso', bloques: [
      { t: 'texto', html: '<p>A veces es un amigo o una amiga quien está mal. No hace falta tener las palabras perfectas: <b>escuchar</b>, no juzgar y no dejarle solo ya ayuda mucho.</p><p>Si te cuenta algo que te preocupa de verdad, como que piensa en hacerse daño, <b>díselo a un adulto aunque te pida que no lo hagas</b>. No es traicionarle: es cuidarle.</p>' },
      { t: 'decision', situacion: 'Una amiga te dice que está muy mal desde hace tiempo y que no se lo cuentes a nadie.', opciones: [
        { t: 'Le digo que se le pasará y cambio de tema', tono: 'mal', fbt: 'Se puede sentir sola', fb: 'Quitarle importancia puede hacer que no vuelva a contarlo.' },
        { t: 'La escucho, le digo que gracias por contármelo y la animo a hablar con un adulto, y la acompaño', tono: 'bien', fbt: 'La cuidas', fb: 'Escuchas y la acercas a la ayuda. Si ves que corre peligro, avisa a un adulto aunque no quiera.' }
      ] },
      { t: 'recursos', titulo: 'Si necesitas hablar con alguien', items: [
        { num: '116 111', tel: '116111', d: 'Ayuda a la infancia y la adolescencia · gratis' },
        { num: '024', tel: '024', d: 'Si piensas en hacerte daño · gratis, 24 h' }
      ] },
      { t: 'texto', html: '<p>En una emergencia, llama al <b>112</b>.</p>' }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Cuestionario', bloques: [
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: '¿Cuándo es buena idea pedir ayuda?', op: ['Solo si es muy grave', 'Cuando el malestar dura y no te deja hacer tu vida', 'Nunca, se pasa solo'], ok: 1 },
        { q: 'Si un amigo te cuenta que piensa en hacerse daño…', op: ['Guardas el secreto', 'Se lo dices a un adulto aunque te pida que no', 'Cambias de tema'], ok: 1 },
        { q: '¿Qué afecta mucho al ánimo?', op: ['Dormir poco', 'El color de la ropa', 'La hora de comer'], ok: 0 }
      ] }
    ] }
  ] },

/* ---------- Arreglarlo entre nosotros ---------- */
{ id: 'mediacion', perfil: 'alumnado', horas: 5, color: '#F2B840', formato: F,
  titulo: 'Arreglarlo entre nosotros',
  descripcion: 'Mediación entre iguales: resolver conflictos hablando, sin ganadores ni perdedores.',
  modulos: [
    { id: 'conflicto', titulo: 'El conflicto no es el problema', resumen: 'Cómo lo afrontamos · Juego', bloques: [
      { t: 'texto', html: '<p>Los conflictos son normales: pensamos distinto, queremos cosas distintas. El problema no es el conflicto, sino <b>cómo lo afrontamos</b>. Podemos huir, imponernos, ceder siempre… o buscar una solución en la que los dos ganen algo.</p>' },
      { t: 'clasificar', titulo: '¿Ayuda a arreglarlo?', opciones: ['Ayuda', 'Lo empeora'], casos: [
        { t: 'Hablar cuando los dos estáis más tranquilos.', ok: 0, ex: 'En caliente es difícil escucharse.' },
        { t: 'Contarlo en el grupo de clase para que todos te den la razón.', ok: 1, ex: 'Meter público hace que nadie quiera ceder.' },
        { t: 'Decir «me sentí mal cuando…» en lugar de «tú siempre…».', ok: 0, ex: 'Hablar de lo que sientes no ataca y abre la conversación.' },
        { t: 'Hacer como que no pasa nada durante semanas.', ok: 1, ex: 'Lo que no se habla suele crecer.' }
      ] },
      { t: 'clave', txt: 'Ataca el problema, no a la persona', color: '#A9CB3F' }
    ] },
    { id: 'mediar', titulo: 'Qué hace una persona mediadora', resumen: 'Los pasos', bloques: [
      { t: 'tarjetas', titulo: 'Los pasos de la mediación', items: [
        { n: '1', t: 'Normas', d: 'Turnos, sin insultos, lo que se dice se queda ahí.' },
        { n: '2', t: 'Cada versión', d: 'Cada parte cuenta lo que pasó sin interrupciones.' },
        { n: '3', t: 'Qué necesito', d: 'Debajo de cada postura hay una necesidad.' },
        { n: '4', t: 'Ideas', d: 'Entre todos se buscan soluciones.' },
        { n: '5', t: 'Acuerdo', d: 'Se elige una y se revisa más adelante.' }
      ] },
      { t: 'texto', html: '<p>La persona mediadora <b>no juzga ni decide</b>: ayuda a que las dos partes se escuchen y encuentren su propia solución. Por eso tiene que ser neutral.</p>' }
    ] },
    { id: 'practica', titulo: 'A practicar', resumen: 'Caso · Tu propuesta', bloques: [
      { t: 'decision', titulo: 'Eres la persona mediadora', situacion: 'Dos compañeras discuten porque una contó un secreto de la otra. Las dos están muy enfadadas.', opciones: [
        { t: 'Le digo a la que lo contó que lo hizo fatal', tono: 'mal', fbt: 'Dejas de ser neutral', fb: 'Si tomas partido, la otra parte deja de confiar en la mediación.' },
        { t: 'Recuerdo las normas y pido que cada una cuente cómo lo vivió, por turnos', tono: 'bien', fbt: 'Así empieza una mediación', fb: 'Cada una se siente escuchada y baja la tensión. Después podréis buscar soluciones.' }
      ] },
      { t: 'campos', titulo: 'Busca soluciones', txt: 'Para el caso anterior.', campos: [
        { l: '¿Qué puede necesitar la que se siente traicionada?', ph: '' },
        { l: '¿Qué puede necesitar la que lo contó?', ph: '' },
        { l: 'Una solución que podría valer a las dos', ph: '' }
      ] }
    ] },
    { id: 'reto', titulo: 'Reto final', resumen: 'Cuestionario', bloques: [
      { t: 'test', titulo: 'Cuestionario final', preguntas: [
        { q: 'La persona mediadora…', op: ['Decide quién tiene razón', 'Ayuda a que las partes se escuchen y encuentren su solución', 'Castiga a quien empezó'], ok: 1 },
        { q: '«Me sentí mal cuando…» es mejor que…', op: ['«Tú siempre…»', '«Lo siento»', '«Vale»'], ok: 0 },
        { q: 'El último paso de una mediación es…', op: ['Un castigo', 'Un acuerdo que se revisa', 'Olvidarlo'], ok: 1 }
      ] }
    ] }
  ] }
);
})();
