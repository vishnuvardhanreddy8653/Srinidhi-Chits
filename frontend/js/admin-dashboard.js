async function loadAdmin() {
  const token = localStorage.getItem('token');
  if (!token) { window.location.href = '/login.html'; return; }
  const headers = { 'Authorization': `Bearer ${token}` };

  try {
    const chits = await fetch('/api/chits.php', { headers }).then(r => r.json());
    document.getElementById('stats').textContent = Array.isArray(chits) ? chits.length : 0;

    if (!chits || !chits.length) {
      document.getElementById('allChits').innerHTML = '<p style="color:var(--text-muted)">No chits found in the database.</p>';
      return;
    }
    let html = '<table class="data-table"><thead><tr><th>ID</th><th>Name</th><th>Amount (₹)</th><th>Duration (mo)</th><th>Members</th></tr></thead><tbody>';
    chits.forEach(c => {
      html += `<tr><td>${c.id}</td><td>${c.name}</td><td>₹${parseFloat(c.amount).toLocaleString('en-IN')}</td><td>${c.durationMonths}</td><td>${c.membersCount}</td></tr>`;
    });
    html += '</tbody></table>';
    document.getElementById('allChits').innerHTML = html;
  } catch(err) {
    console.error('Error loading admin dashboard:', err);
  }
}
loadAdmin();
