const root=document.documentElement;
const theme=document.querySelector('#theme');
function applyTheme(name){root.dataset.theme=name;theme.setAttribute('aria-label',name==='dark'?'Switch to light mode':'Switch to dark mode');}
let saved;
try{saved=localStorage.getItem('portfolio-theme')}catch{}
applyTheme(saved==='dark'?'dark':'light');
theme.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('portfolio-theme',next)}catch{}});
const query=document.querySelector('#query'),filters=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.searchable')],empty=document.querySelector('#no-results');
let selected='all';
function filter(){const q=query.value.trim().toLowerCase();let matches=0;for(const card of cards){const hit=!q||((card.textContent+' '+card.dataset.keywords).toLowerCase().includes(q));const category=card.dataset.kind!=='writing'||selected==='all'||card.dataset.category.split(' ').includes(selected);card.hidden=!(hit&&category);if(!card.hidden)matches++;}empty.hidden=matches!==0;}
query.addEventListener('input',filter);
query.addEventListener('keydown',e=>{if(e.key==='Enter'){document.querySelector('#projects').scrollIntoView();}});
for(const b of filters)b.addEventListener('click',()=>{selected=b.dataset.filter;for(const x of filters){x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))}filter()});
for(const a of document.querySelectorAll('[data-search]'))a.addEventListener('click',()=>{query.value=a.dataset.search;selected='all';for(const x of filters){x.classList.toggle('active',x.dataset.filter==='all');x.setAttribute('aria-pressed',String(x.dataset.filter==='all'))}filter()});
const anchors=[...document.querySelectorAll('.nav a')];
function activate(id){for(const a of anchors){const active=a.getAttribute('href')==='#'+id;a.classList.toggle('active',active);if(active){a.setAttribute('aria-current','location');document.querySelector('#crumb').textContent=a.textContent.trim()}else a.removeAttribute('aria-current')}}
for(const a of anchors)a.addEventListener('click',()=>{activate(a.hash.slice(1))});
const sections=[...document.querySelectorAll('main section[id]')];
let ticking=false;function sync(){let id='home';for(const section of sections){if(section.getBoundingClientRect().top<160)id=section.id}activate(id);ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(sync)}},{passive:true});sync();
