(() => {
  const root = document.querySelector('#possibilidades');
  if (!root || !window.STACK_PROJECTS?.length) return;
  const projects = window.STACK_PROJECTS;
  let selected = 0;
  const tabs = root.querySelector('.showcase-tabs');
  const panel = root.querySelector('#showcase-panel');
  const details = root.querySelector('.showcase-details');
  const name = root.querySelector('#showcase-title');
  const counter = root.querySelector('.showcase-counter');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animation;
  tabs.innerHTML = projects.map((p, i) => `<button type="button" role="tab" id="project-tab-${p.id}" aria-controls="showcase-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-index="${i}"><span class="tab-index">0${i + 1}</span>${p.label || p.name}<span class="tab-indicator" aria-hidden="true">↗</span></button>`).join('');
  function render(index, focus = false, direction = 1, initial = false) {
    selected = (index + projects.length) % projects.length;
    const p = projects[selected];
    animation?.cancel();
    tabs.querySelectorAll('button').forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === selected));
      b.tabIndex = i === selected ? 0 : -1;
      if (focus && i === selected) b.focus({ preventScroll: true });
    });
    root.style.setProperty('--project-color', p.color);
    root.style.setProperty('--project-tint', p.tint);
    panel.setAttribute('aria-labelledby', `project-tab-${p.id}`);
    name.textContent = p.name;
    root.querySelector('.showcase-category').textContent = p.category;
    root.querySelector('.showcase-intro').textContent = p.intro;
    root.querySelector('.showcase-social')?.remove();
    if (p.instagramUrl) {
      const social = document.createElement('a');
      social.className = 'showcase-social';
      social.href = p.instagramUrl;
      social.target = '_blank';
      social.rel = 'noopener noreferrer';
      social.setAttribute('aria-label', `Conheça ${p.name} no Instagram ${p.instagramHandle} (abre em nova aba)`);
      social.innerHTML = '<span class="instagram-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.9" r="1" fill="currentColor" stroke="none"/></svg></span><span class="instagram-copy"><small>CONHEÇA NO INSTAGRAM</small><span></span></span><span class="instagram-arrow" aria-hidden="true">↗</span>';
      social.querySelector('.instagram-copy > span').textContent = p.instagramHandle;
      root.querySelector('.showcase-info').append(social);
    }
    root.querySelector('.showcase-description').textContent = p.description;
    root.querySelector('.showcase-actions')?.remove();
    const actions=document.createElement('div');
    actions.className='showcase-actions';
    if (p.demoUrl) {
      const link = document.createElement('a');
      link.className = 'showcase-demo text-link';
      link.href = p.demoUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Explorar protótipo ↗';
      actions.append(link);
    }
    const contact=document.createElement('a');
    contact.className='project-contact';
    contact.href=window.StackContact?.projectHref(p) || '#contato';
    contact.textContent=window.StackContact?.hasWhatsApp ? 'Conversar sobre este projeto no WhatsApp ↗' : 'Quero conversar sobre este projeto ↗';
    if(window.StackContact?.hasWhatsApp){contact.target='_blank';contact.rel='noopener noreferrer';}
    contact.addEventListener('click',e=>{if(!window.StackContact?.hasWhatsApp){e.preventDefault();window.StackContact?.openProject(p.id);}});
    actions.append(contact);
    details.before(actions);
    const visual=root.querySelector('.showcase-visual');
    visual.classList.toggle('terminal-project',p.presentation==='terminal');
    visual.querySelector('.terminal-intro')?.remove();
    if(p.presentation==='terminal'){
      const intro=document.createElement('div');intro.className='terminal-intro';
      const label=document.createElement('small'),title=document.createElement('h3'),caption=document.createElement('p');
      label.textContent='O SOFTWARE ENCONTRA A OPERAÇÃO';title.textContent=p.name;caption.textContent=p.intro;
      intro.append(label,title,caption);visual.append(intro);
    }
    document.dispatchEvent(new CustomEvent('stack:project',{detail:p}));
    root.querySelector('.showcase-image-note').textContent = p.webImage || p.mobileImage
      ? 'TELAS DO PROTÓTIPO · DADOS DEMONSTRATIVOS'
      : 'COMPOSIÇÃO ILUSTRATIVA · OS PRINTS REAIS SERÃO ADICIONADOS EM BREVE';
    root.querySelector('.showcase-visual').classList.toggle('showing-prototype', Boolean(p.webImage || p.mobileImage));
    counter.textContent = `${String(selected + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
    root.querySelector('.showcase-status').textContent = `Projeto ${selected + 1} de ${projects.length}: ${p.name}`;
    details.open = false;
    root.querySelectorAll('[data-project-name]').forEach(el => el.textContent = p.name);
    ['web', 'mobile'].forEach(type => {
      const screen = root.querySelector(`[data-screen="${type}"]`);
      screen.querySelector('img')?.remove();
      screen.classList.remove('has-image');
      if (p[`${type}Image`]) {
        const img = document.createElement('img');
        img.alt = `Tela ${type === 'web' ? 'web' : 'mobile'} do ${p.name}`;
        img.addEventListener('load', () => { if (img.isConnected) screen.classList.add('has-image'); }, { once: true });
        img.src = p[`${type}Image`];
        screen.append(img);
      }
    });
    if (!initial && !reduced.matches) {
      animation = panel.animate([
        { opacity: 0, transform: `translateX(${direction * 32}px) scale(.985)` },
        { opacity: 1, transform: 'translateX(0) scale(1)' }
      ], { duration: 480, easing: 'cubic-bezier(.2,.7,.25,1)' });
    }
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b && Number(b.dataset.index) !== selected) render(Number(b.dataset.index), false, Number(b.dataset.index) > selected ? 1 : -1); });
  tabs.addEventListener('keydown', e => {
    let next;
    if (e.key === 'ArrowRight') next = selected + 1;
    else if (e.key === 'ArrowLeft') next = selected - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = projects.length - 1;
    else return;
    e.preventDefault(); render(next, true, next > selected ? 1 : -1);
  });
  root.querySelector('[data-project-prev]').addEventListener('click', () => render(selected - 1, false, -1));
  root.querySelector('[data-project-next]').addEventListener('click', () => render(selected + 1, false, 1));
  let touch;
  panel.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') touch = { x: e.clientX, y: e.clientY }; });
  panel.addEventListener('pointerup', e => {
    if (!touch) return;
    const dx = e.clientX - touch.x, dy = e.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) render(selected + (dx < 0 ? 1 : -1), false, dx < 0 ? 1 : -1);
  });
  panel.addEventListener('pointercancel', () => { touch = null; });
  render(0, false, 1, true);
})();
