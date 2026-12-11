/* =====================================================================
   Conjugueur espagnol
   ---------------------------------------------------------------------
   Calcule la conjugaison d'un verbe à partir de règles :
   - verbes réguliers (-ar, -er, -ir)
   - verbes à diphtongue (e>ie, o>ue, e>i, u>ue)
   - changements d'orthographe (-car, -gar, -zar, -ger, -gir, -guir, -cer, -cir)
   - verbes très irréguliers : formes données "à la main"
   ===================================================================== */
(function (G) {
  const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];

  const TENSES = {
    presente: 'Présent de l\'indicatif',
    indefinido: 'Passé simple (pretérito indefinido)',
    imperfecto: 'Imparfait (pretérito imperfecto)',
    perfecto: 'Passé composé (pretérito perfecto)',
    futuro: 'Futur',
    condicional: 'Conditionnel',
    subjuntivo: 'Subjonctif présent',
    subjImperfecto: 'Subjonctif imparfait',
    imperativo: 'Impératif'
  };

  /* Liste des verbes. Champs facultatifs :
     stem : 'ie' | 'ue' | 'i' | 'jugar'   (diphtongue)
     pres / indef / imperf / subj : 6 formes imposées
     yo   : forme "yo" irrégulière au présent (le subjonctif part de là)
     fut  : radical du futur / conditionnel
     part / ger : participe / gérondif irréguliers
     impT : impératif "tú" irrégulier
     noImp : pas d'impératif */
  const VERBS = [
    // ---- Très irréguliers ----
    { inf: 'ser', fr: 'être (identité, caractère)', irr: true,
      pres: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
      indef: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperf: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
      subj: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'], impT: 'sé' },
    { inf: 'estar', fr: 'être (lieu, état)', irr: true,
      pres: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      indef: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
      subj: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'], impT: 'está' },
    { inf: 'ir', fr: 'aller', irr: true,
      pres: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
      indef: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperf: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
      subj: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
      ger: 'yendo', impT: 've', impNos: 'vamos' },
    { inf: 'haber', fr: 'avoir (auxiliaire)', irr: true, noImp: true,
      pres: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
      indef: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'],
      subj: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'], fut: 'habr' },
    { inf: 'tener', fr: 'avoir (posséder)', irr: true, yo: 'tengo', stem: 'ie',
      indef: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'], fut: 'tendr', impT: 'ten' },
    { inf: 'hacer', fr: 'faire', irr: true, yo: 'hago',
      indef: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'], fut: 'har', part: 'hecho', impT: 'haz' },
    { inf: 'poder', fr: 'pouvoir', irr: true, stem: 'ue', noImp: true,
      indef: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'], fut: 'podr', ger: 'pudiendo' },
    { inf: 'querer', fr: 'vouloir, aimer', irr: true, stem: 'ie',
      indef: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'], fut: 'querr' },
    { inf: 'decir', fr: 'dire', irr: true, yo: 'digo',
      pres: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
      indef: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
      fut: 'dir', part: 'dicho', ger: 'diciendo', impT: 'di' },
    { inf: 'venir', fr: 'venir', irr: true, yo: 'vengo', stem: 'ie',
      indef: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
      fut: 'vendr', ger: 'viniendo', impT: 'ven' },
    { inf: 'poner', fr: 'mettre, poser', irr: true, yo: 'pongo',
      indef: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
      fut: 'pondr', part: 'puesto', impT: 'pon' },
    { inf: 'salir', fr: 'sortir, partir', irr: true, yo: 'salgo', fut: 'saldr', impT: 'sal' },
    { inf: 'saber', fr: 'savoir', irr: true,
      pres: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
      indef: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
      subj: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'], fut: 'sabr' },
    { inf: 'dar', fr: 'donner', irr: true,
      pres: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
      indef: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
      subj: ['dé', 'des', 'dé', 'demos', 'deis', 'den'] },
    { inf: 'ver', fr: 'voir', irr: true, yo: 'veo',
      pres: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
      indef: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
      imperf: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'], part: 'visto' },
    { inf: 'traer', fr: 'apporter', irr: true, yo: 'traigo',
      indef: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'], ger: 'trayendo', part: 'traído' },
    { inf: 'oír', fr: 'entendre', irr: true, yo: 'oigo',
      pres: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
      indef: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
      fut: 'oir', ger: 'oyendo', part: 'oído', impT: 'oye', impVos: 'oíd' },
    { inf: 'leer', fr: 'lire',
      indef: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'], ger: 'leyendo', part: 'leído' },
    { inf: 'creer', fr: 'croire',
      indef: ['creí', 'creíste', 'creyó', 'creímos', 'creísteis', 'creyeron'], ger: 'creyendo', part: 'creído' },
    { inf: 'conducir', fr: 'conduire', irr: true,
      indef: ['conduje', 'condujiste', 'condujo', 'condujimos', 'condujisteis', 'condujeron'] },
    { inf: 'traducir', fr: 'traduire', irr: true,
      indef: ['traduje', 'tradujiste', 'tradujo', 'tradujimos', 'tradujisteis', 'tradujeron'] },
    { inf: 'conocer', fr: 'connaître' },
    { inf: 'ofrecer', fr: 'offrir, proposer' },
    { inf: 'parecer', fr: 'sembler' },
    // ---- Diphtongue ----
    { inf: 'pensar', fr: 'penser', stem: 'ie' },
    { inf: 'entender', fr: 'comprendre', stem: 'ie' },
    { inf: 'empezar', fr: 'commencer', stem: 'ie' },
    { inf: 'cerrar', fr: 'fermer', stem: 'ie' },
    { inf: 'preferir', fr: 'préférer', stem: 'ie' },
    { inf: 'sentir', fr: 'ressentir, regretter', stem: 'ie' },
    { inf: 'volver', fr: 'revenir', stem: 'ue', part: 'vuelto' },
    { inf: 'dormir', fr: 'dormir', stem: 'ue' },
    { inf: 'encontrar', fr: 'trouver', stem: 'ue' },
    { inf: 'contar', fr: 'compter, raconter', stem: 'ue' },
    { inf: 'recordar', fr: 'se souvenir, rappeler', stem: 'ue' },
    { inf: 'costar', fr: 'coûter', stem: 'ue' },
    { inf: 'jugar', fr: 'jouer', stem: 'jugar' },
    { inf: 'pedir', fr: 'demander (qqch)', stem: 'i' },
    { inf: 'servir', fr: 'servir', stem: 'i' },
    { inf: 'repetir', fr: 'répéter', stem: 'i' },
    { inf: 'seguir', fr: 'suivre, continuer', stem: 'i' },
    { inf: 'elegir', fr: 'choisir', stem: 'i' },
    // ---- Réguliers ----
    { inf: 'hablar', fr: 'parler' }, { inf: 'trabajar', fr: 'travailler' },
    { inf: 'estudiar', fr: 'étudier' }, { inf: 'llamar', fr: 'appeler' },
    { inf: 'comprar', fr: 'acheter' }, { inf: 'necesitar', fr: 'avoir besoin de' },
    { inf: 'ayudar', fr: 'aider' }, { inf: 'usar', fr: 'utiliser' },
    { inf: 'instalar', fr: 'installer' }, { inf: 'configurar', fr: 'configurer' },
    { inf: 'guardar', fr: 'enregistrer, garder' }, { inf: 'borrar', fr: 'effacer' },
    { inf: 'preparar', fr: 'préparer' }, { inf: 'escuchar', fr: 'écouter' },
    { inf: 'viajar', fr: 'voyager' }, { inf: 'ganar', fr: 'gagner' },
    { inf: 'terminar', fr: 'terminer' }, { inf: 'gestionar', fr: 'gérer' },
    { inf: 'presentar', fr: 'présenter' }, { inf: 'organizar', fr: 'organiser' },
    { inf: 'buscar', fr: 'chercher' }, { inf: 'llegar', fr: 'arriver' },
    { inf: 'pagar', fr: 'payer' }, { inf: 'explicar', fr: 'expliquer' },
    { inf: 'practicar', fr: 'pratiquer' }, { inf: 'comer', fr: 'manger' },
    { inf: 'aprender', fr: 'apprendre' }, { inf: 'comprender', fr: 'comprendre' },
    { inf: 'beber', fr: 'boire' }, { inf: 'vender', fr: 'vendre' },
    { inf: 'deber', fr: 'devoir' }, { inf: 'responder', fr: 'répondre' },
    { inf: 'vivir', fr: 'vivre, habiter' }, { inf: 'escribir', fr: 'écrire', part: 'escrito' },
    { inf: 'abrir', fr: 'ouvrir', part: 'abierto' }, { inf: 'recibir', fr: 'recevoir' },
    { inf: 'decidir', fr: 'décider' }, { inf: 'subir', fr: 'monter, téléverser' },
    { inf: 'compartir', fr: 'partager' }, { inf: 'describir', fr: 'décrire', part: 'descrito' }
  ];

  const ENDINGS = {
    presente: { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] },
    indefinido: { ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] },
    imperfecto: { ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'] },
    subjuntivo: { ar: ['e', 'es', 'e', 'emos', 'éis', 'en'], er: ['a', 'as', 'a', 'amos', 'áis', 'an'], ir: ['a', 'as', 'a', 'amos', 'áis', 'an'] }
  };
  const FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
  const COND = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
  const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
  const STRONG = [0, 1, 2, 5]; // personnes où la diphtongue s'applique

  const find = (inf) => VERBS.find(v => v.inf === inf);
  const group = (inf) => { const e = inf.slice(-2).replace('í', 'i'); return e; };
  const rad = (inf) => inf.slice(0, -2);

  // Remplace la dernière voyelle "from" du radical par "to"
  function changeLast(stem, from, to) {
    const i = stem.lastIndexOf(from);
    return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + from.length);
  }
  function strongStem(v) {
    const s = rad(v.inf);
    if (v.stem === 'ie') return changeLast(s, 'e', 'ie');
    if (v.stem === 'ue') return changeLast(s, 'o', 'ue');
    if (v.stem === 'i') return changeLast(s, 'e', 'i');
    if (v.stem === 'jugar') return 'jueg';
    return s;
  }
  // Diphtongue "faible" des verbes en -ir (sintió, durmió, pidió)
  function weakStem(v) {
    const s = rad(v.inf);
    if (group(v.inf) !== 'ir' || !v.stem) return s;
    if (v.stem === 'ue') return changeLast(s, 'o', 'u');
    return changeLast(s, 'e', 'i');
  }
  // Adapte l'orthographe d'un radical devant une terminaison
  function spell(stem, ending, inf) {
    const f = ending.charAt(0);
    const front = 'eéií'.includes(f);
    const back = 'oaóá'.includes(f);
    if (inf.endsWith('car') && front) return stem.slice(0, -1) + 'qu';
    if (inf.endsWith('gar') && front) return stem + 'u';
    if (inf.endsWith('zar') && front) return stem.slice(0, -1) + 'c';
    if (inf.endsWith('guir') && back) return stem.slice(0, -1);
    if ((inf.endsWith('ger') || inf.endsWith('gir')) && back) return stem.slice(0, -1) + 'j';
    if (/[aeiou]c(er|ir)$/.test(inf) && back) return stem.slice(0, -1) + 'zc';
    return stem;
  }
  const join = (stem, end, inf) => spell(stem, end, inf) + end;

  function presente(v) {
    if (v.pres) return v.pres.slice();
    const g = group(v.inf), E = ENDINGS.presente[g];
    const out = E.map((e, i) => join(STRONG.includes(i) ? strongStem(v) : rad(v.inf), e, v.inf));
    if (v.yo) out[0] = v.yo;
    return out;
  }
  function subjuntivo(v) {
    if (v.subj) return v.subj.slice();
    const g = group(v.inf), E = ENDINGS.subjuntivo[g];
    if (v.yo) { const st = v.yo.slice(0, -1); return E.map(e => st + e); }
    return E.map((e, i) => {
      const st = STRONG.includes(i) ? strongStem(v) : weakStem(v);
      return join(st, e, v.inf);
    });
  }
  function indefinido(v) {
    if (v.indef) return v.indef.slice();
    const g = group(v.inf), E = ENDINGS.indefinido[g];
    return E.map((e, i) => join((i === 2 || i === 5) ? weakStem(v) : rad(v.inf), e, v.inf));
  }
  function imperfecto(v) {
    if (v.imperf) return v.imperf.slice();
    const g = group(v.inf);
    return ENDINGS.imperfecto[g].map(e => rad(v.inf) + e);
  }
  function futStem(v) { return v.fut || v.inf.replace('í', 'i'); }
  const futuro = v => FUT.map(e => futStem(v) + e);
  const condicional = v => COND.map(e => futStem(v) + e);
  function participio(v) {
    if (v.part) return v.part;
    return rad(v.inf) + (group(v.inf) === 'ar' ? 'ado' : 'ido');
  }
  function gerundio(v) {
    if (v.ger) return v.ger;
    return (group(v.inf) === 'ar') ? rad(v.inf) + 'ando' : weakStem(v) + 'iendo';
  }
  const perfecto = v => HABER.map(h => h + ' ' + participio(v));
  function subjImperfecto(v) {
    const base = indefinido(v)[5].slice(0, -3); // hablaron -> habla
    const acc = base.slice(0, -1) + ({ a: 'á', e: 'é' }[base.slice(-1)] || base.slice(-1));
    return ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, i) => (i === 3 ? acc : base) + e);
  }
  function imperativo(v) {
    if (v.noImp) return null;
    const sub = subjuntivo(v);
    const tu = v.impT || presente(v)[2];
    const vos = v.impVos || v.inf.replace('í', 'i').slice(0, -1) + 'd';
    return ['—', tu, sub[2], v.impNos || sub[3], vos, sub[5]];
  }

  function conjugate(inf, tense) {
    const v = find(inf);
    if (!v) return null;
    switch (tense) {
      case 'presente': return presente(v);
      case 'indefinido': return indefinido(v);
      case 'imperfecto': return imperfecto(v);
      case 'perfecto': return perfecto(v);
      case 'futuro': return futuro(v);
      case 'condicional': return condicional(v);
      case 'subjuntivo': return subjuntivo(v);
      case 'subjImperfecto': return subjImperfecto(v);
      case 'imperativo': return imperativo(v);
    }
    return null;
  }

  G.Conj = { VERBS, TENSES, PERSONS, conjugate, participio: inf => participio(find(inf)), gerundio: inf => gerundio(find(inf)), find };
})(typeof window !== 'undefined' ? window : globalThis);
