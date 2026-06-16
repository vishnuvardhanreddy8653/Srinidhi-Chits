document.getElementById('registerForm').onsubmit = async (e) => {
  e.preventDefault();
  const successEl = document.getElementById('successMsg');
  const errorEl   = document.getElementById('errorMsg');
  successEl.style.display = 'none';
  errorEl.style.display   = 'none';

  const res = await fetch('/api/register.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name:     document.getElementById('name').value,
      phone:    document.getElementById('phone').value,
      email:    document.getElementById('email').value,
      password: document.getElementById('password').value
    })
  });
  const data = await res.json();
  if (!res.ok) {
    errorEl.textContent   = data.message || 'Registration failed. Please try again.';
    errorEl.style.display = 'block';
  } else {
    successEl.textContent   = '✓ Account created! Redirecting to login…';
    successEl.style.display = 'block';
    document.getElementById('registerForm').reset();
    setTimeout(() => { window.location.href = '/login.html'; }, 1800);
  }
};
