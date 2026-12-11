/* Documents audio pour la simulation de l'épreuve orale (format officiel) :
   titre donné par écrit, 2 écoutes espacées de 2 minutes, préparation,
   compte rendu oral en espagnol puis entretien avec le jury.
   Ce sont des dialogues / émissions (pas des articles lus), < 3 min. */
window.EXAMEN = [
  { id: 'x-empleo', title: 'Buscar trabajo con las redes sociales', theme: 'Emploi et recrutement',
    lines: [
      ['Presentadora', 'Buenas tardes y bienvenidos a "Mundo Laboral". Hoy hablamos de cómo buscar trabajo en internet. Nos acompaña Raúl Gómez, responsable de selección en una consultora tecnológica. Raúl, ¿los currículos en papel ya no sirven?'],
      ['Raúl', 'Bueno, sirven, pero cada vez menos. Hoy en día, casi el ochenta por ciento de nuestras contrataciones empiezan en una red social profesional. Lo primero que hacemos cuando recibimos una candidatura es mirar el perfil del candidato en internet.'],
      ['Presentadora', '¿Y qué buscan exactamente?'],
      ['Raúl', 'Pues, sobre todo, coherencia. Que la experiencia del perfil sea la misma que la del currículum. También nos fijamos en los proyectos personales. Para un técnico de redes, por ejemplo, tener un pequeño laboratorio en casa o haber obtenido una certificación dice mucho de su motivación.'],
      ['Presentadora', '¿Hay errores que deberían evitar los jóvenes?'],
      ['Raúl', 'Sí, claro. Publicar fotos poco profesionales o criticar a una antigua empresa es muy mala idea. Y otro consejo: no envíen la misma carta a todas las empresas. Hay que adaptarla al puesto y demostrar que conocen la empresa.'],
      ['Presentadora', 'Muchas gracias, Raúl. Ya lo saben, oyentes: cuiden su huella digital.']
    ],
    questions: ['¿De qué trata el documento?', '¿Qué miran los reclutadores en internet?', '¿Qué errores hay que evitar?', '¿Tú tienes un perfil profesional en internet? ¿Cómo lo usas?', '¿Cómo buscaste tu empresa de prácticas?'] },
  { id: 'x-teletrabajo', title: 'Teletrabajar: ¿ventaja o problema?', theme: 'Vie en entreprise',
    lines: [
      ['Marta', 'Oye, Dani, ¿qué tal con el teletrabajo? Ya llevas tres meses trabajando desde casa, ¿no?'],
      ['Dani', 'Sí, tres meses. Al principio me encantaba: no perdía una hora en el metro, me organizaba como quería… Pero ahora tengo sentimientos contradictorios.'],
      ['Marta', '¿Por qué?'],
      ['Dani', 'Pues porque me cuesta desconectar. Como el portátil está siempre en el salón, sigo contestando correos a las diez de la noche. Y echo de menos a los compañeros, el café de la mañana, las bromas…'],
      ['Marta', 'En mi empresa hemos encontrado una solución: dos días en casa y tres en la oficina. Y además, a partir de las siete, el servidor de correo no envía notificaciones.'],
      ['Dani', '¡Qué buena idea! Se lo voy a proponer a mi jefa. Aunque, claro, el departamento de informática tiene que configurar todo eso…'],
      ['Marta', 'Bueno, para eso están, ¿no? Y también para proteger las conexiones desde casa con una VPN.']
    ],
    questions: ['¿Quiénes hablan y de qué?', '¿Cuáles son las ventajas y los inconvenientes del teletrabajo según Dani?', '¿Qué solución propone Marta?', '¿Qué papel tiene el departamento de informática?', '¿Te gustaría teletrabajar? ¿Por qué?'] },
  { id: 'x-ciber', title: 'Una pyme víctima de un ciberataque', theme: 'Technologie et sécurité',
    lines: [
      ['Periodista', 'Estamos en Zaragoza con Elena Sanz, directora de una pequeña empresa de transportes que sufrió un ciberataque el mes pasado. Elena, ¿qué pasó exactamente?'],
      ['Elena', 'Un lunes por la mañana, los empleados encendieron los ordenadores y apareció un mensaje en todas las pantallas: todos nuestros archivos estaban cifrados y nos pedían un rescate de diez mil euros en bitcoins.'],
      ['Periodista', '¿Y pagaron?'],
      ['Elena', 'No. La policía nos lo desaconsejó. Por suerte, nuestro técnico informático hacía una copia de seguridad cada noche en un disco que no estaba conectado a la red. Tardamos tres días en recuperar todo, pero no perdimos casi nada.'],
      ['Periodista', '¿Saben cómo entraron los piratas?'],
      ['Elena', 'Sí, por un correo electrónico. Una empleada abrió un archivo adjunto que parecía una factura de un proveedor. Desde entonces hemos organizado formaciones para todo el personal y hemos activado la doble autenticación.'],
      ['Periodista', '¿Qué consejo daría a otras pymes?'],
      ['Elena', 'Que no piensen que solo atacan a las grandes empresas. Y que inviertan en seguridad antes de que sea demasiado tarde.']
    ],
    questions: ['¿Qué le pasó a la empresa de Elena?', '¿Por qué no pagaron el rescate?', '¿Cómo entraron los piratas?', '¿Qué medidas tomaron después?', '¿Qué medidas de seguridad has visto en tu empresa de prácticas?'] },
  { id: 'x-ia', title: 'La inteligencia artificial llega a la oficina', theme: 'Technologie',
    lines: [
      ['Locutor', 'En "Tecnología para todos" hablamos hoy de la inteligencia artificial en el trabajo. Escuchamos a dos trabajadores.'],
      ['Lucía', 'Yo soy administrativa en un hospital. Desde que usamos un asistente de inteligencia artificial, redacto los informes en la mitad de tiempo. Me ayuda muchísimo, aunque siempre reviso lo que escribe porque a veces se equivoca.'],
      ['Tomás', 'Yo trabajo en un centro de atención al cliente y, sinceramente, estoy preocupado. La empresa ha instalado un chatbot que responde a las preguntas sencillas y ya han reducido el equipo de diez a seis personas.'],
      ['Locutor', 'Según un estudio reciente, la inteligencia artificial no eliminará tantos empleos como se piensa, pero sí transformará casi todos. La clave, dicen los expertos, es la formación.'],
      ['Lucía', 'Estoy de acuerdo. Quien aprenda a usar estas herramientas tendrá ventaja.'],
      ['Tomás', 'Sí, pero las empresas tienen que ayudarnos a formarnos, no solo sustituirnos.']
    ],
    questions: ['¿Qué opinan Lucía y Tomás?', '¿Qué dice el estudio?', '¿Qué es "la clave" según los expertos?', '¿Usas herramientas de IA en tus estudios? ¿Para qué?', '¿Crees que la IA es una amenaza para los informáticos?'] },
  { id: 'x-practicas', title: 'Mis prácticas en el extranjero', theme: 'Emploi et formation',
    lines: [
      ['Entrevistador', 'Hoy hablamos con Inés, una estudiante francesa que hizo sus prácticas de informática en Sevilla. Inés, ¿por qué elegiste España?'],
      ['Inés', 'Quería mejorar mi español y descubrir otra manera de trabajar. Encontré las prácticas gracias al programa Erasmus+, que además me dio una beca para el alojamiento.'],
      ['Entrevistador', '¿Y en qué consistía tu trabajo?'],
      ['Inés', 'Trabajaba en el servicio de soporte de una empresa de software. Al principio contestaba los tickets por escrito, porque me daba vergüenza hablar por teléfono. Pero después de un mes ya atendía llamadas de clientes.'],
      ['Entrevistador', '¿Qué diferencias notaste con Francia?'],
      ['Inés', 'Los horarios, sobre todo. Comíamos a las dos y salíamos más tarde. Y el ambiente era muy cercano: todo el mundo se tuteaba, incluso con el director.'],
      ['Entrevistador', '¿Lo recomendarías?'],
      ['Inés', '¡Totalmente! Volví con más confianza y, gracias a esa experiencia, me contrataron en una empresa internacional.']
    ],
    questions: ['¿Quién es Inés y qué hizo?', '¿Cómo encontró sus prácticas?', '¿Qué diferencias notó entre España y Francia?', '¿Te gustaría hacer prácticas en el extranjero? ¿Dónde?', '¿Qué te aporta aprender español para tu futuro profesional?'] }
];
