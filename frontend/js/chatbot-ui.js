
async function sendChat(){
 const msg=document.getElementById('chatMessage').value;
 const res=await fetch('/api/chatbot.php',{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({message:msg})
 });
 const data=await res.json();
 document.getElementById('chatResponse').innerText=data.response;
}
