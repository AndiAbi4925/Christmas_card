// A small mono sampler. The same wave tables drive the effects and the score.
const chip = (() => {
  const rate = 24000;
  function wave(harmonics) {
    return Float32Array.from({length:1024}, (_,i) =>
      harmonics.reduce((v,a,j) => v+a*Math.sin(i*(j+1)*Math.PI/512), 0));
  }
  const voices = {
    chime: wave([.76,.12,.07,0,.05]),
    reed: wave([.78,0,.16,0,.06]),
    bass: wave([.86,0,-.1,0,.04]),
    key: wave([.82,.14,.04]),
    pulse: wave([.63,0,.22,0,.1,0,.05])
  };
  function buffer(seconds) { return new Float32Array(Math.round(rate*seconds)); }
  function tone(out, voice, at, hz, length, gain, options={}) {
    const {end=hz, attack=.01, decay=2.8, release=.09}=options;
    const wave=voices[voice];
    const first=Math.round(at*rate);
    const count=Math.min(Math.round(rate*length),out.length-first);
    const fall=Math.exp(-decay/(rate*length));
    let amp=gain, phase=0;
    const step=1024*hz/rate, bend=1024*(end-hz)/rate;
    for(let i=0;i<count;i++) {
      const env=Math.min(1,i/(attack*rate),(count-1-i)/(release*rate));
      out[first+i]+=wave[phase & 1023]*amp*env;
      phase+=step+bend*i/count;
      amp*=fall;
    }
  }
  function rustle(out, at, length, gain, hold) {
    let seed=3721, sample=0, low=0;
    const first=Math.round(at*rate), count=Math.round(rate*length);
    for(let i=0;i<count && first+i<out.length;i++) {
      if(i%hold===0) {
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        sample=seed/2147483648-1;
      }
      low+=(sample-low)*.34;
      out[first+i]+=(sample-low)*gain*Math.sin(Math.PI*i/count);
    }
  }
  return {rate,buffer,tone,rustle};
})();
