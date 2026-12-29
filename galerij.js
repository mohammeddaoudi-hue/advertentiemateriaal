'use strict';
const grid=document.querySelector('.grid'),all=[...grid.children],filters=[...document.querySelectorAll('nav a')];
const modal=document.querySelector('dialog'),large=document.getElementById('large'),save=document.getElementById('save');
let current=[],index=0,x=0,y=0;
function filter(){
  if(modal.open)modal.close();
  const active=filters.find(a=>a.hash===location.hash)||filters[0],key=active.hash.slice(1);
  filters.forEach(a=>a===active?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  current=all.filter(a=>{
    a.hidden=key!=='alles'&&!a.dataset.f.split(' ').includes(key);
    return !a.hidden;
  });
  if(key==='ab')current.sort((a,b)=>a.dataset.pair-b.dataset.pair||a.dataset.name.localeCompare(b.dataset.name));
  grid.classList.toggle('pair',key==='ab');
  grid.append(...current);
}
function show(n){
  index=(n+current.length)%current.length;
  const tile=current[index];
  large.src=tile.href;
  large.alt=tile.querySelector('img').alt;
  save.href=tile.href;
  save.download=tile.dataset.name;
  document.getElementById('count').textContent=(index+1)+' / '+current.length;
  if(!modal.open)modal.showModal();
}
all.forEach(a=>a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();show(current.indexOf(a));
});
document.getElementById('close').onclick=()=>modal.close();
document.getElementById('prev').onclick=()=>show(index-1);
document.getElementById('next').onclick=()=>show(index+1);
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onkeydown=e=>{
  if(e.key==='ArrowRight')show(index+1);
  if(e.key==='ArrowLeft')show(index-1);
};
large.ontouchstart=e=>{x=e.touches.length===1?e.touches[0].clientX:null;y=e.touches[0].clientY};
large.ontouchend=e=>{
  if(x===null||e.touches.length)return;
  const d=e.changedTouches[0].clientX-x;
  if(Math.abs(d)>45&&Math.abs(d)>Math.abs(e.changedTouches[0].clientY-y))show(index+(d<0?1:-1));
};
window.addEventListener('hashchange',filter);
filter();
