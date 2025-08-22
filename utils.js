// utils.js — helpers chung (US08, US09)
(function () {
  function $(sel, root=document){ return root.querySelector(sel); }
  function $all(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }

  function isEmail(str){
    // Regex email cơ bản, đủ cho demo
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(str).toLowerCase());
  }

  function formatLocal(dtIso){
    try { return new Date(dtIso).toLocaleString(); }
    catch(e){ return dtIso; }
  }

  function createBanner(message, type='error'){
    const div = document.createElement('div');
    div.className = 'banner' + (type === 'ok' ? ' ok' : '');
    div.role = 'status';
    div.textContent = message;
    return div;
  }

  function showBanner(rootId, message, type='error'){
    const root = document.getElementById(rootId);
    if (!root) return;
    const b = createBanner(message, type);
    root.innerHTML = '';
    root.appendChild(b);
  }

  // Expose
  window.$ = $;
  window.$all = $all;
  window.isEmail = isEmail;
  window.formatLocal = formatLocal;
  window.showBanner = showBanner;
})();
