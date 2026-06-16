document.getElementById('loginForm').onsubmit = async (e) => {
  e.preventDefault();
  const btn = document.getElementById('loginBtn');
  const errEl = document.getElementById('errorMsg');
  btn.textContent = 'Signing in…';
  btn.disabled = true;
  errEl.style.display = 'none';

  const res = await fetch('/api/login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: document.getElementById('email').value,
      password: document.getElementById('password').value
    })
  });
  const data = await res.json();
  if (!res.ok) {
    errEl.textContent = data.message || 'Login failed. Check your credentials.';
    errEl.style.display = 'block';
    btn.textContent = 'Sign In';
    btn.disabled = false;
    return;
  }
  localStorage.setItem('user', JSON.stringify(data));
  localStorage.setItem('token', data.token);
  if (data.role === 'ADMIN') {
    window.location.href = '/admin-dashboard.html';
  } else {
    window.location.href = '/dashboard.html';
  }
};
