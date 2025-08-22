// admin.js — US05 + US06 + US07 + US08 + US09
(function(){
  const tbody = document.getElementById('tbody');
  const total = document.getElementById('total');
  const search = document.getElementById('search');
  const btnClear = document.getElementById('btnClear');

  function render(list){
    tbody.innerHTML = '';
    if (!list || list.length === 0){
      const tr = document.createElement('tr');
      tr.className = 'muted';
      tr.innerHTML = '<td colspan="4">Chưa có dữ liệu.</td>';
      tbody.appendChild(tr);
      total.textContent = '';
      return;
    }
    list.forEach((item, idx)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${idx+1}</td>
        <td>${escapeHtml(item.name || '')}</td>
        <td>${escapeHtml(item.email || '')}</td>
        <td>${formatLocal(item.createdAt)}</td>
      `;
      tbody.appendChild(tr);
    });
    total.textContent = `Tổng: ${list.length} người đăng ký.`;
  }

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, (m)=> ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[m]);
  }

  function filterList(list, q){
    if (!q) return list;
    const t = q.trim().toLowerCase();
    return list.filter(x =>
      String(x.name||'').toLowerCase().includes(t) ||
      String(x.email||'').toLowerCase().includes(t)
    );
  }

  function getList(){
    return RegistrationStore.read().sort((a,b)=> (a.createdAt < b.createdAt ? 1 : -1));
  }





  // Init render
  let full = getList();
  render(full);

  // Search
  search.addEventListener('input', ()=>{
    render(filterList(full, search.value));
  });


  // Clear all
  btnClear.addEventListener('click', ()=>{
    if (!confirm('Xóa toàn bộ dữ liệu trên máy này?')) return;
    if (RegistrationStore.clear()){
      full = [];
      render(full);
      showBanner('banner-root', 'Đã xóa toàn bộ dữ liệu.', 'ok');
    }else{
      showBanner('banner-root', 'Không thể xóa dữ liệu.', 'error');
    }
  });
})();
