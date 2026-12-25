// Only start once both the score and the tap have arrived.
function soundtrack() {
  let samples, requestedStart, player;
  function start() {
    if(!samples || !player) return;
    const delay=Math.max(0,(requestedStart-performance.now())/1000);
    player.play(samples,delay,true);
  }
  renderWinterMusic(data=>{
    samples=data;
    start();
  });
  return {
    begin(output,delay) {
      player=output;
      requestedStart=performance.now()+delay*1000;
      start();
    },
    cancel() { player=null; }
  };
}
