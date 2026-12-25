const openCard = document.querySelector('#open');
const cover = document.querySelector('#cover');
const inside = document.querySelector('#inside');
const letter = document.querySelector('#letter');
const again = document.querySelector('#again');
const parcel = document.querySelector('.parcel');
let cleanup, fallback;

function finishOpening() {
  if (!cover.classList.contains('opening')) return;
  clearTimeout(fallback);
  cleanup?.();
  cover.hidden=true;
  if(cleanup && !paused) inside.classList.add("arrived");
  cover.classList.remove('opening');
  cleanup=null;
  document.body.classList.remove('unwrapping');
  inside.inert=false;
  window.scrollTo(0,0);
  letter.focus({preventScroll:true});
  document.dispatchEvent(new Event('cardopen'));
}
openCard.addEventListener('click', () => {
  if (cover.hidden || cover.classList.contains('opening')) return;
  cover.classList.add('opening');
  document.dispatchEvent(new Event('unseal'));
  document.body.classList.add('reading','unwrapping');
  inside.inert=true;
  inside.hidden=false;
  if(paused || !parcel?.animate) return finishOpening();
  try {
    cleanup=unfoldLetter(parcel,letter,finishOpening);
    fallback=setTimeout(finishOpening,2050);
  } catch {
    // The letter must remain readable even if 3D transforms are unavailable.
    finishOpening();
  }
});
document.addEventListener('motionchange',()=>{
  if(paused) finishOpening();
});
window.addEventListener('resize',finishOpening);
again.addEventListener('click', () => {
  document.body.classList.remove('reading');
  inside.hidden=true;
  inside.classList.remove("arrived");
  cover.hidden=false;
  document.dispatchEvent(new Event('cardclose'));
  window.scrollTo(0,0);
  openCard.focus({preventScroll:true});
});
