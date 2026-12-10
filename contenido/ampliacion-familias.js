/* Aula NEO · ampliación de la escuela de familias (dic 2026). */

/* ---------- Pantallas sin guerra ---------- */
AMPLIAR('pantallas', {
  extra: {
    acuerdos: [
      { t: 'opinion', pregunta: '«Los padres y madres también deberíamos dejar el móvil en la mesa.»', pensar: 'Los niños aprenden más de lo que ven que de lo que les decimos. Si el acuerdo vale para todos, se cumple mucho mejor.' }
    ]
  },
  nuevos: [
    { id: 'edades', titulo: '¿Es para su edad?', resumen: 'Relacionar · Completar · En casa', bloques: [
      { t: 'texto', html: '<p>Los videojuegos llevan una etiqueta <b>PEGI</b> con la edad recomendada (3, 7, 12, 16 o 18) y unos dibujos que avisan del contenido: violencia, lenguaje malsonante, miedo, compras dentro del juego… Y la mayoría de redes sociales piden tener <b>al menos 13 años</b> en sus normas.</p><p>No es un examen: es información para decidir mejor.</p>' },
      { t: 'emparejar', titulo: 'Relaciona', pares: [
        { a: 'PEGI 3', b: 'Apto para todas las edades' },
        { a: 'PEGI 12', b: 'Puede tener algo de violencia o lenguaje fuerte' },
        { a: 'PEGI 18', b: 'Solo para personas adultas' },
        { a: 'Icono de compras dentro del juego', b: 'Se puede gastar dinero real' }
      ] },
      { t: 'completar', titulo: 'Completa', texto: 'Antes de instalar un juego, miro la etiqueta [[PEGI|del precio|de la tienda]]. Si tiene compras dentro, puedo [[bloquearlas|duplicarlas|ignorarlas]] en los ajustes del móvil o la consola. La mayoría de redes piden tener al menos [[13|8|21]] años.' },
      { t: 'campos', titulo: 'En casa', txt: 'Mirad juntos el juego o la aplicación que más usa.', campos: [
        { l: '¿Qué juego o aplicación es?', ph: '' },
        { l: '¿Qué edad recomienda?', ph: '' },
        { l: '¿Hay algo que queráis cambiar?', ph: 'Ej.: quitar las compras' }
      ] }
    ] }
  ]
});

/* ---------- Emociones grandes ---------- */
AMPLIAR('emociones', {
  extra: {
    momento: [
      { t: 'completar', titulo: 'Completa la frase', texto: '«Entiendo que estés [[enfadado|contento|cansado]] porque querías seguir en el parque… y ahora [[nos vamos|nos quedamos|compramos algo]]. Estoy aquí [[contigo|enfadada|lejos]].»' }
    ]
  },
  nuevos: [
    { id: 'palabras', titulo: 'Frases que ayudan', resumen: 'Relacionar · Opinar · Practicar', bloques: [
      { t: 'texto', html: '<p>Hay frases que nos salen solas porque las oímos de pequeños: «No llores», «Como sigas así te quedas sin…», «Eres un pesado». Cambiarlas por otras que nombren la emoción y marquen el límite ayuda mucho.</p>' },
      { t: 'emparejar', titulo: 'Cambia la frase', instruccion: 'Relaciona cada frase con una alternativa que ayuda más.', pares: [
        { a: '«No llores, no es para tanto»', b: '«Veo que estás muy triste. Ven aquí»' },
        { a: '«Eres un pesado»', b: '«Ahora no puedo, en cinco minutos te atiendo»' },
        { a: '«Como sigas así, te quedas sin tele»', b: '«Si tiras los juguetes, se guardan un rato»' },
        { a: '«Mira tu hermana qué bien se porta»', b: '«¿Qué necesitas para calmarte?»' }
      ] },
      { t: 'opinion', pregunta: '«Un castigo a tiempo evita muchas rabietas.»', pensar: 'Los castigos pueden parar una conducta en el momento, pero no enseñan qué hacer con el enfado. Un límite claro, avisado y relacionado con lo que pasó suele funcionar mejor.' },
      { t: 'abierta', pregunta: 'Escribe una frase que dices a menudo en casa y cómo la cambiarías.', modelo: 'Digo mucho «¡Para ya!». La cambiaría por «Te estás poniendo muy nervioso. Vamos a respirar juntos y después seguimos».' }
    ] }
  ]
});

/* ---------- Entender el cole ---------- */
AMPLIAR('cole', {
  extra: {
    quien: [
      { t: 'completar', titulo: 'Completa', texto: 'Para todo lo de clase, mi primera puerta es la [[tutoría|dirección|cafetería]]. Los certificados y papeles los hace [[secretaría|el conserje|la AMPA]].' }
    ]
  },
  nuevos: [
    { id: 'deberes', titulo: 'Acompañar los deberes sin pelear', resumen: 'Ordenar · Opinar · En casa', bloques: [
      { t: 'texto', html: '<p>No hace falta saber de todo para ayudar con los deberes. Lo que más ayuda es una <b>rutina</b>: un sitio fijo, una hora parecida cada día, sin pantallas cerca y con descansos. Nuestro papel es <b>acompañar, no hacerlos</b>.</p>' },
      { t: 'ordenar', titulo: 'Una tarde de deberes', instruccion: 'Ordena una rutina que funcione.', pasos: ['Merendar y descansar un rato al llegar', 'Preparar el sitio: mesa despejada y móvil fuera', 'Empezar por lo que más le cuesta', 'Hacer un descanso corto a mitad', 'Revisar juntos que la mochila está lista para mañana'] },
      { t: 'opinion', pregunta: '«Si no sé la respuesta, mejor no ayudar con los deberes.»', pensar: 'No hace falta saber la respuesta. Se puede ayudar preguntando «¿qué te piden?», «¿dónde lo podrías mirar?» o apuntando la duda para preguntar en clase. Y en NEO también os podemos ayudar.' },
      { t: 'campos', titulo: 'En casa', txt: 'Pensad juntos vuestra rutina.', campos: [
        { l: 'Dónde hará los deberes', ph: 'Ej.: en la mesa del salón' },
        { l: 'A qué hora más o menos', ph: '' },
        { l: 'Qué hará después como premio o descanso', ph: 'Ej.: bajar al parque' }
      ] }
    ] }
  ]
});
