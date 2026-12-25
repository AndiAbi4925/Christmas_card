function foreground(scene) {
  const {w,h,box,random,scale,glow}=scene;
  const firColors = ['#091533','#10274b','#254574','#486a9d','#a2bde6'];
  const edgeColors = ['#060f27','#0b1b39','#172d53','#314e80','#7799cc'];
  for(let x=0;x<w;x++) {
    const edge = Math.abs(x/w*2-1);
    const drift=h*(.97-.062*edge)+Math.sin(x*.047)*2;
    box(x,drift,1,h,'#9db9ed');
    box(x,drift+2,1,h,'#6f90c5');
    box(x,drift+5+Math.cos(x*.076)*2,1,h,'#455f95');
    if(random()<.22) box(x,drift+3+random()*5,random()*5,1,'#b5ccfe');
  }
  for(const [pos,size] of [[.014,89],[.08,43],[.288,24],[.92,65],[.76,41],[.837,84]]) {
    const base=Math.round(h*.937);
    const x=Math.round(w*pos);
    const height=Math.round(size*scale);
    const festive=pos===.837;
    box(x-height*.23,base,height*.48,2,'#314574');
    fir(scene,x,base,height,firColors,festive);
    if(festive) {
      const star=base-height-1;
      glow(x,star,8,'#ffcf6180');
      box(x-2,star,5,1,'#ffda72');
      box(x-1,star-1,3,3,'#ffda72');
      box(x,star-3,1,7,'#ffda72');
      box(x,star,1,1,'#fffbe0');
    }
  }
  for(const [pos,size] of [[-.014,77],[.065,33],[.934,42],[.994,99]]) {
    fir(scene,Math.round(w*pos),h+4,size*scale,edgeColors);
  }
}
