(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const config = window.STACK_CONTACT || {};
  const projects = window.STACK_PROJECTS || [];
  const names = { ideia:'Tirar uma ideia do papel', dor:'Resolver um problema na operação', produto:'Conhecer um software da Stack', mvp:'Construir um MVP', evolucao:'Evoluir um sistema existente', conversa:'Entender as possibilidades' };
  const stages = ['Seu objetivo','Seu momento','Seu cenário','Seu prazo','Sobre você','Seu contato'];
  const panels = [...form.querySelectorAll('[data-lead-step]')];
  const field = name => form.elements.namedItem(name);
  const status = form.querySelector('#form-status');
  const next = form.querySelector('#lead-next'), back = form.querySelector('#lead-back'), send = form.querySelector('#lead-submit');
  let step = 0, currentProject = projects[0], busy = false, advanceTimer;
  const phone = String(config.whatsappNumber || '').replace(/\D/g,'');
  const hasWhatsApp = /^\d{10,15}$/.test(phone);
  const hasEndpoint = /^https:\/\//.test(config.leadEndpoint || '');
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.leadEmail || '');
  const projectSelect = field('projeto');
  projects.forEach(p => { const o=document.createElement('option'); o.value=p.id; o.textContent=p.name; projectSelect.append(o); });
  const projectChoices=document.querySelector('.survey-project-choices');
  projects.forEach((p,i)=>{
    const label=document.createElement('label');label.className='intent-option';label.dataset.autoNext='';label.style.setProperty('--choice-color',p.color);
    const input=document.createElement('input');input.type='radio';input.name='projetoEscolha';input.value=p.id;
    const color=document.createElement('span');color.className='project-choice-color';color.setAttribute('aria-hidden','true');
    const content=document.createElement('span'),title=document.createElement('b'),desc=document.createElement('small'),number=document.createElement('i');
    title.textContent=p.name;title.className='project-choice-name';desc.textContent=p.intro;number.textContent=`0${i+1} ↗`;
    content.append(title,desc);label.append(input,color,content,number);projectChoices.append(label);
  });
  function whatsapp(p) {
    const message = p ? `Olá, Stack! Conheci o projeto ${p.name} no site e gostaria de uma demonstração e de conversar sobre como contratar ou adaptar essa solução para o meu negócio.` : 'Olá, Stack! Vim pelo site e gostaria de conversar sobre uma ideia ou um desafio de software para o meu negócio.';
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }
  function syncIntent() {
    const product = field('objetivo').value === 'produto';
    document.querySelector('#lead-project-field').hidden = !product;
    document.querySelector('#lead-moment-field').hidden = product;
    document.querySelector('#survey-stage-title').innerHTML=product?'Qual projeto chamou <em>sua atenção?</em>':'Em que momento <em>você está?</em>';
    document.querySelector('#survey-stage-hint').textContent=product?'Escolha o software que você quer conhecer de perto.':'Não existe resposta certa. Só o seu ponto de partida.';
    form.querySelectorAll('[name="momento"]').forEach((el,i)=>el.required=!product&&i===0);
    projectSelect.required = product;
    form.querySelectorAll('[name="projetoEscolha"]').forEach(el=>el.checked=el.value===projectSelect.value);
    document.querySelector('#lead-context').hidden = !product || !projectSelect.value;
    document.querySelector('#lead-context').textContent = product && projectSelect.value ? `Vamos conversar sobre ${projects.find(p=>p.id===projectSelect.value)?.name || ''}.` : '';
  }
  function data() {
    const f = new FormData(form);
    return { objetivo:names[f.get('objetivo')] || '', projeto: f.get('objetivo')==='produto' ? projects.find(p=>p.id===f.get('projeto'))?.name || '' : '', momento:f.get('objetivo')==='produto'?'Quero conhecer ou contratar um software da Stack':f.get('momento') || '', mensagem:String(f.get('mensagem') || '').trim(), prazo:f.get('prazo') || '', nome:String(f.get('nome') || '').trim(), empresa:String(f.get('empresa') || '').trim(), email:String(f.get('email') || '').trim(), telefone:String(f.get('telefone') || '').trim(), preferencia:f.get('preferencia') || '', consentimento:field('consentimento').checked ? 'Autorizado: contato sobre este pedido' : '', origem:location.origin + location.pathname + location.search };
  }
  const labels = {objetivo:'O que busca',projeto:'Projeto de interesse',momento:'Momento atual',mensagem:'Cenário',prazo:'Quando começar',nome:'Nome',empresa:'Empresa',email:'E-mail',telefone:'WhatsApp',preferencia:'Contato preferido',consentimento:'Autorização',origem:'Origem'};
  function summary(d) { return 'NOVO PEDIDO · STACK\n\n' + Object.entries(d).filter(([,v])=>v).map(([k,v])=>`${labels[k]}: ${v}`).join('\n\n'); }
  function review() {
    const dl=form.querySelector('#lead-review'); dl.replaceChildren();
    Object.entries(data()).filter(([k,v])=>v && !['origem','consentimento'].includes(k)).forEach(([k,v])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=labels[k];dd.textContent=v;dl.append(dt,dd);});
    send.firstChild.textContent = hasEndpoint ? 'Enviar pedido à Stack ' : hasEmail ? 'Preparar e-mail ' : 'Copiar meu pedido ';
    document.querySelector('#lead-delivery-note').textContent = hasEndpoint ? 'As informações serão enviadas à equipe da Stack para responder ao seu pedido.' : hasEmail ? 'Seu aplicativo de e-mail abrirá com este resumo preenchido. Revise e confirme o envio por lá.' : 'O envio direto estará disponível em breve. Por enquanto, você pode copiar o resumo do seu pedido.';
  }
  function show(i, focus=true) {
    clearTimeout(advanceTimer);step=i;panels.forEach((p,j)=>{p.hidden=j!==i;p.classList.remove('survey-transition');});
    document.querySelector('#lead-step-label').textContent=i===6?'Seu resumo · Pronto para conversar':`Pergunta ${i+1} de 6 · ${stages[i]}`;
    const percentage=Math.round(Math.min(i+1,6)/6*100);
    document.querySelector('#survey-percentage').textContent=`${percentage}%`;
    document.querySelector('.survey-meter>span').style.width=`${percentage}%`;
    document.querySelector('.survey-meter').setAttribute('aria-valuenow',String(Math.min(i+1,6)));
    form.querySelectorAll('.survey-dots i').forEach((el,j)=>el.classList.toggle('active',j<=i));
    back.hidden=i===0;next.hidden=i===6;send.hidden=i!==6;next.firstChild.textContent=i===5?'Conferir pedido ':'Continuar ';status.textContent='';syncIntent();if(i===6)review();
    panels[i].classList.add('survey-transition');
    if(i===2)document.querySelector('#survey-char-count').textContent=`${field('mensagem').value.length} / 1800`;
    if(focus){const legend=panels[i].querySelector('legend');legend.tabIndex=-1;legend.focus({preventScroll:true});}
  }
  function valid() {
    if(step===0 && !field('objetivo').value){status.textContent='Escolha a opção que mais combina com o que você busca.';return false;}
    if(step===1 && field('objetivo').value==='produto' && !projectSelect.value){status.textContent='Escolha o projeto que você gostaria de conhecer.';return false;}
    for(const el of panels[step].querySelectorAll('input,select,textarea')) {
      if(el.closest('[hidden]'))continue;
      if(!el.checkValidity()){el.reportValidity();return false;}
    }
    if(step===2 && field('mensagem').value.trim().length<15){status.textContent='Conte um pouco mais do cenário, com pelo menos 15 caracteres.';field('mensagem').focus();return false;}
    if(step===4 && field('nome').value.trim().length<2){status.textContent='Informe seu nome para continuarmos.';field('nome').focus();return false;}
    if(step===5 && field('telefone').value && (!/^\+?[\d\s().-]+$/.test(field('telefone').value) || !/^\d{10,15}$/.test(field('telefone').value.replace(/\D/g,'')))){status.textContent='Confira o telefone e inclua o DDD.';field('telefone').focus();return false;}
    return true;
  }
  next.addEventListener('click',()=>{if(valid())show(step+1);});
  back.addEventListener('click',()=>{if(!busy)show(step-1);});
  form.addEventListener('change',e=>{if(e.target.name==='projetoEscolha')projectSelect.value=e.target.value;if(['objetivo','projeto','projetoEscolha'].includes(e.target.name))syncIntent();if(e.target.name==='preferencia'){field('telefone').required=e.target.value==='WhatsApp';document.querySelector('#lead-phone-optional').hidden=field('telefone').required;}});
  form.addEventListener('click',e=>{const option=e.target.closest('[data-auto-next]');if(!option||!option.querySelector('input')?.checked||busy)return;const current=step;clearTimeout(advanceTimer);advanceTimer=setTimeout(()=>{if(step===current&&valid())show(step+1);},260);});
  field('mensagem').addEventListener('input',()=>{document.querySelector('#survey-char-count').textContent=`${field('mensagem').value.length} / 1800`;});
  form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'&&step<6&&e.target.tagName!=='BUTTON'){e.preventDefault();next.click();}});
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(busy)return; if(step!==6){if(valid())show(step+1);return;}
    if(field('_gotcha').value){status.textContent='Não foi possível enviar. Revise o formulário.';return;}
    const d=data(), text=summary(d);
    if(!hasEndpoint){
      if(hasEmail){const a=document.createElement('a');a.href=`mailto:${config.leadEmail}?subject=${encodeURIComponent('Contato Stack · '+(d.projeto||d.objetivo))}&body=${encodeURIComponent(text)}`;a.click();status.textContent='Pedido preparado. Revise e envie no seu aplicativo de e-mail.';}
      else {try{await navigator.clipboard.writeText(text);status.textContent='Resumo copiado. O pedido ainda não foi enviado à Stack.';}catch{status.textContent='Não foi possível copiar automaticamente. Selecione o resumo acima e copie.';}}
      return;
    }
    busy=true;send.disabled=true;back.disabled=true;status.textContent='Enviando seu pedido…';
    try {
      const response=await fetch(config.leadEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({...d,_subject:`Contato Stack · ${d.projeto||d.objetivo}`}),signal:AbortSignal.timeout(20000)});
      if(!response.ok)throw new Error('Falha no envio');
      status.textContent='Pedido enviado! A equipe da Stack vai responder pelo contato informado.';
      form.reset();field('telefone').required=false;document.querySelector('#lead-phone-optional').hidden=false;show(0,false);status.textContent='Pedido enviado! A equipe da Stack vai responder pelo contato informado.';
    }catch{status.textContent='Não conseguimos confirmar o envio. Suas respostas continuam aqui. Tente novamente em instantes.';}
    finally{busy=false;send.disabled=false;back.disabled=false;}
  });
  show(0,false);
  const params=new URLSearchParams(location.search);
  const selectedProject=projects.find(p=>p.id===params.get('projeto'));
  const selectedGoal=params.get('objetivo');
  if(selectedProject){field('objetivo').value='produto';projectSelect.value=selectedProject.id;show(2);}
  else if(Object.hasOwn(names,selectedGoal)){field('objetivo').value=selectedGoal;show(selectedGoal==='conversa'?0:1);}
})();