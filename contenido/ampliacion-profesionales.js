/* Aula NEO · ampliación de los cursos de profesionales (dic 2026). */

/* ---------- Ocio educativo y bienestar social ---------- */
AMPLIAR('ocio-educativo', {
  extra: {
    bienestar: [
      { t: 'completar', titulo: 'Completa la definición', texto: 'El ocio educativo es un tiempo que niñas y niños [[eligen|soportan|cumplen]] y disfrutan, con una persona adulta que acompaña con [[intención|prisa|desconfianza]] educativa.' }
    ]
  },
  nuevos: [
    { id: 'espacios', titulo: 'El espacio y el tiempo también educan', resumen: 'Ordenar · Opinar · Caso', bloques: [
      { t: 'texto', html: '<p>Cómo organizamos el <b>espacio</b> (rincones, materiales al alcance, sitio para estar tranquilo) y el <b>tiempo</b> (rutinas, ritmos, momentos de cierre) educa tanto como la actividad. Una sesión bien estructurada da seguridad y deja espacio para la participación.</p>' },
      { t: 'ordenar', titulo: 'La estructura de una sesión', instruccion: 'Ordena los momentos de una tarde de ocio educativo.', pasos: ['Acogida: recibir a cada niño y niña por su nombre', 'Presentación: qué vamos a hacer hoy y por qué', 'Actividad central', 'Cierre: cómo nos hemos sentido, qué hemos aprendido', 'Despedida y avance de la próxima sesión'], ex: 'La acogida y el cierre son los momentos que más se saltan… y los que más vínculo crean.' },
      { t: 'opinion', pregunta: '«Si la actividad es divertida, no hace falta dedicar tiempo al cierre.»', pensar: 'El cierre convierte la experiencia en aprendizaje: poner palabras a lo vivido, reconocer lo que ha salido bien, resolver lo que ha chirriado. Cinco minutos bastan.' },
      { t: 'abierta', pregunta: 'Describe cómo es (o cómo te gustaría que fuera) la acogida en tu grupo.', modelo: 'Estamos en la puerta y saludamos a cada niño por su nombre. Tenemos un panel con lo que haremos esa tarde y un rincón con juegos libres para quien llega antes. A los cinco minutos hacemos un corro breve para empezar juntos.' }
    ] }
  ]
});

/* ---------- Del «opina» al «decide» ---------- */
AMPLIAR('participacion', {
  extra: {
    herramientas: [
      { t: 'emparejar', titulo: 'Relaciona', instruccion: '¿Qué herramienta encaja mejor en cada caso?', pares: [
        { a: 'Grupo de 4-5 años eligiendo un juego', b: 'Votos visuales con gomets' },
        { a: 'Chavales de 14 que quieren organizar una salida', b: 'Comisión con roles y mini presupuesto' },
        { a: 'Quejas que nadie se atreve a decir en voz alta', b: 'Buzón con respuesta' },
        { a: 'Representar al grupo ante la entidad', b: 'Consejo infantil' }
      ] }
    ]
  },
  nuevos: [
    { id: 'edades', titulo: 'Participar a cada edad', resumen: 'Opinar · Completar · Caso', bloques: [
      { t: 'texto', html: '<p>La participación se adapta a la edad, pero empieza muy pronto. Con los más pequeños, elegir entre dos opciones o decidir el orden de las actividades ya es participar. Con adolescentes, pueden diseñar, gestionar y evaluar proyectos enteros.</p>' },
      { t: 'completar', titulo: 'Completa', texto: 'Con niñas y niños pequeños funciona ofrecer [[pocas|infinitas|ninguna]] opciones y apoyos [[visuales|escritos|legales]]. Con adolescentes podemos compartir más [[responsabilidad|castigos|silencio]].' },
      { t: 'opinion', pregunta: '«Los niños pequeños no tienen edad para decidir.»', pensar: 'La Convención habla de tener en cuenta su opinión «en función de su edad y madurez», no de esperar a una edad concreta. Decidir el color, el juego o el orden ya es aprender a participar.' },
      { t: 'abierta', pregunta: 'Elige una decisión que hoy tomas tú y que tu grupo podría tomar. ¿Cómo lo harías?', modelo: 'La merienda del viernes: les doy tres opciones dentro del presupuesto, votan con gomets el lunes y un equipo distinto cada semana ayuda a prepararla.' }
    ] }
  ]
});

/* ---------- Grupos que retan ---------- */
AMPLIAR('grupos', {
  extra: {
    reparar: [
      { t: 'ordenar', titulo: 'La conversación reparadora', instruccion: 'Ordena las preguntas.', pasos: ['¿Qué ha pasado?', '¿Qué pensabas o sentías en ese momento?', '¿A quién ha afectado y cómo?', '¿Qué puedes hacer para arreglarlo?'] }
    ]
  },
  nuevos: [
    { id: 'familia', titulo: 'Coordinar con la familia y el equipo', resumen: 'Ordenar · Opinar · Escribir', bloques: [
      { t: 'texto', html: '<p>Cuando una conducta se repite, conviene <b>hablar con la familia</b> y <b>coordinarse con el equipo</b>. No para quejarse, sino para entender mejor y remar en la misma dirección. Empezar por lo positivo y escuchar lo que la familia ve en casa cambia mucho la conversación.</p>' },
      { t: 'ordenar', titulo: 'Una conversación con la familia', instruccion: 'Ordena los pasos.', pasos: ['Buscar un momento tranquilo, sin prisas ni público', 'Empezar por algo positivo de su hijo o hija', 'Describir lo que pasa con hechos, sin etiquetas', 'Preguntar cómo lo ven ellos en casa', 'Acordar algo concreto entre todos y cuándo lo revisaréis'] },
      { t: 'opinion', pregunta: '«Hay que contar a la familia cada conflicto que pasa en el grupo.»', pensar: 'Si la familia solo recibe malas noticias, se pone a la defensiva. Contar también lo bueno y elegir bien qué compartir ayuda a que colaboren.' },
      { t: 'abierta', pregunta: 'Escribe cómo empezarías la conversación con la familia de un niño que pega con frecuencia.', modelo: 'Gracias por venir. Queríamos contaros que Adrián tiene mucha energía y se implica mucho en los juegos. Últimamente, cuando pierde, a veces pega a algún compañero. Nos gustaría saber cómo lo veis en casa para ayudarle juntos.' }
    ] }
  ]
});

/* ---------- Que nadie se quede mirando ---------- */
AMPLIAR('inclusion', {
  extra: {
    step: [
      { t: 'emparejar', titulo: '¿Qué palanca es?', pares: [
        { a: 'Usar una pelota de espuma más grande', b: 'Material' },
        { a: 'Reducir el campo de juego', b: 'Espacio' },
        { a: 'Jugar por parejas en vez de solos', b: 'Personas' },
        { a: 'Dar tres vidas en lugar de una', b: 'Tarea' }
      ] }
    ]
  },
  nuevos: [
    { id: 'barreras', titulo: 'Barreras que no se ven', resumen: 'Relacionar · Opinar · Caso', bloques: [
      { t: 'texto', html: '<p>No todas las barreras son físicas. El <b>idioma</b>, la <b>timidez</b>, la <b>economía</b> (no poder pagar una salida), la <b>cultura</b> (normas sobre la ropa o el contacto) o simplemente <b>no conocer a nadie</b> también dejan a gente mirando.</p>' },
      { t: 'emparejar', titulo: 'Relaciona la barrera con una adaptación', pares: [
        { a: 'Una niña recién llegada que no habla castellano', b: 'Explicar con gestos, imágenes y un compañero guía' },
        { a: 'Una familia que no puede pagar la excursión', b: 'Buscar financiación y que nadie tenga que pedirlo en público' },
        { a: 'Un chico muy tímido', b: 'Darle un rol con menos exposición al principio' },
        { a: 'Una chica que no puede llevar ciertas prendas', b: 'Adaptar la ropa de la actividad sin señalarla' }
      ] },
      { t: 'opinion', pregunta: '«Adaptar una actividad para una persona es injusto para el resto.»', pensar: 'La equidad no es dar a todos lo mismo, sino lo que cada uno necesita para participar. Además, muchas adaptaciones mejoran el juego para todo el grupo.' },
      { t: 'abierta', pregunta: 'Piensa en una barrera que no se ve en tu grupo. ¿Qué podrías cambiar?', modelo: 'Hay dos hermanos que nunca vienen a las salidas de pago. Vamos a pedir una ayuda para que las salidas sean gratis y comunicarlo a todas las familias igual, sin señalar a nadie.' }
    ] }
  ]
});

/* ---------- Cuidar a quien cuida ---------- */
AMPLIAR('cuidar', {
  extra: {
    desgaste: [
      { t: 'emparejar', titulo: 'Relaciona', instruccion: 'Cada señal con lo que expresa.', pares: [
        { a: '«No puedo más, llego vacía a casa»', b: 'Agotamiento emocional' },
        { a: '«Total, haga lo que haga van a seguir igual»', b: 'Sensación de que no sirve' },
        { a: '«Me dan igual, que hagan lo que quieran»', b: 'Distancia o cinismo' }
      ] }
    ]
  },
  nuevos: [
    { id: 'dia-dificil', titulo: 'Después de un día difícil', resumen: 'Ordenar · Opinar · Escribir', bloques: [
      { t: 'texto', html: '<p>Hay días que se quedan pegados: un conflicto fuerte, una historia dura, una familia que te ha gritado. Tener un pequeño <b>ritual de cierre</b> ayuda a que no te lo lleves a casa.</p>' },
      { t: 'ordenar', titulo: 'Un ritual de cierre', instruccion: 'Ordena una propuesta para el final de una jornada dura.', pasos: ['Escribir en dos líneas lo que ha pasado', 'Comentarlo con alguien del equipo', 'Decidir si hay algo pendiente para mañana y apuntarlo', 'Hacer algo que marque el final: cambiarse de ropa, caminar, música', 'Desconectar el móvil del trabajo'] },
      { t: 'opinion', pregunta: '«Una buena educadora se lleva el trabajo a casa: es su vocación.»', pensar: 'La implicación es valiosa, pero no estar nunca fuera del trabajo agota. Cuidarte también es cuidar a los niños y niñas: necesitan que estés bien mañana.' },
      { t: 'abierta', pregunta: 'Piensa en tu último día difícil. ¿Qué te habría ayudado al terminar?', modelo: 'Haberlo hablado con mi compañera antes de irme en lugar de rumiarlo sola en el autobús, y no haber mirado el grupo de WhatsApp por la noche.' }
    ] }
  ]
});

/* ---------- La IA como ayudante ---------- */
AMPLIAR('ia-ayudante', {
  extra: {
    'que-es': [
      { t: 'completar', titulo: 'Completa', texto: 'La IA genera respuestas que suenan [[bien|mal|raras]], pero no sabe si son [[verdad|largas|bonitas]]. Por eso la IA propone y tú [[revisas|copias|firmas]].' }
    ]
  },
  nuevos: [
    { id: 'recetas', titulo: 'Recetas de peticiones', resumen: 'Relacionar · Completar · Opinar', bloques: [
      { t: 'texto', html: '<p>Algunas peticiones funcionan tan bien que merece la pena guardarlas como «recetas» y reutilizarlas cambiando los datos. Aquí tienes varias para el día a día de una entidad de infancia.</p>' },
      { t: 'emparejar', titulo: 'Relaciona la tarea con su receta', pares: [
        { a: 'Aviso para familias que leen con dificultad', b: '«Reescribe este texto en lectura fácil: frases cortas y palabras sencillas»' },
        { a: 'Juego de repaso de un taller', b: '«Haz 10 preguntas tipo test, con 3 opciones, para chavales de 12 años sobre…»' },
        { a: 'Familia que habla árabe', b: '«Traduce este aviso al árabe con un tono cercano»' },
        { a: 'Tarde de lluvia sin plan', b: '«Dame 5 juegos para 20 niños en una sala pequeña, sin material»' }
      ] },
      { t: 'completar', titulo: 'Completa la receta', texto: 'Soy [[monitora|abogada|piloto]] de un grupo de 15 niños de 8 a 10 años. Necesito una [[dinámica|factura|receta de cocina]] de cohesión de 20 minutos, sin material, en una sala pequeña. Dámela en [[pasos|verso|inglés]].' },
      { t: 'opinion', pregunta: '«Si un texto para familias está hecho con IA, habría que avisarlo.»', pensar: 'Hay distintas posturas. Lo que está claro es que la responsabilidad del texto es de quien lo envía: si lo firmas, revísalo como si lo hubieras escrito tú. Y si traduces con IA, mejor que alguien que conozca el idioma lo revise.' }
    ] }
  ]
});

/* ---------- Lo que hay detrás ---------- */
AMPLIAR('detras', {
  extra: {
    alarma: [
      { t: 'emparejar', titulo: '¿Qué respuesta es?', pares: [
        { a: 'Grita y tira la mochila cuando se siente acorralado', b: 'Luchar' },
        { a: 'Sale corriendo de la sala cuando hay ruido', b: 'Huir' },
        { a: 'Se queda mirando al suelo y no responde', b: 'Bloquearse' }
      ] }
    ]
  },
  nuevos: [
    { id: 'si-cuenta', titulo: 'Si un niño te cuenta algo', resumen: 'Ordenar · Opinar · Completar', bloques: [
      { t: 'texto', html: '<p>A veces, en un momento de juego o de confianza, un niño, niña o adolescente cuenta algo que nos hace pensar que está en peligro. Cómo respondamos en ese momento importa mucho:</p><ul><li><b>Mantén la calma</b> y escucha sin interrogar.</li><li><b>Créele</b> y agradécele que te lo cuente.</li><li><b>No prometas guardar el secreto</b>: explícale que vas a pedir ayuda a quien puede protegerle.</li><li><b>No investigues tú</b> ni confrontes a nadie.</li><li><b>Apunta</b> lo que te ha dicho con sus palabras y <b>comunícalo</b> según el protocolo de tu entidad, ese mismo día.</li></ul>' },
      { t: 'ordenar', titulo: 'Ordena', pasos: ['Escuchar con calma, sin interrogar', 'Agradecerle que te lo cuente y decirle que no es culpa suya', 'Explicarle que vas a pedir ayuda para protegerle', 'Apuntar lo que ha dicho con sus palabras', 'Comunicarlo según el protocolo de la entidad'] },
      { t: 'opinion', pregunta: '«Si me pide que no se lo cuente a nadie, debo respetarlo para no perder su confianza.»', pensar: 'Es comprensible querer cuidar esa confianza, pero ante un posible riesgo no se puede guardar el secreto. Se le puede decir: «No puedo guardarlo, pero solo se lo contaré a quien puede ayudarte, y te iré contando».' },
      { t: 'completar', titulo: 'Completa', texto: 'Ante una revelación, no debemos [[prometer|escuchar|creer]] guardar el secreto ni [[investigar|anotar|comunicar]] por nuestra cuenta. Lo que sí hacemos es [[comunicarlo|olvidarlo|preguntar a otros niños]] según el protocolo.' }
    ] }
  ]
});
