(()=> {
  const KEY='elif-os-v2-state';
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
  const write=s=>localStorage.setItem(KEY,JSON.stringify(s));
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function inject(){
    const view=document.querySelector('#view');if(!view)return;
    if(view.dataset.page==='goals')view.querySelectorAll('input[data-goal]').forEach(x=>{if(x.parentElement.querySelector('[data-elif-delete]'))return;const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='delete goal';b.dataset.elifDelete='goal:'+x.dataset.goal;x.insertAdjacentElement('afterend',b)});
    if(view.dataset.page==='projects')view.querySelectorAll('[data-add-project-task]').forEach(x=>{if(x.parentElement.querySelector('[data-elif-delete]'))return;const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='delete project';b.dataset.elifDelete='project:'+x.dataset.addProjectTask;x.insertAdjacentElement('afterend',b)});
    if(view.dataset.page==='habits')view.querySelectorAll('[data-habit]').forEach(x=>{if(x.parentElement.querySelector('[data-elif-delete]'))return;const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='delete habit';b.dataset.elifDelete='habit:'+x.dataset.habit;x.insertAdjacentElement('afterend',b)});
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-elif-delete]');if(!b)return;
    e.preventDefault();e.stopImmediatePropagation();
    const [type,id]=b.dataset.elifDelete.split(':');
    const modal=document.querySelector('#modal');if(!modal)return;
    modal.innerHTML='<div class="modalbox"><button class="close" type="button" data-elif-dismiss>×</button><span class="eyebrow">ELIF OS</span><h2>Delete '+type+'?</h2><p>This removes the record from this device. Existing historical logs are kept.</p><div class="actions"><button class="ghost" type="button" data-elif-dismiss>Keep</button><button class="primary" type="button" data-elif-confirm="'+esc(type+':'+id)+'">Delete</button></div></div>';modal.classList.add('open');
  },true);
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-elif-dismiss]')){e.preventDefault();e.stopImmediatePropagation();document.querySelector('#modal')?.classList.remove('open');return}
    const b=e.target.closest('[data-elif-confirm]');if(!b)return;
    e.preventDefault();e.stopImmediatePropagation();
    const [type,id]=b.dataset.elifConfirm.split(':'),s=read(),key={goal:'goals',project:'projects',habit:'habits'}[type];
    if(key)s[key]=(s[key]||[]).filter(x=>x.id!==id);
    if(type==='habit'&&s.habitLog)delete s.habitLog[id];
    write(s);document.querySelector('#modal')?.classList.remove('open');
    const page=document.querySelector('#view')?.dataset.page||'home';
    if(window.ELIFNavigate)window.ELIFNavigate(page);else window.render?.();
  },true);
  const observer=new MutationObserver(inject);observer.observe(document.body,{childList:true,subtree:true});window.addEventListener('load',()=>setTimeout(inject,100));setTimeout(inject,200);
  window.ELIFStabilityFix={inject};
})();