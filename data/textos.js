/* Documents pour la compréhension écrite et orale.
   lines : [personne, texte]. Les personnes différentes ont des voix différentes à l'écoute. */
window.TEXTOS = [
  { id: 't-a1-pres', level: 'A1', kind: 'dialogue', title: 'Primer día en la empresa',
    lines: [
      ['Laura', 'Hola, buenos días. Me llamo Laura y soy la responsable del departamento de informática.'],
      ['Hugo', 'Buenos días, Laura. Soy Hugo, el nuevo estudiante en prácticas. Soy francés.'],
      ['Laura', 'Encantada, Hugo. ¿Qué estudias?'],
      ['Hugo', 'Estudio un BTS de informática, especialidad redes.'],
      ['Laura', 'Muy bien. Tu mesa está aquí, al lado de la ventana. Trabajamos de nueve a cinco.']
    ],
    q: [
      { q: 'Qui est Laura ?', a: ['La responsable informatique', 'Une stagiaire', 'Une cliente'], c: 0 },
      { q: 'D\'où vient Hugo ?', a: ['De France', 'D\'Espagne', 'Du Mexique'], c: 0 },
      { q: 'Quels sont les horaires ?', a: ['De 9 h à 17 h', 'De 8 h à 16 h', 'De 9 h à 15 h'], c: 0 }
    ] },
  { id: 't-a1-anuncio', level: 'A1', kind: 'texte', title: 'Anuncio: se busca técnico',
    lines: [['', 'Se busca técnico informático. Empresa pequeña en Valencia. Horario: de lunes a viernes, de ocho a tres. Necesitamos una persona simpática, que hable inglés y que sepa instalar ordenadores. Teléfono: 963 45 12 80. Correo: empleo@redesvalencia.es']],
    q: [
      { q: 'Où est l\'entreprise ?', a: ['À Valence', 'À Madrid', 'À Séville'], c: 0 },
      { q: 'Quels jours ?', a: ['Du lundi au vendredi', 'Le week-end', 'Tous les jours'], c: 0 },
      { q: 'Quelle langue faut-il parler ?', a: ['L\'anglais', 'L\'allemand', 'Le français'], c: 0 }
    ] },
  { id: 't-a2-soporte', level: 'A2', kind: 'dialogue', title: 'Llamada al soporte técnico',
    lines: [
      ['Técnico', 'Soporte técnico, buenas tardes. ¿En qué puedo ayudarle?'],
      ['Cliente', 'Hola, mire, mi ordenador no se conecta a internet desde esta mañana.'],
      ['Técnico', '¿Ha reiniciado el router?'],
      ['Cliente', 'Sí, lo he reiniciado dos veces, pero sigue sin funcionar.'],
      ['Técnico', 'Vale. ¿Las luces del router están verdes o rojas?'],
      ['Cliente', 'Hay una luz roja que parpadea.'],
      ['Técnico', 'Entonces es un problema de la línea. Voy a abrir una incidencia y un técnico irá a su casa mañana por la mañana.']
    ],
    q: [
      { q: 'Quel est le problème ?', a: ['Pas de connexion internet', 'L\'écran est noir', 'L\'imprimante est en panne'], c: 0 },
      { q: 'Qu\'a fait le client ?', a: ['Il a redémarré le routeur deux fois', 'Il a acheté un routeur', 'Il n\'a rien fait'], c: 0 },
      { q: 'Quelle est la solution ?', a: ['Un technicien viendra demain matin', 'Changer d\'ordinateur', 'Rappeler dans une heure'], c: 0 }
    ] },
  { id: 't-a2-correo', level: 'A2', kind: 'texte', title: 'Un correo de tu tutora',
    lines: [['', 'Hola, Corentin: Te escribo para recordarte que mañana tenemos la reunión con el cliente a las diez. Por favor, prepara una pequeña presentación sobre la nueva red wifi que instalaste la semana pasada. No es necesario que sea muy larga: cinco minutos son suficientes. Si tienes alguna duda, llámame esta tarde. Un saludo, Marta']],
    q: [
      { q: 'Quand est la réunion ?', a: ['Demain à 10 h', 'Aujourd\'hui à 10 h', 'Demain à 12 h'], c: 0 },
      { q: 'Que doit préparer Corentin ?', a: ['Une présentation sur le wifi', 'Un devis', 'Un rapport de stage'], c: 0 },
      { q: 'Combien de temps doit durer la présentation ?', a: ['5 minutes', '15 minutes', '1 heure'], c: 0 }
    ] },
  { id: 't-b1-teletrabajo', level: 'B1', kind: 'texte', title: 'El teletrabajo en España', exam: true,
    lines: [['', 'Desde la pandemia, el teletrabajo se ha convertido en una realidad para millones de españoles. Según varios estudios, alrededor de uno de cada diez trabajadores teletrabaja de forma habitual, sobre todo en el sector tecnológico. Para muchos empleados, trabajar desde casa significa ahorrar tiempo y dinero en transporte y conciliar mejor la vida familiar. Sin embargo, no todo son ventajas: algunos trabajadores se sienten aislados y les cuesta desconectar al final del día. Por eso, la ley española reconoce ahora el derecho a la desconexión digital. Las empresas, por su parte, tienen que garantizar la seguridad de los datos cuando sus empleados se conectan desde redes domésticas, lo que supone un nuevo reto para los departamentos de informática.']],
    q: [
      { q: 'Quel secteur télétravaille le plus ?', a: ['La technologie', 'Le commerce', 'L\'agriculture'], c: 0 },
      { q: 'Quel inconvénient est cité ?', a: ['L\'isolement', 'Le salaire plus bas', 'Le manque d\'ordinateurs'], c: 0 },
      { q: 'Que reconnaît la loi espagnole ?', a: ['Le droit à la déconnexion', 'Le droit au télétravail total', 'Une prime de transport'], c: 0 },
      { q: 'Quel défi pour les services informatiques ?', a: ['Sécuriser les données sur les réseaux domestiques', 'Acheter plus d\'imprimantes', 'Former les clients'], c: 0 }
    ] },
  { id: 't-b1-phishing', level: 'B1', kind: 'dialogue', title: 'Un correo sospechoso', exam: true,
    lines: [
      ['Ana', 'Oye, Pablo, ¿tienes un momento? He recibido un correo raro del banco.'],
      ['Pablo', 'A ver… Dice que tu cuenta va a ser bloqueada si no haces clic en el enlace. ¿No te parece extraño?'],
      ['Ana', 'Pues sí, además hay faltas de ortografía y la dirección del remitente es muy rara.'],
      ['Pablo', 'Es un caso típico de phishing. Lo mejor es que no hagas clic y que lo borres. Y si quieres, avisa al departamento de informática para que bloqueen la dirección.'],
      ['Ana', '¿Y si ya hubiera hecho clic?'],
      ['Pablo', 'En ese caso, tendrías que cambiar tu contraseña inmediatamente y llamar al banco. Por eso es tan importante activar la autenticación de dos factores.']
    ],
    q: [
      { q: 'Qu\'a reçu Ana ?', a: ['Un mail suspect de la banque', 'Un SMS de son chef', 'Une facture'], c: 0 },
      { q: 'Quels indices montrent que c\'est un piège ?', a: ['Des fautes et une adresse bizarre', 'Le logo est absent', 'Il est en anglais'], c: 0 },
      { q: 'Que conseille Pablo en premier ?', a: ['Ne pas cliquer et supprimer le mail', 'Répondre au mail', 'Éteindre l\'ordinateur'], c: 0 },
      { q: 'Quelle protection recommande-t-il ?', a: ['L\'authentification à deux facteurs', 'Un nouvel antivirus', 'Changer de banque'], c: 0 }
    ] },
  { id: 't-b1-entrevista', level: 'B1', kind: 'dialogue', title: 'Entrevista de prácticas',
    lines: [
      ['Entrevistadora', 'Buenos días. Cuénteme un poco sobre usted y su formación.'],
      ['Candidato', 'Buenos días. Estudio el segundo año de un BTS de servicios informáticos, opción infraestructuras y redes. Me interesa mucho la administración de sistemas.'],
      ['Entrevistadora', '¿Ha tenido alguna experiencia profesional?'],
      ['Candidato', 'Sí, el año pasado hice unas prácticas de seis semanas en un ayuntamiento. Me encargaba de instalar puestos de trabajo y de resolver incidencias de los usuarios.'],
      ['Entrevistadora', '¿Y por qué quiere hacer las prácticas en nuestra empresa?'],
      ['Candidato', 'Porque trabajan con servidores Linux y soluciones en la nube, y me gustaría mejorar en esos ámbitos. Además, sería una buena oportunidad para practicar el español.']
    ],
    q: [
      { q: 'Où le candidat a-t-il fait son stage ?', a: ['Dans une mairie', 'Dans une banque', 'Dans un lycée'], c: 0 },
      { q: 'Combien de temps a duré le stage ?', a: ['Six semaines', 'Six mois', 'Deux semaines'], c: 0 },
      { q: 'Pourquoi veut-il cette entreprise ?', a: ['Linux et le cloud', 'Le salaire', 'La proximité'], c: 0 }
    ] },
  { id: 't-b2-ia', level: 'B2', kind: 'texte', title: 'La inteligencia artificial en la empresa', exam: true,
    lines: [['', 'La llegada de la inteligencia artificial generativa está transformando la manera de trabajar en numerosas empresas. Herramientas capaces de redactar correos, resumir informes o generar código se han integrado en el día a día de miles de profesionales. Los defensores de esta tecnología subrayan el aumento de la productividad: tareas que antes requerían horas pueden llevarse a cabo en minutos. No obstante, los expertos advierten de varios riesgos. En primer lugar, la confidencialidad: si un empleado introduce datos sensibles de clientes en una herramienta externa, la empresa podría estar incumpliendo el Reglamento General de Protección de Datos. En segundo lugar, la fiabilidad, ya que estos sistemas a veces inventan información con total seguridad. Por último, sindicatos y economistas debaten sobre el impacto en el empleo. Aunque algunos puestos podrían desaparecer, otros nuevos surgirán, de ahí que la formación continua sea más necesaria que nunca.']],
    q: [
      { q: 'Quel avantage est mis en avant ?', a: ['La productivité', 'La baisse des salaires', 'La sécurité'], c: 0 },
      { q: 'Quel est le risque lié au RGPD ?', a: ['Donner des données clients à un outil externe', 'Perdre l\'accès à internet', 'Les virus'], c: 0 },
      { q: 'Que signifie « inventan información con total seguridad » ?', a: ['L\'IA peut affirmer des choses fausses avec assurance', 'L\'IA protège les informations', 'L\'IA est très sécurisée'], c: 0 },
      { q: 'Quelle est la conclusion ?', a: ['La formation continue est indispensable', 'Il faut interdire l\'IA', 'Tous les emplois vont disparaître'], c: 0 }
    ] },
  { id: 't-b2-brecha', level: 'B2', kind: 'texte', title: 'La brecha digital', exam: true,
    lines: [['', 'A pesar de que más del noventa por ciento de los hogares españoles dispone de conexión a internet, la llamada brecha digital sigue siendo una realidad. Afecta especialmente a las personas mayores y a quienes viven en zonas rurales, donde la cobertura de fibra óptica todavía es insuficiente. Con la digitalización de los servicios públicos, trámites como pedir una cita médica o presentar la declaración de la renta se han vuelto un obstáculo para millones de ciudadanos. Varias asociaciones reclaman que se mantenga siempre una atención presencial y que se ofrezcan cursos gratuitos de competencias digitales. Para los profesionales de la informática, el reto consiste en diseñar servicios accesibles e intuitivos, pensados para todos los usuarios y no solo para los más jóvenes.']],
    q: [
      { q: 'Qui est le plus touché ?', a: ['Les personnes âgées et les zones rurales', 'Les étudiants', 'Les entreprises'], c: 0 },
      { q: 'Que réclament les associations ?', a: ['Un accueil en personne et des cours gratuits', 'Moins d\'internet', 'Des ordinateurs gratuits'], c: 0 },
      { q: 'Quel est le défi des informaticiens ?', a: ['Concevoir des services accessibles', 'Installer la fibre', 'Remplacer les guichets'], c: 0 }
    ] },
  { id: 't-c1-ciber', level: 'C1', kind: 'texte', title: 'Ciberataques a hospitales', exam: true,
    lines: [['', 'En los últimos años, varios hospitales europeos han sufrido ataques de secuestro de datos que han paralizado sus sistemas durante días. Los delincuentes cifran la información y exigen un rescate, generalmente en criptomonedas, a cambio de la clave de descifrado. Las consecuencias van mucho más allá de lo económico: operaciones aplazadas, historiales clínicos inaccesibles y pacientes derivados a otros centros. Los especialistas coinciden en que la mayoría de estos ataques podrían haberse evitado con medidas básicas, como mantener los sistemas actualizados, segmentar la red, formar al personal frente al phishing y disponer de copias de seguridad desconectadas. Cabe destacar, además, que pagar el rescate no garantiza en absoluto la recuperación de los datos y contribuye a financiar a las organizaciones criminales. De ahí que las autoridades desaconsejen tajantemente hacerlo.']],
    q: [
      { q: 'Que demandent les pirates ?', a: ['Une rançon en cryptomonnaie', 'Des données médicales', 'Un poste dans l\'hôpital'], c: 0 },
      { q: 'Quelle mesure N\'EST PAS citée ?', a: ['Interdire internet', 'Segmenter le réseau', 'Former le personnel'], c: 0 },
      { q: 'Que pensent les autorités du paiement ?', a: ['Elles le déconseillent fermement', 'Elles le recommandent', 'Elles le remboursent'], c: 0 }
    ] }
];
