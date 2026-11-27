import { identity, nav } from './data';
export function initInteractions():()=>void {
  const controller = new AbortController();
  const signal = controller.signal;
  const menu = document.querySelector<HTMLButtonElement>('#menu-toggle');
  const navigation = document.querySelector<HTMLElement>('#navigation');
  const back = document.querySelector<HTMLButtonElement>('#back-top');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const closeMenu = () => { navigation?.classList.remove('open'); menu?.setAttribute('aria-expanded','false'); menu?.setAttribute('aria-label','Open navigation'); };
  menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeMenu();return;}navigation?.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');},{signal});
  navigation?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu,{signal}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}},{signal});
  document.addEventListener('click',e=>{if(e.target instanceof Node&&!menu?.contains(e.target)&&!navigation?.contains(e.target))closeMenu();},{signal});
  window.addEventListener('resize',()=>{if(window.innerWidth>980)closeMenu();},{signal});
  const sections=nav.map(n=>document.getElementById(n.toLowerCase())).filter((s):s is HTMLElement=>!!s);
  const links=Array.from(navigation?.querySelectorAll<HTMLAnchorElement>('a')??[]);
  let scheduled=false;
  const update=()=>{scheduled=false;let current=sections[0]?.id;const offset=Math.min(window.innerHeight*.35,210);for(const s of sections){if(s.getBoundingClientRect().top<=offset)current=s.id;}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-5)current='contact';for(const a of links){const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}if(back)back.hidden=window.scrollY<650;};
  const requestUpdate=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
  window.addEventListener('scroll',requestUpdate,{passive:true,signal});window.addEventListener('resize',requestUpdate,{signal});update();
  back?.addEventListener('click',()=>{window.scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'});document.querySelector<HTMLAnchorElement>('.navbar .brand')?.focus({preventScroll:true});},{signal});
  let observer:IntersectionObserver|undefined;
  if(!reduced.matches&&'IntersectionObserver' in window){const items=document.querySelectorAll<HTMLElement>('.section-head,.about-card,.experience-card,.skill-card,.project-card,.education-card,.cert-card,.interests-card');observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer?.unobserve(entry.target);}}},{threshold:.08});document.documentElement.classList.add('reveal-ready');items.forEach(el=>{if(el.getBoundingClientRect().top>=window.innerHeight){el.classList.add('reveal');observer?.observe(el);}});}
  const motion=document.querySelector<HTMLElement>('.skills-motion');
  const pause=document.querySelector<HTMLButtonElement>('#skills-pause');
  pause?.addEventListener('click',()=>{const paused=motion?.classList.toggle('is-paused')??false;pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Resume slides':'Pause slides';},{signal});
  const copy=document.querySelector<HTMLButtonElement>('#copy-email');const copyStatus=document.getElementById('copy-status');
  copy?.addEventListener('click',async()=>{try{if(!navigator.clipboard)throw Error('Unavailable');await navigator.clipboard.writeText(identity.email);if(copyStatus)copyStatus.textContent='Email copied to clipboard.';}catch{if(copyStatus)copyStatus.textContent='Could not copy automatically. Select the email address and copy it manually.';}},{signal});
  const form=document.querySelector<HTMLFormElement>('#contact-form');const status=document.getElementById('form-status');
  form?.addEventListener('input',e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)e.target.setCustomValidity('');if(status)status.textContent='';},{signal});
  form?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const field=(key:string)=>String(data.get(key)??'').trim();for(const key of ['name','subject','message']){const input=form.elements.namedItem(key);if(input instanceof HTMLInputElement||input instanceof HTMLTextAreaElement){const min=key==='message'?10:1;input.setCustomValidity(field(key).length<min?(key==='message'?'Please enter at least 10 characters.':'Please enter a value. '):'');}}if(!form.reportValidity()){if(status)status.textContent='Please review the highlighted fields.';return;}const body=`Name: ${field('name')}\nEmail: ${field('email')}\n\n${field('message')}`;const url=`mailto:${identity.email}?subject=${encodeURIComponent(field('subject'))}&body=${encodeURIComponent(body)}`;if(status)status.textContent='Email draft requested. Nothing has been sent. If your email app does not open, use the email address above.';try{const draft=document.createElement('a');draft.href=url;draft.click();}catch{if(status)status.textContent='Could not open your email app. Please use the email address above.';}},{signal});
  form?.addEventListener('invalid',()=>{if(status)status.textContent='Please review the highlighted fields.';},{capture:true,signal});
  const year=document.getElementById('copyright-year');if(year)year.textContent=String(new Date().getFullYear());
  return ()=>{controller.abort();observer?.disconnect();document.documentElement.classList.remove('reveal-ready');};
}
