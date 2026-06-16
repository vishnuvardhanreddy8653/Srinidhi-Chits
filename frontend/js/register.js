
document.getElementById('registerForm').onsubmit = async (e) => {
 e.preventDefault();
 const res = await fetch('/api/register.php', {
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body: JSON.stringify({
     name: name.value,
     email: email.value,
     password: password.value
   })
 });
 alert(await res.text());
};
