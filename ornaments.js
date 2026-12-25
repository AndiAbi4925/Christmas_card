// Inclusive grid bounds for the five main branch tiers and four gifts.
const branches = [
  [39,40],[38,41],[37,42],[36,43],[35,44],[33,45],
  [36,43],[35,46],[33,47],[31,48],[28,50],
  [32,46],[30,48],[29,49],[27,51],[27,53],[23,55],
  [28,50],[27,52],[25,54],[25,55]
];
const presents = [[19,27,26,31], [29,35,27,31], [50,57,27,31], [59,68,25,31]];
const wrapping = ['#e66071','#a68af0','#f5a856','#50bdcd'];
const bulbs = ['#ff676e','#ffd662','#7cdbff','#ff8dd7','#8effc9','#bf9aff'];

function decorate(char,x,y) {
  const star = (y<7 && x>=37 && x<=43 && !'·•*'.includes(char));
  const gift = presents.findIndex(([l,r,t,b])=> x>=l && x<=r && y>=t && y<=b);
  const tier = branches[y-7];
  const branch = tier && x>=tier[0] && x<=tier[1];
  const bulb = branch && (char==='*'||char==='◆'||(x*7+y*11)%13===1 || (x*3+y)%17===0);
  const pick=(x*19+y*13+Math.floor(y/2))%bulbs.length;
  if(star) return ['#f3d99e','#ffdc72','star'];
  if(gift>=0){
    const ribbon='◆┼━'.includes(char)||x===[23,32,54,64][gift];
    return [ribbon?'#dcc397':'#876f88',ribbon?'#ffe495':wrapping[gift]];
  }
  if (bulb) return ['#b5c8b8',bulbs[pick],'bulb'];
  if (branch) return char==='●'?['#56997d','#7ed9a3']:['#397960','#45ac81'];
  if (y>=28 && y<33 && x>=38 && x<=42) return ['#9b705a','#d09264'];
  if (char==='*') return ['#ffdfa3','#ffdfa3'];
  if (y>=30) return [char==='●'?'#acc8ed':'#859ec9'];
  return [char==='·'?'#42587d':'#506d99'];
}
