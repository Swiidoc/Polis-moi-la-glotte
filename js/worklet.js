/* Petit programme audio qui tourne à part (AudioWorklet) : réduit le micro à 16 kHz, en entiers 16 bits.
   Fichier séparé pour que la politique de sécurité (CSP) n'autorise que les scripts de ce site. */
class Cap extends AudioWorkletProcessor{
constructor(){super();this.ratio=sampleRate/16000;this.t=0;this.out=[];}
process(inputs){const x=inputs[0]&&inputs[0][0];if(!x)return true;let peak=0;
  for(let i=0;i<x.length;i++){const v=x[i];if(Math.abs(v)>peak)peak=Math.abs(v);this.t+=1;
    if(this.t>=this.ratio){this.t-=this.ratio;const s=Math.max(-1,Math.min(1,v));this.out.push(s<0?s*32768:s*32767);}}
  if(this.out.length>=1600){const a=new Int16Array(this.out);this.out=[];this.port.postMessage({pcm:a.buffer,peak},[a.buffer]);}
  return true;}}
registerProcessor('cap',Cap);
