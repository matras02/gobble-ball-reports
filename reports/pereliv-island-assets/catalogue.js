'use strict';
const filter=document.querySelector('#filters'), q=document.querySelector('#model-query'), size=document.querySelector('#scale-query'), status=document.querySelector('#shown-models'), models=[...document.querySelectorAll('[data-model]')];
const norm=(s)=>s.toLocaleLowerCase('ru').replaceAll('ё','е').trim();
function show(){
  const words=norm(q.value).split(/\s+/).filter(Boolean);
  let count=0;
  for(const node of models){
    const match=(!size.value||size.value===node.dataset.scale)&&words.every(part=>norm(node.dataset.search).includes(part));
    node.hidden=!match;if(match)count++;
  }
  status.textContent='Показано '+count+' из '+models.length+'.'+(count?'':' Попробуйте другое название или размер.');
}
filter.hidden=false;q.addEventListener('input',show);size.addEventListener('change',show);show();
