// Use a fixed advance so Unicode fallback fonts cannot shift any row.
const tree = document.querySelector('#tree');
const grid = tree.getContext('2d');
const litTree = document.createElement('canvas');
litTree.width = tree.width;
litTree.height = tree.height;
const litGrid = litTree.getContext('2d');
const lights=[];
const pitchX=12, pitchY=17;
function glyph(ctx,char,x,y,color,size) {
  ctx.fillStyle=color;
  if ('·•●'.includes(char)) {
    ctx.beginPath();
    ctx.arc(x,y,size,0,Math.PI*2);
    ctx.fill();
  } else if ('╲╱│─━┼'.includes(char)) {
    ctx.strokeStyle=color;
    ctx.lineWidth=char==='━'?4:1.8;
    ctx.beginPath();
    if ('─━┼'.includes(char)) { ctx.moveTo(x-6,y); ctx.lineTo(x+6,y); }
    if ('│┼'.includes(char)) { ctx.moveTo(x,y-8.5); ctx.lineTo(x,y+8.5); }
    if ('╲╱'.includes(char)) {
      const dx=char==='╲'?6:-6;
      ctx.moveTo(x-dx,y-8.5); ctx.lineTo(x+dx,y+8.5);
    }
    ctx.stroke();
  } else {
    ctx.font = '16px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(char,x,y,14);
  }
}
function prepareTree() {
  for (let row=0;row<artwork.length;row++) {
    [...artwork[row]].forEach((char,col)=>{
      const x=(col+.5)*pitchX, y=(row+.5)*pitchY;
      const [base,color=base,kind]=decorate(char,col,row);
      const size = char==='·'?1.35:char==='•'?2.9:4.95;
      grid.globalAlpha=litGrid.globalAlpha=Math.min(1,(col+1)/10,(80-col)/10,(38-row)/5);
      glyph(grid,char,x,y,base,size);
      glyph(litGrid,char,x,y,color,size);
      if(kind==='bulb') lights.push({x,y,color,phase:col*row});
    });
  }
  grid.globalAlpha=1;
}
prepareTree();
const unlit = document.createElement('canvas');
unlit.width=tree.width;
unlit.height=tree.height;
unlit.getContext('2d').drawImage(tree,0,0);

function shine(x,y,r,color,alpha) {
  const halo=grid.createRadialGradient(x,y,0,x,y,r);
  halo.addColorStop(0,color);
  halo.addColorStop(1,color+'00');
  grid.fillStyle=halo;
  grid.globalAlpha=alpha;
  grid.fillRect(x-r,y-r,r*2,r*2);
  grid.globalAlpha=1;
}
function illuminate(progress,seconds) {
  grid.clearRect(0,0,tree.width,tree.height);
  if(progress<1) grid.drawImage(unlit,0,0);
  const depth=Math.ceil(tree.height*progress);
  if(depth<=0) return;
  grid.clearRect(0,0,tree.width,depth);
  grid.drawImage(litTree,0,0,tree.width,depth,0,0,tree.width,depth);
  if(depth>pitchY*4) shine(40.5*pitchX,4.5*pitchY,74,'#ffcf54',.56+Math.sin(seconds*2)*.15);
  for (const {x,y,color,phase} of lights) {
    if(y>depth) continue;
    const power=.72+.27*Math.sin(seconds*2.5+phase);
    shine(x,y,24,color,power);
    glyph(grid,'●',x,y,color,6.8);
    glyph(grid,'●',x,y,'#fff9e1',3*power);
  }
}
