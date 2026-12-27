// GitHub Pages: the portfolio is rendered from content.json. Edits occur in GitHub,
// guarded by repository permissions; nothing on the public page can write to the repository.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const s=v=>String(v??'');
const list=v=>Array.isArray(v)?v.map(s):[];
function safeLink(v){try{const u=new URL(s(v));return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password?u.href:''}catch{return ''}}
function coverPath(e){const path=s(e.cover);return /^assets\/[A-Za-z0-9_/-]+\.(png|jpe?g|webp)$/i.test(path)&&!path.includes('..')?path:''}
const detail=e=>'article.html?id='+encodeURIComponent(s(e.id));
const link=e=>e.body?detail(e):safeLink(e.url)||detail(e);
const category=e=>s(e.category)||'General';
const year=e=>s(e.date).slice(0,4)||'Additional lab';
const tags=e=>'<div class="taglist">'+list(e.tags).slice(0,12).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
function diagram(){return '<div class="diagram" aria-label="Cloud SOC architecture: Wazuh and Suricata to Shuffle to TheHive and Slack"><span class="diagram-label">SOC PIPELINE / LAB</span><div class="node-group"><div>Wazuh<span>Endpoint</span></div><div>Suricata<span>Network</span></div></div><div class="connector"></div><div class="node accent-node">Shuffle SOAR<span>Enrich &amp; triage</span></div><div class="connector"></div><div class="node-group"><div>TheHive<span>Case</span></div><div>Slack<span>Notify</span></div></div></div>'}
const icon='<svg viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="34" rx="4"/><path d="M4 16h40M13 26l-5 4 5 4m22-8 5 4-5 4M27 23l-6 14"/></svg>';
function project(e){
 const title=esc(e.title),summary=esc(e.summary),href=esc(link(e)),repo=safeLink(e.url),cover=coverPath(e),meta=esc(category(e))+' · '+esc(year(e)),keyword=esc([e.title,e.summary,e.category,...list(e.tags)].join(' '));
 const actions=(repo?'<a href="'+esc(repo)+'">GitHub</a>':'')+(safeLink(e.secondary)?'<a href="'+esc(safeLink(e.secondary))+'">Build write-up</a>':'')+(e.body?'<a href="'+detail(e)+'">Details</a>':'');
 if(e.featured)return '<article class="featured searchable" data-kind="project" data-keywords="'+keyword+'"><div class="feature-main"><div class="meta"><span class="badge">Featured</span><span>'+meta+'</span></div><h3><a href="'+href+'">'+title+'</a></h3><p>'+summary+'</p>'+tags(e)+'<div class="inline-actions">'+actions+'</div></div>'+(cover?'<img class="feature-cover" src="'+esc(cover)+'" alt="Project cover">':e.id==='project-1'?diagram():'<div class="feature-cover graphic-fallback">'+icon+'</div>')+'</article>';
 return '<article class="entry searchable" data-kind="project" data-keywords="'+keyword+'"><div class="entry-icon slate">'+(cover?'<img src="'+esc(cover)+'" alt="Project cover">':icon)+'</div><div class="entry-body"><div class="meta">'+meta+'</div><h3><a href="'+href+'">'+title+'</a></h3><p>'+summary+'</p><div class="entry-foot">'+tags(e)+(repo?'<a class="plain-link" href="'+esc(repo)+'">GitHub</a>':'')+'</div></div></article>';
}
function cats(e){const q=[category(e),...list(e.tags)].join(' ').toLowerCase();return [q.includes('blue team')||q.includes('soc')?'blue':'',q.includes('network')?'network':'',q.includes('open source')?'opensource':''].filter(Boolean).join(' ')}
function dateLabel(e){if(/^\d{4}-\d{2}-\d{2}$/.test(s(e.date))){const [y,m,d]=e.date.split('-');return '<strong>'+esc(d)+'</strong><span>'+esc(['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][Number(m)-1]||'')+' '+esc(y)+'</span>'}return '<strong>—</strong><span>'+esc(e.date||'ARTICLE')+'</span>'}
function writing(e){const keyword=esc([e.title,e.summary,e.category,...list(e.tags)].join(' ')),cover=coverPath(e);return '<article class="writeup searchable" data-kind="writing" data-category="'+cats(e)+'" data-keywords="'+keyword+'"><div class="write-date">'+dateLabel(e)+'</div><div><div class="meta">'+esc(e.meta||category(e))+'</div><h3><a href="'+esc(link(e))+'">'+esc(e.title)+'</a></h3><p>'+esc(e.summary)+'</p>'+(cover?'<img class="article-cover-thumb" src="'+esc(cover)+'" alt="Article cover">':'')+'</div></article>'}
function replaceEntries(section,kind,items,renderer){
 const host=document.querySelector(section),old=[...host.querySelectorAll('[data-kind="'+kind+'"]')];const placeholder=document.createElement('div');placeholder.dataset.contentGroup=kind;
 if(old.length){old[0].before(placeholder);old.forEach(el=>el.remove())}
 else host.append(placeholder);
 // All entry-sourced text and URL attributes are escaped; images have a restricted relative path.
 placeholder.innerHTML=items.map(renderer).join('');
}
try{
 const res=await fetch('content.json',{cache:'no-store'});if(!res.ok)throw Error('Content unavailable');
 const parsed=await res.json();if(!Array.isArray(parsed))throw Error('Expected array');
 const entries=parsed.filter(e=>e&&typeof e==='object'&&['project','writing'].includes(e.kind)&&e.status!=='draft'&&e.title).sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
 if(document.querySelector('#article-root')){
 const e=entries.find(x=>s(x.id)===new URLSearchParams(location.search).get('id'));
 if(!e){document.querySelector('#article-root').textContent='Article not found.'}
 else{document.title=s(e.title)+' | Anudev VP';const c=coverPath(e);document.querySelector('#article-root').innerHTML='<p class="eyebrow">'+esc(category(e))+' · '+esc(e.date)+'</p><h1>'+esc(e.title)+'</h1><p class="intro-copy">'+esc(e.summary)+'</p>'+(c?'<img class="detail-cover" src="'+esc(c)+'" alt="Cover image">':'')+esc(e.body).split(/\n\s*\n/).map(t=>'<p>'+t.replace(/\n/g,'<br>')+'</p>').join('')+tags(e)+(safeLink(e.url)?'<a class="button primary" href="'+esc(safeLink(e.url))+'">'+(e.kind==='project'?'View GitHub project':'Read original write-up')+'</a>':'')}
 }else{
 const p=entries.filter(e=>e.kind==='project'),w=entries.filter(e=>e.kind==='writing');
 replaceEntries('#projects','project',p,project);replaceEntries('#writing','writing',w,writing);
 const counts=document.querySelectorAll('.signals strong');if(counts.length>=2){counts[0].textContent=p.length;counts[1].textContent=w.length}
 const recent=document.querySelector('.right-rail .rail-card');if(recent)recent.innerHTML='<h3>Recently published</h3>'+[...entries].sort((a,b)=>s(b.date).localeCompare(s(a.date))).slice(0,4).map(e=>'<a href="'+esc(link(e))+'">'+esc(e.title)+'<span>'+esc(e.kind==='project'?'Project':'Write-up')+'</span></a>').join('');
 }
}catch{if(document.querySelector('#article-root'))document.querySelector('#article-root').textContent='Unable to load this article.'}
if(document.querySelector('#query'))await import('./app.js');
