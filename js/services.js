/* =====================================================================
   Services : sauvegarde, IA, voix.
   L'appli marche à deux endroits :
   - dans Claude (artefact) : IA, voix et sauvegarde fournies par Claude ;
   - en ligne (GitHub Pages) : IA Gemini avec la clé de l'utilisateur,
     voix du navigateur, sauvegarde Supabase.
   Chaque service se rabat sur une solution plus simple s'il manque quelque chose.
   ===================================================================== */
(function (G) {
  const cl = () => (G.claude && typeof G.claude.use === 'function') ? G.claude : null;
  const use = async (name) => { try { return cl() ? await cl().use(name) : null; } catch (e) { return null; } };
  const CFG = G.VAMOS_CONFIG || {};
  const IN_CLAUDE = !!cl() || /claude|frame\./.test(location.hostname);

  /* ---------------- Clés stockées sur l'appareil ---------------- */
  const Keys = {
    get(n) { try { return localStorage.getItem('vamos-key-' + n) || ''; } catch (e) { return ''; } },
    set(n, v) { try { v ? localStorage.setItem('vamos-key-' + n, v) : localStorage.removeItem('vamos-key-' + n); } catch (e) {} }
  };

  /* ---------------- Gemini (API gratuite de Google) ---------------- */
  const GEM = 'https://generativelanguage.googleapis.com/v1beta';
  const verOf = n => { const m = n.match(/gemini-(\d+(?:\.\d+)?)/); return m ? parseFloat(m[1]) : 0; };
  const rank = list => list.sort((a, b) => (/preview|exp/.test(a) - /preview|exp/.test(b)) || verOf(b) - verOf(a));
  async function httpErr(r) {
    let msg = ''; try { msg = (await r.json()).error.message; } catch (e) {}
    const code = r.status === 429 ? 'rate_limited' : (r.status === 400 && /key/i.test(msg)) || r.status === 401 || r.status === 403 ? 'bad_key' : 'error';
    return { code, status: r.status, message: msg };
  }
  const Gemini = {
    flash: null, lite: null, live: null, lastError: null,
    key() { return Keys.get('gemini'); },
    async init() {
      if (!this.key()) { this.lastError = { code: 'nokey' }; return false; }
      try {
        const r = await fetch(GEM + '/models?pageSize=1000', { headers: { 'x-goog-api-key': this.key() } });
        if (!r.ok) throw await httpErr(r);
        const ms = (await r.json()).models || [];
        const names = m => m.name.replace('models/', '');
        const gen = ms.filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(names)
          .filter(n => /^gemini-/.test(n) && !/image|tts|audio|live|embed|vision|thinking|learnlm|robotics|computer|search|latest/.test(n));
        this.lite = rank(gen.filter(n => /flash-lite/.test(n)))[0] || null;
        this.flash = rank(gen.filter(n => /flash/.test(n) && !/lite/.test(n)))[0] || this.lite;
        this.lite = this.lite || this.flash;
        const live = ms.filter(m => (m.supportedGenerationMethods || []).includes('bidiGenerateContent')).map(names);
        this.live = rank(live.filter(n => /live/.test(n) && !/thinking/.test(n)))[0] || rank(live)[0] || null;
        if (!this.lite) throw { code: 'error', message: 'Aucun modèle Gemini disponible pour cette clé.' };
        this.lastError = null;
        return true;
      } catch (e) { this.lastError = e && e.code ? e : { code: 'network', message: String(e) }; return false; }
    },
    toContents(messages) { return messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })); },
    async call(model, body, onText) {
      const stream = !!onText;
      const url = GEM + '/models/' + model + (stream ? ':streamGenerateContent?alt=sse' : ':generateContent');
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': this.key() }, body: JSON.stringify(body) });
      if (!r.ok) throw await httpErr(r);
      const textOf = j => ((j.candidates || [])[0]?.content?.parts || []).map(p => p.text || '').join('');
      if (!stream) return textOf(await r.json());
      const reader = r.body.getReader(); const dec = new TextDecoder(); let buf = '', out = '';
      for (;;) {
        const { value, done } = await reader.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
          if (line.startsWith('data:')) { try { const d = textOf(JSON.parse(line.slice(5))); if (d) { out += d; onText({ text: out, delta: d }); } } catch (e) {} }
        }
      }
      return out;
    },
    /* Essaie le modèle conseillé, puis l'autre si le quota est atteint */
    async run(body, opts = {}) {
      const order = opts.tier === 'complex' ? [this.flash, this.lite] : [this.lite, this.flash];
      let last;
      for (const m of [...new Set(order.filter(Boolean))]) {
        try { return await this.call(m, body, opts.onText); } catch (e) { last = e; if (e.code !== 'rate_limited' && e.status !== 404 && e.status !== 503) throw e; }
      }
      throw last;
    },
    chat(system, messages, opts = {}) {
      const body = { contents: this.toContents(messages) };
      if (system) body.systemInstruction = { parts: [{ text: system }] };
      return this.run(body, opts);
    },
    json(prompt, opts = {}) {
      return this.run({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } }, { tier: opts.tier === 'quick' ? 'default' : 'complex' });
    },
    async transcribe(blob) {
      const b64 = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = rej; fr.readAsDataURL(blob); });
      return (await this.run({ contents: [{ role: 'user', parts: [{ inlineData: { mimeType: (blob.type || 'audio/webm').split(';')[0], data: b64 } }, { text: 'Transcris exactement ce que dit la personne (en espagnol, ou en français si elle parle français). Réponds uniquement par la transcription, sans guillemets ni commentaire. Si on n\'entend rien, réponds par une chaîne vide.' }] }] })).trim();
    }
  };

  /* ---------------- Sauvegarde ---------------- */
  const LS = 'vamos-progress-v1';
  const Store = {
    state: null, docRef: null, sb: null, uid: null, email: null, synced: 'local', listeners: [], timer: null, writing: false, pending: false,
    defaults() {
      return { v: 1, updated: 0, level: null, testDone: false, testScores: null, xp: 0, streak: 0, lastDay: null,
        days: {}, goal: 10, lessons: {}, srs: {}, badges: {}, canSpeak: true, stats: { ex: 0, ok: 0, convs: 0, sims: 0, writes: 0 }, history: [] };
    },
    /* Sécurité : nettoie une progression venue de l'extérieur (sauvegarde collée, synchro en ligne,
       stockage local modifié). Chaque champ reprend son type attendu : un texte piégé (du code HTML
       caché dans « level », par exemple) ne peut donc jamais être affiché comme du code dans l'appli. */
    sanitize(raw) {
      const d = this.defaults(), o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
      const num = (v, def, max) => { v = Number(v); return Number.isFinite(v) ? Math.min(Math.max(0, v), max) : def; };
      const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
      const day = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
      // Garde-fous : clés piégées (« __proto__ »…) ignorées, nombre d'entrées et longueur des textes limités
      // (une sauvegarde géante pourrait sinon saturer le stockage du téléphone).
      const BAD = new Set(['__proto__', 'constructor', 'prototype']);
      const each = (v, max, fn) => Object.entries(obj(v)).filter(([k]) => !BAD.has(k) && k.length <= 200).slice(0, max).forEach(([k, x]) => fn(k, x));
      const out = Object.assign({}, d);
      out.v = 1;
      out.updated = num(o.updated, 0, 1e15);
      out.level = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(o.level) ? o.level : null;
      out.testDone = o.testDone === true;
      out.testScores = null; if (o.testScores && typeof o.testScores === 'object') { out.testScores = {}; each(o.testScores, 20, (k, v) => { out.testScores[k] = num(v, 0, 1e6); }); }
      out.xp = Math.round(num(o.xp, 0, 1e9));
      out.streak = Math.round(num(o.streak, 0, 1e5));
      out.lastDay = day(o.lastDay);
      out.goal = [5, 10, 15, 20, 30].includes(+o.goal) ? +o.goal : d.goal;
      out.canSpeak = o.canSpeak !== false;
      out.days = {}; each(o.days, 4000, (k, v) => { if (day(k)) out.days[k] = Math.round(num(v, 0, 1e6)); });
      out.lessons = {}; each(o.lessons, 3000, (k, v) => { v = obj(v); out.lessons[String(k)] = { stars: Math.round(num(v.stars, 0, 3)), date: day(v.date) }; });
      out.badges = {}; each(o.badges, 200, (k, v) => { out.badges[String(k)] = day(v) || true; });
      out.srs = {}; each(o.srs, 6000, (k, v) => { v = obj(v); out.srs[String(k)] = { box: Math.round(num(v.box, 1, 6)) || 1, due: day(v.due) || '1970-01-01', fr: String(v.fr == null ? '' : v.fr).slice(0, 300) }; });
      out.stats = {}; Object.keys(d.stats).forEach(k => { out.stats[k] = Math.round(num(obj(o.stats)[k], 0, 1e9)); });
      out.history = Array.isArray(o.history) ? o.history.filter(x => typeof x === 'string' && x.length <= 100).slice(-200) : [];
      return out;
    },
    load() {
      let s = null;
      try { s = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
      this.state = this.sanitize(s);
      return this.state;
    },
    onChange(fn) { this.listeners.push(fn); },
    save() {
      this.state.updated = Date.now();
      try { localStorage.setItem(LS, JSON.stringify(this.state)); } catch (e) {}
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.push(), 2500);
    },
    async push() {
      if (!this.docRef && !(this.sb && this.uid)) return;
      if (this.writing) { this.pending = true; return; }
      this.writing = true;
      try {
        const data = JSON.parse(JSON.stringify(this.state));
        if (this.docRef) await this.docRef.set(data);
        else { const { error } = await this.sb.from('progress').upsert({ user_id: this.uid, data, updated_at: new Date().toISOString() }); if (error) throw error; }
        this.synced = 'cloud';
      } catch (e) { this.synced = 'error'; }
      this.writing = false;
      if (this.pending) { this.pending = false; this.push(); }
    },
    merge(remote) {
      if (remote && (remote.updated || 0) > (this.state.updated || 0)) {
        this.state = this.sanitize(JSON.parse(JSON.stringify(remote)));
        try { localStorage.setItem(LS, JSON.stringify(this.state)); } catch (e) {}
        this.listeners.forEach(f => f('remote'));
      } else if ((this.state.updated || 0) > ((remote && remote.updated) || 0)) { this.push(); }
    },
    supabaseReady() { return !IN_CLAUDE && !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && G.supabase); },
    async initCloud() {
      if (IN_CLAUDE) return this.initClaude();
      if (!this.supabaseReady()) return false;
      try {
        if (!this.sb) {
          this.sb = G.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce' } });
          this.sb.auth.onAuthStateChange((ev, session) => {
            const id = session && session.user ? session.user.id : null;
            setTimeout(() => {
              if (id && id !== this.uid) { this.uid = id; this.email = session.user.email; this.pull(); }
              if (!id) { this.uid = null; this.email = null; this.synced = 'local'; }
              this.listeners.forEach(f => f('auth'));
            }, 0);
          });
        }
        const { data } = await this.sb.auth.getSession();
        if (data && data.session) { this.uid = data.session.user.id; this.email = data.session.user.email; await this.pull(); return true; }
        return false;
      } catch (e) { this.synced = 'error'; return false; }
    },
    async pull() {
      try {
        const { data, error } = await this.sb.from('progress').select('data').eq('user_id', this.uid).maybeSingle();
        if (error) throw error;
        this.synced = 'cloud';
        if (data && data.data) this.merge(data.data); else if (this.state.updated) this.push();
      } catch (e) { this.synced = 'error'; }
    },
    async signIn(email) {
      const { error } = await this.sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
      if (error) throw error;
    },
    async signOut() { if (this.sb) await this.sb.auth.signOut(); this.uid = null; this.synced = 'local'; },
    async initClaude() {
      const db = await use('db'); const user = await use('user');
      if (!db || !user) return false;
      try {
        const id = await user.id();
        if (!id) return false;
        this.docRef = db.doc('data/users/' + id + '/progress');
        const snap = await Promise.race([this.docRef.get(), new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 10000))]);
        if (snap && snap.exists) this.merge(snap.data());
        else if (snap && !(snap.metadata && snap.metadata.fromCache) && this.state.updated) this.push();
        this.synced = 'cloud';
        return true;
      } catch (e) { this.synced = 'error'; return false; }
    }
  };

  /* ---------------- IA : Claude ou Gemini ---------------- */
  const AI = {
    fn: null, provider: null, ready: false, checked: false,
    async init() {
      this.fn = await use('sample');
      if (this.fn) { this.provider = 'claude'; this.ready = true; }
      else if (!IN_CLAUDE && await Gemini.init()) { this.provider = 'gemini'; this.ready = true; }
      else { this.provider = null; this.ready = false; }
      this.checked = true;
      return this.ready;
    },
    async chat(system, messages, opts = {}) {
      if (this.provider === 'gemini') return Gemini.chat(system, messages, opts);
      if (!this.fn) throw { code: 'unavailable' };
      const msgs = messages.map(m => ({ role: m.role, content: m.content }));
      msgs[0] = { role: msgs[0].role, content: system + '\n\n---\n\n' + msgs[0].content };
      const r = await this.fn(msgs, { cache: false, onText: opts.onText, signal: opts.signal, modelTier: opts.tier || 'default' });
      return (r && r.text) || '';
    },
    async ask(prompt, opts = {}) {
      if (this.provider === 'gemini') return Gemini.chat('', [{ role: 'user', content: prompt }], opts);
      if (!this.fn) throw { code: 'unavailable' };
      const r = await this.fn(prompt, { cache: false, onText: opts.onText, modelTier: opts.tier || 'default' });
      return (r && r.text) || '';
    },
    async json(prompt, opts = {}) {
      const t = this.provider === 'gemini' ? await Gemini.json(prompt, opts)
        : await this.ask(prompt + '\n\nRéponds UNIQUEMENT avec un objet JSON valide, sans texte autour, sans balises de code.', opts);
      const m = String(t).match(/\{[\s\S]*\}/);
      if (!m) throw { code: 'parse' };
      return JSON.parse(m[0]);
    },
    errorText(e) {
      const c = e && e.code;
      if (c === 'not_granted') return 'Tu as refusé l\'accès de l\'appli à Claude. Tu peux le réactiver dans le menu « Autorisations » de la page.';
      if (c === 'rate_limited') return 'Quota gratuit atteint pour le moment. Attends une minute (ou demain si c\'est le quota du jour) puis réessaie.';
      if (c === 'bad_key') return 'Ta clé Gemini semble invalide. Vérifie-la dans Profil › Clé Gemini.';
      if (c === 'unavailable' || c === 'nokey') return IN_CLAUDE ? 'L\'IA n\'est pas disponible ici. Ouvre l\'appli depuis claude.ai en étant connecté.' : 'Ajoute ta clé Gemini gratuite dans Profil pour activer l\'IA.';
      return 'L\'IA n\'a pas pu répondre. Vérifie ta connexion et réessaie.';
    }
  };

  /* ---------------- Voix ---------------- */
  const VOICES = ['buttery', 'airy', 'glassy', 'rounded'];
  const SR = G.SpeechRecognition || G.webkitSpeechRecognition || null;
  const Voice = {
    tts: null, dict: null, browserVoices: [], srBroken: false, mode: null, rec: null, recorder: null, active: false,
    async init() {
      this.tts = await use('tts');
      this.dict = await use('dictation');
      this.pickBrowserVoice();
      if ('speechSynthesis' in G) speechSynthesis.onvoiceschanged = () => this.pickBrowserVoice();
    },
    pickBrowserVoice() {
      try {
        const good = v => /google|premium|enhanced|natural|monica|jorge|paulina/i.test(v.name);
        const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('es'));
        vs.sort((a, b) => (b.lang.includes('ES') - a.lang.includes('ES')) || (good(b) - good(a)));
        this.browserVoices = vs;
      } catch (e) {}
    },
    canSpeak() { return !!this.tts || ('speechSynthesis' in G); },
    async say(text, opts = {}) {
      const rate = opts.slow ? 0.75 : 1;
      const lines = Array.isArray(text) ? text : [{ text }];
      const whoList = [...new Set(lines.map(l => l.who || ''))];
      if (this.tts) {
        try {
          await this.tts.speak(lines.map(l => ({ text: l.text, voice: opts.voice || VOICES[Math.max(0, whoList.indexOf(l.who || '')) % VOICES.length], language: 'es', rate })));
          return;
        } catch (e) {
          const c = e && e.code;
          if (c === 'not_granted') this.tts = null;
          else if (c === 'busy' || c === 'rate_limited') throw e;
          else if (/stop|replac|interrupt|cancel/.test(String(c || ''))) return;
        }
      }
      return this.browserSay(lines, rate, whoList);
    },
    browserSay(lines, rate, whoList) {
      if (!('speechSynthesis' in G)) return Promise.resolve();
      speechSynthesis.cancel();
      const vs = this.browserVoices;
      return new Promise(res => {
        let i = 0;
        const next = () => {
          if (i >= lines.length) return res();
          const l = lines[i++];
          const u = new SpeechSynthesisUtterance(l.text);
          const k = Math.max(0, whoList.indexOf(l.who || ''));
          u.lang = 'es-ES'; if (vs.length) u.voice = vs[k % vs.length];
          u.rate = rate * 0.95; u.pitch = vs.length > 1 ? 1 : 1 + ((k % 3) - 1) * 0.15;
          u.onend = next; u.onerror = next;
          speechSynthesis.speak(u);
        };
        next();
      });
    },
    stop() { try { this.tts && this.tts.stop(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} },

    /* Écoute : dictée Claude, sinon reconnaissance du navigateur, sinon enregistrement + transcription Gemini */
    recordOK() { return AI.provider === 'gemini' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && G.MediaRecorder); },
    canListen() { return !!this.dict || (!!SR && !this.srBroken) || this.recordOK(); },
    listen(h) {
      if (this.dict) return this.listenClaude(h);
      if (SR && !this.srBroken) return this.listenBrowser(h);
      if (this.recordOK()) return this.listenRecord(h);
      return Promise.reject({ code: 'unavailable' });
    },
    listenClaude(h) {
      const d = this.dict, offs = [];
      if (h.partial) offs.push(d.onPartial(e => h.partial(e.text)));
      if (h.final) offs.push(d.onFinal(e => h.final(e.text)));
      offs.push(d.onState(e => { h.state && h.state(e.state, e.reason); if (e.state === 'idle') offs.forEach(f => { try { f(); } catch (x) {} }); }));
      this.mode = 'claude';
      return d.start({ language: 'es' }).catch(err => { offs.forEach(f => { try { f(); } catch (x) {} }); throw err; });
    },
    listenBrowser(h) {
      return new Promise((resolve, reject) => {
        const r = new SR(); this.rec = r; this.mode = 'browser'; this.active = true;
        r.lang = 'es-ES'; r.interimResults = true; r.continuous = true;
        let started = false, sent = 0;
        h.state && h.state('starting');
        r.onstart = () => { started = true; h.state && h.state('listening'); resolve(); };
        r.onresult = e => {
          let interim = '';
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const t = e.results[i][0].transcript;
            if (e.results[i].isFinal) { if (i >= sent) { h.final && h.final((sent ? ' ' : '') + t.trim()); sent = i + 1; } }
            else interim += t;
          }
          h.partial && h.partial(interim);
        };
        r.onerror = e => {
          if (e.error === 'not-allowed') { if (!started) reject({ code: 'not_granted' }); }
          else if (e.error === 'service-not-allowed' || e.error === 'audio-capture') { this.srBroken = true; if (!started) reject({ code: 'unavailable' }); }
        };
        r.onend = () => { this.active = false; h.partial && h.partial(''); h.state && h.state('idle', 'stopped'); if (!started) reject({ code: 'upstream_error' }); };
        try { r.start(); } catch (e) { this.active = false; reject({ code: 'upstream_error' }); }
      });
    },
    async listenRecord(h) {
      h.state && h.state('starting');
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (e) { h.state && h.state('idle', 'not_granted'); throw { code: 'not_granted' }; }
      const type = ['audio/webm', 'audio/mp4', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
      const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined); const chunks = [];
      this.recorder = rec; this.mode = 'record'; this.active = true;
      rec.ondataavailable = e => e.data.size && chunks.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        h.state && h.state('finishing'); h.partial && h.partial('⏳ transcription…');
        try { const t = await Gemini.transcribe(new Blob(chunks, { type: rec.mimeType || type || 'audio/webm' })); h.partial && h.partial(''); if (t) h.final && h.final(t); }
        catch (e) { h.partial && h.partial(''); }
        this.active = false; h.state && h.state('idle', 'stopped');
      };
      rec.start(); h.state && h.state('listening');
    },
    stopListening() {
      try {
        if (this.mode === 'claude' && this.dict) return this.dict.stop();
        if (this.mode === 'browser' && this.rec) this.rec.stop();
        if (this.mode === 'record' && this.recorder && this.recorder.state !== 'inactive') this.recorder.stop();
      } catch (e) {}
      return Promise.resolve();
    },
    listening() { try { return this.mode === 'claude' && this.dict ? this.dict.active() : this.active; } catch (e) { return false; } }
  };

  G.Store = Store; G.AI = AI; G.Voice = Voice; G.Gemini = Gemini; G.Keys = Keys; G.IN_CLAUDE = IN_CLAUDE;
})(window);
