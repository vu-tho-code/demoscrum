// register.js — US02 + US03 + US06 + US09
(function(){
  const form = document.getElementById('registration-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const hp = document.getElementById('company');
  const submitBtn = document.getElementById('submitBtn');
  const liveRegion = document.getElementById('live-region');

  function setError(el, msg){
    const errEl = document.getElementById(el.id + '-error');
    if (errEl){ errEl.textContent = msg || ''; }
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate(){
    let ok = true;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (!name){
      setError(nameInput, 'Vui lòng nhập họ và tên.');
      ok = false;
    }else if (name.length < 2){
      setError(nameInput, 'Tên quá ngắn.');
      ok = false;
    }else{
      setError(nameInput, '');
    }

    if (!email){
      setError(emailInput, 'Vui lòng nhập email.');
      ok = false;
    }else if (!isEmail(email)){
      setError(emailInput, 'Email không hợp lệ.');
      ok = false;
    }else{
      setError(emailInput, '');
    }

    // Honeypot
    if (hp && hp.value){
      ok = false;
    }

    return ok;
  }

  function throttleSubmit(){
    const key = 'last_submit_ts';
    const now = Date.now();
    const last = Number(sessionStorage.getItem(key) || 0);
    if (now - last < 2500) return false;
    sessionStorage.setItem(key, String(now));
    return true;
  }

  nameInput.addEventListener('input', validate);
  emailInput.addEventListener('input', validate);

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!validate()){
      liveRegion.textContent = 'Form còn lỗi, vui lòng kiểm tra lại.';
      return;
    }
    if (!throttleSubmit()){
      showBanner('banner-root', 'Bạn thao tác quá nhanh, thử lại sau một chút.', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang gửi…';

    try{
      const item = RegistrationStore.add(nameInput.value, emailInput.value);
      if (!item) throw new Error('Không lưu được dữ liệu.');

      // Pass data sang trang thành công
      sessionStorage.setItem('lastRegistrantName', item.name);
      sessionStorage.setItem('lastRegistrantEmail', item.email);

      window.location.href = 'success.html';
    }catch(err){
      console.error(err);
      showBanner('banner-root', 'Có lỗi khi lưu dữ liệu. Vui lòng thử lại hoặc kiểm tra quyền lưu trữ của trình duyệt.', 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Gửi đăng ký';
    }
  });
})();
