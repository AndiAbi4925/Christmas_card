// Keep the pocket in front of the paper until it clears the lip, then
// land the paper on the real article's measured bounds. Times are in ms.
function unfoldLetter(parcel, letter, done) {
  const base=parcel.querySelector('.back');
  const front=parcel.querySelector('.pocket');
  const flap=parcel.querySelector('.flap');
  const seal=parcel.querySelector('.seal');
  const from=parcel.getBoundingClientRect();
  const to=letter.getBoundingClientRect();
  const h=from.height;
  const dx=to.left+to.width/2-(from.left+from.width/2);
  const dy=to.top+to.height/2-(from.top+h/2);
  const scale=Math.min(.88*from.width/to.width,.85*h/to.height);
  const copy=letter.cloneNode(true);
  copy.removeAttribute('id');
  copy.removeAttribute('tabindex');
  copy.setAttribute('aria-hidden','true');
  copy.classList.add('sheet');
  copy.style.width=to.width+'px';
  copy.style.height=to.height+'px';
  parcel.append(copy);

  const animations=[];
  const ease='cubic-bezier(.32,0,.2,1)';
  function move(element,frames,duration,delay=0) {
    const animation=element.animate(frames,{duration,delay,fill:'both'});
    animations.push(animation);
    return animation;
  }
  function dispose() {
    copy.remove();
    for(const animation of animations) animation.cancel();
  }
  try {
    move(seal,[
      {transform:'translateY(0) scale(1)',opacity:1,easing:ease},
      {transform:'translateY(5%) scale(.92)',opacity:1,offset:.24,easing:ease},
      {transform:'translateY(-38%) rotate(-10deg) scale(1.09)',opacity:0}
    ],310);

    // At the hinge midpoint the flap is edge-on and passes behind the sheet.
    move(flap,[
      {transform:'perspective(780px) rotateX(0deg)',filter:'brightness(1)',zIndex:4,easing:'ease-in'},
      {transform:'perspective(780px) rotateX(90deg)',filter:'brightness(.68)',zIndex:4,offset:.48},
      {transform:'perspective(780px) rotateX(91deg)',filter:'brightness(.68)',zIndex:1,offset:.481,easing:'ease-out'},
      {transform:'perspective(780px) rotateX(174deg)',filter:'brightness(.92)',zIndex:1}
    ],575,160);

    const drop=[
      {translate:'0 0',opacity:1,easing:'cubic-bezier(.45,0,.6,1)'},
      {translate:'0 51%',opacity:1,offset:.59,easing:'ease-in'},
      {translate:'0 126%',opacity:0}
    ];
    for(const layer of [base,front,flap]) move(layer,drop,835,665);

    const pose=(x,y,s,angle)=>'translate(-50%, -50%) translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+s+')';
    const lift=move(copy,[
      {transform:pose(0,0,scale,0),opacity:0},
      {transform:pose(0,0,scale,0),opacity:1,offset:.10},
      {transform:pose(0,0,scale,0),offset:.2,easing:'cubic-bezier(.4,0,.24,1)'},
      {transform:pose(0,-.64*h,scale,-2),offset:.55,easing:'cubic-bezier(.2,.6,.22,1)'},
      {transform:pose(dx,dy,1,0)}
    ],1360,410);
    lift.onfinish=done;
    return dispose;
  } catch(error) {
    dispose();
    throw error;
  }
}
