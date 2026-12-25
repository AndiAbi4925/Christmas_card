const wish = document.querySelector('#wish');
const closing = document.querySelector('#afterglow');
let started, lightFrame, previous;
function twinkle(now) {
  if(now-previous>=50) {
    const elapsed=now-started;
    illuminate(Math.min(1,elapsed/1250),elapsed/1000);
    previous=now;
  }
  lightFrame=requestAnimationFrame(twinkle);
}
function updateLights() {
  cancelAnimationFrame(lightFrame);
  if (!wish.hidden) return;
  if (paused) {
    illuminate(1,0);
    return;
  }
  previous=0;
  lightFrame=requestAnimationFrame(twinkle);
}
wish.addEventListener('click',()=>{
  started=performance.now();
  document.dispatchEvent(new Event("lighttree"));
  wish.hidden=true;
  closing.hidden=false;
  tree.setAttribute('aria-label','Christmas tree with a glowing gold star, colorful lights and four presents.');
  closing.focus({preventScroll:true});
  if (closing.getBoundingClientRect().bottom>innerHeight) {
    closing.scrollIntoView({behavior:paused?'instant':'smooth',block:'nearest'});
  }
  updateLights();
});
document.addEventListener('motionchange',updateLights);
document.addEventListener('cardclose',()=>{
  cancelAnimationFrame(lightFrame);
  wish.hidden=false;
  closing.hidden=true;
  tree.setAttribute('aria-label','An ASCII Christmas tree waiting to be lit.');
  illuminate(0,0);
});
