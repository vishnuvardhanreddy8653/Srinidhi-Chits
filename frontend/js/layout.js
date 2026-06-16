
async function loadComponent(id,url){
 const html = await fetch(url).then(r=>r.text());
 document.getElementById(id).innerHTML = html;
}
