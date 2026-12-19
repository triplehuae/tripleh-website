/* Triple H centered promotional popup. No third-party libraries. */
(() => {
  'use strict';
  const old = document.querySelector('#tripleh-promo, .ad-box');
  if (old) old.remove();
  const style = document.createElement('style');
  style.textContent = `
    .th-promo-overlay{position:fixed;inset:0;z-index:20000;background:rgba(4,18,45,.72);display:flex;align-items:center;justify-content:center;padding:24px}
    .th-promo-dialog{position:relative;width:min(400px,90vw);max-height:90vh;background:#fff;border-radius:16px;padding:10px;box-shadow:0 20px 60px #0007;overflow:auto}
    .th-promo-dialog img{display:block;width:100%;height:auto;max-height:76vh;object-fit:contain;border-radius:9px}
    .th-promo-close{position:absolute;right:4px;top:4px;width:40px;height:40px;border:0;border-radius:50%;background:#09295a;color:white;font-size:25px;cursor:pointer}
    .th-promo-action{display:block;text-align:center;margin-top:8px;background:#087dba;color:#fff;text-decoration:none;font:700 14px Arial;padding:10px;border-radius:9px}
    .th-promo-close:focus-visible,.th-promo-action:focus-visible{outline:3px solid orange;outline-offset:2px}
    @media(max-width:480px){.th-promo-overlay{padding:12px}.th-promo-dialog{width:min(330px,94vw)}}`;
  document.head.appendChild(style);
  const key='triplehPromoSeen';
  try { if(sessionStorage.getItem(key)) return; sessionStorage.setItem(key,'1'); } catch(e) {}
  const ads=[
    ['tripleh-tax-vat.png','Corporate Tax and VAT: We connect you with experts'],
    ['tripleh-pro-services.png','PRO services: Detailed bills and transparent transactions'],
    ['tripleh-business-setup.png','Business setup: Right licence and jurisdiction advisory']
  ];
  let current=0;
  const overlay=document.createElement('div');overlay.className='th-promo-overlay';
  overlay.innerHTML='<div class="th-promo-dialog" role="dialog" aria-modal="true" aria-label="Triple H promotional offers"><button class="th-promo-close" type="button" aria-label="Close advertisement">&times;</button><img alt=""><a class="th-promo-action" href="https://wa.me/971524855101" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></div>';
  document.body.appendChild(overlay);
  const img=overlay.querySelector('img');
  const update=()=>{img.src=ads[current][0];img.alt=ads[current][1];};update();
  const timer=setInterval(()=>{current=(current+1)%ads.length;update();},5000);
  const previousFocus=document.activeElement;
  const close=()=>{clearInterval(timer);overlay.remove();document.removeEventListener('keydown',onKey);if(previousFocus?.focus)previousFocus.focus();};
  const onKey=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const items=[overlay.querySelector('button'),overlay.querySelector('a')];if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items[1].focus();}else if(!e.shiftKey&&document.activeElement===items[1]){e.preventDefault();items[0].focus();}}};
  overlay.querySelector('button').addEventListener('click',close);
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  document.addEventListener('keydown',onKey);
  overlay.querySelector('button').focus();
})();
