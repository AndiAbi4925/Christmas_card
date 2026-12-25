const backdrop = document.querySelector('#night');
const flakes = document.querySelector('#snow');
const snow = flakes.getContext('2d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const motion = document.querySelector('#motion');
let paused = reduce.matches;
let particles, frame, last;

function resizeNight() {
  paintNight(backdrop);
  flakes.width = innerWidth;
  flakes.height = innerHeight;
  particles = Array.from({length:Math.round(innerWidth*innerHeight/9800)},()=>({
    x:Math.random()*innerWidth, y:Math.random()*innerHeight,
    size: 1+Math.floor(Math.random()*3), drift: Math.random()*6.28,
    speed: 9+Math.random()*20, opacity: .23+Math.random()*.5
  }));
  drawSnow(0);
}
function drawSnow(dt) {
  snow.clearRect(0,0,flakes.width,flakes.height);
  snow.fillStyle = '#e3eeff';
  for (const p of particles) {
    p.y += p.speed*dt;
    if(p.y>flakes.height) p.y=-4;
    const x = p.x + Math.sin(p.y*.016+p.drift)*13;
    snow.globalAlpha = p.opacity;
    snow.fillRect(Math.round(x),Math.round(p.y),p.size,p.size);
  }
}
function animate(now) {
  if(now-last>=1000/30) {
    drawSnow(Math.min((now-last)/1000,.1));
    last=now;
  }
  frame=requestAnimationFrame(animate);
}
function setPaused(value) {
  paused=value;
  document.body.classList.toggle('paused',paused);
  motion.setAttribute('aria-label',paused?'Play animations':'Pause animations');
  cancelAnimationFrame(frame);
  if(!paused) {
    last=performance.now();
    frame=requestAnimationFrame(animate);
  }
  document.dispatchEvent(new Event('motionchange'));
}
motion.addEventListener('click',()=>setPaused(!paused));
reduce.addEventListener('change',()=>setPaused(reduce.matches));
window.addEventListener('resize',resizeNight);
resizeNight();
setPaused(paused);
