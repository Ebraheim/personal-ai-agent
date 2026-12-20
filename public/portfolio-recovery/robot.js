(() => {
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const main = document.querySelector('main[data-gradfolio-recovery]');
  if (!main || main.dataset.recoveryReady) return;
  main.dataset.recoveryReady = 'true';
  const heroStage = main.querySelector('.robot-blueprint-stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  const faces = '<i class="front"></i><i class="back"></i><i class="right"></i><i class="left"></i><i class="top"></i><i class="bottom"></i>';
  const makeRobot = guide => {
    const node = document.createElement('div');
    node.className = 'preview-robot-viewport' + (guide ? ' guide' : '');
    node.setAttribute('aria-hidden', 'true');
    node.innerHTML = '<div class="robot-3d-bounce"><div class="robot-3d-scene">' + ['leg l','leg r','body','head','arm l','arm r'].map(part => '<div class="robot-3d-part '+part+'">'+faces+'</div>').join('') + '</div></div>';
    return node;
  };
  $$('.scroll-robot', main).forEach(el => el.remove());
  const hero = makeRobot(false), guide = makeRobot(true);
  heroStage.append(hero); main.prepend(guide);
  const sections = $$('main section[id]');
  let last = null, frame = 0;
  function animateForScroll() {
    frame = 0;
    if (paused || reduce.matches) return;
    const y = scrollY, max = Math.max(1,document.documentElement.scrollHeight - innerHeight);
    const p = Math.max(0, Math.min(1, y/max)), w = Math.sin(y/19), stretch = (1+Math.sin(y/65))/2;
    guide.style.setProperty('--rail', (15+p*68)+'vh');
    for (const el of [guide,hero]) {
      el.style.setProperty('--heading', (-24+18*Math.sin(y/140))+'deg');
      el.style.setProperty('--bob', (-Math.abs(w)*6)+'px');
      el.style.setProperty('--arm-a', (w*23)+'deg');
      el.style.setProperty('--arm-b', (-w*23)+'deg');
      el.style.setProperty('--spread-l', (9+stretch*27)+'deg');
      el.style.setProperty('--spread-r', (-9-stretch*27)+'deg');
    }
    const active = sections.reduce((best, el) => {
      const d = el.getBoundingClientRect().top-innerHeight*.28;
      return d<=0 && (best===null || d>best.d) ? {el,d} : best;
    },null)?.el.id;
    if(active && last && active!==last) {
      const bounce = guide.querySelector('.robot-3d-bounce');
      bounce.getAnimations().forEach(anim=>anim.cancel());
      bounce.animate([{transform:'translateY(0) scale(1.10,.86)'},{transform:'translateY(-43px) rotateZ(-10deg) scale(.94,1.08)',offset:.39},{transform:'translateY(0) scale(1.12,.85)',offset:.79},{transform:'translateY(0) scale(1)'}],{duration:610,easing:'ease-out'});
      guide.dataset.lastJump=active;
    }
    if(active) last=active;
  }
  addEventListener('scroll',()=>{if(!frame) frame=requestAnimationFrame(animateForScroll)},{passive:true});
  const move = document.querySelector('#preview-motion');
  move?.addEventListener('click',()=>{
    paused = !paused;
    document.body.classList.toggle('motion-paused', paused);
    move.setAttribute('aria-pressed', String(paused));
    move.textContent = paused ? 'Resume robot' : 'Pause robot';
    if(!paused) animateForScroll();
  });
  const header=main.querySelector('header');
  const menu = $$('button',header).find(b=>b.textContent.includes('Menu'));
  if(menu){
    const nav = document.createElement('nav');
    nav.className='preview-menu';nav.hidden=true;nav.id='preview-mobile-navigation';nav.setAttribute('aria-label','Mobile portfolio navigation');
    $$('nav a[href^="#"]', header).forEach(a=>{const link=document.createElement('a');link.href=a.getAttribute('href');link.textContent=a.textContent;nav.append(link);});
    header.append(nav);menu.setAttribute('aria-controls',nav.id);
    const toggle = open => {nav.hidden=!open;nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'Close':'Menu';};
    menu.addEventListener('click',()=>toggle(nav.hidden));
    nav.addEventListener('click', e=>{if(e.target.closest('a'))toggle(false);});
    addEventListener('keydown', e=>{if(e.key==='Escape')toggle(false);});
  }
  const agent=main.querySelector('#agent');
  if(agent){
    const message=document.createElement('p');message.className='preview-agent-message';message.textContent='Preview only. The live AI assistant isn’t connected here.';
    agent.querySelector('form')?.append(message);
    const form=agent.querySelector('form');form?.addEventListener('submit',e=>{e.preventDefault();message.textContent='Try the Projects, Experience, or Skills links to explore the preview. Live AI replies are not enabled in this copy.';});
  }
  $$('button', main).filter(b=>/download cv/i.test(b.textContent)).forEach(b=>{b.disabled=true;b.title='CV download is disabled in this private preview';b.textContent='CV download in live version';});
  $$('main img').forEach(i=>{if(i.src.includes('127.0.0.1'))i.remove();});
  animateForScroll();
})();
