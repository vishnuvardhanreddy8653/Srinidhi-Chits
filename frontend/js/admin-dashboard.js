
async function loadAdmin(){
 const chits = await fetch('/api/chits.php').then(r=>r.json());
 document.getElementById('stats').innerHTML='Total Chits: '+chits.length;
 document.getElementById('allChits').innerHTML='<pre>'+JSON.stringify(chits,null,2)+'</pre>';
}
loadAdmin();
