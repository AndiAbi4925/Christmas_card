// One shared audio graph, created by a user gesture (also on mobile Safari).
function makePlayer() {
  const Engine=window.AudioContext || window.webkitAudioContext;
  if(!Engine) return null;
  const context=new Engine();
  const output=context.createGain();
  output.gain.value=.8;
  output.connect(context.destination);
  const sounds=new Map();
  const active=new Set();

  function load(samples) {
    if(!sounds.has(samples)) {
      const clip=context.createBuffer(1,samples.length,chip.rate);
      clip.getChannelData(0).set(samples);
      sounds.set(samples,clip);
    }
    return sounds.get(samples);
  }
  function play(samples,delay=0,loop=false) {
    const source=context.createBufferSource();
    source.buffer=load(samples);
    source.loop=loop;
    const level=context.createGain();
    const start=context.currentTime+delay;
    if(loop) {
      level.gain.setValueAtTime(0,start);
      level.gain.linearRampToValueAtTime(.6,start+.9);
    }
    source.connect(level);
    level.connect(output);
    const entry={source,level,loop};
    active.add(entry);
    source.onended=()=>{
      source.disconnect();
      level.disconnect();
      active.delete(entry);
    };
    source.start(start);
  }
  function stop(onlyEffects=false) {
    const now=context.currentTime;
    for(const entry of active) {
      if(onlyEffects && entry.loop) continue;
      const {source,level}=entry;
      const gain=level.gain;
      const volume=gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(volume,now);
      gain.linearRampToValueAtTime(0,now+.045);
      source.stop(now+.05);
      active.delete(entry);
    }
  }
  function resume() {
    if(context.state!=='running') context.resume().catch(()=>{});
  }
  return {play,stop,resume};
}
