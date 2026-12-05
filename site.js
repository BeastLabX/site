'use strict';
for(const button of document.querySelectorAll('[data-scroll]')){button.addEventListener('click',()=>{const gallery=button.closest('section').querySelector('.screens');gallery.scrollBy({left:Number(button.dataset.scroll)*Math.max(200,gallery.clientWidth*.75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});}
if(typeof HTMLDialogElement!=='undefined'&&typeof HTMLDialogElement.prototype.showModal==='function'){
 const dialog=document.createElement('dialog');dialog.setAttribute('aria-labelledby','image-title');dialog.innerHTML='<div class="dialog-top"><strong id="image-title"></strong><button type="button" aria-label="Close image">Close ×</button></div><img alt="">';document.body.append(dialog);let last;
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{if(last)last.focus();});
 document.querySelectorAll('a.zoom').forEach(link=>link.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();last=link;dialog.querySelector('strong').textContent=link.dataset.title;const img=dialog.querySelector('img');img.src=link.href;img.alt=link.querySelector('img').alt;dialog.showModal();}));
}
