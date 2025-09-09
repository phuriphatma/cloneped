// Attempt to hook PDF generation if pdf-lib fails silently
(function(){
  function logError(e){ console.error('[PDF ERROR]', e); }
  window.addEventListener('error', e=>{ if(/pdf/i.test(e.message||'')) logError(e.error||e.message); });
})();
