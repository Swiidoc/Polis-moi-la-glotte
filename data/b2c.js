/* Niveaux B2, C1, C2 — Approfondissement */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(
/* ============================ B2 ============================ */
{
  id: 'b2-subj-imp', level: 'B2', cat: 'conjugaison', emoji: '⏳', title: 'Subjonctif imparfait et concordance',
  course: [
    { h: 'Formation', p: '3e personne du pluriel du <b>passé simple</b>, on enlève <r>-ron</r>, on ajoute <r>-ra, -ras, -ra, -´ramos, -rais, -ran</r>.<br>hablaron → <g>hablara</g> · tuvieron → <g>tuviera</g> · fueron → <g>fuera</g> · pidieron → <g>pidiera</g><br>Il existe une 2e forme en <r>-se</r> (hablase), équivalente, plus littéraire.' },
    { h: 'La concordance des temps', p: 'Si le verbe principal est au <b>passé</b> ou au <b>conditionnel</b>, le subjonctif passe à l\'imparfait :<br><g>Quiero que <r>vengas</r>.</g> → <g>Quería que <r>vinieras</r>.</g><br><g>Me pidió que <r>instalara</r> el antivirus.</g> (Il m\'a demandé d\'installer…)<br><g>Sería mejor que <r>habláramos</r> mañana.</g>' },
    { h: 'Como si + subjonctif imparfait', p: '<g>Habla como si lo <r>supiera</r> todo.</g> (Il parle comme s\'il savait tout.)' },
    { tip: '<g>Quisiera</g> (subj. imparfait de querer) est la formule la plus polie : <g>Quisiera pedirle un favor.</g>' }
  ],
  fiche: [
    'ellos indefinido – <r>ron</r> + <r>ra</r> : <g>tuviera, fuera</g>',
    'Passé / conditionnel → <r>subj. imparfait</r>',
    '<g>Me pidió que lo hiciera</g>',
    '<b>como si</b> + subj. imparfait',
    '<g>Quisiera…</g> = très poli'
  ],
  conj: { tense: 'subjImperfecto', verbs: ['hablar', 'tener', 'ser', 'hacer', 'poder', 'decir', 'venir', 'pedir', 'estar', 'saber'] },
  exercises: [
    { t: 'qcm', q: 'El jefe me pidió que ___ el informe.', a: ['terminara', 'termine', 'terminaré'], c: 0 },
    { t: 'qcm', q: 'Habla como si ___ el director.', a: ['fuera', 'sea', 'es'], c: 0 },
    { t: 'qcm', q: 'Sería ideal que todos ___ formación en ciberseguridad.', a: ['tuvieran', 'tienen', 'tengan'], c: 0 },
    { t: 'parler', es: 'Mi tutor me pidió que configurara la red del nuevo departamento.', fr: 'Mon tuteur m\'a demandé de configurer le réseau du nouveau service.' }
  ]
},
{
  id: 'b2-compuestos', level: 'B2', cat: 'conjugaison', emoji: '🧱', title: 'Plus-que-parfait et temps composés',
  course: [
    { h: 'Plus-que-parfait (pluscuamperfecto)', p: '<b>había, habías, había, habíamos, habíais, habían</b> + participe.<br><g>Cuando llegué, el técnico ya <r>había reparado</r> el servidor.</g>' },
    { h: 'Futur antérieur et conditionnel passé', p: '<b>habré</b> + participe : <g>En junio <r>habré terminado</r> el BTS.</g><br><b>habría</b> + participe : <g>Yo <r>habría hecho</r> lo mismo.</g>' },
    { h: 'Subjonctif passé', p: '<b>haya, hayas, haya…</b> + participe : <g>Espero que <r>hayas recibido</r> mi correo.</g><br><b>hubiera</b> + participe (subj. plus-que-parfait) : <g>Ojalá lo <r>hubiera sabido</r>.</g> (Si seulement je l\'avais su.)' },
    { h: 'L\'irréel du passé', p: '<b>Si + hubiera + participe, habría + participe</b><br><g>Si <r>hubiéramos hecho</r> una copia de seguridad, no <r>habríamos perdido</r> los datos.</g>' }
  ],
  fiche: [
    '<b>había</b> + part. = plus-que-parfait',
    '<b>habré</b> + part. = futur antérieur',
    '<b>haya</b> + part. = subj. passé',
    '<b>Si hubiera</b> + part., <b>habría</b> + part.',
    '<g>Si lo hubiera sabido, no habría venido</g>'
  ],
  exercises: [
    { t: 'qcm', q: 'Cuando llegué, la reunión ya ___.', a: ['había empezado', 'ha empezado', 'empezaba'], c: 0 },
    { t: 'qcm', q: 'Si hubiera estudiado más, ___ el examen.', a: ['habría aprobado', 'aprobaría', 'hubiera aprobar'], c: 0 },
    { t: 'qcm', q: 'Espero que ___ bien el viaje.', a: ['hayas tenido', 'has tenido', 'tuviste'], c: 0 },
    { t: 'trou', q: 'En junio ya ___ terminado mis prácticas. (haber, yo, futur)', a: ['habré'] },
    { t: 'traduire', fr: 'Si j\'avais su, je serais venu.', a: ['si lo hubiera sabido habría venido', 'si hubiera sabido habría venido', 'si lo hubiera sabido hubiera venido'] },
    { t: 'parler', es: 'Si hubiéramos hecho una copia de seguridad, no habríamos perdido los datos.', fr: 'Si on avait fait une sauvegarde, on n\'aurait pas perdu les données.' }
  ]
},
{
  id: 'b2-indirecto', level: 'B2', cat: 'grammaire', emoji: '💬', title: 'Le discours rapporté',
  course: [
    { h: 'Les changements de temps', table: [
      ['Discours direct', 'Discours rapporté (dijo que…)'],
      ['présent : <g>«Tengo un problema»</g>', 'imparfait : <g>dijo que <r>tenía</r> un problema</g>'],
      ['indefinido / perfecto : <g>«He terminado»</g>', 'plus-que-parfait : <g>dijo que <r>había terminado</r></g>'],
      ['futur : <g>«Lo haré»</g>', 'conditionnel : <g>dijo que lo <r>haría</r></g>'],
      ['impératif : <g>«Reinicia el equipo»</g>', 'subj. imparfait : <g>me dijo que <r>reiniciara</r> el equipo</g>']
    ] },
    { h: 'Autres changements', p: '<g>hoy → aquel día</g> · <g>mañana → al día siguiente</g> · <g>ayer → el día anterior</g> · <g>aquí → allí</g> · <g>este → ese / aquel</g><br>Question oui/non : <b>si</b> → <g>Me preguntó <r>si</r> funcionaba.</g>' },
    { tip: 'Très utile pour résumer un document audio à l\'examen : <g>La periodista explica que… Según el experto, las empresas deberían…</g>' }
  ],
  fiche: [
    'présent → <r>imparfait</r>',
    'passé → <r>plus-que-parfait</r>',
    'futur → <r>conditionnel</r>',
    'impératif → <r>subj. imparfait</r>',
    'Question → <b>preguntó si…</b>'
  ],
  exercises: [
    { t: 'qcm', q: '«Estoy cansado» → Dijo que ___ cansado.', a: ['estaba', 'está', 'estuviera'], c: 0 },
    { t: 'qcm', q: '«Llamaré mañana» → Dijo que ___ al día siguiente.', a: ['llamaría', 'llamará', 'llamara'], c: 0 },
    { t: 'qcm', q: '«Apaga el ordenador» → Me dijo que ___ el ordenador.', a: ['apagara', 'apago', 'apagaba'], c: 0 },
    { t: 'trou', q: 'Me preguntó ___ el servidor funcionaba. (si)', a: ['si'] },
    { t: 'parler', es: 'El cliente me dijo que su ordenador no funcionaba desde el día anterior.', fr: 'Le client m\'a dit que son ordinateur ne marchait plus depuis la veille.' }
  ]
},
{
  id: 'b2-pasiva', level: 'B2', cat: 'grammaire', emoji: '🏭', title: 'Passif et tournures impersonnelles',
  course: [
    { h: 'Le « se » impersonnel / passif', p: 'Très fréquent en espagnol (plus que le passif avec ser) :<br><g>Se habla español.</g> (On parle espagnol.) <g><r>Se venden</r> ordenadores.</g> (Ordinateurs à vendre.) <g><r>Se necesita</r> técnico.</g><br>Le verbe s\'accorde avec la chose : <g>se instal<r>a</r> el programa / se instal<r>an</r> los programas</g>.' },
    { h: 'Le passif avec ser', p: '<b>ser + participe accordé + por</b> : <g>Los datos <r>fueron robados</r> por un hacker.</g> Surtout à l\'écrit (journaux).' },
    { h: 'La 3e personne du pluriel', p: '<g>Dicen que va a llover.</g> (On dit que…) <g>Me han robado la cartera.</g>' },
    { h: '« Uno »', p: 'Pour une généralité avec un verbe pronominal : <g>Uno se acostumbra.</g> (On s\'habitue.)' }
  ],
  fiche: [
    '<b>se</b> + verbe 3e pers. = « on » / passif',
    '<g>Se busca técnico</g> · <g>Se venden portátiles</g>',
    '<b>ser</b> + part. accordé + <b>por</b>',
    '<g>Los datos fueron robados</g>'
  ],
  exercises: [
    { t: 'qcm', q: 'En esta empresa ___ inglés y español.', a: ['se hablan', 'se habla', 'hablan se'], c: 0, e: 'Deux langues → pluriel.' },
    { t: 'qcm', q: 'La red ___ configurada por el administrador.', a: ['fue', 'estuvo', 'era'], c: 0 },
    { t: 'trou', q: '___ necesita técnico de redes con experiencia.', a: ['se'] },
    { t: 'traduire', fr: 'On cherche un administrateur système.', a: ['se busca administrador de sistemas', 'se busca un administrador de sistemas', 'buscan un administrador de sistemas'] },
    { t: 'parler', es: 'Se ha detectado un fallo de seguridad y se han cambiado todas las contraseñas.', fr: 'Une faille de sécurité a été détectée et tous les mots de passe ont été changés.' }
  ]
},
{
  id: 'b2-concesion', level: 'B2', cat: 'expression', emoji: '🧩', title: 'Nuancer : concession, condition, cause',
  course: [
    { h: 'Concession', p: '<b>aunque</b> + indicatif (fait réel) / + subjonctif (hypothèse ou fait admis) : <g>Aunque <r>es</r> caro, lo compro.</g> · <g>Aunque <r>sea</r> caro, lo compraré.</g><br><b>a pesar de</b> + nom / infinitif : <g>A pesar del precio…</g> · <b>por mucho que</b> + subj. : <g>Por mucho que lo intente…</g>' },
    { h: 'Condition', p: '<b>siempre que / con tal de que / a condición de que</b> + subj. : <g>Puedes teletrabajar siempre que estés conectado.</g><br><b>a menos que / salvo que</b> + subj. : <g>a menos que haya un problema</g><br><b>en caso de que</b> + subj.' },
    { h: 'Cause et conséquence', p: '<b>ya que, puesto que, dado que, debido a</b> · <b>por consiguiente, de ahí que</b> (+ subj.)' }
  ],
  fiche: [
    '<b>aunque</b> + ind. (réel) / + subj. (hypothèse)',
    '<b>a pesar de</b> + nom / inf.',
    '<b>siempre que, a menos que, en caso de que</b> + subj.',
    '<b>dado que, debido a</b> = étant donné, à cause de'
  ],
  exercises: [
    { t: 'qcm', q: 'Puedes usar el portátil siempre que lo ___ con cuidado.', a: ['uses', 'usas', 'usarás'], c: 0 },
    { t: 'qcm', q: '___ del mal tiempo, salimos.', a: ['A pesar', 'Aunque', 'Sin embargo'], c: 0 },
    { t: 'qcm', q: 'No funcionará a menos que ___ el router.', a: ['reinicies', 'reinicias', 'reiniciar'], c: 0 },
    { t: 'ecrire', q: 'En 4 phrases : avantages et inconvénients de l\'intelligence artificielle au travail. Utilise « aunque » et « a pesar de ».', min: 35 },
    { t: 'parler', es: 'Aunque la inteligencia artificial tiene ventajas, también presenta riesgos para la privacidad.', fr: 'Bien que l\'IA ait des avantages, elle présente aussi des risques pour la vie privée.' }
  ]
},
{
  id: 'b2-ser-estar-adj', level: 'B2', cat: 'vocabulaire', emoji: '🎭', title: 'Adjectifs qui changent de sens avec ser / estar',
  course: [
    { table: [
      ['Adjectif', 'avec SER', 'avec ESTAR'],
      ['listo', 'intelligent', 'prêt'],
      ['aburrido', 'ennuyeux', 's\'ennuyer'],
      ['malo', 'méchant, mauvais', 'malade'],
      ['rico', 'riche', 'délicieux'],
      ['abierto', 'ouvert d\'esprit', 'ouvert (porte)'],
      ['atento', 'attentionné', 'attentif'],
      ['orgulloso', 'orgueilleux', 'fier (de)'],
      ['seguro', 'sûr (sans danger)', 'certain (convaincu)'],
      ['verde', 'vert (couleur)', 'pas mûr, novice']
    ] },
    { tip: '<g>El sistema es seguro</g> (le système est sûr) ≠ <g>Estoy seguro</g> (j\'en suis certain).' }
  ],
  fiche: [
    '<b>ser listo</b> = intelligent · <b>estar listo</b> = prêt',
    '<b>ser seguro</b> = sûr · <b>estar seguro</b> = certain',
    '<b>ser malo</b> = méchant · <b>estar malo</b> = malade',
    '<b>estar verde</b> = débutant'
  ],
  exercises: [
    { t: 'qcm', q: '¿___ listo? Nos vamos. (Tu es prêt ?)', a: ['Estás', 'Eres'], c: 0 },
    { t: 'qcm', q: 'Este protocolo ___ muy seguro.', a: ['es', 'está'], c: 0 },
    { t: 'qcm', q: 'Mi compañero ___ malo, no viene hoy.', a: ['está', 'es'], c: 0 },
    { t: 'qcm', q: 'Todavía ___ un poco verde en Linux.', a: ['estoy', 'soy'], c: 0 }
  ]
},
/* ============================ C1 ============================ */
{
  id: 'c1-registro', level: 'C1', cat: 'expression', emoji: '🎩', title: 'Registre soutenu et nominalisation',
  course: [
    { h: 'Passer du verbe au nom', p: 'Le style formel (rapports, articles) préfère les noms : <g>Cuando instalamos el sistema…</g> → <g>Tras la <r>instalación</r> del sistema…</g><br><g>implementar → la implementación</g> · <g>mejorar → la mejora</g> · <g>fallar → el fallo</g> · <g>gestionar → la gestión</g> · <g>desplegar → el despliegue</g>' },
    { h: 'Connecteurs soutenus', p: '<g>No obstante</g> (néanmoins) · <g>Asimismo</g> (de même) · <g>Por ende</g> (par conséquent) · <g>Cabe destacar que</g> (il convient de souligner) · <g>En lo que respecta a</g> (en ce qui concerne) · <g>Si bien</g> (bien que) · <g>En aras de</g> (dans l\'intérêt de)' },
    { h: 'Verbes précis', p: 'au lieu de <y>hacer</y> : <g>llevar a cabo</g> (réaliser), <g>efectuar</g>, <g>elaborar</g> (un rapport)<br>au lieu de <y>decir</y> : <g>afirmar, señalar, subrayar, plantear, advertir</g><br>au lieu de <y>tener</y> : <g>disponer de, contar con</g>' }
  ],
  fiche: [
    'Verbe → <r>nom</r> : <g>tras la instalación</g>',
    '<g>No obstante · Asimismo · Cabe destacar que</g>',
    '<g>llevar a cabo</g> = réaliser',
    '<g>señalar · subrayar · advertir</g> = dire (précis)',
    '<g>disponer de · contar con</g> = avoir'
  ],
  exercises: [
    { t: 'paires', pairs: [['No obstante', 'Néanmoins'], ['Asimismo', 'De même'], ['llevar a cabo', 'réaliser'], ['contar con', 'disposer de'], ['subrayar', 'souligner']] },
    { t: 'qcm', q: 'Version la plus soutenue :', a: ['Cabe destacar que la empresa cuenta con 200 empleados.', 'Hay que decir que la empresa tiene 200 empleados.', 'La empresa tiene como 200 empleados.'], c: 0 },
    { t: 'ecrire', q: 'Rédige 3 phrases de rapport de stage (registre soutenu) sur la migration d\'un serveur.', min: 35 }
  ]
},
{
  id: 'c1-idiomas', level: 'C1', cat: 'vocabulaire', emoji: '🌶️', title: 'Expressions idiomatiques',
  course: [
    { table: [
      ['Expression', 'Sens'],
      ['<g>estar en las nubes</g>', 'être dans la lune'],
      ['<g>meter la pata</g>', 'faire une gaffe'],
      ['<g>tomar el pelo</g>', 'faire marcher quelqu\'un'],
      ['<g>no tener pelos en la lengua</g>', 'ne pas mâcher ses mots'],
      ['<g>costar un ojo de la cara</g>', 'coûter les yeux de la tête'],
      ['<g>ser pan comido</g>', 'être du gâteau'],
      ['<g>echar una mano</g>', 'donner un coup de main'],
      ['<g>ponerse las pilas</g>', 'se bouger, s\'y mettre'],
      ['<g>estar hasta las narices</g>', 'en avoir ras-le-bol'],
      ['<g>dar en el clavo</g>', 'mettre dans le mille'],
      ['<g>no dar abasto</g>', 'être débordé'],
      ['<g>ir al grano</g>', 'aller droit au but']
    ] }
  ],
  fiche: [
    '<g>echar una mano</g> = aider',
    '<g>ponerse las pilas</g> = s\'y mettre',
    '<g>meter la pata</g> = faire une gaffe',
    '<g>ser pan comido</g> = facile',
    '<g>ir al grano</g> = droit au but'
  ],
  exercises: [
    { t: 'paires', pairs: [['meter la pata', 'faire une gaffe'], ['echar una mano', 'aider'], ['ser pan comido', 'être facile'], ['ir al grano', 'aller droit au but'], ['no dar abasto', 'être débordé']] },
    { t: 'qcm', q: 'Tengo examen el lunes, tengo que ___.', a: ['ponerme las pilas', 'tomar el pelo', 'estar en las nubes'], c: 0 },
    { t: 'qcm', q: 'Este portátil cuesta ___.', a: ['un ojo de la cara', 'pan comido', 'una mano'], c: 0 },
    { t: 'parler', es: 'Este ejercicio es pan comido, pero tengo que ponerme las pilas para el examen.', fr: 'Cet exercice est facile, mais je dois m\'y mettre pour l\'examen.' }
  ]
},
{
  id: 'c1-matices', level: 'C1', cat: 'grammaire', emoji: '🔬', title: 'Subjonctif dans les relatives et futur d\'hypothèse',
  course: [
    { h: 'Relative + subjonctif = chose inconnue', p: '<g>Busco un técnico que <r>habla</r> alemán.</g> (je connais cette personne)<br><g>Busco un técnico que <r>hable</r> alemán.</g> (n\'importe lequel, s\'il existe)<br><g>No hay nadie que <r>sepa</r> configurarlo.</g>' },
    { h: 'Futur et conditionnel de probabilité', p: '<b>Futur</b> = supposition au présent : <g>¿Dónde está Ana? — <r>Estará</r> en una reunión.</g> (Elle doit être…)<br><b>Futur antérieur</b> = supposition sur un passé récent : <g><r>Habrá olvidado</r> la contraseña.</g><br><b>Conditionnel</b> = supposition sur le passé : <g><r>Serían</r> las diez cuando llegó.</g> (Il devait être 10 h.)' },
    { h: 'Lo + adjectif', p: '<g>Lo importante es…</g> (l\'important) · <g>Lo bueno / lo malo</g> · <g>Lo difícil que es</g> (comme c\'est difficile)' }
  ],
  fiche: [
    'Antécédent inconnu → <r>subj.</r> : <g>busco a alguien que sepa</g>',
    '<b>Futur</b> = probabilité : <g>Estará enfermo</g>',
    '<b>Conditionnel</b> = probabilité passée : <g>Serían las 3</g>',
    '<b>lo</b> + adj. : <g>lo importante</g>'
  ],
  exercises: [
    { t: 'qcm', q: 'Necesitamos un programa que ___ los datos automáticamente.', a: ['guarde', 'guarda', 'guardará'], c: 0 },
    { t: 'qcm', q: 'No contesta… ___ ocupado. (Il doit être occupé)', a: ['Estará', 'Está', 'Estuviera'], c: 0 },
    { t: 'qcm', q: 'Cuando llegué, ___ las once. (Il devait être 11 h)', a: ['serían', 'serán', 'fueran'], c: 0 },
    { t: 'trou', q: '___ importante es la seguridad. (L\'important)', a: ['lo'] }
  ]
},
{
  id: 'c1-falsos', level: 'C1', cat: 'vocabulaire', emoji: '⚠️', title: 'Faux amis français / espagnol',
  course: [
    { table: [
      ['Espagnol', 'Ne veut PAS dire', 'Veut dire'],
      ['<y>embarazada</y>', 'embarrassée', 'enceinte'],
      ['<y>constipado</y>', 'constipé', 'enrhumé'],
      ['<y>la carta</y>', 'la carte', 'la lettre / le menu'],
      ['<y>exquisito</y>', 'exquis (sens large)', 'délicieux'],
      ['<y>el éxito</y>', 'la sortie', 'le succès (sortie = salida)'],
      ['<y>largo</y>', 'large', 'long (large = ancho)'],
      ['<y>la oficina</y>', 'l\'office', 'le bureau'],
      ['<y>la firma</y>', 'la firme', 'la signature (aussi l\'entreprise)'],
      ['<y>la red</y>', 'rouge', 'le réseau'],
      ['<y>discutir</y>', 'discuter', 'se disputer, débattre'],
      ['<y>la propina</y>', 'la propine', 'le pourboire'],
      ['<y>salir</y>', 'salir', 'sortir (salir = ensuciar)']
    ] }
  ],
  fiche: [
    '<y>embarazada</y> = enceinte !',
    '<y>constipado</y> = enrhumé',
    '<y>éxito</y> = succès · sortie = <g>salida</g>',
    '<y>largo</y> = long · large = <g>ancho</g>',
    '<y>discutir</y> = se disputer'
  ],
  exercises: [
    { t: 'paires', pairs: [['embarazada', 'enceinte'], ['éxito', 'succès'], ['largo', 'long'], ['oficina', 'bureau'], ['constipado', 'enrhumé']] },
    { t: 'qcm', q: '« La sortie de secours » :', a: ['la salida de emergencia', 'el éxito de emergencia', 'la salida de socorro'], c: 0 }
  ]
},
/* ============================ C2 ============================ */
{
  id: 'c2-variantes', level: 'C2', cat: 'culture', emoji: '🌎', title: 'L\'espagnol d\'Espagne et d\'Amérique latine',
  course: [
    { h: 'Grammaire', p: '<b>ustedes</b> remplace <b>vosotros</b> dans toute l\'Amérique latine (et aux Canaries).<br><b>Voseo</b> : en Argentine, Uruguay, Amérique centrale, <g>vos tenés</g>, <g>vos sos</g> au lieu de <g>tú tienes</g>, <g>tú eres</g>.<br>L\'Amérique préfère souvent le <b>passé simple</b> là où l\'Espagne met le passé composé : <g>Hoy comí temprano.</g>' },
    { h: 'Vocabulaire', table: [
      ['Français', 'Espagne', 'Amérique latine'],
      ['ordinateur', 'ordenador', 'computadora / computador'],
      ['téléphone portable', 'móvil', 'celular'],
      ['voiture', 'coche', 'carro / auto'],
      ['travail (fam.)', 'curro', 'chamba (Mex., Pérou), laburo (Arg.)'],
      ['cool', 'guay', 'chévere, padre (Mex.), bacán (Chili)'],
      ['prendre (bus)', 'coger', 'tomar']
    ] },
    { tip: 'En Espagne, le <b>z</b> et le <b>c</b> (+e, i) se prononcent comme le « th » anglais ; en Amérique, comme un « s » (seseo).' }
  ],
  fiche: [
    'Amérique : <b>ustedes</b> (pas de vosotros)',
    '<b>Voseo</b> : <g>vos sos, vos tenés</g>',
    '<g>ordenador</g> 🇪🇸 / <g>computadora</g> 🌎',
    '<g>móvil</g> 🇪🇸 / <g>celular</g> 🌎',
    '<y>coger</y> → dire <g>tomar</g> en Amérique'
  ],
  exercises: [
    { t: 'qcm', q: 'En México, « ordenador » se dice :', a: ['computadora', 'ordenata', 'portátil'], c: 0 },
    { t: 'qcm', q: '« Vos sos » équivaut à :', a: ['tú eres', 'vosotros sois', 'usted es'], c: 0 },
    { t: 'paires', pairs: [['móvil', 'celular'], ['coche', 'carro'], ['coger', 'tomar'], ['guay', 'chévere'], ['ordenador', 'computadora']] }
  ]
},
{
  id: 'c2-refranes', level: 'C2', cat: 'culture', emoji: '📜', title: 'Proverbes et finesse de la langue',
  course: [
    { table: [
      ['Refrán', 'Équivalent / sens'],
      ['<g>Más vale tarde que nunca.</g>', 'Mieux vaut tard que jamais.'],
      ['<g>A quien madruga, Dios le ayuda.</g>', 'L\'avenir appartient à ceux qui se lèvent tôt.'],
      ['<g>No hay mal que por bien no venga.</g>', 'À quelque chose malheur est bon.'],
      ['<g>Dime con quién andas y te diré quién eres.</g>', 'Dis-moi qui tu fréquentes…'],
      ['<g>En casa de herrero, cuchillo de palo.</g>', 'Les cordonniers sont les plus mal chaussés.'],
      ['<g>Más vale prevenir que curar.</g>', 'Mieux vaut prévenir que guérir.'],
      ['<g>Quien mucho abarca, poco aprieta.</g>', 'Qui trop embrasse mal étreint.'],
      ['<g>Ojos que no ven, corazón que no siente.</g>', 'Loin des yeux, loin du cœur.']
    ] },
    { h: 'Les diminutifs et augmentatifs', p: '<r>-ito/-ita</r> (petit, affectueux) : <g>un momentito</g>, <g>ahorita</g> (Mex.) · <r>-ón/-ona</r> (grand) : <g>un problemón</g> · <r>-azo</r> (coup, ou très grand) : <g>un portazo</g> (claquement de porte), <g>un golazo</g>' },
    { tip: '<g>En casa de herrero, cuchillo de palo</g> : l\'informaticien dont le propre PC n\'a jamais de sauvegarde !' }
  ],
  fiche: [
    '<g>Más vale prevenir que curar</g>',
    '<g>No hay mal que por bien no venga</g>',
    '<g>En casa de herrero, cuchillo de palo</g>',
    '<r>-ito</r> petit · <r>-ón</r> grand · <r>-azo</r> coup'
  ],
  exercises: [
    { t: 'paires', pairs: [['Más vale tarde que nunca', 'Mieux vaut tard que jamais'], ['Más vale prevenir que curar', 'Mieux vaut prévenir que guérir'], ['Quien mucho abarca, poco aprieta', 'Qui trop embrasse mal étreint'], ['A quien madruga, Dios le ayuda', 'Se lever tôt aide']] },
    { t: 'qcm', q: '« un portazo » :', a: ['un claquement de porte', 'une grande porte', 'un portier'], c: 0 },
    { t: 'ecrire', q: 'Explique en espagnol (3-4 phrases) pourquoi « Más vale prevenir que curar » s\'applique à la cybersécurité.', min: 35 }
  ]
},
{
  id: 'c2-estilo', level: 'C2', cat: 'expression', emoji: '🖋️', title: 'Style : éviter les répétitions et les gallicismes',
  course: [
    { h: 'Gallicismes fréquents', table: [
      ['À éviter (calque)', 'Correct'],
      ['<y>Es por eso que…</y>', '<g>Por eso…</g>'],
      ['<y>Tengo veinte años de edad</y> (lourd)', '<g>Tengo veinte años.</g>'],
      ['<y>Realizar una llamada</y> (admin.)', '<g>Llamar</g>'],
      ['<y>Asistir a alguien</y> (= aider ?)', '<g>Ayudar a alguien</g> (asistir a = assister à)'],
      ['<y>En base a</y>', '<g>A partir de / Según / Con base en</g>'],
      ['<y>Vale la pena de…</y>', '<g>Vale la pena + infinitif</g>']
    ] },
    { h: 'Varier le vocabulaire', p: '<b>problème</b> : problema, fallo, avería, incidencia, inconveniente<br><b>important</b> : importante, fundamental, clave, imprescindible, primordial<br><b>montrer</b> : mostrar, demostrar, poner de manifiesto, evidenciar' }
  ],
  fiche: [
    '<y>Es por eso que</y> → <g>Por eso</g>',
    '<y>En base a</y> → <g>Según / A partir de</g>',
    '<g>fallo · avería · incidencia</g> = problème',
    '<g>clave · imprescindible · primordial</g> = important'
  ],
  exercises: [
    { t: 'qcm', q: 'Forme la plus naturelle :', a: ['Por eso decidimos migrar.', 'Es por eso que decidimos migrar.', 'Es por ello que decidimos de migrar.'], c: 0 },
    { t: 'paires', pairs: [['avería', 'panne'], ['imprescindible', 'indispensable'], ['poner de manifiesto', 'mettre en évidence'], ['incidencia', 'incident'], ['clave', 'essentiel']] },
    { t: 'ecrire', q: 'Réécris dans un style soutenu : « Il y a un gros problème sur le réseau, c\'est pour ça qu\'on doit tout changer. »', min: 12 }
  ]
}
);
