function mountains({w,h,box,random}) {
  // Distant rows overlap so the low valley stays open behind the envelope.
  for (let layer=0; layer<3; layer++) {
    const color = ['#42598b','#324b7a','#253b65'][layer];
    const light = ['#687bb2','#52699a','#3b5688'][layer];
    let noise = 0;
    for (let x=0; x<w; x++) {
      const side = Math.abs(2*x/w-1);
      const lift = side * .09 + .022*Math.sin(x*.035+layer*3)
        + .013*Math.cos(x*.083+layer*3) + .006*Math.sin(x*.21+layer);
      noise = noise*.87 + (random()-.5)*1.7;
      const y = Math.round(h*(.797+layer*.036-lift)+noise);
      box(x,y,1,h-y,color);
      if(layer<2) {
        box(x,y,1,1+random()*2,light);
        if(random()<.45) box(x,y+3+random()*3,1,1,light);
      }
    }
  }
}
