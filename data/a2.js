/* Niveau A2 — Intermédiaire de survie */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(
{
  id: 'a2-diptongos', level: 'A2', cat: 'conjugaison', emoji: '🔀', title: 'Présent : verbes à diphtongue',
  course: [
    { h: 'Le principe', p: 'Certains verbes changent la voyelle de leur radical quand elle est <b>accentuée</b>, c\'est-à-dire à toutes les personnes <y>sauf nosotros et vosotros</y> (on parle de « verbe botte » : la forme dessine une botte dans le tableau).' },
    { table: [
      ['', 'e → <y>ie</y><br>pensar', 'o → <y>ue</y><br>poder', 'e → <y>i</y><br>pedir'],
      ['yo', 'p<y>ie</y>nso', 'p<y>ue</y>do', 'p<y>i</y>do'],
      ['tú', 'p<y>ie</y>nsas', 'p<y>ue</y>des', 'p<y>i</y>des'],
      ['él / ella / usted', 'p<y>ie</y>nsa', 'p<y>ue</y>de', 'p<y>i</y>de'],
      ['nosotros', 'pensamos', 'podemos', 'pedimos'],
      ['vosotros', 'pensáis', 'podéis', 'pedís'],
      ['ellos / ustedes', 'p<y>ie</y>nsan', 'p<y>ue</y>den', 'p<y>i</y>den']
    ] },
    { h: 'Les plus fréquents', p: '<b>e → ie</b> : querer, empezar, entender, cerrar, preferir, sentir, pensar<br><b>o → ue</b> : poder, volver, dormir, encontrar, contar, recordar, costar<br><b>e → i</b> : pedir, servir, repetir, seguir, elegir<br><p>Cas unique :</p> jugar → <y>jue</y>go' },
    { tip: '<g>¿Puedes repetir, por favor?</g> (Peux-tu répéter ?) : la phrase la plus utile à l\'oral de l\'examen !' }
  ],
  fiche: [
    '<y>Botte</y> : change partout <b>sauf nosotros / vosotros</b>',
    'e → <y>ie</y> : qu<y>ie</y>ro, emp<y>ie</y>zo, ent<y>ie</y>ndo',
    'o → <y>ue</y> : p<y>ue</y>do, v<y>ue</y>lvo, d<y>ue</y>rmo',
    'e → <y>i</y> : p<y>i</y>do, s<y>i</y>go, rep<y>i</y>to',
    '<g>¿Puedes repetir, por favor?</g>'
  ],
  conj: { tense: 'presente', verbs: ['pensar', 'querer', 'poder', 'volver', 'pedir', 'entender', 'empezar', 'dormir', 'seguir', 'preferir', 'encontrar', 'jugar'] },
  exercises: [
    { t: 'traduire', fr: 'Je ne comprends pas.', a: ['no entiendo', 'yo no entiendo'] },
    { t: 'parler', es: 'Perdón, no entiendo. ¿Puede repetir, por favor?', fr: 'Pardon, je ne comprends pas. Pouvez-vous répéter, s\'il vous plaît ?' }
  ]
},
{
  id: 'a2-reflexivos', level: 'A2', cat: 'grammaire', emoji: '🪞', title: 'Verbes pronominaux et routine',
  course: [
    { h: 'Les pronoms réfléchis', p: 'Comme en français (« je me lève »), le pronom se place <b>avant</b> le verbe conjugué : <r>me, te, se, nos, os, se</r>.<br><g>Me levanto a las siete.</g> <g>¿A qué hora te acuestas?</g>' },
    { table: [
      ['levantarse (se lever)', ''],
      ['yo', '<r>me</r> levanto'], ['tú', '<r>te</r> levantas'], ['él / ella / usted', '<r>se</r> levanta'],
      ['nosotros', '<r>nos</r> levantamos'], ['vosotros', '<r>os</r> levantáis'], ['ellos / ustedes', '<r>se</r> levantan']
    ] },
    { h: 'Avec un infinitif', p: 'Le pronom se colle à la fin de l\'infinitif, ou se met avant le verbe conjugué : <g>Voy a conectarme.</g> = <g>Me voy a conectar.</g>' },
    { h: 'Vocabulaire de la journée', p: '<g>despertarse</g> (se réveiller, e→ie), <g>levantarse</g>, <g>ducharse</g>, <g>vestirse</g> (s\'habiller, e→i), <g>irse</g> (s\'en aller), <g>conectarse</g> (se connecter), <g>reunirse</g> (se réunir), <g>acostarse</g> (se coucher, o→ue)' }
  ],
  fiche: [
    '<r>me · te · se · nos · os · se</r> + verbe',
    '<g>Me conecto</g> = je me connecte',
    'Infinitif : <g>Voy a conectar<r>me</r></g>',
    '<g>Nos reunimos el lunes</g> = on se réunit lundi'
  ],
  exercises: [
    { t: 'qcm', q: 'Nosotros ___ reunimos cada lunes.', a: ['nos', 'se', 'os'], c: 0 },
    { t: 'qcm', q: '¿A qué hora ___ levantas?', a: ['te', 'se', 'me'], c: 0 },
    { t: 'trou', q: 'Mis compañeros ___ van a las seis.', a: ['se'] },
    { t: 'ordre', fr: 'Je me connecte au réseau de l\'entreprise.', es: 'Me conecto a la red de la empresa' },
    { t: 'traduire', fr: 'Je me lève à sept heures.', a: ['me levanto a las siete'] },
    { t: 'ecoute', es: 'Me levanto a las siete, me ducho y voy a la oficina en metro.', q: 'Comment va-t-il au bureau ?', choices: ['En métro', 'En bus', 'À pied'], c: 0 },
    { t: 'parler', es: 'Normalmente me levanto a las siete y empiezo a trabajar a las nueve.', fr: 'Normalement je me lève à 7 h et je commence à travailler à 9 h.' }
  ]
},
{
  id: 'a2-perfecto', level: 'A2', cat: 'conjugaison', emoji: '✅', title: 'Le passé composé (pretérito perfecto)',
  course: [
    { h: 'Formation', p: '<b>haber</b> au présent + <b>participe passé</b>. Le participe ne s\'accorde <y>jamais</y>.' },
    { table: [
      ['haber', '+ participe'],
      ['yo <r>he</r>', 'trabaj<r>ado</r> (-ar → -ado)'], ['tú <r>has</r>', 'com<r>ido</r> (-er → -ido)'],
      ['él / ella / usted <r>ha</r>', 'viv<r>ido</r> (-ir → -ido)'], ['nosotros <r>hemos</r>', ''],
      ['vosotros <r>habéis</r>', ''], ['ellos / ustedes <r>han</r>', '']
    ] },
    { h: 'Participes irréguliers', p: '<y>hecho</y> (hacer) · <y>dicho</y> (decir) · <y>escrito</y> (escribir) · <y>visto</y> (ver) · <y>puesto</y> (poner) · <y>vuelto</y> (volver) · <y>abierto</y> (abrir) · <y>roto</y> (romper) · <y>muerto</y> (morir) · <y>resuelto</y> (resolver)' },
    { h: 'Quand l\'utiliser ?', p: 'Pour une action passée dans une période <b>pas encore terminée</b> ou liée au présent : <g>hoy</g>, <g>esta mañana</g>, <g>esta semana</g>, <g>este año</g>, <g>ya</g> (déjà), <g>todavía no</g> (pas encore), <g>nunca</g>, <g>alguna vez</g>.<br><g>Esta mañana he actualizado los servidores.</g>' },
    { tip: 'On ne sépare jamais haber du participe : <g>Ya he terminado.</g> / <g>No lo he visto.</g>' }
  ],
  fiche: [
    '<r>he, has, ha, hemos, habéis, han</r> + participe',
    '-ar → <r>-ado</r> · -er/-ir → <r>-ido</r>',
    '<y>hecho, dicho, escrito, visto, puesto, vuelto, abierto, roto</y>',
    'Marqueurs : <b>hoy, esta semana, ya, todavía no</b>',
    '<g>¿Has guardado el archivo?</g>'
  ],
  conj: { tense: 'perfecto', verbs: ['trabajar', 'hacer', 'decir', 'escribir', 'ver', 'instalar', 'abrir', 'volver', 'recibir', 'terminar'] },
  exercises: [
    { t: 'qcm', q: 'Hoy ___ resuelto tres incidencias.', a: ['he', 'ha sido', 'hemos sido'], c: 0 },
    { t: 'trou', q: 'Todavía no he ___ el informe. (escribir)', a: ['escrito'] },
    { t: 'traduire', fr: 'As-tu enregistré le fichier ?', a: ['has guardado el archivo', 'has guardado el fichero'] },
    { t: 'parler', es: 'Esta semana he configurado un servidor y he ayudado a los usuarios.', fr: 'Cette semaine j\'ai configuré un serveur et j\'ai aidé les utilisateurs.' }
  ]
},
{
  id: 'a2-indefinido', level: 'A2', cat: 'conjugaison', emoji: '📅', title: 'Le passé simple (pretérito indefinido)',
  course: [
    { h: 'Le temps du récit', p: 'C\'est le temps le plus utilisé pour raconter une action <b>terminée</b> dans une période terminée : <g>ayer</g> (hier), <g>la semana pasada</g>, <g>el año pasado</g>, <g>en 2023</g>, <g>hace dos días</g> (il y a deux jours).<br>Il se traduit souvent par un passé composé en français : <g>Ayer trabajé.</g> = Hier j\'ai travaillé.' },
    { table: [
      ['', 'trabaj<r>ar</r>', 'aprend<r>er</r>', 'escrib<r>ir</r>'],
      ['yo', 'trabaj<r>é</r>', 'aprend<r>í</r>', 'escrib<r>í</r>'],
      ['tú', 'trabaj<r>aste</r>', 'aprend<r>iste</r>', 'escrib<r>iste</r>'],
      ['él / ella / usted', 'trabaj<r>ó</r>', 'aprend<r>ió</r>', 'escrib<r>ió</r>'],
      ['nosotros', 'trabaj<r>amos</r>', 'aprend<r>imos</r>', 'escrib<r>imos</r>'],
      ['vosotros', 'trabaj<r>asteis</r>', 'aprend<r>isteis</r>', 'escrib<r>isteis</r>'],
      ['ellos / ustedes', 'trabaj<r>aron</r>', 'aprend<r>ieron</r>', 'escrib<r>ieron</r>']
    ] },
    { h: 'Attention à l\'accent', p: '<g>trabajo</g> = je travaille · <g>trabajó</g> = il a travaillé. L\'accent change tout !<br><b>Orthographe :</b> busqué (buscar), llegué (llegar), empecé (empezar) à la 1re personne.' },
    { tip: 'Les verbes en -ir à diphtongue changent à la 3e personne : <g>pidió</g>, <g>durmió</g>, <g>prefirió</g>.' }
  ],
  fiche: [
    '-ar : <r>é, aste, ó, amos, asteis, aron</r>',
    '-er/-ir : <r>í, iste, ió, imos, isteis, ieron</r>',
    'Marqueurs : <b>ayer, la semana pasada, en 2023, hace 2 días</b>',
    '<y>trabajo</y> (présent) ≠ <y>trabajó</y> (passé)',
    '<g>Ayer instalé el antivirus</g>'
  ],
  conj: { tense: 'indefinido', verbs: ['trabajar', 'hablar', 'aprender', 'escribir', 'llegar', 'buscar', 'instalar', 'vivir', 'empezar', 'pedir'] },
  exercises: [
    { t: 'qcm', q: 'Ayer ___ (yo) un correo al cliente.', a: ['envié', 'he enviado', 'enviaba'], c: 0, e: '<b>ayer</b> → indefinido.' },
    { t: 'traduire', fr: 'Hier j\'ai travaillé jusqu\'à 18 h.', a: ['ayer trabajé hasta las seis', 'ayer trabajé hasta las dieciocho', 'ayer trabajé hasta las 18'] },
    { t: 'parler', es: 'El año pasado empecé mi BTS en informática.', fr: 'L\'an dernier j\'ai commencé mon BTS en informatique.' }
  ]
},
{
  id: 'a2-indef-irr', level: 'A2', cat: 'conjugaison', emoji: '🌀', title: 'Indefinido : les irréguliers',
  course: [
    { h: 'Les « passés forts »', p: 'Ces verbes ont un radical spécial et des terminaisons <b>sans accent</b> : <r>-e, -iste, -o, -imos, -isteis, -ieron</r>.' },
    { table: [
      ['Verbe', 'Radical', 'yo', 'él'],
      ['tener', '<y>tuv-</y>', 'tuve', 'tuvo'], ['estar', '<y>estuv-</y>', 'estuve', 'estuvo'],
      ['poder', '<y>pud-</y>', 'pude', 'pudo'], ['poner', '<y>pus-</y>', 'puse', 'puso'],
      ['saber', '<y>sup-</y>', 'supe', 'supo'], ['hacer', '<y>hic-</y>', 'hice', '<p>hizo</p>'],
      ['querer', '<y>quis-</y>', 'quise', 'quiso'], ['venir', '<y>vin-</y>', 'vine', 'vino'],
      ['decir', '<y>dij-</y>', 'dije', 'dijo (ellos <p>dijeron</p>)'], ['traer', '<y>traj-</y>', 'traje', 'trajo']
    ] },
    { h: 'Ser et ir : identiques !', p: '<r>fui, fuiste, fue, fuimos, fuisteis, fueron</r>. Le contexte dit lequel : <g>Fui a Madrid</g> (je suis allé) · <g>Fue difícil</g> (ce fut difficile).<br><b>dar :</b> di, diste, dio, dimos, disteis, dieron.' }
  ],
  fiche: [
    'Terminaisons fortes : <r>e, iste, o, imos, isteis, ieron</r> (sans accent)',
    '<y>tuve · estuve · pude · puse · supe · hice · quise · vine · dije</y>',
    '<b>ser = ir</b> : <r>fui, fuiste, fue…</r>',
    '<p>hizo</p> (avec z) · <p>dijeron</p> (sans i)'
  ],
  conj: { tense: 'indefinido', verbs: ['tener', 'estar', 'poder', 'hacer', 'decir', 'venir', 'ser', 'ir', 'poner', 'querer', 'dar', 'saber'] },
  exercises: [
    { t: 'qcm', q: 'La semana pasada ___ (nosotros) una reunión.', a: ['tuvimos', 'tenimos', 'tuvemos'], c: 0 },
    { t: 'parler', es: 'El verano pasado hice unas prácticas en una empresa y fue muy interesante.', fr: 'L\'été dernier j\'ai fait un stage dans une entreprise et c\'était très intéressant.' }
  ]
},
{
  id: 'a2-imperfecto', level: 'A2', cat: 'conjugaison', emoji: '🎞️', title: 'L\'imparfait (pretérito imperfecto)',
  course: [
    { h: 'Formation : très régulière', table: [
      ['', 'trabaj<r>ar</r>', 'ten<r>er</r> / viv<r>ir</r>'],
      ['yo', 'trabaj<r>aba</r>', 'ten<r>ía</r>'], ['tú', 'trabaj<r>abas</r>', 'ten<r>ías</r>'],
      ['él / ella / usted', 'trabaj<r>aba</r>', 'ten<r>ía</r>'], ['nosotros', 'trabaj<r>ábamos</r>', 'ten<r>íamos</r>'],
      ['vosotros', 'trabaj<r>abais</r>', 'ten<r>íais</r>'], ['ellos / ustedes', 'trabaj<r>aban</r>', 'ten<r>ían</r>']
    ] },
    { h: 'Trois irréguliers seulement', p: '<y>ser</y> : era, eras, era, éramos, erais, eran<br><y>ir</y> : iba, ibas, iba, íbamos, ibais, iban<br><y>ver</y> : veía, veías, veía…' },
    { h: 'Imparfait ou indefinido ?', p: '<b>Imparfait</b> = le décor, la description, l\'habitude : <g>Cuando era niño, jugaba mucho.</g><br><b>Indefinido</b> = l\'action ponctuelle, l\'événement : <g>Un día, encontré un ordenador viejo.</g><br>Les deux ensemble : <g>Estaba en la oficina cuando el servidor se cayó.</g> (J\'étais au bureau quand le serveur est tombé.)' },
    { tip: 'Comme en français ! Si tu dirais « imparfait » en français, c\'est presque toujours l\'imperfecto.' }
  ],
  fiche: [
    '-ar : <r>aba, abas, aba, ábamos, abais, aban</r>',
    '-er/-ir : <r>ía, ías, ía, íamos, íais, ían</r>',
    '<y>era · iba · veía</y> (seuls irréguliers)',
    '<b>Imparfait</b> = décor, habitude · <b>Indefinido</b> = événement',
    '<g>Estaba en clase cuando sonó el teléfono</g>'
  ],
  conj: { tense: 'imperfecto', verbs: ['trabajar', 'tener', 'vivir', 'ser', 'ir', 'ver', 'hablar', 'hacer'] },
  exercises: [
    { t: 'qcm', q: 'Cuando ___ niño, vivía en Lyon.', a: ['era', 'fui', 'estaba'], c: 0 },
    { t: 'qcm', q: 'Estaba trabajando cuando ___ el teléfono.', a: ['sonó', 'sonaba', 'ha sonado'], c: 0, e: 'Événement ponctuel qui interrompt → <b>indefinido</b>.' },
    { t: 'qcm', q: 'Antes, la empresa ___ cinco empleados.', a: ['tenía', 'tuvo', 'tiene'], c: 0 },
    { t: 'parler', es: 'Antes no hablaba español, pero ahora aprendo todos los días.', fr: 'Avant je ne parlais pas espagnol, mais maintenant j\'apprends tous les jours.' }
  ]
},
{
  id: 'a2-comparar', level: 'A2', cat: 'grammaire', emoji: '📊', title: 'Comparer et possessifs',
  course: [
    { h: 'Comparatifs', p: '<b>más … que</b> = plus … que : <g>Este portátil es más rápido que el otro.</g><br><b>menos … que</b> = moins … que<br><b>tan … como</b> = aussi … que : <g>Es tan caro como el iPhone.</g><br><b>tanto/a/os/as … como</b> = autant de … que' },
    { h: 'Irréguliers', p: '<y>mejor</y> (meilleur / mieux) · <y>peor</y> (pire) · <y>mayor</y> (plus âgé / plus grand) · <y>menor</y> (plus jeune)' },
    { h: 'Superlatif', p: '<g>el más rápido</g> (le plus rapide) · <g>rapidísimo</g> (super rapide) : <r>-ísimo</r> = très, très.' },
    { h: 'Possessifs', table: [
      ['Avant le nom', 'Après le nom / seul'],
      ['<r>mi(s)</r> = mon, ma, mes', '<r>mío/a/os/as</r> = le mien'],
      ['<r>tu(s)</r> = ton, ta, tes', '<r>tuyo/a</r>'],
      ['<r>su(s)</r> = son, sa, ses / votre (usted) / leur', '<r>suyo/a</r>'],
      ['<r>nuestro/a/os/as</r> = notre', '<r>nuestro/a</r>'],
      ['<r>vuestro/a/os/as</r> = votre (vosotros)', '<r>vuestro/a</r>']
    ] }
  ],
  fiche: [
    '<b>más / menos … que</b> · <b>tan … como</b>',
    '<y>mejor · peor · mayor · menor</y>',
    '<r>-ísimo</r> = très : <g>carísimo</g>',
    '<r>mi, tu, su, nuestro, vuestro, su</r>',
    '<y>su</y> = son / sa / leur / votre (usted)'
  ],
  exercises: [
    { t: 'qcm', q: 'Linux es ___ seguro ___ Windows, según mi profesor.', a: ['más / que', 'más / como', 'tan / que'], c: 0 },
    { t: 'qcm', q: 'Este programa es ___ que el antiguo. (meilleur)', a: ['mejor', 'más bueno', 'mayor'], c: 0 },
    { t: 'qcm', q: '___ ordenadores son nuevos. (nos)', a: ['Nuestros', 'Nuestras', 'Nos'], c: 0 },
    { t: 'trou', q: 'Este servidor es ___ rápido como el otro. (aussi)', a: ['tan'] },
    { t: 'traduire', fr: 'C\'est mon ordinateur.', a: ['es mi ordenador', 'es mi computadora'] },
    { t: 'parler', es: 'Mi nuevo portátil es más ligero y más rápido que el antiguo.', fr: 'Mon nouveau portable est plus léger et plus rapide que l\'ancien.' }
  ]
},
{
  id: 'a2-futuro', level: 'A2', cat: 'conjugaison', emoji: '🔮', title: 'Le futur',
  course: [
    { h: 'Formation : facile !', p: 'On garde <b>tout l\'infinitif</b> et on ajoute : <r>-é, -ás, -á, -emos, -éis, -án</r> (les mêmes pour tous les groupes).<br><g>trabajaré</g>, <g>aprenderás</g>, <g>vivirá</g>' },
    { h: 'Radicaux irréguliers', table: [
      ['Infinitif', 'Radical', 'Exemple'],
      ['tener', '<y>tendr-</y>', 'tendré'], ['poder', '<y>podr-</y>', 'podré'], ['hacer', '<y>har-</y>', 'haré'],
      ['decir', '<y>dir-</y>', 'diré'], ['venir', '<y>vendr-</y>', 'vendré'], ['poner', '<y>pondr-</y>', 'pondré'],
      ['salir', '<y>saldr-</y>', 'saldré'], ['saber', '<y>sabr-</y>', 'sabré'], ['querer', '<y>querr-</y>', 'querré'],
      ['haber', '<y>habr-</y>', 'habrá (il y aura)']
    ] },
    { tip: 'À l\'oral, <b>ir a + infinitif</b> est plus courant pour un futur proche. Le futur sert pour les projets et les prévisions : <g>En dos años, seré administrador de redes.</g>' }
  ],
  fiche: [
    'Infinitif + <r>é, ás, á, emos, éis, án</r>',
    '<y>tendré · podré · haré · diré · vendré · saldré · sabré</y>',
    '<g>Habrá</g> = il y aura',
    'Projet : <g>Seré técnico de redes</g>'
  ],
  conj: { tense: 'futuro', verbs: ['trabajar', 'ser', 'tener', 'poder', 'hacer', 'decir', 'venir', 'salir', 'saber', 'vivir'] },
  exercises: [
    { t: 'parler', es: 'Después del BTS, trabajaré como administrador de sistemas y redes.', fr: 'Après le BTS, je travaillerai comme administrateur systèmes et réseaux.' }
  ]
},
{
  id: 'a2-pronombres', level: 'A2', cat: 'grammaire', emoji: '🎯', title: 'Pronoms compléments (lo, la, le…)',
  course: [
    { h: 'COD et COI', table: [
      ['', 'COD (le, la, les)', 'COI (lui, leur)'],
      ['moi', 'me', 'me'], ['toi', 'te', 'te'],
      ['lui / elle / vous', '<r>lo / la</r>', '<r>le</r>'],
      ['nous', 'nos', 'nos'], ['vous (vosotros)', 'os', 'os'],
      ['eux / elles / vous', '<r>los / las</r>', '<r>les</r>']
    ] },
    { h: 'Place', p: 'Avant le verbe conjugué : <g>Lo instalo.</g> (Je l\'installe.)<br>Collé à l\'infinitif, au gérondif et à l\'impératif affirmatif : <g>Voy a instalarlo.</g> <g>Estoy instalándolo.</g> <g>¡Instálalo!</g>' },
    { h: 'Les deux ensemble', p: 'COI avant COD. <y>le / les devient se</y> devant lo, la, los, las :<br><g>Le envío el archivo → <y>Se</y> lo envío.</g> (Je le lui envoie.)' },
    { tip: 'Quand on colle des pronoms, un accent apparaît souvent pour garder la prononciation : <g>envíamelo</g>, <g>explicándoselo</g>.' }
  ],
  fiche: [
    'COD : <r>lo, la, los, las</r> · COI : <r>le, les</r>',
    'Avant le verbe : <g>Lo guardo</g>',
    'Collé : <g>guardarlo</g>, <g>guardándolo</g>, <g>¡guárdalo!</g>',
    '<y>le + lo = se lo</y> : <g>Se lo explico</g>'
  ],
  exercises: [
    { t: 'qcm', q: '¿El informe? ___ envío mañana.', a: ['Lo', 'La', 'Le'], c: 0 },
    { t: 'qcm', q: '¿Las contraseñas? Tienes que cambiar___.', a: ['las', 'los', 'les'], c: 0 },
    { t: 'qcm', q: 'Le explico el problema al cliente → ___ explico.', a: ['Se lo', 'Le lo', 'Lo le'], c: 0 },
    { t: 'trou', q: 'Al jefe ___ envío un correo. (lui)', a: ['le'] },
    { t: 'traduire', fr: 'Je vais l\'installer. (le programme)', a: ['voy a instalarlo', 'lo voy a instalar'] },
    { t: 'parler', es: '¿El archivo? Te lo mando ahora mismo.', fr: 'Le fichier ? Je te l\'envoie tout de suite.' }
  ]
}
);
