
async function loadData(){
 const chits = await fetch('/api/chits.php').then(r=>r.json());
 const subs = await fetch('/api/subscriptions.php').then(r=>r.json());
 const pays = await fetch('/api/payments.php').then(r=>r.json());

 document.getElementById('chits').innerHTML='<pre>'+JSON.stringify(chits,null,2)+'</pre>';
 document.getElementById('subscriptions').innerHTML='<pre>'+JSON.stringify(subs,null,2)+'</pre>';
 document.getElementById('payments').innerHTML='<pre>'+JSON.stringify(pays,null,2)+'</pre>';
}
loadData();
