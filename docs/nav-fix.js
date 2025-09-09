// Navigation & asset path fix for GitHub Pages project path
(function(){
  const map = {'/':'index.html','/baby':'baby.html','/child':'child.html','/head-circumference':'head-circumference.html'};
  function fixLinks(){
    document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href'); if(map[h]) a.setAttribute('href', map[h]);});
  }
  function fixAssets(){
    document.querySelectorAll('script[src^="/_next/"],link[href^="/_next/"]').forEach(el=>{
      if(el.tagName==='SCRIPT'){el.src=el.getAttribute('src').replace(/^\//,'');}
      else {el.href=el.getAttribute('href').replace(/^\//,'');}
    });
  }
  function run(){fixLinks();fixAssets();}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', run); else run();
  document.addEventListener('click', e=>{const a=e.target.closest('a'); if(!a) return; const h=a.getAttribute('href'); if(map[h]){ e.preventDefault(); location.href = map[h]; }}, true);
  new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
})();
