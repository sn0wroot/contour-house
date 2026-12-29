const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
const projects=[['assets/2.jpg','Светлый дом'],['assets/3.jpg','Тихая гостиная'],['assets/5.jpg','Дом у сада'],['assets/4.jpg','Линии света']];
const box=document.querySelector('#lightbox'),image=document.querySelector('#large'),caption=document.querySelector('#caption');let index=0;
function show(i){index=(i+projects.length)%projects.length;image.src=projects[index][0];image.alt=projects[index][1];caption.textContent=projects[index][1]+' · '+(index+1)+' / '+projects.length}
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{show(Number(b.dataset.photo));box.showModal()}));
document.querySelector('#close').onclick=()=>box.close();document.querySelector('#prev').onclick=()=>show(index-1);document.querySelector('#next').onclick=()=>show(index+1);
box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)});box.addEventListener('click',e=>{if(e.target===box)box.close()});
