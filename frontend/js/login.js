
document.getElementById('loginForm').onsubmit = async (e) => {
 e.preventDefault();
 const res = await fetch('/api/login.php', {
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body: JSON.stringify({
     email: email.value,
     password: password.value
   })
 });
 const data = await res.json();
 localStorage.setItem('user', JSON.stringify(data));
 alert('Login successful');
};
