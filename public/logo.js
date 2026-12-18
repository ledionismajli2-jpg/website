/* Shared gallery identity and About page owner portrait. */
(async function(){
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  try{
    const response=await fetch('/api/site?section=home',{cache:'no-store'});
    if(!response.ok)return;
    const settings=(await response.json()).settings||{};
    {
      const src='/images/logo-DADA.png';
      document.querySelectorAll('.brand').forEach(el=>{
        el.innerHTML=`<img src="${src}" alt="${esc(settings.name||'DADA Art Gallery')} logo">`;
        el.classList.add('brand-image');
        el.setAttribute('aria-label',settings.name||'DADA Art Gallery');
      });
    }
    if(settings.ownerImage){
      document.querySelectorAll('.owner-photo-panel').forEach(el=>{
        el.innerHTML=`<img class="owner-portrait" src="${esc(settings.ownerImage)}" alt="Pronari i DADA Art Gallery"><small>ART GALLERY · ART & SPACE</small>`;
        el.classList.add('has-owner-photo');
      });
    }
  }catch(error){console.warn('DADA identity could not be loaded',error)}
})();
