// F.A.S.P.A.S nav-keys.js, loaded on every protected page by auth-guard.js
if(!window.__faspasKeys){
window.__faspasKeys = true;
/* keyboard keys, JAMB style: A-D answer, N next, P previous, S submit, R go back, M map */
(function(){
  function el(id){ return document.getElementById(id); }
  function shown(x){ return !!x && !x.disabled && x.getClientRects().length > 0 && getComputedStyle(x).visibility !== 'hidden'; }
  function press(id){ const x = el(id); if(!shown(x)) return false; x.click(); return true; }
  document.addEventListener('keydown', function(e){
    if(e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    if(/^(input|textarea|select)$/i.test(e.target.tagName)) return;
    const k = e.key.toLowerCase(), back = (k==='r' || k==='escape' || k==='n');
    let done = false;
    /* a pop-up is open: only answer the pop-up */
    if(shown(el('finishNow')) || shown(el('modalYes'))){
      if(k==='y' || k==='s') done = press('finishNow') || press('modalYes');
      else if(back) done = press('finishBack') || press('modalNo');
    }
    else if(shown(el('mapClose')) || shown(el('qnavClose'))){
      if(k==='m' || k==='r' || k==='escape') done = press('mapClose') || press('qnavClose');
    }
    else if(/^[a-d]$/.test(k)){
      const opt = document.querySelectorAll('#screen-exam #optsWrap .opt')[k.charCodeAt(0)-97];
      if(shown(opt)){ opt.click(); done = true; }
    }
    else if(k==='n' || k==='arrowright') done = press('nextBtn') || press('rvNext');
    else if(k==='p' || k==='arrowleft') done = press('prevBtn') || press('rvPrev');
    else if(k==='m') done = press('mapBtn');
    else if(k==='s') done = press('submitBtn') || press('finishBtn');
    else if(k==='f') done = press('flagBtn');
    else if(k==='r' || k==='escape') done = press('rvBack');
    if(done) e.preventDefault();
  });
})();
}
