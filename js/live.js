/* =====================================================================
   Appel vocal en direct avec Gemini Live (version hébergée uniquement).
   Le micro est envoyé en PCM 16 kHz par WebSocket ; la réponse arrive
   en PCM 24 kHz et est jouée au fur et à mesure, avec les transcriptions.
   ===================================================================== */
(function (G) {
  const WS = 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';

  // Petit programme audio qui tourne à part : réduit le micro à 16 kHz, en entiers 16 bits.
  const WORKLET = `class Cap extends AudioWorkletProcessor{
    constructor(){super();this.ratio=sampleRate/16000;this.t=0;this.out=[];}
    process(inputs){const x=inputs[0]&&inputs[0][0];if(!x)return true;let peak=0;
      for(let i=0;i<x.length;i++){const v=x[i];if(Math.abs(v)>peak)peak=Math.abs(v);this.t+=1;
        if(this.t>=this.ratio){this.t-=this.ratio;const s=Math.max(-1,Math.min(1,v));this.out.push(s<0?s*32768:s*32767);}}
      if(this.out.length>=1600){const a=new Int16Array(this.out);this.out=[];this.port.postMessage({pcm:a.buffer,peak},[a.buffer]);}
      return true;}}
    registerProcessor('cap',Cap);`;

  function b64(buf) {
    const u = new Uint8Array(buf); let s = '';
    for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function unb64(str) { const s = atob(str); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; }

  const Live = {
    available() {
      return !G.IN_CLAUDE && G.AI.provider === 'gemini' && !!G.Gemini.key() && 'AudioWorkletNode' in G && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && 'WebSocket' in G;
    },
    /* h : { onState(s, info), onUser(text, final), onAI(text, final), onLevel(v) } */
    start(opts, h) {
      const s = { ws: null, ctx: null, stream: null, node: null, sources: [], next: 0, muted: false, ready: false, closed: false, userTxt: '', aiTxt: '', speaking: false };
      // L'audio doit être créé pendant le clic (obligatoire sur iPhone)
      const AC = G.AudioContext || G.webkitAudioContext;
      s.ctx = new AC();
      s.ctx.resume && s.ctx.resume();
      const fail = (code, msg) => { if (s.closed) return; stop(); h.onState && h.onState('error', { code, msg }); };
      const stop = () => {
        if (s.closed) return; s.closed = true;
        try { s.ws && s.ws.close(); } catch (e) {}
        try { s.stream && s.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
        try { s.sources.forEach(x => x.stop()); } catch (e) {}
        try { s.ctx.close(); } catch (e) {}
      };
      const aiPlaying = () => s.ctx && s.next > s.ctx.currentTime + 0.05;
      const play = (buf) => {
        const i16 = new Int16Array(buf); if (!i16.length) return;
        const b = s.ctx.createBuffer(1, i16.length, 24000); const ch = b.getChannelData(0);
        for (let i = 0; i < i16.length; i++) ch[i] = i16[i] / 32768;
        const src = s.ctx.createBufferSource(); src.buffer = b; src.connect(s.ctx.destination);
        s.next = Math.max(s.next, s.ctx.currentTime + 0.03); src.start(s.next); s.next += b.duration;
        s.sources.push(src); src.onended = () => { s.sources = s.sources.filter(x => x !== src); if (!aiPlaying() && s.speaking) { s.speaking = false; h.onState && h.onState('listening'); } };
        if (!s.speaking) { s.speaking = true; h.onState && h.onState('speaking'); }
      };
      const flushUser = () => { if (s.userTxt.trim()) { h.onUser && h.onUser(s.userTxt.trim(), true); } s.userTxt = ''; };
      (async () => {
        try {
          h.onState && h.onState('connecting');
          s.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
        } catch (e) { return fail('not_granted', 'Micro refusé'); }
        // Vie privée : si on a raccroché pendant que le navigateur demandait le micro, on le rend aussitôt.
        if (s.closed) { s.stream.getTracks().forEach(t => t.stop()); return; }
        try {
          const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }));
          try { await s.ctx.audioWorklet.addModule(url); } finally { URL.revokeObjectURL(url); }
          const src = s.ctx.createMediaStreamSource(s.stream);
          s.node = new AudioWorkletNode(s.ctx, 'cap');
          const mute = s.ctx.createGain(); mute.gain.value = 0;
          src.connect(s.node); s.node.connect(mute); mute.connect(s.ctx.destination);
        } catch (e) { return fail('audio', 'Audio indisponible'); }
        if (s.closed) return;
        const model = G.Gemini.live || 'gemini-3.8-live';
        s.ws = new WebSocket(WS + '?key=' + encodeURIComponent(G.Gemini.key()));
        s.ws.onopen = () => {
          s.ws.send(JSON.stringify({ setup: {
            model: 'models/' + model,
            generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: opts.voice || 'Kore' } } } },
            systemInstruction: { parts: [{ text: opts.system }] },
            inputAudioTranscription: {}, outputAudioTranscription: {}
          } }));
        };
        s.ws.onmessage = async ev => {
          let m; try { m = JSON.parse(typeof ev.data === 'string' ? ev.data : await ev.data.text()); } catch (e) { return; }
          if (m.setupComplete) {
            s.ready = true; h.onState && h.onState('listening');
            s.node.port.onmessage = e => {
              h.onLevel && h.onLevel(e.data.peak);
              // Pendant que l'IA parle, on n'envoie pas le micro : évite qu'elle s'entende elle-même sur haut-parleur.
              if (!s.ready || s.muted || s.ws.readyState !== 1 || (opts.halfDuplex !== false && aiPlaying())) return;
              s.ws.send(JSON.stringify({ realtimeInput: { audio: { data: b64(e.data.pcm), mimeType: 'audio/pcm;rate=16000' } } }));
            };
            if (opts.kickoff) s.ws.send(JSON.stringify({ realtimeInput: { text: opts.kickoff } }));
            return;
          }
          const sc = m.serverContent; if (!sc) return;
          if (sc.inputTranscription && sc.inputTranscription.text) { s.userTxt += sc.inputTranscription.text; h.onUser && h.onUser(s.userTxt, false); }
          if (sc.modelTurn && sc.modelTurn.parts) {
            flushUser();
            sc.modelTurn.parts.forEach(p => { if (p.inlineData && p.inlineData.data) play(unb64(p.inlineData.data)); });
          }
          if (sc.outputTranscription && sc.outputTranscription.text) { flushUser(); s.aiTxt += sc.outputTranscription.text; h.onAI && h.onAI(s.aiTxt, false); }
          if (sc.interrupted) { s.sources.forEach(x => { try { x.stop(); } catch (e) {} }); s.sources = []; s.next = 0; }
          if (sc.turnComplete) { if (s.aiTxt.trim()) h.onAI && h.onAI(s.aiTxt.trim(), true); s.aiTxt = ''; }
        };
        s.ws.onerror = () => {};
        s.ws.onclose = ev => {
          if (s.closed) return;
          const r = (ev.reason || '').toLowerCase();
          fail(/key|auth|permission/.test(r) ? 'bad_key' : /quota|exhaust|rate/.test(r) ? 'rate_limited' : 'closed', ev.reason || ('Connexion fermée (' + ev.code + ')'));
        };
      })();
      return {
        stop() { flushUser(); stop(); },
        setMuted(v) { s.muted = v; },
        sendText(t) { if (s.ws && s.ws.readyState === 1) s.ws.send(JSON.stringify({ realtimeInput: { text: t } })); }
      };
    }
  };
  G.Live = Live;
})(window);
