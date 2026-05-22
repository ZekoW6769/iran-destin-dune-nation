// Loader script - progress bar animation

// Animate loading bar
(function(){
  var pct = 0;
  var iv = setInterval(function(){
    pct = Math.min(pct + Math.random()*8, 90);
    var bar = document.getElementById('_loading_bar');
    if(bar) bar.style.width = pct + '%';
    if(pct >= 90) clearInterval(iv);
  }, 200);
  window._loadingInterval = iv;
})();
// Global error catcher — affiche l erreur si ecran blanc
window.onerror = function(msg, src, line, col, err){
  var d = document.getElementById('_err_overlay');
  if(!d){
    d = document.createElement('div');
    d.id = '_err_overlay';
    d.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#c0392b;color:#fff;padding:12px 16px;z-index:999999;font-family:monospace;font-size:13px;white-space:pre-wrap';
    document.body && document.body.appendChild(d);
  }
  d.textContent = 'ERREUR JS: ' + msg + '\nFichier: ' + src + '  Ligne: ' + line + ':' + col;
  return false;
};

