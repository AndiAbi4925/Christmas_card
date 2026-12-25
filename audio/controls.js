(() => {
  const button=document.querySelector('#sound');
  if(!window.AudioContext && !window.webkitAudioContext) {
    button.hidden=true;
    return;
  }
  const music=soundtrack();
  let player;
  let enabled=true;
  let opened=false;
  function unlock() {
    if(!enabled || document.hidden) return false;
    try {
      player ??= makePlayer();
      player.resume();
      return true;
    } catch {
      button.hidden=true;
      return false;
    }
  }
  function silence() {
    music.cancel();
    player?.stop();
  }
  button.addEventListener('click',()=>{
    enabled=!enabled;
    button.setAttribute('aria-pressed',String(enabled));
    button.setAttribute('aria-label',enabled?'Mute sound':'Turn on sound');
    if(!enabled) silence();
    else if(unlock()) {
      player.play(cues.seal);
      if(opened) music.begin(player,.12);
    }
  });
  document.addEventListener('unseal',()=>{
    opened=true;
    if(!unlock()) return;
    player.play(cues.seal);
    if(!paused) {
      player.play(cues.fold,.19);
      player.play(cues.slide,.68);
    }
    music.begin(player,paused ? .12 : 1.02);
  });
  document.addEventListener('lighttree',()=>{
    if(unlock()) player.play(cues.sparkle);
  });
  document.addEventListener('cardclose',()=>{
    opened=false;
    silence();
    if(unlock()) player.play(cues.rewind);
  });
  document.addEventListener('motionchange',()=>{
    if(paused) player?.stop(true);
  });
  function foreground() {
    if(document.hidden) silence();
    else if(opened && enabled && player) {
      silence();
      player.resume();
      music.begin(player,0);
    }
  }
  document.addEventListener('visibilitychange',foreground);
  window.addEventListener('pagehide',silence);
})();
