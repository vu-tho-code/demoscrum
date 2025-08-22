// success.js — US04
(function(){
  const name = sessionStorage.getItem('lastRegistrantName');
  const email = sessionStorage.getItem('lastRegistrantEmail');
  const p = document.getElementById('success-text');
  if (name || email){
    const parts = [];
    if (name) parts.push(name);
    if (email) parts.push('<'+email+'>');
    p.innerHTML = 'Cảm ơn ' + parts.join(' ') + ' đã đăng ký. Hẹn gặp bạn tại sự kiện!';
  }
})();
