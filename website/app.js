const menu = document.querySelector('.menu-toggle');
menu?.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); document.querySelector('#main-nav').classList.toggle('open', open); menu.querySelector('span').textContent = open ? '−' : '+'; });
document.querySelectorAll('#main-nav a').forEach(a => a.addEventListener('click', () => { menu.setAttribute('aria-expanded','false'); document.querySelector('#main-nav').classList.remove('open'); menu.querySelector('span').textContent='+'; }));
const workflow = {
 author: {title:'ON-PREMISES POLICY AUTHORING',html:`<div class="instruction">“Pick the green component and place it in the tray.”</div><pre class="code-block"><span class="code-muted"># Illustrative policy · constrained skill API</span>\npart = scene.find(<span class="code-green">"green component"</span>)\ntray = scene.find(<span class="code-green">"kit tray"</span>)\nskills.pick(part)\nskills.place(tray.slot(<span class="code-blue">1</span>))\nskills.verify_placement(part, tray)</pre>`},
 review: {title:'REVIEW & VALIDATION',html:`<div class="instruction">An explicit review point before the robot moves.</div><div class="review-list"><div class="review-row">Skill API &amp; policy checks<span>Static review</span></div><div class="review-row">Motion &amp; cell constraints<span>Simulation</span></div><div class="review-row">Task completion &amp; recovery<span>Hardware test</span></div><div class="review-row">Release the approved policy<span>Operator approval</span></div></div>`},
 run: {title:'LOCAL EXECUTION',html:`<div class="runtime-visual"><svg viewBox="0 0 80 80" aria-hidden="true"><rect x="12" y="12" width="56" height="56"/><rect x="24" y="24" width="32" height="32"/><path d="M20 6v6m20-6v6m20-6v6M20 68v6m20-6v6m20-6v6M6 20h6m-6 20h6m-6 20h6m56-40h6m-6 20h6m-6 20h6"/></svg><div><strong>Entirely on premises.</strong><small>Local generation, processing, and execution</small></div></div><div class="review-list"><div class="review-row">Policy generation &amp; processing<span>On premises</span></div><div class="review-row">Execution environment<span>On premises</span></div><div class="review-row">Cloud processing &amp; data transfer<span>None</span></div></div>`}
};
function setStep(step,focus=false){const data=workflow[step]; if(!data)return;document.querySelector('#panel-stage').textContent=data.title;document.querySelector('#workflow-content').innerHTML=data.html;document.querySelector('#workflow-panel').setAttribute('aria-labelledby','tab-'+step);document.querySelectorAll('[data-step]').forEach(t=>{const selected=t.dataset.step===step;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;t.querySelector('.tab-plus').textContent=selected?'−':'+';if(selected&&focus)t.focus();});}
document.querySelectorAll('[data-step]').forEach((t,index,tabs)=>{t.addEventListener('click',()=>setStep(t.dataset.step));t.addEventListener('keydown',e=>{let i=index;if(e.key==='ArrowDown'||e.key==='ArrowRight')i=(index+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')i=(index+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();setStep(tabs[i].dataset.step,true);});});
if(document.querySelector('#workflow-content'))setStep('author');
const applications={kitting:{title:'A complete kit. A verifiable result.',description:'Start with a fixed set of components and a known tray. Evaluate part selection, placement accuracy, cycle time, and recovery from missing parts.'},tending:{title:'A scoped sequence around your machine.',description:'Define the part, fixture, machine signals, and access constraints. Evaluate loading consistency, cycle time, interlocks, and recovery before expanding the task.'},handling:{title:'The right part. The right destination.',description:'Begin with known objects and bounded pick and place locations. Evaluate detection, grasp success, placement tolerance, and behavior when a part is out of position.'}};
const applicationVisuals={kitting:{name:'KITTING',alt:'Schematic of a robot assembling parts into a kit tray'},tending:{name:'MACHINE TENDING',alt:'Schematic of a robot beside a machine with a fixture and interlocks'},handling:{name:'PICK & PLACE',alt:'Schematic of a robot picking a known part from a conveyor'}};
document.querySelectorAll('[data-application]').forEach(card=>card.addEventListener('click',()=>{document.querySelectorAll('[data-application]').forEach(c=>{const selected=c===card;c.classList.toggle('active',selected);c.setAttribute('aria-pressed',String(selected));const symbol=c.querySelector('b');if(symbol)symbol.textContent=selected?'−':'+';});const key=card.dataset.application;const item=applications[key];document.querySelector('#application-title').textContent=item.title;document.querySelector('#application-description').textContent=item.description;const image=document.querySelector('#application-illustration');image.src='/assets/cell-'+key+'.svg';image.alt=applicationVisuals[key].alt;document.querySelector('#application-frame-name').textContent=applicationVisuals[key].name;}));
const play=document.querySelector('.scene-play');play?.addEventListener('click',()=>{const active=play.getAttribute('aria-pressed')!=='true';play.setAttribute('aria-pressed',String(active));play.setAttribute('aria-label',active?'Pause concept animation':'Play concept animation');document.querySelector('.hero-art').classList.toggle('scene-running',active);play.innerHTML=active?'<svg viewBox="0 0 24 24"><path d="M7 6h3v12H7zm7 0h3v12h-3z"/></svg>':'<svg viewBox="0 0 24 24"><path d="m9 6 10 6-10 6Z"/></svg>';});
const dialog=document.querySelector('#brief-dialog');
document.querySelectorAll('[data-open-brief]').forEach(b=>b.addEventListener('click',()=>{dialog.showModal();document.body.classList.add('modal-open');}));
document.querySelector('.close-dialog')?.addEventListener('click',()=>dialog.close());dialog?.addEventListener('close',()=>document.body.classList.remove('modal-open'));dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelector('#brief-form')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);const content=`CELERIS ROBOTICS — PILOT BRIEF\nPrepared ${new Date().toISOString().slice(0,10)}\n\nORGANIZATION\n${d.get('organization').trim()}\n\nTASK\n${d.get('task').trim()}\n\nCELL SETUP\n${d.get('setup').trim()}\n\nSUCCESS CRITERIA\n${d.get('success').trim()}\n\nDISCUSSION POINTS\n- Robot and tooling compatibility\n- Data flow and on-premises requirements\n- Safety assessment and operator approval\n- Cycle time, task quality, and recovery tests\n\nPrepared locally. This brief has not been submitted to Celeris.\n`;const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='celeris-pilot-brief.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);e.target.querySelector('.form-status').textContent='Your brief is ready. Keep it for your team’s pilot discussion.';});

// Keep section navigation in step with the reader's position.
const sectionLinks = [...document.querySelectorAll('#main-nav a[href^="#"]')];
const navSections = sectionLinks.map(link => document.querySelector(link.hash)).filter(Boolean);
if ('IntersectionObserver' in window) {
  const visibleSections = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visibleSections.add(entry.target) : visibleSections.delete(entry.target));
    const active = navSections.find(section => visibleSections.has(section));
    sectionLinks.forEach(link => {
      if (active && link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -35% 0px', threshold: 0 });
  navSections.forEach(section => observer.observe(section));
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    document.querySelector('#main-nav').classList.remove('open');
    menu.querySelector('span').textContent = '+';
    menu.focus();
  }
});
