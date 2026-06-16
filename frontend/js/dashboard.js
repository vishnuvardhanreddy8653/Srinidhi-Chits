async function loadData() {
  const token = localStorage.getItem('token');
  if (!token) { window.location.href = '/login.html'; return; }
  const headers = { 'Authorization': `Bearer ${token}` };

  try {
    const [chits, subs, pays] = await Promise.all([
      fetch('/api/chits.php',         { headers }).then(r => r.json()),
      fetch('/api/subscriptions.php', { headers }).then(r => r.json()),
      fetch('/api/payments.php',      { headers }).then(r => r.json())
    ]);

    document.getElementById('totalChits').textContent = Array.isArray(chits) ? chits.length : 0;
    document.getElementById('totalSubs').textContent  = Array.isArray(subs)  ? subs.length  : 0;
    document.getElementById('totalPays').textContent  = Array.isArray(pays)  ? pays.length  : 0;

    document.getElementById('chits').innerHTML = renderTable(
      chits, ['id','name','amount','durationMonths','membersCount'],
      ['ID', 'Name', 'Amount (₹)', 'Duration', 'Members']
    );
    document.getElementById('subscriptions').innerHTML = renderTable(
      subs, ['id','chit_id','status','join_date'],
      ['ID', 'Chit ID', 'Status', 'Joined On']
    );
    document.getElementById('payments').innerHTML = renderTable(
      pays, ['id','subscription_id','amount','payment_date','status'],
      ['ID', 'Subscription', 'Amount (₹)', 'Date', 'Status']
    );
  } catch(err) {
    console.error('Error loading dashboard:', err);
  }
}
loadData();
