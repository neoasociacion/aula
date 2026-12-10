/* Aula NEO · ampliación de los cursos de alumnado (dic 2026). */

/* ---------- ¿Es broma o es acoso? ---------- */
AMPLIAR('acoso', {
  extra: {
    broma: [
      { t: 'completar', titulo: 'Completa', instruccion: 'Elige la palabra que falta.', texto: 'Hay acoso cuando se [[repite|olvida|acaba]] en el tiempo, hay [[intención|casualidad|prisa]] de hacer daño y una persona tiene más [[poder|suerte|amigos]] que la otra.' }
    ],
    ciber: [
      { t: 'ordenar', titulo: 'Si te ciberacosan', instruccion: 'Ordena los pasos con las flechas.', pasos: ['No respondas ni te pongas a su nivel', 'Haz capturas: guarda las pruebas', 'Bloquea y denuncia en la red social', 'Cuéntaselo a un adulto de confianza'], ex: 'Primero no alimentar, luego guardar pruebas antes de bloquear (si no, se pierden), y siempre pedir ayuda.' }
    ]
  },
  nuevos: [
    { id: 'testigo', titulo: 'Tú puedes cambiarlo', resumen: 'Opinar · Relacionar · Escribir', bloques: [
      { t: 'texto', html: '<p>La mayoría de las veces, el acoso pasa delante de otras personas. Y lo que hacen esas personas cambia mucho las cosas: cuando alguien se pone del lado de quien lo sufre, el acoso suele durar menos.</p><p>No hace falta enfrentarse a nadie. Hay formas de ayudar <b>sin ponerte en peligro</b>.</p>' },
      { t: 'opinion', situacion: 'Muchos chicos y chicas dicen que no se meten porque tienen miedo de que después la tomen con ellos.', pregunta: '«Si defiendo a alguien, me puede tocar a mí.»', pensar: 'Es un miedo real. Por eso hay formas de ayudar sin exponerse: hablar en privado con quien lo sufre, ir juntos a un adulto o no reírse. Cuando varias personas hacen algo, el riesgo baja para todas.' },
      { t: 'emparejar', titulo: 'Relaciona', instruccion: '¿Qué puedes hacer en cada situación?', pares: [
        { a: 'En el recreo siempre dejan solo a un compañero', b: 'Invitarle a jugar con tu grupo' },
        { a: 'Circula un meme humillante sobre alguien', b: 'No compartirlo y avisar a un adulto' },
        { a: 'Ves cómo insultan a alguien y no te atreves a decir nada', b: 'Hablar luego con esa persona en privado' },
        { a: 'Una amiga te cuenta que lo está pasando mal', b: 'Escucharla y acompañarla a pedir ayuda' }
      ] },
      { t: 'abierta', pregunta: 'Escribe un mensaje corto que le mandarías a alguien que está sufriendo acoso.', modelo: 'Oye, he visto lo que te están haciendo y no está bien. No estás solo. Si quieres, vamos juntos a hablar con la tutora. Yo te acompaño.' }
    ] }
  ]
});

/* ---------- Dinero fácil ---------- */
AMPLIAR('dinero', {
  extra: {
    trampa: [
      { t: 'completar', titulo: 'Completa', texto: 'Las apuestas enganchan por la [[sorpresa|calma|lógica]] y por la sensación de que [[casi|nunca|siempre]] ganas. En España, apostar es ilegal para [[menores|adultos|turistas]].' }
    ]
  },
  nuevos: [
    { id: 'publicidad', titulo: 'Publicidad que no lo parece', resumen: 'Trucos · Opinar · Relacionar', bloques: [
      { t: 'texto', html: '<p>La publicidad de apuestas y de «dinero fácil» no siempre parece publicidad: un streamer que abre cajas en directo, un futbolista con la camiseta de una casa de apuestas, un «bono de bienvenida» que te regala dinero para empezar o un amigo que te pasa un código.</p>' },
      { t: 'emparejar', titulo: 'Relaciona el truco con lo que busca', pares: [
        { a: 'Bono de bienvenida de 50 €', b: 'Que empieces a jugar sin sentir que arriesgas' },
        { a: 'Un streamer famoso abriendo cajas', b: 'Que lo veas como algo normal y divertido' },
        { a: 'Código de amigo con premio', b: 'Que metas a más gente' },
        { a: 'Mensaje de «última oportunidad»', b: 'Que decidas con prisa, sin pensar' }
      ] },
      { t: 'opinion', pregunta: '«Los deportistas y streamers famosos no deberían anunciar apuestas.»', pensar: 'Hay quien piensa que es su trabajo y cada uno decide. Otras personas creen que influyen mucho en adolescentes. Fíjate: ¿cambia tu opinión sobre una apuesta si la anuncia alguien que admiras?' },
      { t: 'abierta', pregunta: 'Un amigo te dice que ha ganado 40 € apostando y que es muy fácil. ¿Qué le dirías?', modelo: 'Me alegro, pero ten cuidado: lo que se ve son las veces que se gana, no las que se pierde. Y la casa siempre gana a la larga. Si un día te ves apostando para recuperar, para y habla con alguien.' }
    ] }
  ]
});

/* ---------- Lo que las redes saben de ti ---------- */
AMPLIAR('redes', {
  extra: {
    huella: [
      { t: 'emparejar', titulo: '¿Qué dice de ti?', instruccion: 'Relaciona lo que publicas con lo que cuenta sin que te des cuenta.', pares: [
        { a: 'Foto con el uniforme del instituto', b: 'Dónde estudias' },
        { a: 'Historia en directo desde casa', b: 'Dónde vives y cuándo estás' },
        { a: 'Fotos de tus planes cada fin de semana', b: 'Tus rutinas y tus horarios' },
        { a: 'Etiquetar a tus amigos', b: 'Con quién te juntas' }
      ] }
    ]
  },
  nuevos: [
    { id: 'tiempo', titulo: '¿Quién controla tu tiempo?', resumen: 'Completar · Opinar · Tu plan', bloques: [
      { t: 'texto', html: '<p>Las aplicaciones están diseñadas para que no las cierres: vídeos que empiezan solos, avisos, rachas que no quieres perder. No es que tengas poca fuerza de voluntad: <b>al otro lado hay equipos enteros pensando cómo engancharte</b>.</p><p>La buena noticia es que hay trucos para recuperar el control.</p>' },
      { t: 'completar', titulo: 'Completa', texto: 'Si quito las [[notificaciones|fotos|canciones]], el móvil me llama menos. Si dejo el móvil [[fuera|dentro|debajo]] de la habitación por la noche, duermo mejor. Las rachas están pensadas para que vuelva [[cada día|nunca|una vez al mes]].' },
      { t: 'opinion', pregunta: '«Debería haber una edad mínima más alta para tener redes sociales.»', pensar: 'Hay quien cree que protegería a los más jóvenes y quien piensa que es mejor aprender a usarlas con ayuda. Hoy la mayoría de redes ya piden 13 años en sus normas, aunque mucha gente entra antes.' },
      { t: 'campos', titulo: 'Mi plan de una semana', txt: 'Elige dos cambios y pruébalos.', campos: [
        { l: 'Cambio 1', ph: 'Ej.: quitar avisos de una aplicación' },
        { l: 'Cambio 2', ph: 'Ej.: nada de móvil la última media hora del día' }
      ] }
    ] }
  ]
});

/* ---------- ¿Real o IA? ---------- */
AMPLIAR('real-ia', {
  extra: {
    bulos: [
      { t: 'completar', titulo: 'Completa', texto: 'Un bulo es una [[mentira|noticia verdadera|opinión]] que se hace pasar por noticia. Se comparte rápido porque nos provoca [[emociones|sueño|hambre]] fuertes.' }
    ]
  },
  nuevos: [
    { id: 'usar', titulo: 'Usar la IA con cabeza', resumen: 'Opinar · Relacionar · Escribir', bloques: [
      { t: 'texto', html: '<p>La inteligencia artificial puede ayudarte a estudiar: explicarte algo de otra forma, hacerte preguntas para repasar o darte ideas. Pero también se equivoca, se inventa cosas y, si haces que lo haga todo por ti, <b>no aprendes</b>.</p><p>Y hay una línea roja: <b>nunca la uses para crear imágenes o audios falsos de personas reales</b>.</p>' },
      { t: 'emparejar', titulo: '¿Buena idea?', instruccion: 'Relaciona cada uso con lo que supone.', pares: [
        { a: 'Pedirle que te explique un tema con un ejemplo', b: 'Te ayuda a entender' },
        { a: 'Copiar su redacción y entregarla como tuya', b: 'No aprendes y puede ser trampa' },
        { a: 'Hacer una foto falsa de un compañero', b: 'Hace daño y puede ser delito' },
        { a: 'Pedirle preguntas para repasar un examen', b: 'Te ayuda a estudiar' }
      ] },
      { t: 'opinion', pregunta: '«Usar la IA para hacer los deberes es hacer trampa.»', pensar: 'Depende de cómo se use. Pedirle que lo haga por ti no te enseña nada. Usarla como un profe particular que te explica y te pregunta, sí. ¿Dónde pondrías tú el límite?' },
      { t: 'abierta', pregunta: 'Escribe una pregunta que le harías a una IA para que te ayude a estudiar (sin que te haga el trabajo).', modelo: 'Explícame la fotosíntesis como si tuviera 12 años y después hazme cinco preguntas para comprobar si lo he entendido. No me des las respuestas hasta que yo conteste.' }
    ] }
  ]
});

/* ---------- Te quiero, pero dame tu contraseña ---------- */
AMPLIAR('contrasena', {
  extra: {
    mitos: [
      { t: 'completar', titulo: 'Desmonta el mito', texto: 'Los celos no son una prueba de [[amor|confianza|respeto]]. Tener intimidad no es tener [[secretos|amigos|problemas]]. Un «no» se [[respeta|negocia|discute]].' }
    ]
  },
  nuevos: [
    { id: 'limites', titulo: 'Poner límites', resumen: 'Ordenar · Opinar · Responder', bloques: [
      { t: 'texto', html: '<p>Poner un límite es decir con claridad qué no aceptas. Se puede hacer con calma y sin insultar. Si la otra persona no lo respeta, eso ya te da información sobre la relación.</p>' },
      { t: 'ordenar', titulo: 'Cómo poner un límite', instruccion: 'Ordena los pasos.', pasos: ['Piensa qué es lo que no te gusta', 'Díselo con calma y en primera persona: «No me gusta que…»', 'Explica qué necesitas: «Necesito que…»', 'Fíjate en si lo respeta', 'Si no lo respeta, habla con alguien de confianza'] },
      { t: 'opinion', pregunta: '«Si sospechas que tu pareja te engaña, está justificado mirarle el móvil.»', pensar: 'Si no hay confianza, mirar el móvil no la arregla: la rompe más. Es mejor hablarlo o plantearse si esa relación te hace bien.' },
      { t: 'abierta', pregunta: 'Tu pareja te escribe: «¿Con quién hablas? Pásame captura del chat». ¿Qué le responderías?', modelo: 'Estoy hablando con mis amigos. No te voy a mandar capturas: confío en ti y necesito que tú confíes en mí. Si algo te preocupa, lo hablamos.' }
    ] }
  ]
});

/* ---------- Fotos que no vuelven ---------- */
AMPLIAR('fotos', {
  extra: {
    difusion: [
      { t: 'ordenar', titulo: 'Si te amenazan con una foto', instruccion: 'Ordena qué hacer.', pasos: ['No pagues ni envíes nada más', 'Haz capturas de los mensajes', 'Cuéntaselo a un adulto de confianza', 'Denúncialo en la red y pide que lo retiren'], ex: 'Lo primero es no ceder: pagar o enviar más casi nunca para la amenaza.' }
    ]
  },
  nuevos: [
    { id: 'imagen', titulo: 'Tu imagen es tuya', resumen: 'Relacionar · Opinar', bloques: [
      { t: 'texto', html: '<p>No solo las fotos íntimas: <b>cualquier foto en la que salga una persona es un dato suyo</b>. Antes de subir una foto de otra persona, hay que preguntarle. Y tú también tienes derecho a pedir que quiten una foto tuya.</p>' },
      { t: 'emparejar', titulo: '¿Hace falta preguntar?', pares: [
        { a: 'Subir una foto de grupo de la excursión', b: 'Sí, a quienes salen' },
        { a: 'Subir una foto de tu paisaje favorito', b: 'No, no sale nadie' },
        { a: 'Compartir una foto en la que alguien sale mal', b: 'Sí, y mejor no subirla' },
        { a: 'Publicar un vídeo de un profe en clase', b: 'Sí, y además puede traer problemas serios' }
      ] },
      { t: 'opinion', pregunta: '«Subir una foto de grupo sin preguntar no es para tanto.»', pensar: 'Para ti puede ser una foto más, pero quizá alguien no quiere que se vea dónde está o con quién. Preguntar cuesta muy poco.' },
      { t: 'abierta', pregunta: 'Un amigo ha subido una foto tuya que no te gusta. Escribe cómo le pedirías que la quite.', modelo: 'Oye, ¿puedes quitar la foto de ayer? No me gusta cómo salgo y prefiero que no esté subida. Gracias.' }
    ] }
  ]
});

/* ---------- Odio en un clic ---------- */
AMPLIAR('odio', {
  extra: {
    que: [
      { t: 'completar', titulo: 'Completa', texto: 'El discurso de odio ataca a las personas por lo que [[son|hacen mal|opinan de fútbol]]. Una crítica habla de lo que alguien [[hace|es|parece]].' }
    ]
  },
  nuevos: [
    { id: 'humor', titulo: '¿Es solo humor?', resumen: 'Opinar · Relacionar · Escribir', bloques: [
      { t: 'texto', html: '<p>Mucho odio llega disfrazado de broma: memes, chistes, «es que no tienes humor». El humor puede ser maravilloso, pero cuando siempre se ríe de los mismos grupos, <b>refuerza la idea de que valen menos</b>.</p>' },
      { t: 'opinion', pregunta: '«Con el humor se puede bromear de todo.»', pensar: 'Hay quien defiende que el humor no tiene límites. Otra pregunta útil es: ¿de quién se ríe la broma? No es lo mismo reírse con alguien que reírse de alguien que ya lo pasa mal.' },
      { t: 'emparejar', titulo: '¿Reírse con o reírse de?', pares: [
        { a: 'Un chiste sobre lo mal que juega tu equipo', b: 'Reírse con' },
        { a: 'Un meme que imita el acento de un compañero extranjero', b: 'Reírse de' },
        { a: 'Bromear con un amigo sobre algo que a él también le hace gracia', b: 'Reírse con' },
        { a: 'Un vídeo que se burla de una persona con discapacidad', b: 'Reírse de' }
      ] },
      { t: 'abierta', pregunta: 'Alguien sube un chiste racista al grupo y dice «es broma, no te piques». ¿Qué responderías sin insultar?', modelo: 'No me hace gracia. Puede que tú lo veas como broma, pero a alguien del grupo le puede doler. Prefiero que no se suban cosas así.' }
    ] }
  ]
});

/* ---------- Lo que el filtro no enseña ---------- */
AMPLIAR('filtro', {
  extra: {
    escaparate: [
      { t: 'completar', titulo: 'Completa', texto: 'En redes vemos la [[mejor|única|peor]] foto de muchas. Muchos filtros ya no se [[notan|venden|borran]]. Comparamos nuestra vida [[entera|perfecta|de redes]] con su mejor momento.' }
    ]
  },
  nuevos: [
    { id: 'comentarios', titulo: 'Lo que nos decimos', resumen: 'Relacionar · Opinar · Escribir', bloques: [
      { t: 'texto', html: '<p>Los comentarios sobre el cuerpo, también los que parecen bonitos («qué delgada estás»), hacen que nos fijemos todavía más en el físico. Podemos cambiar la conversación hablando de <b>lo que alguien hace, piensa o transmite</b>.</p>' },
      { t: 'emparejar', titulo: 'Cambia el comentario', instruccion: 'Relaciona cada comentario con una alternativa mejor.', pares: [
        { a: '«Qué delgada estás»', b: '«Te veo con muy buena energía»' },
        { a: '«Con ese filtro estás mucho mejor»', b: '«Me encanta esa foto, se te ve feliz»' },
        { a: '«Deberías ir al gimnasio»', b: '«¿Te apetece venir a jugar al fútbol?»' },
        { a: '«Tienes cara de cansado»', b: '«¿Qué tal estás?»' }
      ] },
      { t: 'opinion', pregunta: '«Las fotos retocadas en publicidad deberían llevar un aviso.»', pensar: 'Algunos países ya lo exigen. Hay quien piensa que ayuda a no compararse y quien cree que no cambia mucho. ¿Tú lo notarías?' },
      { t: 'abierta', pregunta: 'Escribe algo que valoras de una amiga o amigo que no tenga nada que ver con su físico.', modelo: 'Que siempre se acuerda de preguntarme cómo me ha ido y que me hace reír cuando estoy de bajón.' }
    ] }
  ]
});

/* ---------- Los chicos no lloran ---------- */
AMPLIAR('chicos', {
  extra: {
    grupo: [
      { t: 'completar', titulo: 'Completa', texto: 'Ser valiente también es [[irse|ganar|gritar]] de una pelea. Decir «déjalo ya» en el grupo puede hacer que [[otros|nadie|el profe]] se animen a decirlo también.' }
    ]
  },
  nuevos: [
    { id: 'cuidar', titulo: 'Chicos que cuidan', resumen: 'Opinar · Relacionar · Escribir', bloques: [
      { t: 'texto', html: '<p>Cuidar de los amigos, de la familia o de uno mismo también es cosa de chicos. Preguntar «¿estás bien?» de verdad, acompañar a alguien al médico, ayudar en casa o pedir ayuda cuando la necesitas.</p>' },
      { t: 'opinion', pregunta: '«Los chicos tienen menos amigos con los que hablar de lo que sienten.»', pensar: 'Muchos chicos dicen que con sus amigos hablan de fútbol o de juegos, pero no de lo que les preocupa. ¿Te pasa? ¿Qué haría falta para que fuera más fácil?' },
      { t: 'emparejar', titulo: 'Relaciona', instruccion: '¿Qué puedes hacer en cada situación?', pares: [
        { a: 'Tu amigo lleva días muy callado', b: 'Preguntarle a solas si está bien' },
        { a: 'Te sientes mal y no sabes por qué', b: 'Contárselo a alguien de confianza' },
        { a: 'Un compañero llora en el vestuario y otros se ríen', b: 'No reírte y preguntarle qué le pasa' },
        { a: 'En casa hay mucho trabajo', b: 'Echar una mano sin que te lo pidan' }
      ] },
      { t: 'abierta', pregunta: 'Escribe cómo le preguntarías a un amigo si está bien, de una forma que te salga natural.', modelo: 'Tío, te noto raro estos días. Si te pasa algo y quieres hablar, aquí estoy. Y si no, también.' }
    ] }
  ]
});

/* ---------- No estoy bien, ¿y ahora? ---------- */
AMPLIAR('no-estoy-bien', {
  extra: {
    cuidarme: [
      { t: 'completar', titulo: 'Completa', texto: 'Lo que más afecta al ánimo es [[dormir|comer chuches|ver series]] poco. Hablar de lo que te pasa con alguien de [[confianza|internet|clase de inglés]] ayuda a que pese menos.' }
    ]
  },
  nuevos: [
    { id: 'estres', titulo: 'Exámenes, presión y estrés', resumen: 'Ordenar · Opinar · Escribir', bloques: [
      { t: 'texto', html: '<p>Un poco de estrés antes de un examen es normal y hasta ayuda a concentrarse. El problema es cuando no te deja dormir, te bloquea o está siempre ahí.</p><p>Hay un truco sencillo para bajar los nervios en el momento: la respiración lenta.</p>' },
      { t: 'ordenar', titulo: 'Respiración para calmarte', instruccion: 'Ordena los pasos.', pasos: ['Siéntate cómodo y suelta los hombros', 'Coge aire por la nariz contando hasta 4', 'Aguanta un momento', 'Suelta el aire despacio por la boca contando hasta 6', 'Repite unas cuantas veces'], ex: 'Soltar el aire más despacio de lo que lo coges ayuda al cuerpo a calmarse.' },
      { t: 'opinion', pregunta: '«Las notas dicen lo que vales.»', pensar: 'Las notas miden cómo te ha ido en un examen concreto, no lo que vales como persona. Aun así, entendemos que pesan. ¿Quién te podría ayudar a llevar mejor la presión?' },
      { t: 'abierta', pregunta: 'Piensa en algo que te estresa ahora. ¿Qué es lo más pequeño que podrías hacer hoy para que pese un poco menos?', modelo: 'Me agobia el examen de mates. Hoy voy a hacer solo los ejercicios del tema 3 durante media hora y después salgo a dar una vuelta.' }
    ] }
  ]
});

/* ---------- Arreglarlo entre nosotros ---------- */
AMPLIAR('mediacion', {
  extra: {
    mediar: [
      { t: 'ordenar', titulo: 'Ordena la mediación', pasos: ['Explicar las normas', 'Que cada parte cuente su versión', 'Descubrir qué necesita cada una', 'Buscar ideas entre todos', 'Llegar a un acuerdo y revisarlo'] }
    ]
  },
  nuevos: [
    { id: 'escuchar', titulo: 'Escuchar de verdad', resumen: 'Relacionar · Completar · Practicar', bloques: [
      { t: 'texto', html: '<p>Escuchar no es esperar tu turno para hablar. <b>Escuchar de verdad</b> es atender, no interrumpir, no juzgar y comprobar que has entendido. Una forma de hacerlo es <b>repetir con tus palabras</b> lo que la otra persona ha dicho.</p>' },
      { t: 'emparejar', titulo: '¿Qué tipo de respuesta es?', instruccion: 'Tu amigo dice: «Me han dejado fuera del equipo».', pares: [
        { a: '«Ya te dije que entrenaras más»', b: 'Juzgar' },
        { a: '«Pues apúntate a otro deporte»', b: 'Aconsejar sin escuchar' },
        { a: '«Vaya, te ha sentado fatal, ¿no?»', b: 'Escuchar de verdad' },
        { a: '«A mí también me pasó una vez y…»', b: 'Hablar de ti' }
      ] },
      { t: 'completar', titulo: 'Repite con tus palabras', texto: 'Si alguien te dice «Estoy harta de que siempre me toque recoger a mí», puedes responder: «O sea, que sientes que el reparto no es [[justo|divertido|rápido]] y estás [[cansada|contenta|aburrida]] de que te toque siempre».' },
      { t: 'abierta', pregunta: 'Un compañero te dice: «Nadie me cuenta nada, siempre me entero el último». Escribe una respuesta en la que escuches de verdad.', modelo: 'Parece que te sientes fuera del grupo y eso te molesta. ¿Me cuentas qué ha pasado?' }
    ] }
  ]
});
