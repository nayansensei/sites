
const q=document.getElementById('q');
if(q){q.addEventListener('input',()=>{const v=q.value.toLowerCase();let n=0;
 document.querySelectorAll('.file').forEach(el=>{const hit=el.textContent.toLowerCase().includes(v);
 el.classList.toggle('hidden-row',!hit); if(hit)n++;});
 const c=document.getElementById('shown'); if(c)c.textContent=v?(' — '+n+' shown'):'';});}
