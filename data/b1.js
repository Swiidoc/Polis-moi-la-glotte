/* Niveau B1 — Niveau visé par l'épreuve facultative du BTS SIO */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(
{
  id: 'b1-subj-form', level: 'B1', cat: 'conjugaison', emoji: '🌗', title: 'Le subjonctif présent : formation',
  course: [
    { h: 'La règle des voyelles inversées', p: 'On part de la forme <b>yo</b> du présent, on enlève le <r>-o</r>, puis on <b>inverse la voyelle</b> : les verbes en -ar prennent un <r>e</r>, les verbes en -er/-ir prennent un <r>a</r>.' },
    { table: [
      ['', 'trabajar → trabaj-', 'comer → com-', 'tener → <y>teng-</y>'],
      ['yo', 'trabaj<r>e</r>', 'com<r>a</r>', 'teng<r>a</r>'],
      ['tú', 'trabaj<r>es</r>', 'com<r>as</r>', 'teng<r>as</r>'],
      ['él / ella / usted', 'trabaj<r>e</r>', 'com<r>a</r>', 'teng<r>a</r>'],
      ['nosotros', 'trabaj<r>emos</r>', 'com<r>amos</r>', 'teng<r>amos</r>'],
      ['vosotros', 'trabaj<r>éis</r>', 'com<r>áis</r>', 'teng<r>áis</r>'],
      ['ellos / ustedes', 'trabaj<r>en</r>', 'com<r>an</r>', 'teng<r>an</r>']
    ] },
    { h: 'Les irréguliers du « yo » se transmettent', p: 'tengo → <y>tenga</y> · hago → <y>haga</y> · digo → <y>diga</y> · pongo → <y>ponga</y> · salgo → <y>salga</y> · vengo → <y>venga</y> · conozco → <y>conozca</y>' },
    { h: 'Les 6 vrais irréguliers', p: '<p>ser</p> → sea · <p>estar</p> → esté · <p>ir</p> → vaya · <p>haber</p> → haya · <p>saber</p> → sepa · <p>dar</p> → dé' },
    { tip: 'Les verbes à diphtongue gardent la « botte » : <g>pueda, podamos</g>. Ceux en -ir changent aussi à nosotros : <g>pidamos, durmamos</g>.' }
  ],
  fiche: [
    'Forme <b>yo</b> – o + voyelle inversée',
    '-ar → <r>e</r> · -er/-ir → <r>a</r>',
    '<y>tenga · haga · diga · salga · venga · conozca</y>',
    '<p>sea · esté · vaya · haya · sepa · dé</p>',
    'Astuce : c\'est aussi la forme de <b>usted</b> à l\'impératif'
  ],
  conj: { tense: 'subjuntivo', verbs: ['trabajar', 'comer', 'vivir', 'tener', 'hacer', 'decir', 'ser', 'estar', 'ir', 'saber', 'poder', 'pedir', 'buscar', 'llegar'] },
  exercises: []
},
{
  id: 'b1-subj-uso', level: 'B1', cat: 'grammaire', emoji: '🧭', title: 'Quand employer le subjonctif',
  course: [
    { h: 'Après un verbe de volonté, conseil, demande', p: '<b>querer que, pedir que, necesitar que, recomendar que, es importante que, es necesario que</b> + subjonctif.<br><g>Quiero que me <r>ayudes</r>.</g> <g>Es importante que <r>cambiemos</r> las contraseñas.</g>' },
    { h: 'Après un sentiment', p: '<b>me alegra que, me molesta que, siento que, espero que, ojalá</b><br><g>Espero que el servidor <r>funcione</r>.</g> <g>¡Ojalá <r>apruebe</r> el examen!</g>' },
    { h: 'Opinion négative ou doute', p: '<b>creo que</b> + indicatif, mais <b>no creo que</b> + subjonctif.<br><g>Creo que <r>es</r> un virus.</g> → <g>No creo que <r>sea</r> un virus.</g>' },
    { h: '<y>Cuando</y> + futur = subjonctif !', p: 'Grosse différence avec le français : quand l\'action est future, on met le subjonctif après <b>cuando, en cuanto, hasta que, antes de que</b>.<br><g>Cuando <r>termine</r> el BTS, buscaré trabajo.</g> (Quand je finirai le BTS…)<br><g>Te llamo en cuanto <r>llegue</r>.</g>' },
    { h: 'But : para que', p: '<g>Te envío el manual para que lo <r>leas</r>.</g>' },
    { tip: 'Phrase magique pour l\'oral : <g>Es importante que las empresas protejan los datos de sus clientes.</g>' }
  ],
  fiche: [
    '<b>Volonté</b> : quiero que, es importante que + <r>subj.</r>',
    '<b>Sentiment</b> : espero que, ojalá + <r>subj.</r>',
    '<g>Creo que es</g> ≠ <g>No creo que sea</g>',
    '<y>Cuando + futur</y> → <r>subj.</r> : <g>Cuando termine…</g>',
    '<b>para que</b> + <r>subj.</r>'
  ],
  exercises: [
    { t: 'qcm', q: 'Quiero que tú ___ el informe hoy.', a: ['termines', 'terminas', 'terminarás'], c: 0 },
    { t: 'qcm', q: 'No creo que ___ un problema de red.', a: ['sea', 'es', 'será'], c: 0 },
    { t: 'qcm', q: 'Creo que ___ un problema de red.', a: ['es', 'sea', 'fuera'], c: 0 },
    { t: 'qcm', q: 'Cuando ___ el BTS, buscaré trabajo.', a: ['termine', 'terminaré', 'termino'], c: 0, e: '<b>cuando</b> + action future → subjonctif.' },
    { t: 'qcm', q: 'Es necesario que los usuarios ___ contraseñas seguras.', a: ['usen', 'usan', 'usarán'], c: 0 },
    { t: 'trou', q: 'Espero que el cliente ___ contento. (estar)', a: ['esté'] },
    { t: 'trou', q: 'Te lo explico para que lo ___. (entender, tú)', a: ['entiendas'] },
    { t: 'trou', q: '¡Ojalá ___ el examen! (aprobar, yo)', a: ['apruebe'] },
    { t: 'traduire', fr: 'Je veux que tu m\'aides.', a: ['quiero que me ayudes'] },
    { t: 'parler', es: 'Es importante que las empresas protejan los datos de sus clientes.', fr: 'Il est important que les entreprises protègent les données de leurs clients.' }
  ]
},
{
  id: 'b1-imperativo', level: 'B1', cat: 'conjugaison', emoji: '📢', title: 'L\'impératif',
  course: [
    { h: 'Affirmatif', table: [
      ['', 'tú', 'usted', 'vosotros', 'ustedes'],
      ['hablar', 'habla', 'hable', 'hablad', 'hablen'],
      ['comer', 'come', 'coma', 'comed', 'coman'],
      ['abrir', 'abre', 'abra', 'abrid', 'abran']
    ] },
    { p: '<b>tú</b> = 3e personne du présent · <b>vosotros</b> = infinitif avec <r>-d</r> · <b>usted / ustedes / nosotros</b> = subjonctif.' },
    { h: 'Les 8 « tú » irréguliers', p: '<y>ten</y> (tener) · <y>haz</y> (hacer) · <y>di</y> (decir) · <y>ven</y> (venir) · <y>pon</y> (poner) · <y>sal</y> (salir) · <y>sé</y> (ser) · <y>ve</y> (ir)' },
    { h: 'Négatif = subjonctif partout', p: '<g>¡No abras ese correo!</g> (N\'ouvre pas ce mail !) · <g>No haga clic en el enlace.</g> (Ne cliquez pas sur le lien.)' },
    { h: 'Pronoms', p: 'Collés à l\'affirmatif : <g>¡Guárdalo!</g> · <g>Dígame.</g> (« Allô » au téléphone) · Avant au négatif : <g>¡No lo borres!</g>' },
    { tip: 'Contexte SISR : consignes de sécurité. <g>Actualice su sistema. No comparta su contraseña. Bloquee su pantalla.</g>' }
  ],
  fiche: [
    '<b>tú</b> = il au présent : <g>habla, come</g>',
    '<y>ten · haz · di · ven · pon · sal · sé · ve</y>',
    '<b>usted</b> = subjonctif : <g>hable, coma</g>',
    '<b>Négatif</b> = no + subjonctif : <g>no hables</g>',
    'Pronoms collés : <g>guárdalo</g> · <g>no lo guardes</g>'
  ],
  conj: { tense: 'imperativo', verbs: ['hablar', 'comer', 'abrir', 'tener', 'hacer', 'decir', 'venir', 'poner', 'salir', 'ir'] },
  exercises: [
    { t: 'qcm', q: '(usted) ___ su contraseña cada tres meses.', a: ['Cambie', 'Cambia', 'Cambias'], c: 0 },
    { t: 'qcm', q: '¡No ___ (tú) ese archivo!', a: ['abras', 'abre', 'abres'], c: 0 },
    { t: 'traduire', fr: 'Ne partage pas ton mot de passe. (tú)', a: ['no compartas tu contraseña'] },
    { t: 'parler', es: 'Por favor, reinicie el ordenador y vuelva a intentarlo.', fr: 'S\'il vous plaît, redémarrez l\'ordinateur et réessayez.' }
  ]
},
{
  id: 'b1-condicional', level: 'B1', cat: 'conjugaison', emoji: '💭', title: 'Le conditionnel et la politesse',
  course: [
    { h: 'Formation', p: 'Comme le futur : infinitif (ou radical irrégulier) + <r>-ía, -ías, -ía, -íamos, -íais, -ían</r>.<br><g>trabajaría, tendría, podría, haría, diría, querría</g>' },
    { h: 'Usages', p: '<b>Politesse</b> : <g>¿Podría ayudarme?</g> <g>Me gustaría hablar con el responsable.</g><br><b>Conseil</b> : <g>Yo que tú, haría una copia de seguridad.</g> (À ta place…)<br><b>Hypothèse</b> : <g>Con más presupuesto, compraríamos un nuevo servidor.</g>' },
    { h: 'Si + imparfait du subjonctif + conditionnel', p: 'En espagnol, après <b>si</b> irréel, on met le <y>subjonctif imparfait</y> (et non l\'imparfait) :<br><g>Si <r>tuviera</r> tiempo, <r>aprendería</r> Python.</g> = Si j\'avais le temps, j\'apprendrais Python.<br>Formation : 3e pers. pluriel du passé simple – <r>ron</r> + <r>ra</r> : tuvieron → <y>tuviera</y>, fueron → <y>fuera</y>, pudieron → <y>pudiera</y>.' },
    { tip: '<g>Me gustaría</g> est la façon la plus naturelle de dire « je voudrais » en entretien.' }
  ],
  fiche: [
    'Infinitif + <r>ía, ías, ía, íamos, íais, ían</r>',
    '<y>tendría · podría · haría · diría · saldría</y>',
    'Politesse : <g>¿Podría…?</g> · <g>Me gustaría…</g>',
    '<b>Si</b> + <y>subj. imparfait</y> + conditionnel',
    '<g>Si tuviera dinero, viajaría</g>'
  ],
  conj: { tense: 'condicional', verbs: ['trabajar', 'poder', 'tener', 'hacer', 'decir', 'querer', 'ser', 'salir'] },
  exercises: [
    { t: 'qcm', q: '¿___ usted repetir, por favor?', a: ['Podría', 'Puede que', 'Pudo'], c: 0 },
    { t: 'qcm', q: 'Si ___ más tiempo, estudiaría más.', a: ['tuviera', 'tendría', 'tenía'], c: 0 },
    { t: 'qcm', q: 'Si fuera rico, ___ por todo el mundo.', a: ['viajaría', 'viajara', 'viajo'], c: 0 },
    { t: 'trou', q: 'Me ___ trabajar en ciberseguridad. (gustar)', a: ['gustaría'] },
    { t: 'trou', q: 'Yo que tú, ___ una copia de seguridad. (hacer)', a: ['haría'] },
    { t: 'traduire', fr: 'Je voudrais parler avec le responsable.', a: ['me gustaría hablar con el responsable', 'quisiera hablar con el responsable', 'querría hablar con el responsable'] },
    { t: 'parler', es: 'Si tuviera más tiempo, me gustaría aprender ciberseguridad.', fr: 'Si j\'avais plus de temps, j\'aimerais apprendre la cybersécurité.' }
  ]
},
{
  id: 'b1-por-para', level: 'B1', cat: 'grammaire', emoji: '↔️', title: 'Por ou para ?',
  course: [
    { h: '<b>PARA</b> → le but, la destination', p: '• But : <g>Estudio <r>para</r> aprobar.</g> (pour réussir)<br>• Destinataire : <g>Este correo es <r>para</r> ti.</g><br>• Destination : <g>Salgo <r>para</r> Madrid.</g><br>• Échéance : <g>Lo necesito <r>para</r> el lunes.</g><br>• Opinion : <g><r>Para</r> mí, es fácil.</g>' },
    { h: '<b>POR</b> → la cause, le moyen, le passage', p: '• Cause : <g>Gracias <r>por</r> tu ayuda.</g> <g>Cerrado <r>por</r> vacaciones.</g><br>• Moyen : <g>Te lo envío <r>por</r> correo.</g> <g>Hablamos <r>por</r> teléfono.</g><br>• Lieu traversé : <g>Paso <r>por</r> la oficina.</g><br>• Durée / moment flou : <g><r>por</r> la mañana</g><br>• Échange, prix : <g>Lo compré <r>por</r> 500 euros.</g><br>• Fréquence : <g>tres veces <r>por</r> semana</g>' },
    { tip: 'Truc : <b>para</b> regarde vers l\'avant (→ objectif). <b>por</b> regarde vers l\'arrière (← cause) ou passe à travers.' }
  ],
  fiche: [
    '<b>PARA</b> → but, destinataire, échéance, opinion',
    '<b>POR</b> → cause, moyen, passage, prix, fréquence',
    '<g>Gracias por…</g> · <g>por correo</g> · <g>por la mañana</g>',
    '<g>para el lunes</g> · <g>para mí</g> · <g>para aprobar</g>'
  ],
  exercises: [
    { t: 'qcm', q: 'Gracias ___ tu respuesta.', a: ['por', 'para'], c: 0 },
    { t: 'qcm', q: 'Necesito el informe ___ el viernes.', a: ['para', 'por'], c: 0 },
    { t: 'qcm', q: 'Te lo mando ___ correo electrónico.', a: ['por', 'para'], c: 0 },
    { t: 'qcm', q: 'Estudio español ___ aprobar el BTS.', a: ['para', 'por'], c: 0 },
    { t: 'qcm', q: 'Trabajo desde casa dos días ___ semana.', a: ['por', 'para'], c: 0 },
    { t: 'qcm', q: '___ mí, la ciberseguridad es lo más importante.', a: ['Para', 'Por'], c: 0 },
    { t: 'trou', q: 'La empresa cerró ___ problemas económicos.', a: ['por'] },
    { t: 'parler', es: 'Gracias por su llamada. Le envío la información por correo para el lunes.', fr: 'Merci pour votre appel. Je vous envoie l\'information par mail pour lundi.' }
  ]
},
{
  id: 'b1-perifrasis', level: 'B1', cat: 'grammaire', emoji: '🔁', title: 'Gérondif et périphrases',
  course: [
    { h: 'Le gérondif', p: '-ar → <r>-ando</r> (trabajando) · -er/-ir → <r>-iendo</r> (comiendo, escribiendo)<br><y>Irréguliers</y> : leyendo, oyendo, yendo, diciendo, durmiendo, pidiendo, siguiendo, pudiendo' },
    { h: 'Les périphrases indispensables', table: [
      ['Espagnol', 'Sens', 'Exemple'],
      ['<b>estar</b> + gérondif', 'être en train de', '<g>Estoy actualizando el sistema.</g>'],
      ['<b>llevar</b> + durée + gérondif', 'cela fait … que', '<g>Llevo dos años estudiando informática.</g>'],
      ['<b>seguir</b> + gérondif', 'continuer à', '<g>El problema sigue pasando.</g>'],
      ['<b>acabar de</b> + infinitif', 'venir de', '<g>Acabo de reiniciar el router.</g>'],
      ['<b>volver a</b> + infinitif', 're-… (refaire)', '<g>Vuelve a intentarlo.</g> (Réessaie.)'],
      ['<b>dejar de</b> + infinitif', 'arrêter de', '<g>Dejó de funcionar.</g>'],
      ['<b>soler</b> + infinitif', 'avoir l\'habitude de', '<g>Suelo llegar a las nueve.</g>'],
      ['<b>ponerse a</b> + infinitif', 'se mettre à', '<g>Se puso a llover.</g>']
    ] },
    { tip: '<b>Llevar + gérondif</b> impressionne les examinateurs. <g>Llevo seis meses aprendiendo español.</g>' }
  ],
  fiche: [
    '<r>-ando</r> / <r>-iendo</r> · <y>leyendo, diciendo, durmiendo</y>',
    '<b>estar</b> + gér. = en train de',
    '<b>llevar</b> + durée + gér. = ça fait … que',
    '<b>acabar de</b> = venir de · <b>volver a</b> = re-',
    '<b>dejar de</b> = arrêter · <b>soler</b> = d\'habitude'
  ],
  exercises: [
    { t: 'qcm', q: '___ tres años trabajando aquí. (Ça fait 3 ans que je travaille ici)', a: ['Llevo', 'Hace', 'Estoy'], c: 0 },
    { t: 'qcm', q: 'Acabo ___ enviar el correo.', a: ['de', 'a', 'que'], c: 0 },
    { t: 'qcm', q: 'El ordenador ha dejado ___ funcionar.', a: ['de', 'a', 'por'], c: 0 },
    { t: 'trou', q: 'Ahora mismo estoy ___ el informe. (escribir)', a: ['escribiendo'] },
    { t: 'trou', q: 'Está ___ las instrucciones. (leer)', a: ['leyendo'] },
    { t: 'traduire', fr: 'Je viens de redémarrer le serveur.', a: ['acabo de reiniciar el servidor'] },
    { t: 'parler', es: 'Llevo dos años estudiando informática y acabo de empezar mis prácticas.', fr: 'Ça fait deux ans que j\'étudie l\'informatique et je viens de commencer mon stage.' }
  ]
},
{
  id: 'b1-opinion', level: 'B1', cat: 'expression', emoji: '🗣️', title: 'Donner son avis et argumenter',
  course: [
    { h: 'Donner son avis', p: '<g>Creo que…</g> / <g>Pienso que…</g> / <g>Me parece que…</g> (+ indicatif)<br><g>En mi opinión…</g> / <g>Para mí…</g> / <g>Desde mi punto de vista…</g><br><y>Négatif</y> : <g>No creo que…</g> / <g>No me parece que…</g> (+ subjonctif)' },
    { h: 'Structurer', p: '<b>Introduire</b> : <g>En primer lugar</g>, <g>Para empezar</g><br><b>Ajouter</b> : <g>Además</g>, <g>También</g>, <g>Por otra parte</g><br><b>Opposer</b> : <g>Sin embargo</g>, <g>Pero</g>, <g>En cambio</g>, <g>Aunque</g><br><b>Cause</b> : <g>Porque</g>, <g>Ya que</g>, <g>Como</g> (en début de phrase)<br><b>Conséquence</b> : <g>Por eso</g>, <g>Por lo tanto</g>, <g>Así que</g><br><b>Conclure</b> : <g>En conclusión</g>, <g>Para terminar</g>, <g>En resumen</g>' },
    { h: 'Être d\'accord ou non', p: '<g>Estoy de acuerdo contigo.</g> · <g>No estoy de acuerdo.</g> · <g>Tienes razón.</g> · <g>Depende.</g> · <g>Es verdad, pero…</g>' },
    { h: 'Plan pour l\'oral (3 temps)', p: '1. <b>Présenter</b> le document : <g>Se trata de un artículo publicado en… que habla de…</g><br>2. <b>Résumer</b> les idées : <g>El autor explica que… Además, señala que…</g><br>3. <b>Réagir</b> : <g>En mi opinión… En Francia… En mi experiencia de prácticas…</g>' },
    { tip: '<b>Aunque</b> + indicatif = « bien que (c\'est vrai) » · <b>aunque</b> + subjonctif = « même si (hypothèse) ».' }
  ],
  fiche: [
    '<g>Creo que + ind.</g> · <g>No creo que + subj.</g>',
    '<b>Además</b> · <b>Sin embargo</b> · <b>Por eso</b> · <b>En conclusión</b>',
    '<g>Estoy de acuerdo</g> / <g>Tienes razón</g>',
    'Oral : <r>présenter → résumer → réagir</r>',
    '<g>Se trata de un artículo que habla de…</g>'
  ],
  exercises: [
    { t: 'paires', pairs: [['Sin embargo', 'Cependant'], ['Además', 'De plus'], ['Por eso', 'C\'est pourquoi'], ['Ya que', 'Puisque'], ['En resumen', 'En résumé']] },
    { t: 'qcm', q: 'No creo que el teletrabajo ___ la solución.', a: ['sea', 'es', 'será'], c: 0 },
    { t: 'qcm', q: 'Connecteur d\'opposition :', a: ['Sin embargo', 'Además', 'Por lo tanto'], c: 0 },
    { t: 'ordre', fr: 'À mon avis, le télétravail a beaucoup d\'avantages.', es: 'En mi opinión el teletrabajo tiene muchas ventajas' },
    { t: 'ecrire', q: 'Écris 3 à 4 phrases : « ¿Estás a favor del teletrabajo? ». Utilise au moins 2 connecteurs.', min: 25 },
    { t: 'parler', es: 'Se trata de un artículo que habla de la ciberseguridad en las empresas.', fr: 'Il s\'agit d\'un article qui parle de la cybersécurité dans les entreprises.' }
  ]
},
{
  id: 'b1-relativos', level: 'B1', cat: 'grammaire', emoji: '🔗', title: 'Les relatifs et « lo que »',
  course: [
    { h: 'Que, quien, donde', p: '<b>que</b> = qui / que (le plus fréquent) : <g>El técnico <r>que</r> vino ayer…</g> <g>El programa <r>que</r> uso…</g><br><b>quien(es)</b> = qui, pour une personne après une préposition : <g>La persona con <r>quien</r> hablé…</g><br><b>donde</b> = où (lieu) : <g>La empresa <r>donde</r> trabajo…</g><br><b>el / la que, los / las que</b> après préposition : <g>El servidor en <r>el que</r> guardamos los datos…</g>' },
    { h: '<y>lo que</y> = ce que / ce qui', p: '<g><r>Lo que</r> más me gusta es la informática.</g> (Ce que j\'aime le plus…)<br><g>No entiendo <r>lo que</r> dices.</g>' },
    { h: '<b>cuyo</b> = dont (possession)', p: 'S\'accorde avec ce qui est possédé : <g>La empresa <r>cuyos</r> datos fueron robados…</g>' }
  ],
  fiche: [
    '<b>que</b> = qui / que',
    '<b>donde</b> = où (lieu)',
    '<b>con quien</b> / <b>en el que</b> après préposition',
    '<y>lo que</y> = ce que / ce qui',
    '<b>cuyo/a/os/as</b> = dont'
  ],
  exercises: [
    { t: 'qcm', q: '___ más me interesa es la seguridad.', a: ['Lo que', 'El que', 'Que'], c: 0 },
    { t: 'qcm', q: 'La empresa ___ hice mis prácticas es pequeña.', a: ['donde', 'que', 'quien'], c: 0 },
    { t: 'qcm', q: 'El compañero con ___ trabajo es español.', a: ['quien', 'que', 'donde'], c: 0 },
    { t: 'trou', q: 'No entiendo ___ ___ quieres decir. (ce que)', a: ['lo que'] },
    { t: 'parler', es: 'Lo que más me gusta de mi formación es la administración de redes.', fr: 'Ce qui me plaît le plus dans ma formation, c\'est l\'administration de réseaux.' }
  ]
},
{
  id: 'b1-correo', level: 'B1', cat: 'expression', emoji: '✉️', title: 'Écrire un e-mail professionnel',
  course: [
    { h: 'Structure', table: [
      ['Partie', 'Formel', 'Moins formel'],
      ['Salutation', '<g>Estimado/a señor/a López:</g>', '<g>Hola, Marta:</g>'],
      ['Introduction', '<g>Me pongo en contacto con usted para…</g>', '<g>Te escribo para…</g>'],
      ['Référence', '<g>En relación con su correo del 3 de mayo…</g>', '<g>Sobre lo que hablamos…</g>'],
      ['Demande', '<g>Le agradecería que me enviara…</g>', '<g>¿Me puedes enviar…?</g>'],
      ['Pièce jointe', '<g>Le adjunto el informe.</g>', '<g>Te adjunto el archivo.</g>'],
      ['Fin', '<g>Quedo a su disposición para cualquier duda.</g>', '<g>Cualquier cosa, me dices.</g>'],
      ['Formule', '<g>Atentamente, / Un cordial saludo,</g>', '<g>Un saludo, / Saludos,</g>']
    ] },
    { tip: 'En espagnol, la salutation finit par <b>deux-points</b> : <g>Estimado señor García:</g>' }
  ],
  fiche: [
    '<g>Estimado/a…:</g> (deux-points !)',
    '<g>Me pongo en contacto con usted para…</g>',
    '<g>Le adjunto…</g> = je vous joins',
    '<g>Quedo a su disposición</g>',
    '<g>Atentamente</g> / <g>Un cordial saludo</g>'
  ],
  exercises: [
    { t: 'qcm', q: 'Pour joindre un fichier (vouvoiement) :', a: ['Le adjunto el archivo', 'Te junto el archivo', 'Le pongo el archivo'], c: 0 },
    { t: 'qcm', q: 'Formule finale la plus formelle :', a: ['Atentamente', 'Besos', 'Hasta luego'], c: 0 },
    { t: 'ordre', fr: 'Je vous contacte pour vous informer d\'une panne.', es: 'Me pongo en contacto con usted para informarle de una avería' },
    { t: 'ecrire', q: 'Écris un court e-mail formel au client M. Ruiz : son ordinateur est réparé, il peut venir le chercher demain à partir de 10 h.', min: 30 }
  ]
}
);
