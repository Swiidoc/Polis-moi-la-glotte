/* Niveau A1 — Découverte
   Légende des couleurs dans les cours et fiches :
   <r>  rouge  = terminaison / élément qui change
   <y>  jaune  = attention, irrégularité
   <g>  vert   = exemple à retenir
   <b>  bleu   = règle
   <p>  violet = exception */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(
{
  id: 'a1-pron', level: 'A1', cat: 'prononciation', emoji: '🔤', title: 'Alphabet et prononciation',
  course: [
    { h: 'Bonne nouvelle', p: 'L\'espagnol se lit <b>presque comme il s\'écrit</b>. Toutes les lettres se prononcent, sauf le <y>h</y> qui est toujours muet.' },
    { h: 'Les sons à connaître', table: [
      ['Lettre', 'Se prononce', 'Exemple'],
      ['<r>j</r> / <r>g</r> + e, i', 'raclement de gorge (comme « r » de « Bach »)', '<g>jefe</g>, <g>gente</g>'],
      ['<r>ll</r> / <r>y</r>', '« y » de « yeux »', '<g>llamar</g>, <g>yo</g>'],
      ['<r>ñ</r>', '« gn » de « montagne »', '<g>España</g>, <g>año</g>'],
      ['<r>u</r>', '« ou »', '<g>usuario</g>'],
      ['<r>e</r>', '« é »', '<g>red</g> (réseau)'],
      ['<r>z</r> / <r>c</r> + e, i', '« th » anglais en Espagne, « s » en Amérique latine', '<g>cero</g>, <g>zona</g>'],
      ['<r>r</r> / <r>rr</r>', 'r roulé (rr très roulé)', '<g>pero</g> / <g>perro</g>'],
      ['<r>v</r>', 'presque comme un « b »', '<g>vale</g>'],
      ['<y>h</y>', 'muet', '<g>hola</g> = « ola »']
    ] },
    { h: 'L\'accent tonique', p: '<b>Règle :</b> un mot terminé par une voyelle, <r>n</r> ou <r>s</r> est accentué sur l\'avant-dernière syllabe (<g>tra<u>ba</u>jo</g>). Les autres mots sont accentués sur la dernière syllabe (<g>ordena<u>dor</u></g>). Si le mot ne suit pas cette règle, on écrit un accent : <g>teléfono</g>, <g>información</g>.' },
    { tip: 'Les points d\'interrogation et d\'exclamation se mettent aussi au début, à l\'envers : <g>¿Qué tal?</g> <g>¡Hola!</g>' }
  ],
  fiche: [
    '<y>h</y> = muet → <g>hola</g>',
    '<r>j</r> = son raclé → <g>jefe</g>',
    '<r>ll</r> = « y » → <g>llamar</g>',
    '<r>ñ</r> = « gn » → <g>España</g>',
    '<r>u</r> = « ou », <r>e</r> = « é »',
    '<b>¿ ... ?</b> et <b>¡ ... !</b> au début ET à la fin'
  ],
  exercises: [
    { t: 'qcm', q: 'Comment se prononce le « h » de « hola » ?', a: ['Il est muet', 'Comme en anglais', 'Comme un « j »'], c: 0 },
    { t: 'qcm', q: 'Quel mot contient le son « gn » ?', a: ['año', 'ano', 'llave'], c: 0 },
    { t: 'qcm', q: 'Comment écrire « Comment ça va ? » correctement ?', a: ['¿Qué tal?', 'Qué tal?', '?Qué tal¿'], c: 0 },
    { t: 'ecoute', es: 'jefe', q: 'Écris le mot que tu entends', a: ['jefe'] },
    { t: 'ecoute', es: 'España', q: 'Écris le mot que tu entends', a: ['españa'] },
    { t: 'parler', es: 'Hola, me llamo Corentin.', fr: 'Bonjour, je m\'appelle Corentin.' },
    { t: 'parler', es: 'La red funciona.', fr: 'Le réseau fonctionne.' }
  ]
},
{
  id: 'a1-saludos', level: 'A1', cat: 'expression', emoji: '👋', title: 'Saluer et se présenter',
  course: [
    { h: 'Saluer', table: [
      ['Espagnol', 'Français', 'Quand ?'],
      ['<g>Hola</g>', 'Salut / Bonjour', 'tout le temps'],
      ['<g>Buenos días</g>', 'Bonjour', 'le matin (jusqu\'au déjeuner)'],
      ['<g>Buenas tardes</g>', 'Bonjour / Bon après-midi', 'après le déjeuner (vers 14 h)'],
      ['<g>Buenas noches</g>', 'Bonsoir / Bonne nuit', 'le soir'],
      ['<g>Adiós</g> / <g>Hasta luego</g>', 'Au revoir / À plus tard', 'pour partir'],
      ['<g>¿Qué tal?</g>', 'Comment ça va ?', 'familier'],
      ['<g>¿Cómo está usted?</g>', 'Comment allez-vous ?', 'poli (vouvoiement)']
    ] },
    { h: 'Se présenter', p: '<g>Me llamo</g> Corentin. (Je m\'appelle…)<br><g>Tengo</g> veinte años. (J\'ai 20 ans.)<br><g>Soy</g> francés / francesa. (Je suis français·e.)<br><g>Vivo en</g> Francia. (J\'habite en France.)<br><g>Estudio</g> informática. (J\'étudie l\'informatique.)<br><g>Soy estudiante de</g> BTS. (Je suis étudiant en BTS.)' },
    { h: 'Tutoiement et vouvoiement', p: '<b>tú</b> = tu (amis, collègues du même âge). <b>usted</b> = vous de politesse : il se conjugue <y>comme « él / ella »</y> (3e personne). <g>¿Cómo se llama usted?</g> = Comment vous appelez-vous ?' },
    { tip: 'En Espagne, on tutoie vite, même au travail. En entretien ou avec un client, commence par <b>usted</b>.' }
  ],
  fiche: [
    '<g>Buenos días</g> → matin · <g>Buenas tardes</g> → après-midi · <g>Buenas noches</g> → soir',
    '<b>Me llamo</b> … / <b>Tengo</b> … años / <b>Soy</b> …',
    '<b>usted</b> = vous poli → verbe à la <r>3e personne</r>',
    '<y>Tener</y> pour l\'âge : <g>Tengo 20 años</g> (pas « soy 20 »)'
  ],
  exercises: [
    { t: 'qcm', q: 'Il est 16 h. Tu dis :', a: ['Buenas tardes', 'Buenos días', 'Buenas noches'], c: 0 },
    { t: 'qcm', q: '« J\'ai 20 ans » se dit :', a: ['Tengo veinte años', 'Soy veinte años', 'Estoy veinte años'], c: 0, e: 'L\'âge se dit avec <b>tener</b>.' },
    { t: 'paires', pairs: [['Hola', 'Salut'], ['Adiós', 'Au revoir'], ['Me llamo', 'Je m\'appelle'], ['Vivo en', 'J\'habite à'], ['Hasta luego', 'À plus tard']] },
    { t: 'ordre', fr: 'Je m\'appelle Corentin et je suis étudiant.', es: 'Me llamo Corentin y soy estudiante' },
    { t: 'trou', q: '¿Cómo ___ llama usted?', a: ['se'], fr: 'Comment vous appelez-vous ?' },
    { t: 'traduire', fr: 'J\'habite en France.', a: ['vivo en francia'] },
    { t: 'ecoute', es: 'Buenos días, ¿cómo está usted?', q: 'Que dit la personne ?', choices: ['Bonjour, comment allez-vous ?', 'Bonsoir, comment t\'appelles-tu ?', 'Au revoir, à demain !'], c: 0 },
    { t: 'parler', es: 'Me llamo Corentin, tengo veinte años y estudio informática.', fr: 'Je m\'appelle Corentin, j\'ai 20 ans et j\'étudie l\'informatique.' }
  ]
},
{
  id: 'a1-articulos', level: 'A1', cat: 'grammaire', emoji: '📦', title: 'Articles, genre et pluriel',
  course: [
    { h: 'Les articles', table: [
      ['', 'Masculin', 'Féminin'],
      ['le / la / les', '<r>el</r> / <r>los</r>', '<r>la</r> / <r>las</r>'],
      ['un / une / des', '<r>un</r> / <r>unos</r>', '<r>una</r> / <r>unas</r>']
    ] },
    { h: 'Le genre', p: '<b>Règle :</b> les mots en <r>-o</r> sont souvent masculins (<g>el ordenador</g> = l\'ordinateur, <g>el correo</g>), ceux en <r>-a</r>, <r>-ción</r>, <r>-dad</r> sont souvent féminins (<g>la empresa</g>, <g>la información</g>, <g>la seguridad</g>).<br><p>Exceptions :</p> <g>el problema</g>, <g>el sistema</g>, <g>el programa</g>, <g>el día</g>, <g>la mano</g>, <g>la foto</g>.' },
    { h: 'Le pluriel', p: 'Mot terminé par une voyelle → <r>+s</r> : <g>el cliente → los clientes</g>.<br>Mot terminé par une consonne → <r>+es</r> : <g>el servidor → los servidores</g>.<br><y>-z</y> devient <r>-ces</r> : <g>la vez → las veces</g>.' },
    { h: 'Contractions', p: '<b>a + el = <r>al</r></b> : <g>Voy al trabajo.</g><br><b>de + el = <r>del</r></b> : <g>el jefe del proyecto</g>.' },
    { tip: 'Piège classique : <p>el problema</p> est masculin, même s\'il finit par -a.' }
  ],
  fiche: [
    '<r>el / la / los / las</r> = le, la, les',
    '<r>un / una / unos / unas</r> = un, une, des',
    '-o → masc. · -a, -ción, -dad → fém.',
    '<p>el problema, el sistema, el día</p> (masculins !)',
    'Pluriel : voyelle <r>+s</r> · consonne <r>+es</r>',
    '<b>a+el = al</b> · <b>de+el = del</b>'
  ],
  exercises: [
    { t: 'qcm', q: '___ sistema operativo', a: ['El', 'La', 'Los'], c: 0, e: '<b>sistema</b> est masculin (exception).' },
    { t: 'qcm', q: '___ empresa', a: ['El', 'La', 'Lo'], c: 1 },
    { t: 'qcm', q: 'Pluriel de « el servidor » :', a: ['los servidors', 'los servidores', 'las servidores'], c: 1 },
    { t: 'trou', q: 'Voy ___ trabajo. (a + el)', a: ['al'] },
    { t: 'trou', q: 'Es el jefe ___ proyecto. (de + el)', a: ['del'] },
    { t: 'qcm', q: '___ información', a: ['El', 'La', 'Un'], c: 1, e: 'Les mots en <r>-ción</r> sont féminins.' },
    { t: 'traduire', fr: 'les clients', a: ['los clientes'] },
    { t: 'paires', pairs: [['el problema', 'le problème'], ['la red', 'le réseau'], ['el usuario', 'l\'utilisateur'], ['la contraseña', 'le mot de passe'], ['el ordenador', 'l\'ordinateur']] }
  ]
},
{
  id: 'a1-presente', level: 'A1', cat: 'conjugaison', emoji: '⚙️', title: 'Le présent des verbes réguliers',
  course: [
    { h: 'Trois groupes', p: 'Les verbes se terminent par <r>-ar</r> (<g>hablar</g>), <r>-er</r> (<g>comer</g>) ou <r>-ir</r> (<g>vivir</g>). On enlève la terminaison et on ajoute celle de la personne.' },
    { table: [
      ['', 'habl<r>ar</r>', 'com<r>er</r>', 'viv<r>ir</r>'],
      ['yo', 'habl<r>o</r>', 'com<r>o</r>', 'viv<r>o</r>'],
      ['tú', 'habl<r>as</r>', 'com<r>es</r>', 'viv<r>es</r>'],
      ['él / ella / usted', 'habl<r>a</r>', 'com<r>e</r>', 'viv<r>e</r>'],
      ['nosotros', 'habl<r>amos</r>', 'com<r>emos</r>', 'viv<r>imos</r>'],
      ['vosotros', 'habl<r>áis</r>', 'com<r>éis</r>', 'viv<r>ís</r>'],
      ['ellos / ustedes', 'habl<r>an</r>', 'com<r>en</r>', 'viv<r>en</r>']
    ] },
    { h: 'Pas de pronom !', p: '<b>On n\'utilise presque jamais le pronom sujet</b> : la terminaison suffit. <g>Trabajo en una empresa.</g> = Je travaille dans une entreprise. On l\'ajoute seulement pour insister : <g>Yo trabajo, tú no.</g>' },
    { tip: 'Astuce : -er et -ir sont identiques sauf à <r>nosotros</r> et <r>vosotros</r>.' }
  ],
  fiche: [
    '-ar : <r>o, as, a, amos, áis, an</r>',
    '-er : <r>o, es, e, emos, éis, en</r>',
    '-ir : <r>o, es, e, imos, ís, en</r>',
    '<b>Pas de pronom</b> : <g>Hablo español</g>',
    '<b>usted</b> = 3e pers. : <g>¿Usted trabaja aquí?</g>'
  ],
  conj: { tense: 'presente', verbs: ['hablar', 'trabajar', 'comer', 'aprender', 'vivir', 'escribir', 'necesitar', 'recibir', 'usar', 'comprender'] },
  exercises: [
    { t: 'ordre', fr: 'Nous travaillons dans une entreprise informatique.', es: 'Trabajamos en una empresa de informática' },
    { t: 'traduire', fr: 'J\'apprends l\'espagnol.', a: ['aprendo español', 'aprendo el español', 'yo aprendo español', 'yo aprendo el español'] },
    { t: 'parler', es: 'Trabajo en el servicio informático.', fr: 'Je travaille au service informatique.' }
  ]
},
{
  id: 'a1-ser-estar', level: 'A1', cat: 'grammaire', emoji: '⚖️', title: 'Ser ou estar ?',
  course: [
    { h: 'Deux verbes pour « être »', table: [
      ['', 'ser', 'estar'],
      ['yo', 'soy', 'estoy'], ['tú', 'eres', 'estás'], ['él / ella / usted', 'es', 'está'],
      ['nosotros', 'somos', 'estamos'], ['vosotros', 'sois', 'estáis'], ['ellos / ustedes', 'son', 'están']
    ] },
    { h: '<b>SER</b> = ce qui définit', p: 'Identité, nationalité, profession, caractère, origine, matière, heure, date.<br><g>Soy técnico.</g> <g>Es francés.</g> <g>Son las tres.</g> <g>La reunión es el lunes.</g>' },
    { h: '<b>ESTAR</b> = situation, état passager', p: 'Lieu, état, humeur, action en cours (estar + gérondif).<br><g>Estoy en la oficina.</g> <g>El servidor está caído.</g> (Le serveur est en panne.) <g>Estoy cansado.</g> <g>Estoy trabajando.</g>' },
    { tip: 'Moyen mnémotechnique : <b>« Comment je me sens et où je suis, c\'est estar »</b>. <p>Piège :</p> un événement qui « a lieu » prend <b>ser</b> : <g>La reunión es en la sala 2.</g>' }
  ],
  fiche: [
    '<b>SER</b> : identité, métier, origine, caractère, heure',
    '<b>ESTAR</b> : lieu, état, humeur, action en cours',
    '<g>Soy estudiante</g> · <g>Estoy en clase</g>',
    '<g>Es aburrido</g> (il est ennuyeux) ≠ <g>Está aburrido</g> (il s\'ennuie)',
    '<p>Événement</p> → ser : <g>La fiesta es aquí</g>'
  ],
  exercises: [
    { t: 'qcm', q: 'Yo ___ técnico de redes.', a: ['soy', 'estoy'], c: 0, e: 'Profession → <b>ser</b>.' },
    { t: 'qcm', q: 'El servidor ___ caído.', a: ['es', 'está'], c: 1, e: 'État passager → <b>estar</b>.' },
    { t: 'qcm', q: 'Nosotros ___ en la oficina.', a: ['somos', 'estamos'], c: 1, e: 'Lieu → <b>estar</b>.' },
    { t: 'qcm', q: '___ las diez de la mañana.', a: ['Son', 'Están'], c: 0, e: 'L\'heure → <b>ser</b>.' },
    { t: 'qcm', q: 'La reunión ___ en la sala 3.', a: ['es', 'está'], c: 0, e: 'Un événement qui a lieu → <b>ser</b>.' },
    { t: 'trou', q: 'Mi jefa ___ muy simpática. (ser)', a: ['es'] },
    { t: 'trou', q: '¿Dónde ___ (tú)? (estar)', a: ['estás'] },
    { t: 'traduire', fr: 'Je suis fatigué.', a: ['estoy cansado', 'estoy cansada'] },
    { t: 'parler', es: 'Soy estudiante y estoy en clase.', fr: 'Je suis étudiant et je suis en cours.' }
  ]
},
{
  id: 'a1-numeros', level: 'A1', cat: 'vocabulaire', emoji: '🔢', title: 'Nombres, heure et dates',
  course: [
    { h: '0 à 20', p: '0 <g>cero</g> · 1 <g>uno</g> · 2 <g>dos</g> · 3 <g>tres</g> · 4 <g>cuatro</g> · 5 <g>cinco</g> · 6 <g>seis</g> · 7 <g>siete</g> · 8 <g>ocho</g> · 9 <g>nueve</g> · 10 <g>diez</g> · 11 <g>once</g> · 12 <g>doce</g> · 13 <g>trece</g> · 14 <g>catorce</g> · 15 <g>quince</g> · 16 <g>dieciséis</g> · 17 <g>diecisiete</g> · 18 <g>dieciocho</g> · 19 <g>diecinueve</g> · 20 <g>veinte</g>' },
    { h: 'Dizaines', p: '30 <g>treinta</g> · 40 <g>cuarenta</g> · 50 <g>cincuenta</g> · 60 <g>sesenta</g> · 70 <g>setenta</g> · 80 <g>ochenta</g> · 90 <g>noventa</g> · 100 <g>cien</g><br><b>Règle :</b> à partir de 31, on relie avec <r>y</r> : <g>treinta y dos</g> (32). De 21 à 29, en un mot : <g>veintiuno</g>, <g>veintidós</g>.<br>200 <g>doscientos</g> · 500 <g>quinientos</g> · 1000 <g>mil</g> · 1 000 000 <g>un millón</g>' },
    { h: 'L\'heure', p: '<g>¿Qué hora es?</g> → <g>Es la una.</g> / <g>Son las dos.</g><br><g>y cuarto</g> (et quart) · <g>y media</g> (et demie) · <g>menos cuarto</g> (moins le quart)<br><g>La reunión es a las nueve.</g> = La réunion est à 9 h.' },
    { h: 'Jours et mois', p: '<g>lunes, martes, miércoles, jueves, viernes, sábado, domingo</g><br><g>enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre</g><br>Pas de majuscule ! <g>el lunes 3 de marzo</g>' }
  ],
  fiche: [
    '<b>31 → 99</b> : dizaine <r>y</r> unité → <g>cuarenta y cinco</g>',
    '<y>21-29</y> en un mot : <g>veintitrés</g>',
    '<g>Es la una</g> / <g>Son las dos</g>',
    '<g>y cuarto</g> · <g>y media</g> · <g>menos cuarto</g>',
    'Jours et mois <b>sans majuscule</b>'
  ],
  exercises: [
    { t: 'paires', pairs: [['quince', '15'], ['cincuenta', '50'], ['doce', '12'], ['setenta', '70'], ['cien', '100']] },
    { t: 'qcm', q: '45 se dit :', a: ['cuarenta y cinco', 'cuarentacinco', 'cuatro cinco'], c: 0 },
    { t: 'qcm', q: '14 h 30 :', a: ['Son las dos y media', 'Es la dos y media', 'Son las dos y cuarto'], c: 0 },
    { t: 'trou', q: '___ la una. (Il est 1 h)', a: ['es'] },
    { t: 'ecoute', es: 'veintitrés', q: 'Écris le nombre en chiffres', a: ['23'] },
    { t: 'ecoute', es: 'La reunión es el jueves a las once.', q: 'Quand est la réunion ?', choices: ['Jeudi à 11 h', 'Mardi à 11 h', 'Jeudi à 12 h'], c: 0 },
    { t: 'parler', es: 'Mi número es el seis, treinta y cuatro, doce.', fr: 'Mon numéro est le 6, 34, 12.' }
  ]
},
{
  id: 'a1-tener-ir', level: 'A1', cat: 'conjugaison', emoji: '🚀', title: 'Tener, ir, hacer : les indispensables',
  course: [
    { h: 'Trois verbes irréguliers essentiels', table: [
      ['', 'tener (avoir)', 'ir (aller)', 'hacer (faire)'],
      ['yo', '<y>tengo</y>', '<y>voy</y>', '<y>hago</y>'],
      ['tú', 't<y>ie</y>nes', 'vas', 'haces'],
      ['él / ella / usted', 't<y>ie</y>ne', 'va', 'hace'],
      ['nosotros', 'tenemos', 'vamos', 'hacemos'],
      ['vosotros', 'tenéis', 'vais', 'hacéis'],
      ['ellos / ustedes', 't<y>ie</y>nen', 'van', 'hacen']
    ] },
    { h: 'Expressions utiles', p: '<b>tener que</b> + infinitif = devoir : <g>Tengo que llamar al cliente.</g><br><b>ir a</b> + infinitif = futur proche : <g>Voy a instalar el programa.</g><br><b>hay</b> = il y a : <g>Hay un problema con la red.</g><br><b>hace</b> + météo : <g>Hace calor / frío.</g>' },
    { tip: '<b>ir a + infinitif</b> est la façon la plus simple de parler du futur. Très utile à l\'oral !' }
  ],
  fiche: [
    '<y>tengo · voy · hago</y> (yo irrégulier)',
    '<b>tener que</b> + inf. = devoir',
    '<b>ir a</b> + inf. = futur proche',
    '<b>hay</b> = il y a',
    '<g>Voy a llamar al técnico</g>'
  ],
  conj: { tense: 'presente', verbs: ['tener', 'ir', 'hacer'] },
  exercises: [
    { t: 'qcm', q: '« Je dois partir » :', a: ['Tengo que salir', 'Tengo salir', 'Debo de que salir'], c: 0 },
    { t: 'qcm', q: '« Il y a un problème » :', a: ['Hay un problema', 'Está un problema', 'Tiene un problema'], c: 0 },
    { t: 'trou', q: 'Mañana ___ a configurar el router. (ir, yo)', a: ['voy'] },
    { t: 'ordre', fr: 'Nous allons installer le logiciel.', es: 'Vamos a instalar el programa' },
    { t: 'traduire', fr: 'Je dois appeler le client.', a: ['tengo que llamar al cliente'] },
    { t: 'parler', es: 'Hoy tengo que trabajar y mañana voy a estudiar.', fr: 'Aujourd\'hui je dois travailler et demain je vais étudier.' }
  ]
},
{
  id: 'a1-gustar', level: 'A1', cat: 'grammaire', emoji: '❤️', title: 'Gustar : dire ce qu\'on aime',
  course: [
    { h: 'Une construction à l\'envers', p: 'En espagnol, on dit littéralement « l\'informatique <b>me plaît</b> ». Le verbe s\'accorde avec <r>la chose aimée</r>, pas avec la personne.' },
    { table: [
      ['Pronom', '+ singulier / verbe', '+ pluriel'],
      ['(a mí) <b>me</b>', 'gust<r>a</r> la informática', 'gust<r>an</r> los videojuegos'],
      ['(a ti) <b>te</b>', 'gust<r>a</r> trabajar', 'gust<r>an</r> las redes'],
      ['(a él / ella / usted) <b>le</b>', 'gust<r>a</r>', 'gust<r>an</r>'],
      ['(a nosotros) <b>nos</b>', 'gust<r>a</r>', 'gust<r>an</r>'],
      ['(a vosotros) <b>os</b>', 'gust<r>a</r>', 'gust<r>an</r>'],
      ['(a ellos) <b>les</b>', 'gust<r>a</r>', 'gust<r>an</r>']
    ] },
    { h: 'Même construction', p: '<g>encantar</g> (adorer), <g>interesar</g> (intéresser), <g>doler</g> (avoir mal), <g>parecer</g> (sembler).<br><g>Me encanta programar.</g> <g>¿Te interesa la ciberseguridad?</g>' },
    { tip: 'Pour dire « moi aussi » : <g>A mí también.</g> · « moi non plus » : <g>A mí tampoco.</g>' }
  ],
  fiche: [
    '<b>me / te / le / nos / os / les</b> + gusta(n)',
    'gust<r>a</r> + singulier ou infinitif',
    'gust<r>an</r> + pluriel',
    '<g>Me gustan las redes</g>',
    '<g>A mí también</g> / <g>A mí tampoco</g>'
  ],
  exercises: [
    { t: 'qcm', q: 'Me ___ los ordenadores.', a: ['gusta', 'gustan', 'gusto'], c: 1 },
    { t: 'qcm', q: '¿Te ___ trabajar en equipo?', a: ['gusta', 'gustan', 'gustas'], c: 0, e: 'Avec un infinitif → <r>gusta</r>.' },
    { t: 'qcm', q: 'A nosotros ___ encanta el fútbol.', a: ['nos', 'les', 'me'], c: 0 },
    { t: 'trou', q: 'A mi jefe ___ gusta la puntualidad.', a: ['le'] },
    { t: 'traduire', fr: 'J\'adore l\'informatique.', a: ['me encanta la informática'] },
    { t: 'parler', es: 'Me gusta mucho la informática, sobre todo las redes.', fr: 'J\'aime beaucoup l\'informatique, surtout les réseaux.' }
  ]
},
{
  id: 'a1-preguntas', level: 'A1', cat: 'expression', emoji: '❓', title: 'Poser des questions',
  course: [
    { h: 'Les mots interrogatifs (toujours avec accent)', table: [
      ['Espagnol', 'Français', 'Exemple'],
      ['<r>¿Qué?</r>', 'Quoi ? Que ?', '<g>¿Qué haces?</g>'],
      ['<r>¿Quién? / ¿Quiénes?</r>', 'Qui ?', '<g>¿Quién es el responsable?</g>'],
      ['<r>¿Dónde?</r>', 'Où ?', '<g>¿Dónde está el servidor?</g>'],
      ['<r>¿Cuándo?</r>', 'Quand ?', '<g>¿Cuándo es la reunión?</g>'],
      ['<r>¿Cómo?</r>', 'Comment ?', '<g>¿Cómo funciona?</g>'],
      ['<r>¿Por qué?</r>', 'Pourquoi ?', '<g>¿Por qué no funciona?</g>'],
      ['<r>¿Cuánto/a/os/as?</r>', 'Combien ?', '<g>¿Cuánto cuesta?</g>'],
      ['<r>¿Cuál? / ¿Cuáles?</r>', 'Lequel ? Quel ?', '<g>¿Cuál es tu correo?</g>']
    ] },
    { h: 'Pourquoi / parce que', p: '<b>¿Por qué?</b> (en deux mots, avec accent) = pourquoi ?<br><b>porque</b> (un mot, sans accent) = parce que.' },
    { tip: 'Une question peut garder l\'ordre de la phrase : seule l\'intonation monte. <g>¿Tienes tiempo?</g>' }
  ],
  fiche: [
    '<r>qué · quién · dónde · cuándo · cómo · cuánto · cuál</r>',
    'Toujours un <b>accent</b> dans une question',
    '<b>¿Por qué?</b> = pourquoi · <b>porque</b> = parce que',
    '<g>¿Cuál es tu número?</g> (et pas « qué es »)'
  ],
  exercises: [
    { t: 'qcm', q: '¿___ está la impresora?', a: ['Dónde', 'Cuándo', 'Quién'], c: 0 },
    { t: 'qcm', q: '¿___ cuesta el portátil?', a: ['Cuánto', 'Cómo', 'Qué'], c: 0 },
    { t: 'qcm', q: '¿___ es tu dirección de correo?', a: ['Cuál', 'Qué', 'Dónde'], c: 0 },
    { t: 'trou', q: 'No voy ___ estoy enfermo. (parce que)', a: ['porque'] },
    { t: 'paires', pairs: [['¿Quién?', 'Qui ?'], ['¿Cuándo?', 'Quand ?'], ['¿Cómo?', 'Comment ?'], ['¿Por qué?', 'Pourquoi ?'], ['¿Qué?', 'Quoi ?']] },
    { t: 'ecoute', es: '¿Por qué no funciona la impresora?', q: 'Que demande la personne ?', choices: ['Pourquoi l\'imprimante ne marche pas ?', 'Où est l\'imprimante ?', 'Combien coûte l\'imprimante ?'], c: 0 },
    { t: 'parler', es: '¿Dónde está la sala de reuniones?', fr: 'Où est la salle de réunion ?' }
  ]
}
);
