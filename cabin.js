function village(scene) {
  const {w,h,ctx,box,glow,random,scale} = scene;
  const x = Math.round(w*.184), y = Math.round(h*.886);
  const blue = ['#102140','#1c315a','#355180','#5875a9','#91add9'];
  for(const [pos,size] of [[.05,57],[.1,44],[.268,39],[.31,25],[.73,32],[.88,47],[.96,68]])
    fir(scene,Math.round(w*pos),y-2,size*scale,blue);
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  const wood='#482844', dark='#211d39', snow='#d8e6ff';
  box(-32,0,67,2,'#394d82');
  box(-26,-19,55,19,dark);
  box(-24,-18,51,17,wood);
  for(let i=-16;i<0;i+=3) box(-24,i,51,1,'#61334a');
  for(let i=0;i<18;i++) box(-26+i,-19-i,34-i*2,1,wood);
  box(6,-19,2,19,dark);
  // Chimney and tiny drifting puffs
  box(16,-39,6,13,wood);
  box(15,-41,8,3,dark);
  box(15,-42,8,2,snow);
  for(let i=0;i<19;i++) {
    const sx=17+i*.7+Math.sin(i*.57)*2;
    box(sx,-44-i,3+random()*4,2,'#a6b0da40');
  }
  for(let i=0;i<20;i++) {
    if(i===0) box(-30,-19,63,4,dark);
    box(-29+i,-21-i,61-i*2,3,'#748fca');
    box(-28+i,-22-i,60-i*2,3,'#b7cff8');
  }
  for(let i=0;i<20;i++) {
    box(-29+i,-18-i,39-2*i,1,wood);
    box(-31+i,-20-i,4,3,snow);
    box(8-i,-20-i,4,3,snow);
    box(9-i,-17-i,2,2,dark);
    box(-30+i,-17-i,2,2,dark);
  }
  box(-12,-41,26,2,snow);
  box(10,-21,22,2,snow);
  for(let i=0;i<11;i++) {
    const px = 11+2*i;
    box(px,-19,1,1+random()*3,'#839fd3');
  }
  function windowAt(a,b,size) {
    box(a-1,b-1,size+2,size+2,dark);
    box(a,b,size,size,'#f38a45');
    box(a,b+1,size,size-1,'#ffcf67');
    box(a,b+size-2,size,2,'#fff2ac');
    box(a+Math.floor(size/2),b,1,size,wood);
    box(a,b+Math.floor(size/2),size,1,wood);
    box(a-1,b+size+1,size+2,1,snow);
    glow(a+size/2,b+size/2,size*1.6,'#ffac4966');
  }
  windowAt(-12,-29,5);
  windowAt(-20,-13,7);
  windowAt(13,-13,7);
  box(-7,-14,10,14,dark);
  box(-6,-13,8,13,'#814247');
  windowAt(-5,-12,5);
  box(0,-5,1,1,'#ffd372');
  box(-8,-2,12,2,'#aec8fa');
  for(let i=-27;i<=28;i+=4) {
    const a=i<10?-15-Math.min(16,Math.round(17-Math.abs(i+10))):-15;
    glow(i,a,3,'#ff9f4b88');
    box(i,a,1,1,'#ffda72');
  }
  glow(-3,0,11,'#ffb96a66');
  for(let i=0;i<12;i++) box(-5-i*.7+Math.sin(i*.6)*5,i,6+random()*4,1,'#ebc2a1');
  ctx.restore();
}
