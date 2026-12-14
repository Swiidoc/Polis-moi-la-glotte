/* =====================================================================
   Polis moi la glotte — application principale
   Écrans : accueil, parcours, cours, fiches, entraînement, prof IA, profil
   ===================================================================== */
(function (G) {
  const { U, EX, Store, AI, Voice } = G;
  const $ = (s, el = document) => el.querySelector(s);
  const view = $('#view');
  /* Sécurité : l'appli refuse d'être affichée cachée dans la page d'un autre site (« clickjacking » :
     un site piégé pourrait te faire cliquer sans le voir sur « Retirer la clé » ou « Tout effacer »).
     Exception : la version artefact Claude, qui est normalement affichée dans un cadre. */
  let framed = true; try { framed = G.top !== G.self; } catch (e) {}
  if (framed && !G.IN_CLAUDE) {
    document.body.innerHTML = '<p style="font:16px system-ui;padding:24px">Pour ta sécurité, ouvre l\'appli directement : <a href="' + location.href.split('#')[0].replace(/"/g, '%22') + '" target="_blank" rel="noopener">Polis moi la glotte</a></p>';
    return;
  }
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const LVL_TXT = {
    A1: 'Découverte : tu comprends et utilises des expressions familières et simples.',
    A2: 'Survie : tu échanges sur des sujets simples et habituels (travail, famille, achats).',
    B1: 'Seuil : tu te débrouilles dans la plupart des situations et tu racontes, expliques, donnes ton avis. C\'est le niveau de l\'épreuve.',
    B2: 'Avancé : tu argumentes avec aisance et comprends l\'essentiel de sujets complexes.',
    C1: 'Autonome : tu t\'exprimes couramment et de façon structurée, même sur des sujets professionnels pointus.',
    C2: 'Maîtrise : tu comprends tout sans effort et nuances finement ta pensée.'
  };
  const CATS = { grammaire: 'Grammaire', conjugaison: 'Conjugaison', vocabulaire: 'Vocabulaire', expression: 'Expression', prononciation: 'Prononciation', culture: 'Culture' };

  /* ---------- Catalogue : leçons + thèmes de vocabulaire, par niveau ---------- */
  const ALL = [];
  LEVELS.forEach(lv => {
    const ls = G.LESSONS.filter(l => l.level === lv);
    const vs = G.VOCAB.filter(v => v.level === lv).map(v => ({
      id: 'voc-' + v.id, level: lv, cat: 'vocabulaire', emoji: v.emoji, title: 'Vocabulaire : ' + v.title, vocabTheme: v,
      fiche: v.words.slice(0, 8).map(w => '<g>' + U.esc(w[0]) + '</g> = ' + U.esc(w[1]))
    }));
    let vi = 0;
    ls.forEach((l, i) => { ALL.push(l); if (i % 2 === 1 && vs[vi]) ALL.push(vs[vi++]); });
    while (vs[vi]) ALL.push(vs[vi++]);
  });
  const byId = id => ALL.find(l => l.id === id);

  /* ---------- État ---------- */
  let S = Store.load();
  const save = () => { Store.save(); renderTop(); };
  let activeScreen = false, lastInput = Date.now(), current = null;
  ['pointerdown', 'keydown'].forEach(e => addEventListener(e, () => lastInput = Date.now(), { passive: true }));

  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const streakNow = () => (S.lastDay === U.today() || S.lastDay === yesterday()) ? S.streak : 0;
  const todayMin = () => Math.floor((S.days[U.today()] || 0) / 60);
  function activity(xp) {
    const t = U.today();
    if (S.lastDay !== t) { S.streak = S.lastDay === yesterday() ? S.streak + 1 : 1; S.lastDay = t; }
    Store.addXp(xp || 0);
    checkBadges();
    save();
  }
  setInterval(() => {
    if (activeScreen && document.visibilityState === 'visible' && Date.now() - lastInput < 90000) {
      const t = U.today(); S.days[t] = (S.days[t] || 0) + 10;
      if (S.days[t] === S.goal * 60) toast('🎯 Objectif du jour atteint ! ¡Muy bien!');
      Store.save();
    }
  }, 10000);

  /* ---------- Badges ---------- */
  const BADGES = [
    { id: 'test', e: '🧭', t: 'Positionné', d: 'Passer le test de niveau', ok: () => S.testDone },
    { id: 'l1', e: '🌱', t: 'Premier pas', d: 'Terminer une leçon', ok: () => Object.keys(S.lessons).length >= 1 },
    { id: 'l10', e: '📚', t: 'Studieux', d: '10 leçons terminées', ok: () => Object.keys(S.lessons).length >= 10 },
    { id: 'l25', e: '🎓', t: 'Érudit', d: '25 leçons terminées', ok: () => Object.keys(S.lessons).length >= 25 },
    { id: 's3', e: '🔥', t: 'En feu', d: '3 jours d\'affilée', ok: () => S.streak >= 3 },
    { id: 's7', e: '🌋', t: 'Volcan', d: '7 jours d\'affilée', ok: () => S.streak >= 7 },
    { id: 's30', e: '☀️', t: 'Sol de España', d: '30 jours d\'affilée', ok: () => S.streak >= 30 },
    { id: 'x500', e: '⭐', t: '500 XP', d: 'Gagner 500 points', ok: () => S.xp >= 500 },
    { id: 'x2000', e: '🌟', t: '2 000 XP', d: 'Gagner 2 000 points', ok: () => S.xp >= 2000 },
    { id: 'conv', e: '🗣️', t: 'Bavard', d: 'Première conversation IA', ok: () => S.stats.convs >= 1 },
    { id: 'sim', e: '🎤', t: 'Prêt pour l\'oral', d: 'Faire une simulation d\'épreuve', ok: () => S.stats.sims >= 1 },
    { id: 'w50', e: '🧠', t: 'Mémoire', d: '50 mots en révision', ok: () => Object.keys(S.srs).length >= 50 },
    { id: 'b1', e: '🏆', t: 'Niveau B1', d: 'Atteindre le niveau de l\'épreuve', ok: () => LEVELS.indexOf(S.level) >= 2 },
    { id: 'perfect', e: '💎', t: 'Sans faute', d: 'Une leçon à 3 étoiles', ok: () => Object.values(S.lessons).some(l => l.stars === 3) }
  ];
  function checkBadges() {
    BADGES.forEach(b => { if (!S.badges[b.id] && b.ok()) { S.badges[b.id] = U.today(); setTimeout(() => toast(b.e + ' Badge débloqué : ' + b.t), 600); } });
  }

  /* ---------- Interface commune ---------- */
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800); }
  function renderTop() {
    $('#top').innerHTML =
      '<span class="chip fire" title="Série de jours">🔥 ' + streakNow() + '</span>' +
      '<span class="chip xp" title="Points d\'expérience">⭐ ' + S.xp + '</span>' +
      '<span class="chip lvl" title="Ton niveau CECRL">' + (S.level || '?') + '</span>' +
      '<span class="sp"></span>' +
      '<button class="chip mode" id="modeBtn" aria-pressed="' + S.canSpeak + '" title="Dis à l\'appli si tu peux parler à voix haute en ce moment">' + (S.canSpeak ? '🎙️ Je peux parler' : '🔇 Sans oral') + '</button>';
    $('#modeBtn').onclick = () => { S.canSpeak = !S.canSpeak; save(); toast(S.canSpeak ? '🎙️ Exercices oraux activés' : '🔇 Les exercices oraux sont remplacés par de l\'écrit'); };
  }
  function setNav(r) { document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r)); }
  /* Sécurité / vie privée : quand on quitte un écran, on coupe le micro et l'appel en direct.
     Sans ça, un appel lancé puis abandonné via le menu continuait d'envoyer le micro à Gemini. */
  let leaveFn = null;
  const onLeave = f => { leaveFn = f; };
  function leave() {
    try { if (Voice.listening()) Voice.stopListening(); } catch (e) {}
    if (leaveFn) { const f = leaveFn; leaveFn = null; try { f(); } catch (e) {} }
  }
  function page(html, nav) { leave(); Voice.stop(); activeScreen = false; current = null; view.innerHTML = html; setNav(nav); view.scrollTop = 0; scrollTo(0, 0); bindSay(view); }
  function bindSay(el) { el.querySelectorAll('[data-say]').forEach(b => b.onclick = e => { e.stopPropagation(); Voice.say(b.dataset.say).catch(() => {}); }); }
  const back = (label, hash) => '<button class="btn ghost sm" type="button" data-go="' + U.esc(hash) + '">← ' + label + '</button>';
  // Boutons « Retour » : un seul écouteur pour toute l'appli (pas de code JavaScript écrit dans le HTML, ce qui permet une politique de sécurité stricte).
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-go]'); if (b) location.hash = b.dataset.go; });
  const KBD = '📱 Sur iPhone, utilise la touche 🎤 de ton clavier pour dicter tes réponses (clavier Español, voir Profil › Parler sur iPhone). Ou écris-les.';
  const aiOff = () => G.IN_CLAUDE ? '<div class="card small aioff">🤖 L\'IA n\'est pas disponible dans cette vue. Ouvre l\'appli depuis ton compte claude.ai (connecté) pour utiliser le professeur et la conversation.</div>' : '<div class="card small aioff">🤖 Pour activer le prof IA et les conversations, colle ta clé Gemini gratuite dans <a href="#perfil">Profil › Clé Gemini</a>.</div>';
  /* Mini-mise en forme sûre des réponses de l'IA */
  const md = s => U.esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|\s)\*(\S.*?)\*(?=\s|$|[.,!?])/g, '$1<i>$2</i>').replace(/^#+\s*/gm, '');

  const nextLesson = () => {
    const start = Math.max(0, LEVELS.indexOf(S.level || 'A1'));
    return ALL.find(l => !S.lessons[l.id] && LEVELS.indexOf(l.level) >= start) || ALL.find(l => !S.lessons[l.id]);
  };
  const levelDone = lv => { const ls = ALL.filter(l => l.level === lv); return Math.round(100 * ls.filter(l => S.lessons[l.id]).length / ls.length); };

  /* ======================= ACCUEIL ======================= */
  function home() {
    const nl = nextLesson();
    const m = Math.min(todayMin(), S.goal), pct = m / S.goal, C = 2 * Math.PI * 62;
    const due = Object.values(S.srs).filter(w => w.due <= U.today()).length;
    const hour = new Date().getHours();
    const hi = hour < 13 ? '¡Buenos días!' : hour < 20 ? '¡Buenas tardes!' : '¡Buenas noches!';
    page(
      '<section class="hero"><div><h1>' + hi + '</h1>' +
      (S.testDone ? '<p>Niveau ' + S.level + ' · objectif <b>B1</b> pour ton BTS. ' + (nl ? 'Prochaine étape : <b>' + U.esc(nl.title) + '</b>.' : 'Tu as terminé toutes les leçons !') + '</p>' +
        (nl ? '<button class="btn big" id="go">▶ Continuer</button>' : '')
        : '<p>Commence par un test de 5 minutes pour connaître ton niveau CECRL (de A1 à C2). L\'appli t\'emmènera ensuite au bon endroit.</p><button class="btn big" id="test">🧭 Évaluer mon niveau</button>') +
      '</div><svg class="ring" viewBox="0 0 160 160" role="img" aria-label="Objectif du jour : ' + todayMin() + ' sur ' + S.goal + ' minutes">' +
      '<circle cx="80" cy="80" r="62" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="16"/>' +
      '<circle cx="80" cy="80" r="62" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + (C * pct) + ' ' + C + '" transform="rotate(-90 80 80)"/>' +
      '<text x="80" y="80" text-anchor="middle" fill="#fff" font-size="34" font-weight="800">' + todayMin() + '</text>' +
      '<text x="80" y="104" text-anchor="middle" fill="#fff" font-size="13">sur ' + S.goal + ' min</text></svg></section>' +
      '<h2 style="margin-top:28px">Aujourd\'hui</h2><div class="qa">' +
      qa('review', '🧠', 'Révision express', due ? due + ' mot' + (due > 1 ? 's' : '') + ' à revoir' : 'Vocabulaire à réviser') +
      qa('conj', '⚙️', 'Conjugaison', 'Série rapide de verbes') +
      qa('co', '🎧', 'Compréhension orale', 'Écoute et réponds') +
      qa('conv', '🗣️', 'Conversation IA', 'Jeu de rôle à l\'oral') +
      qa('sim', '🎤', 'Simulation d\'épreuve', 'Comme le jour J') +
      qa('profe', '🧑‍🏫', 'Prof IA', 'Pose une question') + '</div>' +
      (S.history.length ? '<h2 style="margin-top:28px">Fiche à relire</h2><div id="fdj"></div>' : ''),
      'inicio');
    if ($('#go')) $('#go').onclick = () => openLesson(nl.id);
    if ($('#test')) $('#test').onclick = () => placement();
    const act = { review: srsReview, conj: conjDrill, co: () => location.hash = 'practicar-co', conv: () => location.hash = 'practicar-conv', sim: () => location.hash = 'practicar-sim', profe: () => location.hash = 'profe' };
    view.querySelectorAll('.qa [data-a]').forEach(b => b.onclick = () => act[b.dataset.a]());
    if ($('#fdj')) { const l = byId(S.history[S.history.length - 1]); if (l) $('#fdj').innerHTML = ficheCard(l); bindSay(view); }
  }
  const qa = (a, e, t, s) => '<button type="button" data-a="' + a + '"><span class="e" aria-hidden="true">' + e + '</span><b>' + t + '</b><small>' + s + '</small></button>';

  /* ======================= PARCOURS ======================= */
  function parcours() {
    const nl = nextLesson();
    let html = '<h1>Ton parcours</h1><p class="mute">De A1 à C2. Le niveau <b>B1</b> est celui de l\'épreuve facultative. Tu peux ouvrir n\'importe quelle leçon.</p>';
    LEVELS.forEach(lv => {
      const ls = ALL.filter(l => l.level === lv);
      html += '<div class="lvl-band" id="lv-' + lv + '"><span class="big">' + lv + '</span><div style="flex:1"><div class="small mute">' + U.esc(LVL_TXT[lv].split(' : ')[0]) + (lv === 'B1' ? ' · 🎯 objectif BTS' : '') + ' · ' + levelDone(lv) + ' %</div><div class="bar"><i style="width:' + levelDone(lv) + '%"></i></div></div></div><div class="path">';
      ls.forEach((l, i) => {
        const d = S.lessons[l.id], off = Math.round(Math.sin(i * 1.1) * 90);
        html += '<button type="button" class="node cat-' + l.cat + (d ? '' : ' todo') + (nl && nl.id === l.id ? ' next' : '') + '" style="transform:translateX(' + off + 'px)" data-id="' + l.id + '">' +
          '<span class="disc" aria-hidden="true">' + l.emoji + (d ? '<span class="st">' + '★'.repeat(d.stars) + '</span>' : '') + '</span><span class="t">' + U.esc(l.title) + '</span></button>';
      });
      html += '</div>';
    });
    page(html, 'parcours');
    view.querySelectorAll('.node').forEach(b => b.onclick = () => openLesson(b.dataset.id));
    const target = $('.node.next'); if (target) setTimeout(() => target.scrollIntoView({ block: 'center' }), 60);
  }

  /* ======================= COURS ======================= */
  let coursFilter = { q: '', cat: '' };
  function cours() {
    page('<h1>Cours</h1><p class="mute">Toutes les leçons écrites, du A1 au C2. Les couleurs : <mark class="r">terminaison</mark> <mark class="y">attention</mark> <mark class="g">exemple</mark> <mark class="p">exception</mark> <b style="color:var(--blue)">règle</b>.</p>' +
      '<div class="row"><input class="f" id="q" type="search" placeholder="Rechercher (subjonctif, ser, por…)" aria-label="Rechercher un cours" style="flex:1 1 220px"><button class="btn sm" id="conjug" type="button">⚙️ Conjugueur</button></div>' +
      '<div class="filters" id="cats">' + ['', ...Object.keys(CATS)].map(c => '<button type="button" data-c="' + c + '" aria-pressed="' + (coursFilter.cat === c) + '">' + (c ? CATS[c] : 'Tout') + '</button>').join('') + '</div><div id="list"></div>', 'cours');
    const q = $('#q'); q.value = coursFilter.q;
    const draw = () => {
      const t = U.noAcc(coursFilter.q.toLowerCase());
      let html = '';
      LEVELS.forEach(lv => {
        const ls = ALL.filter(l => l.level === lv && (!coursFilter.cat || l.cat === coursFilter.cat) && (!t || U.noAcc((l.title + ' ' + U.strip(JSON.stringify(l.course || l.vocabTheme?.words || ''))).toLowerCase()).includes(t)));
        if (!ls.length) return;
        html += '<h3 style="margin-top:20px"><span class="lvtag">' + lv + '</span></h3><div class="grid">' + ls.map(l =>
          '<button type="button" class="card cat-' + l.cat + '" data-id="' + l.id + '" style="text-align:left;display:flex;gap:12px;align-items:center;border-left:6px solid var(--c)"><span style="font-size:28px" aria-hidden="true">' + l.emoji + '</span><span><b>' + U.esc(l.title) + '</b><br><span class="tag">' + CATS[l.cat] + '</span> ' + (S.lessons[l.id] ? '<span class="small" style="color:var(--ok)">✓ fait</span>' : '') + '</span></button>').join('') + '</div>';
      });
      $('#list').innerHTML = html || '<p class="empty">Aucun cours ne correspond.</p>';
      view.querySelectorAll('#list [data-id]').forEach(b => b.onclick = () => openLesson(b.dataset.id));
    };
    q.oninput = () => { coursFilter.q = q.value; draw(); };
    view.querySelectorAll('#cats button').forEach(b => b.onclick = () => { coursFilter.cat = b.dataset.c; view.querySelectorAll('#cats button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    $('#conjug').onclick = conjugueur;
    draw();
  }

  function courseHTML(l) {
    if (l.vocabTheme) {
      return '<div class="tbl"><table><thead><tr><th>Espagnol</th><th>Français</th></tr></thead><tbody>' + l.vocabTheme.words.map(w => '<tr><td><mark class="g">' + U.esc(w[0]) + '</mark> <button class="say" type="button" data-say="' + U.esc(w[0].split(' / ')[0]) + '" aria-label="Écouter">🔊</button></td><td>' + U.esc(w[1]) + '</td></tr>').join('') + '</tbody></table></div><div class="tip">Termine les exercices de ce thème : les mots seront ajoutés à ta « Révision express » et reviendront au bon moment pour bien les mémoriser.</div>';
    }
    return (l.course || []).map(b => {
      let h = '';
      if (b.h) h += '<h3>' + U.fmt(b.h) + '</h3>';
      if (b.p) h += '<p>' + U.fmt(b.p) + '</p>';
      if (b.table) h += '<div class="tbl"><table><thead><tr>' + b.table[0].map(c => '<th>' + U.fmt(c) + '</th>').join('') + '</tr></thead><tbody>' + b.table.slice(1).map(r => '<tr>' + r.map(c => '<td>' + U.fmt(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
      if (b.tip) h += '<div class="tip"><div>' + U.fmt(b.tip) + '</div></div>';
      return h;
    }).join('') + (l.conj ? '<div class="tip"><div>Les exercices de cette leçon tirent au hasard des verbes de la liste : <b>' + l.conj.verbs.join(', ') + '</b>. Tu peux les revoir dans le ⚙️ Conjugueur.</div></div>' : '');
  }
  function ficheCard(l) {
    return '<article class="fiche cat-' + l.cat + '"><span class="lvtag">' + l.level + '</span><h3><span aria-hidden="true">' + l.emoji + '</span>' + U.esc(l.title) + '</h3><ul>' + (l.fiche || []).map(f => '<li>' + U.fmt(f) + '</li>').join('') + '</ul></article>';
  }

  function openLesson(id, tab) {
    const l = byId(id); if (!l) return parcours();
    if (location.hash !== '#l-' + id) { history.pushState(null, '', '#l-' + id); }
    tab = tab || 'cours';
    const d = S.lessons[id];
    page(back('Parcours', 'parcours') +
      '<div class="row" style="margin-top:8px"><span style="font-size:40px" aria-hidden="true">' + l.emoji + '</span><div><h1 style="margin:0">' + U.esc(l.title) + '</h1><span class="lvtag">' + l.level + '</span> <span class="tag cat-' + l.cat + '">' + CATS[l.cat] + '</span>' + (d ? ' <span class="small" style="color:var(--ok)">✓ ' + '★'.repeat(d.stars) + '</span>' : '') + '</div></div>' +
      '<div class="tabs" role="tablist"><button role="tab" data-t="cours">📖 Cours</button><button role="tab" data-t="fiche">🗂️ Fiche</button><button role="tab" data-t="ex">🎯 Exercices</button></div><div id="tab" class="lc"></div>' +
      '<div class="row" style="margin-top:22px"><button class="btn pri" id="start" type="button">🎯 Faire les exercices</button><button class="btn" id="ask" type="button">🧑‍🏫 Demander au prof</button></div>', 'parcours');
    const show = t => {
      view.querySelectorAll('[role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
      const el = $('#tab');
      if (t === 'cours') el.innerHTML = courseHTML(l);
      if (t === 'fiche') el.innerHTML = ficheCard(l);
      if (t === 'ex') el.innerHTML = '<div class="card"><p>Une série d\'environ ' + EX.lessonSession(l).length + ' exercices : choix multiples, phrases à compléter, écoute' + (S.canSpeak ? ', prononciation' : '') + '… Les erreurs reviennent à la fin pour être corrigées.</p>' + (!S.canSpeak ? '<p class="small mute">🔇 Mode sans oral : la prononciation est remplacée par de l\'écrit.</p>' : '') + '</div>';
      bindSay(el);
    };
    view.querySelectorAll('[role=tab]').forEach(b => b.onclick = () => show(b.dataset.t));
    show(tab);
    $('#start').onclick = () => startLesson(l);
    $('#ask').onclick = () => { profeContext = l; location.hash = 'profe'; };
  }

  function startLesson(l) {
    runSession(EX.lessonSession(l), {
      title: l.title,
      onDone: r => {
        const prev = S.lessons[l.id];
        S.lessons[l.id] = { stars: Math.max(r.stars, prev ? prev.stars : 0), date: U.today() };
        S.history = S.history.filter(x => x !== l.id).concat(l.id).slice(-30);
        if (l.vocabTheme) l.vocabTheme.words.forEach(w => { const k = w[0]; if (!S.srs[k]) S.srs[k] = { box: 1, due: addDays(1), fr: w[1] }; });
      },
      after: () => openLesson(l.id, 'fiche')
    });
  }
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ======================= SÉRIE D'EXERCICES ======================= */
  function runSession(list, opts) {
    list = EX.adapt(list, S.canSpeak);
    if (!list.length) return toast('Pas d\'exercice ici.');
    const queue = list.slice(); const total = list.length; const retried = new Set();
    let idx = 0, firstOk = 0, combo = 0, best = 0, xp = 0, answered = 0;
    Voice.stop(); activeScreen = true; setNav('');
    view.innerHTML = '<div class="ex-top"><button class="x" type="button" id="quit" aria-label="Quitter">✕</button><div class="prog"><i id="pb" style="width:0"></i></div><span class="combo" id="combo"></span></div><div id="ex"></div><div class="ex-foot" id="foot"></div>';
    scrollTo(0, 0);
    $('#quit').onclick = () => { activeScreen = false; opts.after ? opts.after() : home(); };
    let api, ctx, state = 'answer';
    const foot = $('#foot');
    const next = () => {
      Voice.stop();
      if (idx >= queue.length) return finish();
      const ex = queue[idx];
      $('#pb').style.width = Math.round(100 * Math.min(idx, total) / queue.length) + '%';
      ctx = { ready: v => { const b = $('#check'); if (b) b.disabled = !v; }, enter: () => $('#check') && !$('#check').disabled && $('#check').click(), complete: r => result(r), keys: null, noCheck: false };
      const el = $('#ex'); el.innerHTML = '';
      api = EX.R[ex.t](el, ex, ctx);
      bindSay(el);
      state = 'answer';
      foot.className = 'ex-foot';
      foot.innerHTML = ctx.noCheck ? '<span class="msg mute small">Associe toutes les paires pour continuer.</span>' :
        '<button class="btn ghost" type="button" id="skip">' + (ctx.skipLabel || 'Passer') + '</button><span class="msg"></span><button class="btn ok" type="button" id="check" disabled>Vérifier</button>';
      if ($('#skip')) $('#skip').onclick = () => {
        if (ex.t === 'parler') { queue[idx] = EX.adapt([ex], false)[0]; next(); return; }
        result({ ok: false, expected: ex.a ? ex.a[ex.c || 0] : (ex.es || '') , skipped: true });
      };
      if ($('#check')) $('#check').onclick = async () => { $('#check').disabled = true; const r = await api.check(); result(r); };
    };
    const result = r => {
      const ex = queue[idx];
      state = 'feedback'; answered++;
      const first = !retried.has(idx);
      if (r.ok) { combo++; best = Math.max(best, combo); if (first && idx < total) firstOk++; xp += 10 + (combo >= 3 ? 2 : 0); }
      else { combo = 0; if (!['ecrire', 'paires'].includes(ex.t) && !retried.has(idx)) { queue.push(ex); retried.add(queue.length - 1); } }
      opts.onEach && opts.onEach(ex, r.ok);
      S.stats.ex++; if (r.ok) S.stats.ok++;
      $('#combo').textContent = combo >= 3 ? '🔥 x' + combo : '';
      foot.className = 'ex-foot ' + (r.ok ? 'good' : 'bad');
      const expl = ex.e ? '<div class="small">' + U.fmt(ex.e) + '</div>' : '';
      foot.innerHTML = '<div class="msg"><b>' + (r.ok ? ['¡Muy bien!', '¡Perfecto!', '¡Genial!', '¡Eso es!'][Math.floor(Math.random() * 4)] : (r.skipped ? 'Passé' : 'Pas tout à fait…')) + '</b>' +
        (!r.ok && r.expected ? '<div>Bonne réponse : <b style="display:inline;font:inherit;font-weight:700">' + U.esc(r.expected) + '</b></div>' : '') +
        (r.reveal ? '<div class="small">On entendait : « ' + U.esc(r.reveal) + ' »</div>' : '') +
        (r.note ? '<div class="small">' + U.esc(r.note) + '</div>' : '') + expl + '<div id="aiv" class="small"></div></div>' +
        (r.askAI && AI.ready ? '<button class="btn sm" type="button" id="askai">🤔 Ma réponse est-elle correcte aussi ?</button>' : '') +
        '<button class="btn ' + (r.ok ? 'ok' : 'pri') + '" type="button" id="cont">Continuer</button>';
      if (r.sayAfter || (r.ok && ex.t === 'trou' && !ex.gen)) Voice.say(r.sayAfter || ex.q.replace('___', (ex.a || [''])[0])).catch(() => {});
      $('#cont').onclick = () => { idx++; next(); };
      if ($('#askai')) $('#askai').onclick = async () => {
        const b = $('#askai'); b.disabled = true; $('#aiv').textContent = '⏳ Le prof vérifie…';
        try {
          const j = await AI.json('Phrase française : "' + ex.fr + '". Traduction attendue : "' + ex.a[0] + '". Traduction de l\'étudiant : "' + r.input + '". Est-elle correcte et naturelle en espagnol ? JSON : {"correct":true|false,"explication":"1 ou 2 phrases en français"}', { tier: 'quick' });
          $('#aiv').textContent = (j.correct ? '✅ ' : '❌ ') + (j.explication || '');
          if (j.correct && !r.ok && idx < total && retried.has(queue.length - 1)) { firstOk++; xp += 10; queue.pop(); retried.delete(queue.length); foot.className = 'ex-foot good'; }
        } catch (e) { $('#aiv').textContent = AI.errorText(e); }
      };
      setTimeout(() => $('#cont') && $('#cont').focus(), 50);
    };
    const finish = () => {
      activeScreen = false;
      const acc = firstOk / total;
      const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
      xp += stars === 3 ? 20 : 0;
      opts.onDone && opts.onDone({ stars, acc, xp });
      activity(xp);
      view.innerHTML = '<div class="res"><div class="stars" aria-label="' + stars + ' étoiles">' + '★'.repeat(stars) + '<span style="opacity:.2">' + '★'.repeat(3 - stars) + '</span></div><h1>' + (stars === 3 ? '¡Excelente!' : stars === 2 ? '¡Bien hecho!' : '¡Sigue así!') + '</h1><p class="mute">' + U.esc(opts.title || '') + '</p>' +
        '<div class="kpis"><div class="kpi"><b style="color:var(--sund)">+' + xp + '</b><small>XP</small></div><div class="kpi"><b style="color:var(--ok)">' + Math.round(acc * 100) + ' %</b><small>réussite</small></div><div class="kpi"><b style="color:var(--orange)">' + best + '</b><small>meilleure série</small></div></div>' +
        '<div class="row" style="justify-content:center"><button class="btn pri" type="button" id="fin">Continuer</button></div></div>';
      $('#fin').onclick = () => opts.after ? opts.after() : home();
      $('#fin').focus();
    };
    ctx = null;
    next();
  }
  document.addEventListener('keydown', e => {
    if (!$('#foot')) return;
    if (['TEXTAREA', 'INPUT', 'BUTTON', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'Enter') { const b = $('#cont') || $('#check'); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    if (/^[1-6]$/.test(e.key) && !$('#cont')) { const opts = view.querySelectorAll('#ex .opt'); if (opts[+e.key - 1]) opts[+e.key - 1].click(); }
  });

  /* ---------- Révision espacée du vocabulaire ---------- */
  const BOX_DAYS = [1, 2, 4, 8, 16, 32];
  function srsReview() {
    const keys = Object.keys(S.srs);
    if (!keys.length) { toast('Termine d\'abord une leçon de vocabulaire 😉'); return location.hash = 'parcours'; }
    let due = keys.filter(k => S.srs[k].due <= U.today());
    if (!due.length) due = U.shuffle(keys).slice(0, 8);
    due = U.shuffle(due).slice(0, 12);
    const all = keys.map(k => [k, S.srs[k].fr]);
    const list = due.map((k, i) => {
      const fr = S.srs[k].fr;
      if (i % 2) return { t: 'traduire', fr, a: k.split(' / ').map(x => x.replace(/\s*\(.*?\)\s*/g, ' ').trim()), article: true, word: k, hint: 'Sans article accepté' };
      return { t: 'qcm', q: 'Que veut dire « ' + k + ' » ?', a: [fr, ...U.pick(all.filter(x => x[0] !== k), 2).map(x => x[1])], c: 0, say: k.split(' / ')[0], word: k };
    });
    runSession(list, {
      title: 'Révision express',
      onEach: (ex, ok) => { const w = S.srs[ex.word]; if (!w) return; if (ok) w.box = Math.min(6, w.box + 1); else w.box = 1; w.due = addDays(ok ? BOX_DAYS[w.box - 1] : 0); },
      after: home
    });
  }

  /* ---------- Conjugaison ---------- */
  function conjDrill(tense) {
    const lvIdx = Math.max(0, LEVELS.indexOf(S.level || 'A1'));
    const tenses = ['presente', 'indefinido', 'imperfecto', 'perfecto', 'futuro', 'condicional', 'subjuntivo', 'imperativo', 'subjImperfecto'];
    const allowed = tenses.slice(0, Math.min(tenses.length, 3 + lvIdx * 2));
    page(back('Accueil', 'inicio') + '<h1>Série de conjugaison</h1><p class="mute">Choisis un temps. 10 formes tirées au hasard parmi ' + G.Conj.VERBS.length + ' verbes.</p><div class="grid">' +
      tenses.map(t => '<button type="button" class="card" data-t="' + t + '" style="text-align:left"><b>' + G.Conj.TENSES[t] + '</b>' + (allowed.includes(t) ? '' : '<br><span class="small mute">Un peu avancé pour ton niveau</span>') + '</button>').join('') + '</div>', 'practicar');
    view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      const t = b.dataset.t;
      const verbs = U.pick(G.Conj.VERBS.filter(v => !(t === 'imperativo' && v.noImp)), 10).map(v => v.inf);
      runSession(EX.conjExercises({ tense: t, verbs }, 10), { title: G.Conj.TENSES[t], after: () => conjDrill() });
    });
  }
  function conjugueur() {
    page(back('Cours', 'cours') + '<h1>Conjugueur</h1><p class="mute">Choisis un verbe pour voir tous ses temps. Les formes irrégulières sont calculées à partir de règles vérifiées.</p>' +
      '<select class="f" id="vb" aria-label="Verbe">' + G.Conj.VERBS.slice().sort((a, b) => a.inf.localeCompare(b.inf)).map(v => '<option value="' + v.inf + '">' + v.inf + ' · ' + U.esc(v.fr) + '</option>').join('') + '</select><div id="tables" class="grid" style="margin-top:16px"></div>', 'cours');
    const draw = () => {
      const inf = $('#vb').value;
      $('#tables').innerHTML = '<div class="card"><b>Gérondif</b> : ' + G.Conj.gerundio(inf) + ' ' + '<br><b>Participe</b> : ' + G.Conj.participio(inf) + '</div>' +
        Object.keys(G.Conj.TENSES).map(t => { const f = G.Conj.conjugate(inf, t); if (!f) return ''; return '<div class="card"><b>' + G.Conj.TENSES[t] + '</b> <button class="say" type="button" data-say="' + f.filter(x => x !== '—').join(', ') + '" aria-label="Écouter">🔊</button><table class="conj-table">' + f.map((x, i) => '<tr><td>' + (t === 'imperativo' ? ['', 'tú', 'usted', 'nosotros', 'vosotros', 'ustedes'][i] : G.Conj.PERSONS[i]) + '</td><td>' + x + '</td></tr>').join('') + '</table></div>'; }).join('');
      bindSay($('#tables'));
    };
    $('#vb').value = 'tener'; $('#vb').onchange = draw; draw();
  }

  /* ======================= FICHES ======================= */
  let ficheLv = '';
  function fiches() {
    page('<h1>Fiches de révision</h1><p class="mute">L\'essentiel de chaque leçon en quelques lignes colorées. Les fiches des leçons terminées sont marquées ✓.</p>' +
      '<div class="filters" id="lvf">' + ['', 'done', ...LEVELS].map(l => '<button type="button" data-l="' + l + '" aria-pressed="' + (ficheLv === l) + '">' + (l === '' ? 'Toutes' : l === 'done' ? '✓ Mes leçons' : l) + '</button>').join('') + '<button type="button" id="shuf">🔀 Mélanger</button></div><div class="fiches" id="fl"></div>', 'fiches');
    let order = ALL;
    const draw = () => {
      const ls = order.filter(l => ficheLv === '' || (ficheLv === 'done' ? S.lessons[l.id] : l.level === ficheLv));
      $('#fl').innerHTML = ls.length ? ls.map(ficheCard).join('') : '<p class="empty">Aucune fiche pour l\'instant : termine une leçon !</p>';
    };
    view.querySelectorAll('#lvf [data-l]').forEach(b => b.onclick = () => { ficheLv = b.dataset.l; view.querySelectorAll('#lvf [data-l]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    $('#shuf').onclick = () => { order = U.shuffle(ALL); draw(); };
    draw();
  }

  /* ======================= S'ENTRAÎNER ======================= */
  function practicar(sub) {
    if (sub === 'ce') return compList('ce');
    if (sub === 'co') return compList('co');
    if (sub === 'ee') return writeList();
    if (sub === 'conv') return convList();
    if (sub === 'sim') return simIntro();
    page('<h1>S\'entraîner</h1><p class="mute">Les 4 compétences évaluées au niveau B1, plus la simulation de l\'épreuve orale.</p><div class="qa">' +
      qa('sim', '🎤', 'Simulation d\'épreuve', 'Écoutes, préparation, compte rendu et jury') +
      qa('co', '🎧', 'Compréhension orale', TEXTN() + ' documents audio') +
      qa('ce', '📰', 'Compréhension écrite', 'Textes et questions') +
      qa('conv', '🗣️', 'Expression orale', 'Conversation avec l\'IA') +
      qa('ee', '✍️', 'Expression écrite', 'Corrigée par le prof IA') +
      qa('review', '🧠', 'Vocabulaire', 'Révision espacée') +
      qa('conj', '⚙️', 'Conjugaison', 'Séries par temps') + '</div>', 'practicar');
    const act = { sim: () => location.hash = 'practicar-sim', co: () => location.hash = 'practicar-co', ce: () => location.hash = 'practicar-ce', conv: () => location.hash = 'practicar-conv', ee: () => location.hash = 'practicar-ee', review: srsReview, conj: () => conjDrill() };
    view.querySelectorAll('.qa [data-a]').forEach(b => b.onclick = () => act[b.dataset.a]());
  }
  const TEXTN = () => G.TEXTOS.length;

  function compList(kind) {
    page(back('S\'entraîner', 'practicar') + '<h1>' + (kind === 'co' ? '🎧 Compréhension orale' : '📰 Compréhension écrite') + '</h1><p class="mute">' + (kind === 'co' ? 'Écoute le document (le texte est caché), réponds aux questions, puis découvre la transcription.' : 'Lis le document et réponds aux questions. Touche 🔊 pour l\'entendre.') + '</p><div class="grid">' +
      G.TEXTOS.map(t => '<button type="button" class="card" data-id="' + t.id + '" style="text-align:left"><span class="lvtag">' + t.level + '</span> <span class="small mute">' + (t.kind === 'dialogue' ? 'Dialogue' : 'Texte') + '</span><br><b>' + U.esc(t.title) + '</b>' + (S.lessons['doc-' + kind + t.id] ? ' <span style="color:var(--ok)">✓</span>' : '') + '</button>').join('') + '</div>', 'practicar');
    view.querySelectorAll('[data-id]').forEach(b => b.onclick = () => compDoc(kind, G.TEXTOS.find(t => t.id === b.dataset.id)));
  }
  const linesOf = t => t.lines.map(l => ({ text: l[1], who: l[0] }));
  function compDoc(kind, t) {
    const transcript = '<div class="card lc stack">' + t.lines.map(l => '<p style="margin:0">' + (l[0] ? '<b>' + U.esc(l[0]) + ' :</b> ' : '') + U.esc(l[1]) + '</p>').join('') + '</div>';
    page(back('Retour', 'practicar-' + kind) + '<h1>' + U.esc(t.title) + '</h1><span class="lvtag">' + t.level + '</span>' +
      '<div class="speaker" style="justify-content:flex-start;margin-top:16px"><button type="button" id="pl" aria-label="Écouter">🔊</button><button type="button" class="slow" id="sl" aria-label="Écouter lentement">🐢</button></div>' +
      (kind === 'ce' ? transcript : '<p class="small mute">Écoute autant de fois que tu veux. Le texte s\'affichera après tes réponses.</p>') +
      '<div class="row"><button class="btn pri" id="qs" type="button">Répondre aux questions</button></div>', 'practicar');
    activeScreen = true;
    $('#pl').onclick = () => Voice.say(linesOf(t), { multi: true }).catch(() => {});
    $('#sl').onclick = () => Voice.say(linesOf(t), { slow: true, multi: true }).catch(() => {});
    $('#qs').onclick = () => runSession(t.q.map(q => ({ t: 'qcm', q: q.q, a: q.a, c: q.c })), {
      title: t.title,
      onDone: r => { S.lessons['doc-' + kind + t.id] = { stars: r.stars, date: U.today() }; },
      after: () => { compDoc(kind, t); if (kind === 'co') { view.insertAdjacentHTML('beforeend', '<h2 style="margin-top:24px">Transcription</h2>' + transcript); } }
    });
  }

  /* ---------- Expression écrite ---------- */
  const WRITE_PROMPTS = [
    { level: 'A1', q: 'Présente-toi : nom, âge, ville, études, ce que tu aimes.', min: 30 },
    { level: 'A2', q: 'Raconte ton dernier week-end (passé simple : fui, hice, comí…).', min: 40 },
    { level: 'A2', q: 'Décris ta journée type pendant ton stage.', min: 40 },
    { level: 'B1', q: 'Écris un e-mail formel à une entreprise espagnole pour demander un stage d\'administrateur réseau.', min: 70 },
    { level: 'B1', q: '¿Estás a favor o en contra del teletrabajo? Donne ton avis avec des arguments.', min: 70 },
    { level: 'B1', q: 'Résume ce que tu as fait pendant ton dernier stage et ce que tu as appris.', min: 70 },
    { level: 'B2', q: 'Les avantages et les risques de l\'intelligence artificielle pour les techniciens informatiques.', min: 120 },
    { level: 'B2', q: 'Rédige une note pour sensibiliser les employés au phishing (consignes à l\'impératif).', min: 100 },
    { level: 'C1', q: '¿Debería prohibirse el pago de rescates en caso de ciberataque? Argumente de façon nuancée.', min: 180 }
  ];
  function writeList() {
    page(back('S\'entraîner', 'practicar') + '<h1>✍️ Expression écrite</h1><p class="mute">Le prof IA corrige ton texte, te donne une note sur 20 et une estimation de ton niveau CECRL.</p>' + (AI.ready ? '' : aiOff()) + '<div class="grid">' +
      WRITE_PROMPTS.map((p, i) => '<button type="button" class="card" data-i="' + i + '" style="text-align:left"><span class="lvtag">' + p.level + '</span><br><b>' + U.esc(p.q) + '</b></button>').join('') + '</div>', 'practicar');
    view.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const p = WRITE_PROMPTS[+b.dataset.i]; runSession([{ t: 'ecrire', q: p.q, min: p.min }], { title: 'Expression écrite', after: () => writeList() }); });
  }
  function showWriteFeedback(el, r) {
    el.innerHTML = '<div class="fb"><div class="row"><span class="score">' + U.esc(r.note ?? '?') + '<small style="font-size:18px">/20</small></span><span class="lvtag" style="font-size:15px">' + U.esc(r.niveau || '?') + '</span></div>' +
      (r.bravo ? '<p>👏 ' + U.esc(r.bravo) + '</p>' : '') +
      ((r.erreurs || []).length ? '<h4>Corrections</h4><ul>' + r.erreurs.map(e => '<li><s>' + U.esc(e.faute) + '</s> → <mark class="g">' + U.esc(e.correction) + '</mark><br><span class="small mute">' + U.esc(e.explication || '') + '</span></li>').join('') + '</ul>' : '') +
      (r.corrige ? '<h4>Version corrigée</h4><p>' + U.esc(r.corrige) + '</p>' : '') +
      (r.conseil ? '<p>💡 ' + U.esc(r.conseil) + '</p>' : '') + '</div>';
  }

  /* ======================= PROF IA ======================= */
  let profeContext = null, profeMsgs = [];
  const profeSystem = () => 'Eres «Profe», un profesor de español nativo (de España), simpático, paciente y motivador. Tu alumno es francófono y prepara un examen oral de español (nivel B1). Su nivel estimado: ' + (S.level || 'desconocido') + '.\n' +
    'REGLAS:\n- Responde SIEMPRE en español, adaptando el vocabulario y la longitud a su nivel (frases cortas y sencillas en A1/A2).\n- Habla en francés SOLO si el alumno lo pide claramente (por ejemplo «en français», «explique en français», «traduis», «je ne comprends pas»). Entonces explica en francés y vuelve al español en el mensaje siguiente.\n- Si el alumno escribe en español con errores, al final añade una línea «✏️ Corrección:» con la frase corregida.\n- Para recordar una regla: explica la regla, da 2 o 3 ejemplos del mundo profesional y propone una mini pregunta para comprobar.\n- Sé conciso: máximo unas 120 palabras salvo si pide más. Texto simple, sin tablas; usa «•» para listas.' +
    (profeContext ? '\nLa lección que está estudiando ahora: «' + profeContext.title + '» (' + profeContext.level + '). Resumen: ' + U.strip((profeContext.fiche || []).join(' | ')) : '');
  function profe() {
    page('<h1>🧑‍🏫 Prof IA</h1><p class="mute">Ton professeur parle espagnol. Écris « en français » si tu veux une explication en français. ' + (profeContext ? 'Leçon en cours : <b>' + U.esc(profeContext.title) + '</b>.' : '') + '</p>' +
      (AI.ready ? '' : aiOff()) +
      '<div class="row small" id="sugg">' + ['Explícame la diferencia entre ser y estar', '¿Cuándo uso el subjuntivo?', 'Explique-moi por et para en français', 'Hazme 3 preguntas sobre mis prácticas'].map(s => '<button type="button" class="btn sm" data-s="' + U.esc(s) + '">' + U.esc(s) + '</button>').join('') + '</div>' +
      (G.Live && G.Live.available() ? '<button class="btn ok" type="button" id="callp" style="margin-top:10px">📞 Appeler le prof (voix en direct)</button>' : '') + '<div class="chat" id="chat"></div><form class="composer" id="cmp"><button type="button" class="micbtn" id="mic" aria-label="Dicter en espagnol" ' + (Voice.canListen() && S.canSpeak ? '' : 'hidden') + '>🎤</button><textarea class="f" id="msg" placeholder="Escribe tu pregunta…" aria-label="Ta question"></textarea><button class="btn blue" type="submit">Envoyer</button></form>', 'profe');
    activeScreen = true;
    const chat = $('#chat');
    if (!profeMsgs.length) profeMsgs = [{ role: 'assistant', content: '¡Hola! Soy tu profe de español. ¿Tienes alguna pregunta' + (profeContext ? ' sobre «' + profeContext.title + '»' : '') + '? Puedes escribirme en español… o en francés si lo necesitas. 😊' }];
    const draw = () => {
      chat.innerHTML = profeMsgs.map((m, i) => '<div class="msg-b ' + (m.role === 'user' ? 'me' : 'ai') + '">' + md(m.content) + (m.role === 'assistant' ? '<div class="act"><button type="button" data-l="' + i + '">🔊 Écouter</button><button type="button" data-tr="' + i + '">🇫🇷 Traduire</button></div><div class="small mute" id="tr' + i + '"></div>' : '') + '</div>').join('');
      chat.querySelectorAll('[data-l]').forEach(b => b.onclick = () => Voice.say(profeMsgs[+b.dataset.l].content.replace(/[*•✏️]/g, '')).catch(() => {}));
      chat.querySelectorAll('[data-tr]').forEach(b => b.onclick = async () => {
        const out = $('#tr' + b.dataset.tr); out.textContent = '⏳';
        try { out.textContent = await AI.ask('Traduis en français, simplement, sans commentaire :\n\n' + profeMsgs[+b.dataset.tr].content, { tier: 'quick' }); } catch (e) { out.textContent = AI.errorText(e); }
      });
    };
    draw();
    const send = async text => {
      text = text.trim(); if (!text) return;
      if (!AI.ready) return toast('IA indisponible ici');
      profeMsgs.push({ role: 'user', content: text }); profeMsgs.push({ role: 'assistant', content: '…' }); draw(); scrollTo(0, document.body.scrollHeight);
      const last = profeMsgs[profeMsgs.length - 1];
      const bubble = chat.lastElementChild;
      try {
        const hist = profeMsgs.slice(0, -1).slice(-16); while (hist.length && hist[0].role !== 'user') hist.shift();
        last.content = await AI.chat(profeSystem(), hist, { onText: ({ text }) => { if (text && bubble) { bubble.firstChild.textContent = text; } } });
      } catch (e) { last.content = '⚠️ ' + AI.errorText(e); }
      draw(); scrollTo(0, document.body.scrollHeight);
    };
    $('#cmp').onsubmit = e => { e.preventDefault(); const t = $('#msg').value; $('#msg').value = ''; send(t); };
    $('#msg').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#cmp').requestSubmit(); } };
    view.querySelectorAll('#sugg [data-s]').forEach(b => b.onclick = () => send(b.dataset.s));
    micInto($('#mic'), $('#msg'));
    if ($('#callp')) $('#callp').onclick = () => callScreen({ title: 'Appel avec le prof', emoji: '🧑‍🏫', back: profe, voice: 'Puck', system: profeSystem() + '\nEs una LLAMADA DE VOZ: habla despacio y con claridad, frases cortas, sin listas. No leas símbolos ni emojis.', kickoff: 'Saluda al alumno brevemente en español y pregúntale en qué puedes ayudarle hoy.' });
  }
  /* Bouton micro qui remplit un champ texte (dictée en espagnol) */
  function micInto(btn, field, onEnd) {
    if (!btn) return;
    btn.onclick = () => {
      if (Voice.listening()) { Voice.stopListening(); return; }
      const base = field.value;
      Voice.listen({
        partial: t => { field.value = (base + ' ' + (field.dataset.fin || '') + ' ' + t).replace(/\s+/g, ' ').trim(); },
        final: t => { field.dataset.fin = ((field.dataset.fin || '') + t); field.value = (base + ' ' + field.dataset.fin).replace(/\s+/g, ' ').trim(); },
        state: s => { btn.classList.toggle('on', s === 'listening' || s === 'starting'); if (s === 'idle') { field.dataset.fin = ''; onEnd && onEnd(); } }
      }).catch(err => { btn.classList.remove('on'); toast(err && err.code === 'not_granted' ? 'Micro refusé : réactive-le dans les autorisations de la page.' : err && err.code === 'unavailable' ? 'Dictée indisponible ici : écris ta réponse.' : 'Le micro n\'a pas démarré.'); });
    };
  }

  /* ======================= CONVERSATION IA ======================= */
  function convList() {
    page(back('S\'entraîner', 'practicar') + '<h1>🗣️ Conversation avec l\'IA</h1><p class="mute">Choisis une situation. L\'IA joue un personnage espagnol et te répond à voix haute. À la fin, tu reçois une note et des conseils.</p>' +
      (AI.ready ? '' : aiOff()) + (!Voice.canListen() ? '<div class="card small">' + KBD + '</div>' : '') +
      '<div class="grid" style="margin-top:14px">' + G.ESCENARIOS.map(e => '<button type="button" class="card" data-id="' + e.id + '" style="text-align:left"><span style="font-size:28px" aria-hidden="true">' + e.emoji + '</span> <span class="lvtag">' + e.level + '</span><br><b>' + U.esc(e.title) + '</b></button>').join('') +
      '<button type="button" class="card" data-id="libre" style="text-align:left"><span style="font-size:28px" aria-hidden="true">💬</span> <span class="lvtag">Libre</span><br><b>Discussion libre avec le prof</b></button></div>', 'practicar');
    view.querySelectorAll('[data-id]').forEach(b => b.onclick = () => conversation(b.dataset.id === 'libre' ? { id: 'libre', title: 'Discussion libre', emoji: '💬', role: 'Eres un profesor de español simpático que charla con el alumno sobre su vida, sus estudios, sus gustos y sus proyectos.', start: '¡Hola! ¿Qué tal? Cuéntame, ¿qué has hecho hoy?' } : G.ESCENARIOS.find(e => e.id === b.dataset.id)));
  }
  function conversation(sc) {
    const msgs = [{ role: 'assistant', content: sc.start }];
    let autoVoice = true;
    page(back('Situations', 'practicar-conv') + '<h1>' + sc.emoji + ' ' + U.esc(sc.title) + '</h1>' +
      (G.Live && G.Live.available() ? '<button class="btn ok big" type="button" id="call" style="margin:6px 0 14px">📞 Passer en mode appel (voix en direct)</button>' : '') + '<div class="row small"><button type="button" class="btn sm" id="av" aria-pressed="true">🔊 Voix auto : oui</button><button type="button" class="btn sm" id="help">💡 Aide : que dire ?</button><button type="button" class="btn sm pri" id="end">Terminer et évaluer</button></div>' +
      '<div class="chat" id="chat"></div><div id="hint"></div>' +
      '<form class="composer" id="cmp"><button type="button" class="micbtn" id="mic" aria-label="Parler en espagnol" ' + (Voice.canListen() && S.canSpeak ? '' : 'hidden') + '>🎤</button><textarea class="f" id="msg" placeholder="' + (Voice.canListen() && S.canSpeak ? 'Touche 🎤 et parle, ou écris…' : 'Écris ou dicte avec le 🎤 du clavier…') + '" aria-label="Ta réponse"></textarea><button class="btn blue" type="submit">Envoyer</button></form>', 'practicar');
    activeScreen = true;
    const chat = $('#chat');
    const sys = 'Juego de rol para practicar la expresión oral en español. ' + sc.role + '\nEl alumno es francófono, nivel ' + (S.level || 'A2') + ', objetivo B1.\nREGLAS: quédate siempre en tu personaje; responde SOLO en español, con 1 a 3 frases cortas y naturales, adaptadas a su nivel; termina normalmente con una pregunta para que siga hablando. No corrijas sus errores durante la conversación (habrá una evaluación al final). Si escribe en francés, contesta en español de forma sencilla y anímale a intentarlo en español. Sin emojis ni formato.';
    const draw = () => {
      chat.innerHTML = msgs.map((m, i) => '<div class="msg-b ' + (m.role === 'user' ? 'me' : 'ai') + '">' + md(m.content) + (m.role === 'assistant' ? '<div class="act"><button type="button" data-l="' + i + '">🔊</button></div>' : '') + '</div>').join('');
      chat.querySelectorAll('[data-l]').forEach(b => b.onclick = () => Voice.say(msgs[+b.dataset.l].content).catch(() => {}));
    };
    draw();
    if (autoVoice) Voice.say(sc.start).catch(() => {});
    $('#av').onclick = () => { autoVoice = !autoVoice; $('#av').textContent = '🔊 Voix auto : ' + (autoVoice ? 'oui' : 'non'); $('#av').setAttribute('aria-pressed', autoVoice); if (!autoVoice) Voice.stop(); };
    const send = async text => {
      text = text.trim(); if (!text) return;
      if (!AI.ready) return toast('IA indisponible ici');
      $('#hint').innerHTML = '';
      msgs.push({ role: 'user', content: text }); msgs.push({ role: 'assistant', content: '…' }); draw(); scrollTo(0, document.body.scrollHeight);
      const last = msgs[msgs.length - 1];
      try {
        const hist = msgs.slice(0, -1); const h = hist[0].role === 'assistant' ? [{ role: 'user', content: '(Empieza la conversación.)' }].concat(hist) : hist;
        last.content = await AI.chat(sys, h, { tier: 'quick' });
        if (autoVoice) Voice.say(last.content).catch(() => {});
      } catch (e) { last.content = '⚠️ ' + AI.errorText(e); }
      draw(); scrollTo(0, document.body.scrollHeight);
    };
    $('#cmp').onsubmit = e => { e.preventDefault(); const t = $('#msg').value; $('#msg').value = ''; send(t); };
    $('#msg').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#cmp').requestSubmit(); } };
    micInto($('#mic'), $('#msg'), () => { const t = $('#msg').value; if (t.trim()) { $('#msg').value = ''; send(t); } });
    $('#help').onclick = async () => {
      if (!AI.ready) return toast('IA indisponible ici');
      $('#hint').innerHTML = '<div class="fb">⏳</div>';
      try {
        const j = await AI.json('Conversation de jeu de rôle en espagnol (' + sc.title + '). Dernière réplique du personnage : "' + msgs.filter(m => m.role === 'assistant').pop().content + '". Propose à l\'étudiant (niveau ' + (S.level || 'A2') + ') 2 réponses possibles. JSON : {"idees":[{"es":"réponse en espagnol","fr":"traduction"}],"mots":["2 ou 3 mots utiles : es = fr"]}', { tier: 'quick' });
        $('#hint').innerHTML = '<div class="fb"><h4>💡 Tu pourrais dire…</h4>' + (j.idees || []).map(x => '<p><mark class="g">' + U.esc(x.es) + '</mark><br><span class="small mute">' + U.esc(x.fr) + '</span></p>').join('') + ((j.mots || []).length ? '<p class="small">Mots utiles : ' + j.mots.map(U.esc).join(' · ') + '</p>' : '') + '</div>';
      } catch (e) { $('#hint').innerHTML = '<div class="fb">' + U.esc(AI.errorText(e)) + '</div>'; }
    };
    $('#end').onclick = () => evalConv(sc.title, msgs, $('#hint'));
    if ($('#call')) $('#call').onclick = () => callScreen({ title: sc.title, emoji: sc.emoji, evaluate: true, back: () => conversation(sc), system: sys + '\nEs una LLAMADA DE VOZ: habla despacio y con claridad, con frases cortas. Si el alumno no entiende, repite más despacio con palabras más sencillas.', kickoff: 'Empieza tú la llamada diciendo exactamente esta frase: «' + sc.start + '»' });
  }
  async function evalConv(title, msgs, el) {
    const mine = msgs.filter(m => m.role === 'user');
    if (mine.length < 2) return toast('Échange au moins 2 répliques avant l\'évaluation.');
    Voice.stop();
    el.innerHTML = '<div class="fb">⏳ Évaluation en cours…</div>'; el.scrollIntoView();
    try {
      const r = await AI.json('Tu es examinateur d\'espagnol (grille CECRL). Voici une conversation de jeu de rôle (' + title + ') entre un personnage (IA) et un étudiant francophone visant B1. Transcription (les répliques de l\'étudiant viennent souvent d\'une reconnaissance vocale : ignore la ponctuation et les petites erreurs de transcription) :\n' + msgs.map(m => (m.role === 'user' ? 'ÉTUDIANT : ' : 'PERSONNAGE : ') + m.content).join('\n') + '\n\nÉvalue UNIQUEMENT l\'étudiant. JSON : {"niveau":"A1..C2","note":nombre sur 20,"bravo":"points forts en français","ameliorer":"axes de progrès en français","erreurs":[{"faute":"...","correction":"...","explication":"courte, en français"}],"phrases":["2 phrases utiles en espagnol à réutiliser"]}');
      S.stats.convs++; activity(30);
      showWriteFeedback(el, { note: r.note, niveau: r.niveau, bravo: r.bravo, erreurs: r.erreurs, conseil: r.ameliorer });
      if ((r.phrases || []).length) el.insertAdjacentHTML('beforeend', '<div class="fb"><h4>À réutiliser</h4>' + r.phrases.map(p => '<p><mark class="g">' + U.esc(p) + '</mark></p>').join('') + '</div>');
    } catch (e) { el.innerHTML = '<div class="fb">' + U.esc(AI.errorText(e)) + '</div>'; }
  }

  /* ======================= APPEL EN DIRECT (Gemini Live) ======================= */
  function callScreen(o) {
    const msgs = []; let call = null, muted = false, t0 = Date.now(), tick = null;
    page('<button class="btn ghost sm" type="button" id="bk">← Retour</button><h1>📞 ' + U.esc(o.title) + '</h1>' +
      '<div class="card" style="text-align:center"><div id="av" style="width:120px;height:120px;border-radius:50%;margin:6px auto 10px;display:grid;place-items:center;font-size:56px;background:var(--soft);transition:transform .15s,box-shadow .15s">' + (o.emoji || '🧑‍🏫') + '</div>' +
      '<div id="st" style="font-weight:700">Appuie sur « Appeler »</div><div class="small mute" id="tm"></div>' +
      '<div class="row" style="justify-content:center;margin-top:14px"><button class="btn ok" type="button" id="go">📞 Appeler</button><button class="btn" type="button" id="mu" hidden>🎙️ Micro : ouvert</button><button class="btn pri" type="button" id="hg" hidden>Raccrocher</button></div>' +
      '<p class="small mute" style="margin-top:12px">Parle normalement, en espagnol. Attends que l\'IA ait fini sa phrase avant de répondre. Avec des écouteurs, c\'est encore mieux.</p></div>' +
      '<div class="chat" id="chat"></div><div id="hint"></div>' +
      (o.evaluate ? '<div class="row"><button class="btn pri" type="button" id="ev" hidden>Évaluer ma conversation</button></div>' : ''), 'practicar');
    activeScreen = true;
    const chat = $('#chat'), st = $('#st'), av = $('#av');
    onLeave(() => { if (call) { call.stop(); call = null; } clearInterval(tick); });
    let liveUser = null, liveAI = null;
    const draw = () => {
      const all = msgs.concat(liveUser ? [{ role: 'user', content: liveUser, live: 1 }] : [], liveAI ? [{ role: 'assistant', content: liveAI, live: 1 }] : []);
      chat.innerHTML = all.map(m => '<div class="msg-b ' + (m.role === 'user' ? 'me' : 'ai') + '"' + (m.live ? ' style="opacity:.7"' : '') + '>' + U.esc(m.content) + '</div>').join('');
    };
    const hang = () => { if (call) { call.stop(); call = null; } clearInterval(tick); st.textContent = 'Appel terminé'; $('#go').hidden = false; $('#go').textContent = '📞 Rappeler'; $('#mu').hidden = $('#hg').hidden = true; av.style.boxShadow = 'none'; if ($('#ev')) $('#ev').hidden = msgs.filter(m => m.role === 'user').length < 2; };
    $('#bk').onclick = () => { hang(); o.back ? o.back() : home(); };
    $('#go').onclick = () => {
      $('#go').hidden = true; $('#mu').hidden = $('#hg').hidden = false; t0 = Date.now();
      tick = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); $('#tm') && ($('#tm').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')); }, 1000);
      call = G.Live.start({ system: o.system, kickoff: o.kickoff, voice: o.voice }, {
        onState: (s, info) => {
          if (s === 'connecting') st.textContent = '⏳ Connexion…';
          if (s === 'listening') { st.textContent = '🟢 À toi de parler'; av.style.transform = 'scale(1)'; av.style.boxShadow = '0 0 0 6px color-mix(in srgb,var(--ok) 35%,transparent)'; }
          if (s === 'speaking') { st.textContent = '🔊 L\'IA parle…'; av.style.boxShadow = '0 0 0 10px color-mix(in srgb,var(--blue) 35%,transparent)'; }
          if (s === 'error') { call = null; hang(); st.textContent = '⚠️ ' + (info.code === 'not_granted' ? 'Micro refusé : autorise-le dans les réglages du navigateur.' : info.code === 'bad_key' ? 'Clé Gemini refusée : vérifie-la dans Profil.' : info.code === 'rate_limited' ? 'Quota gratuit atteint : réessaie plus tard.' : 'Appel coupé : ' + (info.msg || '')); }
        },
        onUser: (t, fin) => { if (fin) { msgs.push({ role: 'user', content: t }); liveUser = null; } else liveUser = t; draw(); },
        onAI: (t, fin) => { if (fin) { msgs.push({ role: 'assistant', content: t }); liveAI = null; } else liveAI = t; draw(); },
        onLevel: v => { if (!muted) av.style.transform = 'scale(' + (1 + Math.min(0.15, v * 0.6)) + ')'; }
      });
    };
    $('#mu').onclick = () => { muted = !muted; call && call.setMuted(muted); $('#mu').textContent = muted ? '🔇 Micro : coupé' : '🎙️ Micro : ouvert'; };
    $('#hg').onclick = hang;
    if ($('#ev')) $('#ev').onclick = () => evalConv(o.title, msgs, $('#hint'));
  }

  /* ======================= SIMULATION D'ÉPREUVE ======================= */
  function simIntro() {
    page(back('S\'entraîner', 'practicar') + '<h1>🎤 Simulation de l\'épreuve orale</h1>' +
      '<div class="card lc"><p><b>Le déroulé officiel</b> (épreuve facultative LV2, BTS SIO) :</p><ol><li>On te donne le <b>titre</b> du document par écrit.</li><li><b>Deux écoutes</b> d\'un document audio (3 min max), espacées de <b>2 minutes</b>.</li><li><b>20 minutes de préparation.</b></li><li><b>20 minutes d\'oral</b> : tu rends compte du document en espagnol, puis tu réponds aux questions du jury.</li></ol><p class="small mute">Évaluation au niveau B1 : compréhension de l\'oral, expression et interaction orales.</p></div>' +
      (AI.ready ? '' : aiOff()) +
      '<h2 style="margin-top:20px">Choisis un document</h2><label class="small mute" for="prep">Temps de préparation</label><select class="f" id="prep" style="max-width:280px"><option value="20">20 minutes (comme le jour J)</option><option value="10">10 minutes</option><option value="5">5 minutes (entraînement rapide)</option></select>' +
      '<div class="grid" style="margin-top:14px"><button type="button" class="card" data-id="random" style="text-align:left"><span style="font-size:28px">🎲</span><br><b>Document surprise</b><br><span class="small mute">Comme à l\'examen</span></button>' +
      G.EXAMEN.map(x => '<button type="button" class="card" data-id="' + x.id + '" style="text-align:left"><span class="small mute">' + U.esc(x.theme) + '</span><br><b>' + U.esc(x.title) + '</b>' + (S.lessons['sim-' + x.id] ? ' <span style="color:var(--ok)">✓</span>' : '') + '</button>').join('') + '</div>', 'practicar');
    view.querySelectorAll('[data-id]').forEach(b => b.onclick = () => {
      const doc = b.dataset.id === 'random' ? U.pick(G.EXAMEN, 1)[0] : G.EXAMEN.find(x => x.id === b.dataset.id);
      simRun(doc, +$('#prep').value);
    });
  }
  function simRun(doc, prepMin) {
    let timer = null, notes = '', report = '';
    const jury = [];
    const lines = doc.lines.map(l => ({ text: l[1], who: l[0] }));
    const clear = () => { clearInterval(timer); timer = null; };
    const countdown = (sec, el, done) => {
      clear(); const end = Date.now() + sec * 1000;
      const tick = () => { const r = Math.max(0, Math.round((end - Date.now()) / 1000)); if (!document.body.contains(el)) return clear(); el.textContent = Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); if (r <= 0) { clear(); done(); } };
      tick(); timer = setInterval(tick, 500);
    };
    const notesBox = () => '<label class="small mute" for="notes">Tes notes (brouillon, en français ou en espagnol)</label><textarea class="f" id="notes" placeholder="Qui parle ? De quoi ? Chiffres, idées clés…">' + U.esc(notes) + '</textarea>';
    const keepNotes = () => { const n = $('#notes'); if (n) notes = n.value; };
    const frame = (step, body) => { keepNotes(); page('<div class="row"><span class="tag">Étape ' + step + ' / 6</span><span class="sp" style="flex:1"></span><button class="btn ghost sm" type="button" id="quit">Abandonner</button></div><p class="small mute" style="margin:8px 0 0">Document : <b>' + U.esc(doc.title) + '</b></p>' + body, 'practicar'); activeScreen = true; $('#quit').onclick = () => { clear(); Voice.stop(); simIntro(); }; };

    const listen = n => {
      frame(n === 1 ? 1 : 3, '<h1>' + (n === 1 ? 'Première' : 'Deuxième') + ' écoute</h1><p class="mute">Titre : « ' + U.esc(doc.title) + ' ». Le texte reste caché, comme à l\'examen.</p><div class="speaker"><button type="button" id="pl" aria-label="Lancer l\'écoute">▶</button></div><p class="heard" id="st">Touche ▶ pour lancer l\'écoute.</p>' + notesBox() + '<div class="row" style="margin-top:14px"><button class="btn pri" type="button" id="nx" disabled>' + (n === 1 ? 'Pause de 2 minutes →' : 'Préparation →') + '</button></div>');
      let played = false;
      $('#pl').onclick = () => {
        if (played) return; played = true; $('#pl').disabled = true; $('#st').textContent = '🎧 Écoute en cours…';
        Voice.say(lines, { multi: true }).catch(() => {}).finally(() => { if ($('#st')) $('#st').textContent = '✓ Écoute terminée'; if ($('#nx')) $('#nx').disabled = false; });
        setTimeout(() => { if ($('#nx')) $('#nx').disabled = false; }, 15000);
      };
      $('#nx').onclick = () => { Voice.stop(); n === 1 ? pause() : prep(); };
    };
    const pause = () => {
      frame(2, '<h1>Pause de 2 minutes</h1><p class="mute">Complète tes notes avant la seconde écoute.</p><div class="timer" id="tm"></div>' + notesBox() + '<div class="row" style="margin-top:14px"><button class="btn" type="button" id="sk">Passer la pause</button></div>');
      countdown(120, $('#tm'), () => listen(2));
      $('#sk').onclick = () => { clear(); listen(2); };
    };
    const prep = () => {
      frame(4, '<h1>Préparation</h1><p class="mute">Organise ton compte rendu : <b>présenter</b> (type de document, thème, qui parle), <b>résumer</b> les idées principales, <b>réagir</b> (ton avis, ton expérience de stage).</p><div class="timer" id="tm"></div>' + notesBox() +
        '<details class="card" style="margin-top:12px"><summary>📌 Phrases utiles</summary><p class="lc"><mark class="g">Se trata de una entrevista / un diálogo / un programa de radio sobre…</mark><br><mark class="g">En este documento, … explica que…</mark><br><mark class="g">Primero… Luego… Por último…</mark><br><mark class="g">Según … ; Además… ; Sin embargo…</mark><br><mark class="g">En mi opinión… / En mi empresa de prácticas…</mark></p></details>' +
        '<div class="row" style="margin-top:14px"><button class="btn pri" type="button" id="sk">Je suis prêt·e →</button></div>');
      countdown(prepMin * 60, $('#tm'), present);
      $('#sk').onclick = () => { clear(); present(); };
    };
    const present = () => {
      frame(5, '<h1>Ton compte rendu</h1><p class="mute">Présente le document et ce que tu as compris, en espagnol, environ 3 à 5 minutes. ' + (Voice.canListen() && S.canSpeak ? 'Touche 🎤 et parle : le texte s\'écrit tout seul.' : KBD) + '</p>' +
        '<div class="timer" id="tm" style="font-size:30px"></div><div class="row"><button type="button" class="micbtn" id="mic" aria-label="Parler" ' + (Voice.canListen() && S.canSpeak ? '' : 'hidden') + '>🎤</button><span class="small mute">Ton compte rendu :</span></div><textarea class="f" id="rep" style="min-height:200px" placeholder="Se trata de…">' + U.esc(report) + '</textarea>' +
        '<details class="card" style="margin-top:10px"><summary>Mes notes</summary><p style="white-space:pre-wrap">' + U.esc(notes) + '</p></details>' +
        '<div class="row" style="margin-top:14px"><button class="btn pri" type="button" id="nx">Passer aux questions du jury →</button></div>');
      let t0 = Date.now(); clear(); timer = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); if ($('#tm')) $('#tm').textContent = '⏱ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); else clear(); }, 1000);
      micInto($('#mic'), $('#rep'));
      $('#nx').onclick = () => {
        report = $('#rep').value.trim();
        if (report.split(/\s+/).length < 15) return toast('Ton compte rendu est très court : développe un peu (15 mots minimum).');
        clear(); Voice.stopListening(); interview();
      };
    };
    const interview = () => {
      frame(6, '<h1>Entretien avec le jury</h1><p class="mute">Le jury te pose quelques questions. Réponds en espagnol, à l\'oral ou par écrit.</p><div class="chat" id="chat"></div>' +
        '<form class="composer" id="cmp"><button type="button" class="micbtn" id="mic" aria-label="Parler" ' + (Voice.canListen() && S.canSpeak ? '' : 'hidden') + '>🎤</button><textarea class="f" id="msg" placeholder="Ta réponse…" aria-label="Ta réponse"></textarea><button class="btn blue" type="submit">Envoyer</button></form><div class="row"><button class="btn pri" type="button" id="fin">Terminer et voir ma note</button></div><div id="ev"></div>');
      const chat = $('#chat');
      const sys = 'Eres miembro del jurado de una prueba oral de español (nivel B1). El candidato ha escuchado el documento «' + doc.title + '» y acaba de hacer su resumen. Transcripción del documento:\n' + doc.lines.map(l => l[0] + ': ' + l[1]).join('\n') + '\n\nResumen del candidato:\n"""' + report + '"""\n\nPreguntas posibles: ' + doc.questions.join(' | ') + '\nREGLAS: haz UNA sola pregunta cada vez, en español claro y a ritmo B1, usando «usted». Primero pide precisiones sobre el documento (lo que no ha mencionado o ha entendido mal), luego preguntas personales y profesionales (estudios, prácticas, opinión). Reacciona brevemente a su respuesta antes de la siguiente pregunta. Si no entiende, reformula más sencillo. No corrijas ni evalúes todavía. Sin emojis.';
      const draw = () => { chat.innerHTML = jury.map(m => '<div class="msg-b ' + (m.role === 'user' ? 'me' : 'ai') + '">' + md(m.content) + '</div>').join(''); };
      const ask = async () => {
        if (!AI.ready) { jury.push({ role: 'assistant', content: doc.questions[Math.min(doc.questions.length - 1, jury.filter(m => m.role === 'user').length)] }); draw(); return; }
        jury.push({ role: 'assistant', content: '…' }); draw();
        try {
          const hist = [{ role: 'user', content: '(El candidato ha terminado su resumen. Haga su primera pregunta.)' }].concat(jury.slice(0, -1));
          jury[jury.length - 1].content = await AI.chat(sys, hist, { tier: 'quick' });
          Voice.say(jury[jury.length - 1].content, { voice: 'rounded' }).catch(() => {});
        } catch (e) { jury[jury.length - 1].content = doc.questions[0]; }
        draw(); scrollTo(0, document.body.scrollHeight);
      };
      ask();
      $('#cmp').onsubmit = e => { e.preventDefault(); const t = $('#msg').value.trim(); if (!t) return; $('#msg').value = ''; jury.push({ role: 'user', content: t }); draw(); ask(); };
      $('#msg').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#cmp').requestSubmit(); } };
      micInto($('#mic'), $('#msg'), () => { if ($('#msg').value.trim()) $('#cmp').requestSubmit(); });
      $('#fin').onclick = async () => {
        if (jury.filter(m => m.role === 'user').length < 2) return toast('Réponds au moins à 2 questions du jury.');
        Voice.stop(); $('#fin').disabled = true;
        const ev = $('#ev'); ev.innerHTML = '<div class="fb">⏳ Le jury délibère…</div>'; ev.scrollIntoView();
        if (!AI.ready) { ev.innerHTML = aiOff(); return; }
        try {
          const r = await AI.json('Tu es jury d\'une épreuve orale d\'espagnol, niveau attendu B1 (compréhension de l\'oral, expression et interaction orales). Document écouté : "' + doc.title + '" :\n' + doc.lines.map(l => l[0] + ': ' + l[1]).join('\n') + '\n\nCompte rendu du candidat (dictée vocale possible, ignore la ponctuation) :\n"""' + report + '"""\n\nEntretien :\n' + jury.map(m => (m.role === 'user' ? 'CANDIDAT : ' : 'JURY : ') + m.content).join('\n') + '\n\nÉvalue avec bienveillance mais honnêteté. JSON : {"note":nombre sur 20,"niveau":"A1..C2","comprehension":"ce qui a été compris / manqué (français)","expression":"qualité de la langue (français)","interaction":"capacité à répondre et réagir (français)","erreurs":[{"faute":"...","correction":"...","explication":"courte"}],"conseils":["3 conseils concrets en français"],"modele":"un exemple de bon compte rendu B1 en espagnol, 80 à 120 mots"}');
          S.stats.sims++; S.lessons['sim-' + doc.id] = { stars: r.note >= 16 ? 3 : r.note >= 10 ? 2 : 1, date: U.today() }; activity(60);
          ev.innerHTML = '<div class="fb"><div class="row"><span class="score">' + U.esc(r.note) + '<small style="font-size:18px">/20</small></span><span class="lvtag" style="font-size:15px">' + U.esc(r.niveau || '?') + '</span></div>' +
            '<h4>🎧 Compréhension</h4><p>' + U.esc(r.comprehension) + '</p><h4>🗣️ Expression</h4><p>' + U.esc(r.expression) + '</p><h4>🤝 Interaction</h4><p>' + U.esc(r.interaction) + '</p>' +
            ((r.erreurs || []).length ? '<h4>Corrections</h4><ul>' + r.erreurs.map(e => '<li><s>' + U.esc(e.faute) + '</s> → <mark class="g">' + U.esc(e.correction) + '</mark> <span class="small mute">' + U.esc(e.explication || '') + '</span></li>').join('') + '</ul>' : '') +
            '<h4>💡 Conseils</h4><ul>' + (r.conseils || []).map(c => '<li>' + U.esc(c) + '</li>').join('') + '</ul></div>' +
            (r.modele ? '<div class="fb"><h4>Exemple de compte rendu</h4><p>' + U.esc(r.modele) + '</p><button class="btn sm" type="button" id="hm">🔊 Écouter</button></div>' : '') +
            '<details class="card" style="margin-top:12px"><summary>Transcription du document</summary>' + doc.lines.map(l => '<p><b>' + U.esc(l[0]) + ' :</b> ' + U.esc(l[1]) + '</p>').join('') + '</details>';
          if ($('#hm')) $('#hm').onclick = () => Voice.say(r.modele).catch(() => {});
        } catch (e) { ev.innerHTML = '<div class="fb">' + U.esc(AI.errorText(e)) + '</div>'; $('#fin').disabled = false; }
      };
    };
    frame(1, '<h1>' + U.esc(doc.title) + '</h1><p class="mute">Thème : ' + U.esc(doc.theme) + '. Tu vas écouter ce document deux fois. Prépare-toi à prendre des notes.</p><div class="row"><button class="btn pri big" type="button" id="go" style="max-width:340px">Commencer la première écoute</button></div>');
    $('#go').onclick = () => listen(1);
  }

  /* ======================= TEST DE NIVEAU ======================= */
  function placement() {
    page('<h1>🧭 Test de niveau</h1><div class="card lc"><p>Environ <b>5 à 10 minutes</b>. Les questions deviennent plus difficiles au fur et à mesure (de A1 à C2). Le test s\'arrête quand le niveau devient trop difficile : c\'est normal de ne pas tout savoir !</p><p>Certaines questions sont à <b>écouter</b> 🔊 : monte un peu le son.</p><p class="small mute">Si tu ne sais pas, réponds au hasard ou choisis « Je ne sais pas » : ne cherche pas dans un dictionnaire, sinon le résultat sera faux.</p></div><div class="row" style="margin-top:16px"><button class="btn pri big" type="button" id="go" style="max-width:320px">C\'est parti</button></div>', 'inicio');
    $('#go').onclick = () => {
      const scores = {}; let li = 0;
      const runLevel = () => {
        const lv = LEVELS[li];
        const qs = G.PLACEMENT[lv].map(q => q.audio ? { t: 'ecoute', es: q.es, q: q.q, choices: q.a.concat('Je ne sais pas'), c: q.c } : { t: 'qcm', q: q.q, a: q.a.concat('Je ne sais pas'), c: q.c, sub: 'Niveau ' + lv });
        let ok = 0;
        testSession(qs, lv, r => { if (r) ok++; }, () => {
          scores[lv] = ok;
          if (ok >= 4 && li < LEVELS.length - 1) { li++; runLevel(); } else finish(scores);
        });
      };
      runLevel();
    };
    const finish = scores => {
      let lvl = 'A1';
      LEVELS.forEach(lv => { if ((scores[lv] || 0) >= 4) lvl = lv; });
      if ((scores.A1 || 0) < 4) lvl = 'A1';
      S.level = lvl; S.testDone = true; S.testScores = scores; activity(50);
      const passed = LEVELS.filter(lv => (scores[lv] || 0) >= 4);
      page('<div class="res"><p class="mute">Ton niveau estimé (échelle CECRL)</p><div style="font:800 88px Sora;color:var(--violet);line-height:1">' + lvl + '</div><p style="max-width:520px;margin:12px auto">' + U.esc(LVL_TXT[lvl]) + '</p>' +
        '<div class="kpis">' + LEVELS.filter(lv => scores[lv] !== undefined).map(lv => '<div class="kpi"><b>' + scores[lv] + '/6</b><small>' + lv + '</small></div>').join('') + '</div>' +
        '<p class="small mute">' + (passed.length === 0 ? 'Tu débutes : on commence par les bases, c\'est parfait pour progresser vite.' : LEVELS.indexOf(lvl) >= 2 ? 'Tu as déjà le niveau visé par l\'épreuve : on va le consolider et viser plus haut.' : 'Objectif : atteindre B1 pour l\'épreuve. Le parcours t\'y emmène pas à pas.') + '</p>' +
        '<div class="row" style="justify-content:center"><button class="btn pri" type="button" id="go">Voir mon parcours</button></div></div>', 'inicio');
      $('#go').onclick = () => { location.hash = 'parcours'; };
    };
  }
  /* Version épurée du moteur pour le test : pas de correction affichée */
  function testSession(list, lv, onAns, onEnd) {
    let i = 0; activeScreen = true;
    const step = () => {
      if (i >= list.length) return onEnd();
      const ex = list[i];
      view.innerHTML = '<div class="ex-top"><span class="lvtag">Test · ' + lv + '</span><div class="prog"><i style="width:' + Math.round(100 * (LEVELS.indexOf(lv) * 6 + i) / 36) + '%"></i></div></div><div id="ex"></div><div class="ex-foot" id="foot"><span class="msg"></span><button class="btn ok" id="check" type="button" disabled>Valider</button></div>';
      const ctx = { ready: v => $('#check').disabled = !v, enter: () => !$('#check').disabled && $('#check').click() };
      const api = EX.R[ex.t]($('#ex'), ex, ctx);
      $('#check').onclick = () => { const r = api.check(); onAns(r.ok); i++; step(); };
    };
    step();
  }

  /* ======================= PROFIL ======================= */
  function perfil() {
    const done = Object.keys(S.lessons).filter(k => byId(k)).length;
    const daysN = Object.keys(S.days).length;
    const acc = S.stats.ex ? Math.round(100 * S.stats.ok / S.stats.ex) : 0;
    page('<h1>Profil</h1><div class="kpis" style="display:flex;gap:12px;flex-wrap:wrap">' +
      [['Niveau CECRL', S.level || '?', 'var(--violet)'], ['Série', streakNow() + ' j', 'var(--orange)'], ['XP', S.xp, 'var(--sund)'], ['Leçons', done + '/' + ALL.length, 'var(--blue)'], ['Mots', Object.keys(S.srs).length, 'var(--teal)'], ['Réussite', acc + ' %', 'var(--ok)'], ['Jours actifs', daysN, 'var(--red)']].map(k => '<div class="kpi"><b style="color:' + k[2] + '">' + k[1] + '</b><small>' + k[0] + '</small></div>').join('') + '</div>' +
      '<h2 style="margin-top:26px">Progression par niveau</h2>' + LEVELS.map(lv => '<div class="lvl-band" style="margin:8px 0"><span class="big" style="font-size:20px;width:36px">' + lv + '</span><div class="bar"><i style="width:' + levelDone(lv) + '%"></i></div><span class="small mute" style="width:44px;text-align:right">' + levelDone(lv) + ' %</span></div>').join('') +
      '<h2 style="margin-top:26px">Badges</h2><div class="badge-grid">' + BADGES.map(b => '<div class="badge' + (S.badges[b.id] ? '' : ' off') + '"><span class="e" aria-hidden="true">' + b.e + '</span><b>' + b.t + '</b><small>' + b.d + '</small></div>').join('') + '</div>' +
      '<h2 style="margin-top:26px">Réglages</h2><div class="card stack">' +
      '<div><label class="small mute" for="goal">Objectif quotidien</label><select class="f" id="goal" style="max-width:260px">' + [5, 10, 15, 20, 30].map(g => '<option value="' + g + '"' + (g === S.goal ? ' selected' : '') + '>' + g + ' minutes par jour</option>').join('') + '</select></div>' +
      (G.IN_CLAUDE ? '' : '<div><b>🔑 Clé Gemini (IA gratuite)</b><p class="small mute">Elle reste uniquement sur cet appareil. Pour l\'obtenir : <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com</a> › Get API key › Create API key. À coller sur chaque appareil (téléphone et PC).</p><div class="row"><input class="f" id="gk" type="password" autocomplete="off" spellcheck="false" placeholder="' + (G.Keys.get('gemini') ? '•••••••• (clé enregistrée)' : 'Colle ta clé ici') + '" style="flex:1 1 220px"><button class="btn sm" type="button" id="gks">Enregistrer</button>' + (G.Keys.get('gemini') ? '<button class="btn sm ghost" type="button" id="gkd">Retirer</button>' : '') + '</div><p class="small" id="gst">' + geminiStatus() + '</p></div>') +
      '<div><b>Sauvegarde</b><p class="small mute" id="sync">' + syncText() + '</p>' + (Store.supabaseReady() ? (Store.uid ? '<div class="row"><button class="btn sm" type="button" id="sn">🔄 Synchroniser maintenant</button><button class="btn sm ghost" type="button" id="so">Se déconnecter</button></div>' : '<div class="row"><input class="f" id="em" type="email" autocomplete="email" placeholder="Ton adresse e-mail" style="flex:1 1 220px"><button class="btn sm" type="button" id="si">Recevoir un code</button></div><div class="row" id="codebox" hidden style="margin-top:8px"><input class="f" id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="Code reçu par e-mail" style="flex:1 1 160px"><button class="btn sm ok" type="button" id="vc">Valider le code</button></div><p class="small mute">Utilise la même adresse sur ton téléphone et ton PC : ta progression sera la même partout. Tape le code reçu par e-mail ici (sur iPhone, c\'est la seule méthode qui marche dans l\'appli installée).</p>') : '') + '</div>' +
      '<details><summary><b>📱 Parler sur iPhone</b></summary><ol class="small"><li>Ouvre <b>Réglages › Général › Clavier › Claviers › Ajouter un clavier</b> et choisis <b>Español (España)</b>.</li><li>Vérifie que <b>Activer Dictée</b> est allumé (même écran, en bas).</li><li>Dans l\'appli, touche un champ de réponse, appuie sur 🌐 pour passer au clavier espagnol, puis sur 🎤 et parle.</li><li>Touche ▢ ou le clavier pour arrêter : ton texte apparaît et l\'appli le corrige.</li></ol><p class="small mute">La dictée du clavier est faite par ton iPhone, gratuitement. Le micro intégré à l\'appli ne fonctionne que sur ordinateur et Android (Chrome).</p></details>' +
      '<div class="small mute">Thème clair ou sombre : l\'appli suit automatiquement le réglage de ton téléphone ou de ton ordinateur.</div>' +
      '<div class="row"><button class="btn" type="button" id="retest">🧭 Repasser le test de niveau</button><button class="btn" type="button" id="exp">📋 Copier ma sauvegarde</button></div>' +
      '<details><summary class="small">Restaurer une sauvegarde ou tout effacer</summary><textarea class="f" id="imp" placeholder="Colle ici une sauvegarde copiée" style="margin-top:10px"></textarea><div class="row" style="margin-top:8px"><button class="btn sm" type="button" id="doimp">Restaurer</button><button class="btn sm" type="button" id="reset" style="color:var(--red)">Tout effacer</button></div></details></div>', 'perfil');
    $('#goal').onchange = () => { S.goal = +$('#goal').value; save(); };
    if ($('#gks')) $('#gks').onclick = async () => {
      const k = $('#gk').value.trim(); if (!k) return toast('Colle d\'abord ta clé');
      G.Keys.set('gemini', k); $('#gst').textContent = '⏳ Vérification de la clé…';
      await AI.init(); Voice.init(); perfil(); toast(AI.provider === 'gemini' ? '✅ Clé Gemini activée' : 'Clé refusée');
    };
    if ($('#gkd')) $('#gkd').onclick = async () => { G.Keys.set('gemini', ''); await AI.init(); perfil(); };
    if ($('#si')) $('#si').onclick = async () => {
      const em = $('#em').value.trim(); if (!/^\S+@\S+\.\S+$/.test(em)) return toast('Adresse e-mail invalide');
      $('#si').disabled = true;
      try { await Store.signIn(em); toast('📧 E-mail envoyé !'); $('#sync').textContent = '📧 Un e-mail a été envoyé à ' + em + '. Tape le code qu\'il contient ci-dessous.'; $('#codebox').hidden = false; $('#code').focus(); }
      catch (e) { $('#si').disabled = false; toast('Envoi impossible : ' + (e.message || 'réessaie')); }
    };
    if ($('#vc')) $('#vc').onclick = async () => {
      const em = $('#em').value.trim(), c = $('#code').value.replace(/\D/g, '');
      if (c.length < 6) return toast('Le code fait au moins 6 chiffres');
      $('#vc').disabled = true;
      try { await Store.verifyCode(em, c); toast('✅ Connecté : synchronisation activée'); perfil(); }
      catch (e) { $('#vc').disabled = false; toast('Code refusé : ' + (e.message || 'réessaie')); }
    };
    if ($('#sn')) $('#sn').onclick = async () => { $('#sn').disabled = true; await Store.pull(); if ($('#sn')) $('#sn').disabled = false; toast(Store.synced === 'error' ? '⚠️ Synchro impossible' : '✅ Synchronisé'); };
    if ($('#so')) $('#so').onclick = async () => { await Store.signOut(); perfil(); };
    $('#retest').onclick = placement;
    $('#exp').onclick = () => { navigator.clipboard.writeText(JSON.stringify(S)).then(() => toast('Sauvegarde copiée ✓'), () => toast('Copie impossible ici')); };
    $('#doimp').onclick = () => { try { const o = JSON.parse($('#imp').value); if (!o || typeof o !== 'object' || !('xp' in o)) throw 0; Store.state = S = Store.sanitize(o); save(); toast('Sauvegarde restaurée ✓'); perfil(); } catch (e) { toast('Ce texte n\'est pas une sauvegarde valide'); } };
    let armed = false;
    $('#reset').onclick = () => { if (!armed) { armed = true; $('#reset').textContent = 'Confirmer : tout effacer ?'; return; } Store.state = S = Store.defaults(); save(); toast('Progression effacée'); perfil(); };
  }
  const geminiStatus = () => AI.provider === 'gemini' ? '✅ Clé active · texte : ' + U.esc(G.Gemini.lite || '?') + (G.Gemini.flash && G.Gemini.flash !== G.Gemini.lite ? ' / ' + U.esc(G.Gemini.flash) : '') + ' · appel en direct : ' + (G.Gemini.live ? U.esc(G.Gemini.live) : 'indisponible') : G.Keys.get('gemini') ? '⚠️ ' + U.esc(AI.errorText(G.Gemini.lastError)) : '';
  const syncTextOld = () => Store.synced === 'cloud' ? '☁️ Ta progression est enregistrée dans ton compte Claude : tu la retrouves sur ton téléphone et ton ordinateur.' : Store.synced === 'error' ? '⚠️ La synchronisation a échoué, ta progression est gardée sur cet appareil.' : '📱 Ta progression est enregistrée sur cet appareil. Ouvre l\'appli depuis claude.ai (connecté) pour la synchroniser.';

  /* ======================= ROUTEUR ======================= */
  function route() {
    const h = location.hash.slice(1) || 'inicio';
    if (h.startsWith('l-')) return openLesson(h.slice(2));
    const [r, sub] = h.split(/-(.+)/);
    const routes = { inicio: home, parcours, cours, fiches, practicar: () => practicar(sub), profe, perfil };
    leave();
    // Seules les vraies pages de l'appli sont acceptées (un lien piégé comme #constructor renvoie à l'accueil).
    (Object.prototype.hasOwnProperty.call(routes, r) ? routes[r] : home)();
    renderTop();
  }
  addEventListener('hashchange', route);
  const syncText = () => G.IN_CLAUDE ? syncTextOld() : Store.uid ? (Store.synced === 'error' ? '⚠️ Synchronisation en erreur (' + U.esc(Store.lastError || '?') + '). Ta progression reste gardée sur cet appareil.' : '☁️ Synchronisé avec ' + U.esc(Store.email || 'ton compte') + ' : même progression sur ton téléphone et ton PC.' + (Store.lastSync ? ' Dernière synchro : ' + new Date(Store.lastSync).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) + '.' : '')) : Store.supabaseReady() ? '📱 Progression gardée sur cet appareil. Connecte-toi avec ton e-mail pour la retrouver partout.' : '📱 Ta progression est enregistrée sur cet appareil.';
  Store.onChange(ev => {
    S = Store.state;
    const el = $('#sync');
    if (ev === 'sync') { if (el) el.innerHTML = syncText(); return; }
    // Pendant un exercice, on met juste à jour les compteurs en haut (pour ne pas couper l'exercice).
    if (activeScreen) renderTop(); else route();
  });

  G.App = { showWriteFeedback, toast };
  renderTop();
  route();

  /* Fonctions Claude (chargées après l'affichage) */
  AI.init().then(() => { if (AI.ready && view.querySelector('.aioff') && !(view.querySelector('textarea') || {}).value) route(); });
  Voice.init();
  if (!G.IN_CLAUDE && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  Store.initCloud().then(ok => { const el = $('#sync'); if (el) el.innerHTML = syncText(); });
})(window);
