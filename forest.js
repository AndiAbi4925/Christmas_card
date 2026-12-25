// Each branch has a shaded underside and irregular shelves of moonlit snow.
function fir({box, random, glow}, x, bottom, height, palette, festive=false) {
  const [deep, shade, blue, frost, ice] = palette;
  height = Math.round(height);
  const top = bottom-height;
  const trunk = Math.max(1,Math.floor(height/24));
  box(x-trunk/2,bottom-height*.4,trunk,height*.4,deep);
  const tiers = height<19?3:height<40?5:7;
  for(let tier=tiers-1;tier>=0;tier--){
    const t = tier/(tiers-1);
    const start = Math.floor(t*height*.69);
    const size = Math.max(2,Math.round(height*(.21+t*.042)));
    const width = Math.max(1,Math.round(height*(.055+t*.185)));
    for (let i=-width;i<=width;i++) {
      const u = Math.abs(i)/width;
      const tip = start+Math.floor(size*.83*Math.pow(u,.76));
      const dy = Math.floor(random()*(height>35?2.6:1.4));
      const a = top+tip+dy;
      const len = Math.max(1,Math.ceil(size*(.85-u*.71))+dy);
      box(x+i,a,1,len,deep);
      if(height>15) {
        box(x+i,a,1,Math.max(1,len*.74),shade);
        const snow = Math.max(1,Math.floor(len*(.26+.36*random())));
        box(x+i,a,1,snow,blue);
        if(i<1 || random()>.4) box(x+i,a,1,Math.max(1,snow*.58),frost);
        if(height>27 && (i<0 || random()>.73)) box(x+i,a,1,1,ice);
      }
    }
    if(festive && tier>0) {
      for(let i=-width+1;i<width;i+=4) {
        const y=top+start+Math.round(size*(.76+.19*Math.cos(i/width*3+tier)));
        const color=['#ff9870','#ffd65c','#ff637e','#88f5df','#ffdf88'][Math.floor(random()*5)];
        glow(x+i,y,3.5,color+'80');
        box(x+i,y,1,1,color);
      }
    }
  }
}
function forest(scene) {
  const {w,h,box,random,scale}=scene;
  for(let row=0;row<2;row++) {
    const color = row?'#142b51':'#213966';
    for (let x=0;x<w;x++) {
      const edge = Math.abs(x/w*2-1);
      const ground = h*(.897+.042*row-.078*edge)+Math.sin(x*.036+row)*3;
      box(x,ground,1,h,color);
      if(random()<.36) {
        const height=(6+random()*14+edge*11)*scale;
        fir(scene,x,ground+2,height,[color,color,color,color,color]);
      }
    }
  }
  for (let x=0;x<w;x++) {
    const hill = h*(.916-.076*Math.abs(x/w*2-1))+Math.sin(x*.032)*2;
    box(x,hill,1,h,'#9eb6e3');
    box(x,hill+2+random(),1,h,'#7691c4');
    box(x,hill+6+Math.sin(x*.044)*2,1,h,'#5976ab');
  }
}
