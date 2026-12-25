const openCard = document.querySelector('#open');
const cover = document.querySelector('#cover');
const inside = document.querySelector('#inside');
const letter = document.querySelector('#letter');
const again = document.querySelector('#again');

openCard.addEventListener('click', () => {
  if (cover.classList.contains('opening')) return;
  cover.classList.add('opening');
  document.dispatchEvent(new Event('unseal'));
  setTimeout(() => {
    document.body.classList.add('reading');
    cover.hidden = true;
    inside.hidden = false;
    window.scrollTo(0,0);
    letter.focus({preventScroll:true});
    document.dispatchEvent(new Event('cardopen'));
  }, paused ? 0 : 1000);
});
again.addEventListener('click', () => {
  document.body.classList.remove('reading');
  inside.hidden = true;
  cover.hidden = false;
  cover.classList.remove('opening');
  document.dispatchEvent(new Event('cardclose'));
  window.scrollTo(0,0);
  openCard.focus({preventScroll:true});
});
