document.addEventListener('DOMContentLoaded', () => {
  const defaultUsers = [
    { email: 'admin@app.com', password: 'admin123', role: 'admin', name: 'Admin' },
    { email: 'user@app.com', password: 'user123', role: 'user', name: 'User' }
  ];

  const loginModal = document.getElementById('login-modal');
  const loginForm = document.getElementById('login-form');
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');
  const userNameEl = document.getElementById('user-name');
  const logoutBtn = document.getElementById('logout-btn');
  const langSelect = document.getElementById('lang-select');
  const appContainer = document.querySelector('.app-container');

  function saveSession(user) {
    try { localStorage.setItem('booktracker_session', JSON.stringify(user)); } catch (e) { }
  }

  function clearSession() {
    try { localStorage.removeItem('booktracker_session'); } catch (e) { }
  }

  function getSession() {
    try { return JSON.parse(localStorage.getItem('booktracker_session')); } catch (e) { return null; }
  }

  function showLogin() {
    if (loginModal) loginModal.classList.add('open');
    // blur the app content so background info is hidden while not logged in
    if (appContainer) appContainer.classList.add('blurred');
    // ensure body scroll is prevented while login is open
    document.body.style.overflow = 'hidden';
  }

  function hideLogin() {
    if (loginModal) loginModal.classList.remove('open');
    if (appContainer) appContainer.classList.remove('blurred');
    document.body.style.overflow = '';
    if (appContainer) appContainer.style.display = '';
  }

  function applySessionUI(user) {
    if (user) {
      userNameEl.textContent = user.name + (user.role === 'admin' ? ' (Admin)' : '');
      logoutBtn.style.display = 'inline-block';
    } else {
      userNameEl.textContent = '';
      logoutBtn.style.display = 'none';
    }
  }

  // Initialize app UI so nav buttons work even before login
  if (window.initializeApp) window.initializeApp();

  // On load: check session
  const current = getSession();
  if (!current) {
    showLogin();
  } else {
    applySessionUI(current);
    hideLogin();
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();
    const user = defaultUsers.find(u => u.email === email && u.password === password);
    if (user) {
      saveSession(user);
      applySessionUI(user);
      hideLogin();
      if (window.initializeApp) window.initializeApp();
    } else {
      const msg = (window.i18n && window.i18n.translate) ? window.i18n.translate('auth.invalidCredentials') || 'Invalid credentials' : 'Invalid credentials';
      alert(msg);
    }
  });

  logoutBtn.addEventListener('click', () => {
    clearSession();
    applySessionUI(null);
    showLogin();
  });

  langSelect.addEventListener('change', (e) => {
    try { localStorage.setItem('booktracker_lang', e.target.value); } catch (e) {}
    location.reload();
  });
});
