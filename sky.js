// The landscape is drawn once per viewport size on a shared pixel grid.
function paintNight(canvas) {
  const pixel = Math.max(1.75, Math.min(innerWidth / 390, innerHeight / 245, 4.5));
  const w = canvas.width = Math.round(innerWidth / pixel);
  const h = canvas.height = Math.round(innerHeight / pixel);
  const ctx = canvas.getContext('2d');
  let seed = 257;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function box(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }
  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0,7) + '00');
    box(x-r, y-r, r*2, r*2, g);
  }
  const sky = ctx.createLinearGradient(0,0,0,h);
  for (const [at, color] of [[0,'#070e24'],[.34,'#111e43'],[.62,'#203563'],[.8,'#495d95'],[.93,'#917fa3'],[1,'#e3adb0']]) {
    sky.addColorStop(at, color);
  }
  box(0,0,w,h,sky);
  glow(w/2, h*.86, w*.55, '#39518c55');
  for (let i = 0; i < w*h/255; i++) {
    const x = Math.floor(random()*w), y = Math.floor(random()*h*.85);
    if (Math.abs(x-w/2) < 60 && y>h*.16 && y<h*.74 && random()<.87) continue;
    const tint = random();
    box(x,y,1,1,tint>.89?'#ffe9b1':tint>.69?'#b8d4ff':tint>.32?'#829aca99':'#627eb966');
    if (random()<.062) {
      const gold = random()>.54;
      glow(x+.5,y+.5,5,gold?'#ffd57b42':'#a6cfff42');
      box(x-1,y,3,1,gold?'#ffde93':'#bddbff');
      box(x,y-1,1,3,gold?'#ffde93':'#bddbff');
      box(x,y,1,1,'#fff8dd');
    }
  }

  const mx = Math.round(w*.155), my = Math.round(h*.154);
  const radius = Math.min(10,Math.round(w*.034));
  glow(mx,my,radius*3.8,'#ffcb6126');
  glow(mx,my,radius*1.65,'#ffdb8550');
  for(let y=-radius;y<=radius;y++) for(let x=-radius;x<=radius;x++){
    const d = Math.hypot(x,y);
    if(d<=radius && Math.hypot(x-radius*.43,y+radius*.35)>radius*.87)
      box(mx+x,my+y,1,1,d>radius-1?'#ffdb89':'#fff2bd');
  }
  const scale = Math.min(1, w/310, h/215);
  const scene = {w,h,box,glow,random,ctx,scale};
  mountains(scene);
  forest(scene);
  village(scene);
  foreground(scene);
}
