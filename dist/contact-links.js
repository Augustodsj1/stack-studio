(() => {
  const config=window.STACK_CONTACT || {};
  const projects=window.STACK_PROJECTS || [];
  const phone=String(config.whatsappNumber || '').replace(/\D/g,'');
  const hasWhatsApp=/^\d{10,15}$/.test(phone);
  const formUrl=(params={})=>{const url=new URL('contato.html',location.href);url.hash='';url.search=new URLSearchParams(params).toString();return url.href;};
  const whatsapp=p=>`https://wa.me/${phone}?text=${encodeURIComponent(p?`Olá, Stack! Conheci o projeto ${p.name} no site e gostaria de uma demonstração e de conversar sobre como contratar ou adaptar essa solução para o meu negócio.`:'Olá, Stack! Vim pelo site e gostaria de conversar sobre uma ideia ou um desafio de software para o meu negócio.')}`;
  const projectHref=p=>hasWhatsApp?whatsapp(p):formUrl({projeto:p.id});
  window.StackContact={
    hasWhatsApp,
    projectHref,
    openProject(id){if(projects.some(p=>p.id===id))location.assign(formUrl({projeto:id}));},
    openSolution(index){location.assign(formUrl({objetivo:({1:'ideia',2:'ideia',3:'mvp',4:'dor',5:'evolucao'})[index] || 'conversa'}));}
  };
  const fab=document.querySelector('.contact-fab'),bubble=document.querySelector('#contact-bubble');
  if(!fab||!bubble)return;
  let currentProject=projects[0];
  if(hasWhatsApp){fab.setAttribute('aria-label','Conversar com a Stack pelo WhatsApp');fab.querySelector('span').textContent='Fale no WhatsApp';fab.querySelector('svg').innerHTML='<path d="M20.4 11.8a8.4 8.4 0 0 1-12.2 7.5L3.5 20.5l1.3-4.6a8.4 8.4 0 1 1 15.6-4.1Z"/><path d="M8 7.5c-.8 1.2.1 3.4 2 5.2s4 2.7 5.1 1.8l1-1.2-2.5-1.3-1 1c-1.3-.6-2.4-1.7-3-3l1-1L9.3 6.6Z"/>';}
  function refresh(){const a=document.querySelector('#float-project-link');a.textContent=`Conversar sobre ${currentProject?.name || 'um projeto'} ↗`;a.href=currentProject?projectHref(currentProject):formUrl();a.target=hasWhatsApp?'_blank':'_self';a.rel=hasWhatsApp?'noopener noreferrer':'';}
  const close=()=>{bubble.hidden=true;fab.setAttribute('aria-expanded','false');};
  fab.addEventListener('click',()=>{bubble.hidden=!bubble.hidden;fab.setAttribute('aria-expanded',String(!bubble.hidden));refresh();});
  bubble.querySelector('.bubble-close').addEventListener('click',()=>{close();fab.focus();});
  document.querySelector('#float-project-link').addEventListener('click',close);
  const general=document.querySelector('#float-general-link');general.href=hasWhatsApp?whatsapp(null):formUrl({objetivo:'conversa'});if(hasWhatsApp){general.target='_blank';general.rel='noopener noreferrer';}general.addEventListener('click',close);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bubble.hidden){close();fab.focus();}});
  document.addEventListener('stack:project',e=>{currentProject=e.detail;refresh();});refresh();
})();
