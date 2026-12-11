/* Test de positionnement CECRL : 6 questions par niveau.
   audio: true → la phrase "es" est lue à voix haute et cachée à l'écran. */
window.PLACEMENT = {
  A1: [
    { q: '« Hola, ¿cómo te llamas? » — Réponse correcte :', a: ['Me llamo Ana.', 'Tengo Ana.', 'Soy llamo Ana.'], c: 0 },
    { q: 'Yo ___ estudiante.', a: ['soy', 'estoy', 'es'], c: 0 },
    { q: '___ problema es grave.', a: ['El', 'La', 'Los'], c: 0 },
    { q: 'Nosotros ___ en una empresa.', a: ['trabajamos', 'trabajan', 'trabajo'], c: 0 },
    { audio: true, es: 'Tengo veinte años.', q: 'Qu\'entends-tu ?', a: ['J\'ai 20 ans.', 'J\'ai 12 ans.', 'Il est 20 h.'], c: 0 },
    { q: '« Le clavier » se dit :', a: ['el teclado', 'la pantalla', 'el ratón'], c: 0 }
  ],
  A2: [
    { q: 'Ayer ___ al cine con mis amigos.', a: ['fui', 'voy', 'iba a'], c: 0 },
    { q: 'Me ___ mucho los videojuegos.', a: ['gustan', 'gusta', 'gusto'], c: 0 },
    { q: 'Hoy ___ terminado el informe.', a: ['he', 'ha', 'hemos sido'], c: 0 },
    { q: 'Cuando era pequeño, ___ en Lyon.', a: ['vivía', 'viví', 'vivo'], c: 0 },
    { audio: true, es: 'La reunión empieza a las diez y media en la sala dos.', q: 'À quelle heure est la réunion ?', a: ['10 h 30', '12 h 30', '10 h 15'], c: 0 },
    { q: '¿El archivo? ___ envío ahora.', a: ['Te lo', 'Lo te', 'Te le'], c: 0 }
  ],
  B1: [
    { q: 'Quiero que tú ___ conmigo.', a: ['vengas', 'vienes', 'vendrás'], c: 0 },
    { q: 'Cuando ___ el BTS, buscaré trabajo.', a: ['termine', 'terminaré', 'termino'], c: 0 },
    { q: 'Gracias ___ tu ayuda.', a: ['por', 'para', 'de'], c: 0 },
    { q: '___ dos años estudiando informática.', a: ['Llevo', 'Hace', 'Desde'], c: 0 },
    { audio: true, es: 'No creo que sea un virus, seguramente es un problema de configuración.', q: 'Que pense la personne ?', a: ['Ce n\'est probablement pas un virus', 'C\'est sûrement un virus', 'Elle ne sait pas configurer'], c: 0 },
    { q: 'Si tuviera tiempo, ___ más.', a: ['estudiaría', 'estudiaré', 'estudie'], c: 0 }
  ],
  B2: [
    { q: 'Me pidió que ___ el servidor.', a: ['reiniciara', 'reinicie', 'reiniciaré'], c: 0 },
    { q: 'Si lo ___, te lo habría dicho.', a: ['hubiera sabido', 'sabría', 'supiera'], c: 0 },
    { q: 'Habla como si ___ el jefe.', a: ['fuera', 'es', 'sea'], c: 0 },
    { q: '___ del precio, lo compraron.', a: ['A pesar', 'Aunque', 'Sin embargo'], c: 0 },
    { audio: true, es: 'El técnico dijo que llamaría al día siguiente para confirmar la instalación.', q: 'Qu\'a dit le technicien ?', a: ['Qu\'il appellerait le lendemain', 'Qu\'il est venu la veille', 'Qu\'il n\'installera rien'], c: 0 },
    { q: '« Estar seguro » signifie :', a: ['être certain', 'être sans danger', 'être assuré'], c: 0 }
  ],
  C1: [
    { q: 'Busco a alguien que ___ alemán. (n\'importe qui)', a: ['hable', 'habla', 'hablará'], c: 0 },
    { q: 'No contesta… ___ en una reunión. (probabilité)', a: ['Estará', 'Esté', 'Estuviera'], c: 0 },
    { q: '« No obstante » =', a: ['Néanmoins', 'Par conséquent', 'De plus'], c: 0 },
    { q: 'Le premier jour, il a « metido la pata » :', a: ['il a fait une gaffe', 'il est arrivé à pied', 'il a beaucoup travaillé'], c: 0 },
    { audio: true, es: 'Cabe destacar que la mayoría de estos ataques podrían haberse evitado con medidas básicas.', q: 'Quelle est l\'idée ?', a: ['La plupart des attaques étaient évitables', 'Les attaques sont inévitables', 'Les mesures sont trop chères'], c: 0 },
    { q: 'De ahí que la formación ___ necesaria.', a: ['sea', 'es', 'será'], c: 0 }
  ],
  C2: [
    { q: '« En casa de herrero, cuchillo de palo » =', a: ['Les cordonniers sont les plus mal chaussés', 'Chacun chez soi', 'Il ne faut pas jouer avec le feu'], c: 0 },
    { q: 'Forme la plus idiomatique :', a: ['Por eso nos fuimos.', 'Es por eso que nos fuimos.', 'Es por esto que nos fuimos.'], c: 0 },
    { q: '« Vos tenés razón » vient plutôt :', a: ['d\'Argentine', 'd\'Espagne', 'du Mexique'], c: 0 },
    { q: 'Quien mucho abarca, ___.', a: ['poco aprieta', 'mucho gana', 'nada pierde'], c: 0 },
    { audio: true, es: 'Por mucho que se empeñe, no conseguirá convencer a la plantilla.', q: 'Que comprend-on ?', a: ['Même s\'il insiste, il ne convaincra pas le personnel', 'Il a convaincu tout le monde', 'Il a beaucoup de personnel'], c: 0 },
    { q: 'Se lo dije para que ___ a tiempo, pero no me hizo caso.', a: ['llegara', 'llegue', 'llegaba'], c: 0 }
  ]
};
