/* =====================================================================
   Moteur d'exercices : génération des séries et affichage de chaque type.
   Types : qcm, trou, traduire, ordre, paires, ecoute, parler, ecrire
   ===================================================================== */
(function (G) {
  /* ---------- Petits outils ---------- */
  const U = {
    esc: s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    /* Convertit les balises de couleur des cours (<r> <y> <g> <p>) en surlignages */
    fmt: s => String(s || '').replace(/<(\/?)(r|y|g|p)>/g, (m, sl, t) => sl ? '</mark>' : '<mark class="' + t + '">'),
    strip: s => String(s || '').replace(/<[^>]+>/g, ''),
    shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    pick: (a, n) => U.shuffle(a).slice(0, n),
    norm: s => String(s || '').toLowerCase().replace(/[¿?¡!.,;:«»"()…]/g, ' ').replace(/\s+/g, ' ').trim(),
    noAcc: s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, ''),
    today: () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  };

  /* Compare une réponse tapée à la liste des réponses acceptées */
  function compare(input, answers, opts = {}) {
    const a = U.norm(input);
    if (!a) return { ok: false };
    const list = answers.flatMap(x => {
      const n = U.norm(x); const out = [n];
      if (opts.article) out.push(n.replace(/^(el|la|los|las|un|una) /, ''));
      return out;
    });
    if (list.includes(a)) return { ok: true };
    const b = U.noAcc(a);
    const hit = list.find(x => U.noAcc(x) === b);
    if (hit) return { ok: true, accent: hit };
    return { ok: false };
  }

  /* ---------- Génération de séries ---------- */
  const PRON = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'];
  const PRON_IMP = [null, '(tú)', '(usted)', '(nosotros)', '(vosotros)', '(ustedes)'];

  function conjExercises(conj, n) {
    const items = [];
    conj.verbs.forEach(inf => {
      const forms = G.Conj.conjugate(inf, conj.tense);
      if (!forms) return;
      forms.forEach((f, i) => {
        if (conj.tense === 'imperativo' && i === 0) return;
        items.push({ inf, i, f, forms });
      });
    });
    const chosen = [];
    const seen = new Set();
    for (const it of U.shuffle(items)) {
      if (chosen.length >= n) break;
      if (seen.has(it.inf) && chosen.length < conj.verbs.length) continue;
      seen.add(it.inf); chosen.push(it);
    }
    return chosen.map((it, k) => {
      const who = conj.tense === 'imperativo' ? PRON_IMP[it.i] : PRON[it.i];
      const v = G.Conj.find(it.inf);
      if (k % 3 === 2) {
        const wrong = U.shuffle([...new Set(it.forms.filter(x => x !== it.f))]).slice(0, 2);
        return { t: 'qcm', q: who + ' ___ (' + it.inf + ')', sub: G.Conj.TENSES[conj.tense], a: [it.f, ...wrong], c: 0, gen: true };
      }
      return { t: 'trou', q: who + ' ___ (' + it.inf + (v ? ' : ' + v.fr : '') + ')', sub: G.Conj.TENSES[conj.tense], a: [it.f], gen: true };
    });
  }

  const alts = s => s.split(' / ').map(x => x.replace(/\s*\(.*?\)\s*/g, ' ').trim());

  function vocabExercises(theme, n = 10) {
    const w = theme.words;
    const out = [];
    out.push({ t: 'paires', pairs: U.pick(w, 5) });
    U.pick(w, 3).forEach(x => {
      const wrong = U.pick(w.filter(y => y !== x), 2).map(y => y[1]);
      out.push({ t: 'qcm', q: 'Que veut dire « ' + x[0] + ' » ?', a: [x[1], ...wrong], c: 0, say: x[0] });
    });
    U.pick(w, 2).forEach(x => out.push({ t: 'ecoute', es: alts(x[0])[0], q: 'Écris ce que tu entends', a: [alts(x[0])[0]], article: true }));
    U.pick(w, 3).forEach(x => out.push({ t: 'traduire', fr: x[1], a: alts(x[0]), article: true, hint: 'Sans article accepté' }));
    U.pick(w, 1).forEach(x => out.push({ t: 'parler', es: alts(x[0])[0], fr: x[1] }));
    out.push({ t: 'paires', pairs: U.pick(w, 5) });
    return out.slice(0, n);
  }

  function lessonSession(lesson) {
    let list = (lesson.exercises || []).slice();
    if (lesson.conj) list = list.concat(conjExercises(lesson.conj, Math.max(4, 10 - list.length)));
    if (lesson.vocabTheme) list = vocabExercises(lesson.vocabTheme);
    // Les exercices générés se mélangent avec les autres, la production orale reste à la fin.
    const speak = list.filter(e => e.t === 'parler' || e.t === 'ecrire');
    const rest = list.filter(e => e.t !== 'parler' && e.t !== 'ecrire');
    return rest.concat(speak);
  }

  /* Remplace les exercices oraux quand on ne peut pas parler */
  function adapt(list, canSpeak) {
    return list.map(e => {
      if (e.t !== 'parler') return e;
      if (canSpeak) return e; // sans dictée intégrée : micro du clavier (iPhone)
      return { t: 'ordre', es: e.es.replace(/[¿?¡!.,]/g, ''), fr: e.fr, fromSpeak: true };
    });
  }

  /* ---------- Affichage des types ---------- */
  const R = {};

  function sayBtn(text) { return '<button class="say" type="button" data-say="' + U.esc(text) + '" aria-label="Écouter">🔊</button>'; }

  R.qcm = (el, ex, ctx) => {
    const order = U.shuffle(ex.a.map((t, i) => ({ t, i })));
    el.innerHTML = '<p class="ex-q">' + U.fmt(U.esc(ex.q)) + (ex.say ? ' ' + sayBtn(ex.say) : '') + '</p>' +
      (ex.sub ? '<p class="ex-sub">' + U.esc(ex.sub) + '</p>' : '<p class="ex-sub">Choisis la bonne réponse</p>') +
      '<div class="opts">' + order.map((o, k) => '<button class="opt" type="button" aria-pressed="false" data-i="' + o.i + '"><span class="mute small">' + (k + 1) + '</span>  ' + U.esc(o.t) + '</button>').join('') + '</div>';
    let sel = null;
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      el.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true'); sel = +b.dataset.i; ctx.ready(true);
    });
    ctx.keys = k => { const b = el.querySelectorAll('.opt')[k - 1]; if (b) b.click(); };
    return {
      check() {
        const ok = sel === ex.c;
        el.querySelectorAll('.opt').forEach(b => { if (+b.dataset.i === ex.c) b.classList.add('good'); else if (+b.dataset.i === sel) b.classList.add('bad'); });
        return { ok, expected: ex.a[ex.c] };
      }
    };
  };

  function typed(el, ex, ctx, head) {
    el.innerHTML = head + '<input class="f" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">' +
      '<div class="row small mute" style="margin-top:10px">Clavier : ' + ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'].map(c => '<button type="button" class="tile" style="min-height:38px;padding:0 10px" data-c="' + c + '">' + c + '</button>').join('') + '</div>';
    const inp = el.querySelector('#ans');
    inp.oninput = () => ctx.ready(inp.value.trim().length > 0);
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const p = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, p) + b.dataset.c + inp.value.slice(p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); ctx.ready(true);
    });
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ctx.enter(); } };
    setTimeout(() => inp.focus(), 50);
    return {
      check() {
        const r = compare(inp.value, ex.a, { article: ex.article });
        inp.disabled = true;
        return { ok: r.ok, expected: ex.a[0], note: r.accent ? 'Attention aux accents : ' + r.accent : '', input: inp.value, askAI: !r.ok && ex.t === 'traduire' };
      }
    };
  }

  R.trou = (el, ex, ctx) => typed(el, ex, ctx, '<p class="ex-q">' + U.esc(ex.q).replace('___', '<span style="border-bottom:3px solid var(--blue);padding:0 30px"></span>') + '</p><p class="ex-sub">' + U.esc(ex.sub || (ex.fr ? ex.fr : 'Complète la phrase')) + '</p>');
  R.traduire = (el, ex, ctx) => typed(el, ex, ctx, '<p class="ex-sub">Traduis en espagnol' + (ex.hint ? ' · ' + U.esc(ex.hint) : '') + '</p><p class="ex-q">« ' + U.esc(ex.fr) + ' »</p>');

  R.ecoute = (el, ex, ctx) => {
    const head = '<p class="ex-q">' + U.esc(ex.q || 'Écoute') + '</p><div class="speaker"><button type="button" data-play aria-label="Écouter">🔊</button><button type="button" class="slow" data-slow aria-label="Écouter lentement">🐢</button></div>';
    let api;
    if (ex.choices) {
      const order = U.shuffle(ex.choices.map((t, i) => ({ t, i })));
      el.innerHTML = head + '<div class="opts">' + order.map((o, k) => '<button class="opt" type="button" aria-pressed="false" data-i="' + o.i + '"><span class="mute small">' + (k + 1) + '</span>  ' + U.esc(o.t) + '</button>').join('') + '</div>';
      let sel = null;
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => { el.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); sel = +b.dataset.i; ctx.ready(true); });
      ctx.keys = k => { const b = el.querySelectorAll('.opt')[k - 1]; if (b) b.click(); };
      api = { check() { el.querySelectorAll('.opt').forEach(b => { if (+b.dataset.i === ex.c) b.classList.add('good'); else if (+b.dataset.i === sel) b.classList.add('bad'); }); return { ok: sel === ex.c, expected: ex.choices[ex.c], reveal: ex.es }; } };
    } else {
      api = typed(el, ex, ctx, head);
      const c0 = api.check; api.check = () => Object.assign(c0(), { reveal: ex.es });
    }
    el.querySelector('[data-play]').onclick = () => G.Voice.say(ex.es).catch(() => {});
    el.querySelector('[data-slow]').onclick = () => G.Voice.say(ex.es, { slow: true }).catch(() => {});
    setTimeout(() => G.Voice.say(ex.es).catch(() => {}), 350);
    return api;
  };

  R.ordre = (el, ex, ctx) => {
    const words = ex.es.split(/\s+/);
    const pool = U.shuffle(words.map((w, i) => ({ w, i })));
    el.innerHTML = '<p class="ex-sub">' + (ex.fromSpeak ? '🔇 Mode sans oral · Remets la phrase dans l\'ordre' : 'Remets les mots dans l\'ordre') + '</p><p class="ex-q">« ' + U.esc(ex.fr) + ' »</p>' +
      '<div class="tiles" id="ans" aria-label="Ta phrase"></div><div class="tiles pool">' + pool.map((p, k) => '<button type="button" class="tile" data-k="' + k + '">' + U.esc(p.w) + '</button>').join('') + '</div>';
    const ans = el.querySelector('#ans'); const chosen = [];
    const draw = () => {
      ans.innerHTML = chosen.map((k, j) => '<button type="button" class="tile" data-j="' + j + '">' + U.esc(pool[k].w) + '</button>').join('');
      ans.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { const k = chosen.splice(+b.dataset.j, 1)[0]; el.querySelector('.pool [data-k="' + k + '"]').classList.remove('used'); draw(); });
      ctx.ready(chosen.length === words.length);
    };
    el.querySelectorAll('.pool .tile').forEach(b => b.onclick = () => { if (b.classList.contains('used')) return; b.classList.add('used'); chosen.push(+b.dataset.k); draw(); });
    return {
      check() {
        const got = chosen.map(k => pool[k].w).join(' ');
        const ok = U.noAcc(U.norm(got)) === U.noAcc(U.norm(ex.es));
        return { ok, expected: ex.es, sayAfter: ex.es };
      }
    };
  };

  R.paires = (el, ex, ctx) => {
    const L = U.shuffle(ex.pairs.map((p, i) => ({ t: p[0], i })));
    const Rr = U.shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
    el.innerHTML = '<p class="ex-q">Associe les paires</p><p class="ex-sub">Touche un mot à gauche puis sa traduction à droite</p><div class="pairs">' +
      L.map((l, k) => '<button type="button" class="tile" data-s="L" data-i="' + l.i + '" style="grid-column:1;grid-row:' + (k + 1) + '">' + U.esc(l.t) + '</button>').join('') +
      Rr.map((r, k) => '<button type="button" class="tile" data-s="R" data-i="' + r.i + '" style="grid-column:2;grid-row:' + (k + 1) + '">' + U.esc(r.t) + '</button>').join('') + '</div>';
    let a = null, errors = 0, done = 0;
    el.querySelectorAll('.pairs .tile').forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      if (b.dataset.s === 'L') G.Voice.say(b.textContent).catch(() => {});
      if (!a || a.dataset.s === b.dataset.s) { if (a) a.setAttribute('aria-pressed', 'false'); a = b; b.setAttribute('aria-pressed', 'true'); return; }
      if (a.dataset.i === b.dataset.i) {
        [a, b].forEach(x => { x.classList.add('done'); x.setAttribute('aria-pressed', 'false'); }); done++;
        if (done === ex.pairs.length) ctx.complete({ ok: errors <= 1, expected: '', note: errors ? errors + ' erreur(s)' : 'Parfait !' });
      } else {
        errors++; const x = a, y = b; [x, y].forEach(t => t.classList.add('err')); setTimeout(() => [x, y].forEach(t => { t.classList.remove('err'); t.setAttribute('aria-pressed', 'false'); }), 400);
      }
      a = null;
    });
    ctx.noCheck = true;
    return { check() { return { ok: false }; } };
  };

  R.parler = (el, ex, ctx) => {
    const kbd = !G.Voice.canListen();
    el.innerHTML = '<p class="ex-sub">🎙️ Lis cette phrase à voix haute</p><p class="ex-q">' + U.esc(ex.es) + ' ' + sayBtn(ex.es) + '</p><p class="mute">' + U.esc(ex.fr || '') + '</p>' +
      (kbd ? '<p class="small mute">📱 Touche le champ ci-dessous, puis la touche 🎤 de ton clavier, et lis la phrase. Le clavier doit être en <b>Español</b> (touche 🌐).</p><textarea class="f" id="kb" style="min-height:70px" placeholder="Dicte ici avec le micro du clavier…" aria-label="Ta phrase dictée"></textarea>'
        : '<button type="button" class="mic" id="mic" aria-label="Parler">🎤</button><p class="small mute" style="text-align:center">Touche le micro, parle, puis touche-le de nouveau.</p>') +
      '<div class="heard" id="heard" aria-live="polite"></div>';
    const heard = el.querySelector('#heard');
    let text = '', live = '';
    const target = U.noAcc(U.norm(ex.es)).split(' ');
    const show = () => {
      const said = U.noAcc(U.norm(text + ' ' + live)).split(' ');
      heard.innerHTML = target.map(w => '<span class="' + (said.includes(w) ? 'w-ok' : 'w-ko') + '">' + U.esc(w) + '</span>').join(' ');
      return target.filter(w => said.includes(w)).length / target.length;
    };
    if (kbd) {
      const kb = el.querySelector('#kb');
      kb.oninput = () => { text = kb.value; show(); ctx.ready(kb.value.trim().length > 0); };
    } else {
      const mic = el.querySelector('#mic');
      mic.onclick = () => {
        if (G.Voice.listening()) { G.Voice.stopListening(); return; }
        G.Voice.listen({
          partial: t => { live = t; show(); },
          final: t => { text += t; live = ''; show(); },
          state: (s) => { mic.classList.toggle('on', s === 'listening' || s === 'starting'); if (s === 'idle') { show(); ctx.ready(text.trim().length > 0); } }
        }).catch(err => {
          mic.classList.remove('on');
          heard.textContent = err && err.code === 'not_granted' ? 'Micro refusé. Active-le dans les autorisations, ou passe en mode sans oral.' : 'Le micro n\'a pas démarré. Réessaie.';
        });
      };
    }
    ctx.skipLabel = 'Je ne peux pas parler';
    return {
      check() { const sc = show(); const k = el.querySelector('#kb'); if (k) k.disabled = true; return { ok: sc >= 0.7, expected: ex.es, note: Math.round(sc * 100) + ' % des mots reconnus' }; }
    };
  };

  R.ecrire = (el, ex, ctx) => {
    el.innerHTML = '<p class="ex-sub">✍️ Expression écrite</p><p class="ex-q">' + U.esc(ex.q) + '</p><textarea class="f" id="ans" placeholder="Écris en espagnol…" aria-label="Ton texte"></textarea><p class="small mute" id="cnt">0 mot</p><div id="fbk"></div>';
    const ta = el.querySelector('#ans');
    ta.oninput = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; el.querySelector('#cnt').textContent = n + ' mot' + (n > 1 ? 's' : '') + (ex.min ? ' (conseillé : ' + ex.min + '+)' : ''); ctx.ready(n >= 3); };
    return {
      async check() {
        ta.disabled = true;
        const fb = el.querySelector('#fbk');
        if (!G.AI.ready) { fb.innerHTML = '<div class="fb">L\'IA n\'est pas disponible pour corriger. Relis-toi : accords, accents, conjugaisons.</div>'; return { ok: true, note: 'Texte enregistré' }; }
        fb.innerHTML = '<div class="fb">⏳ Le prof corrige ton texte…</div>';
        try {
          const r = await G.AI.json('Tu es professeur d\'espagnol pour un étudiant français de BTS SIO (objectif B1). Consigne : "' + ex.q + '". Texte de l\'étudiant : """' + ta.value + '""". Corrige. JSON : {"niveau":"A1|A2|B1|B2|C1|C2","note":nombre sur 20,"corrige":"texte corrigé en espagnol","erreurs":[{"faute":"...","correction":"...","explication":"en français, courte"}],"bravo":"un point fort en français","conseil":"un conseil en français"}');
          G.App && G.App.showWriteFeedback(fb, r);
          G.Store.state.stats.writes++;
          return { ok: (r.note || 0) >= 10, note: 'Note : ' + (r.note ?? '?') + '/20 · niveau ' + (r.niveau || '?') };
        } catch (e) { fb.innerHTML = '<div class="fb">' + U.esc(G.AI.errorText(e)) + '</div>'; return { ok: true, note: '' }; }
      }
    };
  };

  G.U = U; G.EX = { R, lessonSession, vocabExercises, conjExercises, adapt, compare };
})(window);
