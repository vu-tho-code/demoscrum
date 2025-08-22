// storage.js — LocalStorage wrapper (US06 + US09)
(function(){
  const STORAGE_KEY = 'event_registrations_v1';

  function readRegistrations(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    }catch(e){
      console.error('Read storage error', e);
      return [];
    }
  }

  function saveRegistrations(list){
    try{
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    }catch(e){
      console.error('Save storage error', e);
      return false;
    }
  }

  function addRegistration(name, email){
    const list = readRegistrations();
    const item = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2,7),
      name: String(name || '').trim(),
      email: String(email || '').trim().toLowerCase(),
      createdAt: new Date().toISOString()
    };
    list.push(item);
    const ok = saveRegistrations(list);
    return ok ? item : null;
  }

  function clearRegistrations(){
    try{
      localStorage.removeItem(STORAGE_KEY);
      return true;
    }catch(e){
      console.error('Clear storage error', e);
      return false;
    }
  }

  // Merge imported array, de-dup by (email + createdAt)
  function mergeRegistrations(imported){
    if (!Array.isArray(imported)) return readRegistrations();
    const current = readRegistrations();
    const map = new Map();
    for (const x of current){
      map.set((x.email||'') + '|' + (x.createdAt||''), x);
    }
    for (const y of imported){
      if (!y || !y.email || !y.createdAt) continue;
      const key = String(y.email).toLowerCase() + '|' + y.createdAt;
      if (!map.has(key)){
        map.set(key, {
          id: y.id || (Date.now().toString(36)+Math.random().toString(36).slice(2,7)),
          name: y.name || '',
          email: String(y.email).toLowerCase(),
          createdAt: y.createdAt
        });
      }
    }
    const merged = Array.from(map.values()).sort((a,b)=> (a.createdAt < b.createdAt ? 1 : -1));
    saveRegistrations(merged);
    return merged;
  }

  window.RegistrationStore = {
    read: readRegistrations,
    save: saveRegistrations,
    add: addRegistration,
    clear: clearRegistrations,
    merge: mergeRegistrations,
    key: STORAGE_KEY
  };
})();
