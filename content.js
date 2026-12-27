export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const s=v=>String(v??'');
const list=v=>Array.isArray(v)?v.map(s):[];
export function safeLink(v){try{const u=new URL(s(v));return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
export function coverPath(e){const path=s(e.cover);return /^assets\/[A-Za-z0-9_/-]+\.(png|jpe?g|webp)$/i.test(path)&&!path.includes('..')?path:''}
export const detail=e=>'article.html?id='+encodeURIComponent(s(e.id));
export const entryLink=e=>e.body?detail(e):safeLink(e.url)||detail(e);
const category=e=>s(e.category)||'General';
const year=e=>s(e.date).slice(0,4)||'Additional lab';
const tags=e=>'<div class="taglist">'+list(e.tags).slice(0,12).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
function diagram(){return '<div class="diagram" aria-label="Cloud SOC architecture: Wazuh and Suricata to Shuffle to TheHive and Slack"><span class="diagram-label">SOC PIPELINE / LAB</span><div class="node-group"><div>Wazuh<span>Endpoint</span></div><div>Suricata<span>Network</span></div></div><div class="connector"></div><div class="node accent-node">Shuffle SOAR<span>Enrich &amp; triage</span></div><div class="connector"></div><div class="node-group"><div>TheHive<span>Case</span></div><div>Slack<span>Notify</span></div></div></div>'}
const icon='<svg viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="34" rx="4"/><path d="M4 16h40M13 26l-5 4 5 4m22-8 5 4-5 4M27 23l-6 14"/></svg>';
function attrs(e){
 const data={id:e.id,date:e.date,entryCategory:e.category,entryUrl:e.url,secondary:e.secondary,cover:e.cover,tags:JSON.stringify(e.tags),meta:e.meta,order:e.order,featured:String(e.featured)};
 return Object.entries(data).map(([k,v])=>' data-'+k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())+'="'+esc(v)+'"').join('');
}
const bodyTemplate=e=>'<template class="entry-detail">'+esc(e.body)+'</template>';
const projectIcons={
 'project-2':'<svg viewBox="0 0 48 48"><rect x="4" y="9" width="15" height="15" rx="3"/><rect x="29" y="24" width="15" height="15" rx="3"/><path d="M19 17h11m-6-6 6 6-6 6M24 27v12m-5-5 5 5 5-5"/></svg>',
 'project-4':'<svg viewBox="0 0 48 48"><path d="M10 4h19l9 10v30H10zM29 4v10h9M16 23h16m-16 7h16m-16 7h10"/></svg>',
 'project-5':'<svg viewBox="0 0 48 48"><path d="M24 4 8 11v13c0 11 16 20 16 20s16-9 16-20V11z"/><rect x="18" y="21" width="12" height="10" rx="1"/></svg>'
};
function project(e){
 const title=esc(e.title),summary=esc(e.summary),href=esc(entryLink(e)),repo=safeLink(e.url),cover=coverPath(e),meta=esc(category(e))+' · '+esc(year(e)),keyword=esc([e.title,e.summary,e.category,e.meta,e.body,...list(e.tags)].join(' '));
 const actions=(repo?'<a href="'+esc(repo)+'">GitHub</a>':'')+(safeLink(e.secondary)?'<a href="'+esc(safeLink(e.secondary))+'">Build write-up</a>':'')+(e.body?'<a href="'+detail(e)+'">Details</a>':'');
 if(e.featured)return '<article class="featured searchable" data-kind="project"'+attrs(e)+' data-keywords="'+keyword+'"><div class="feature-main"><div class="meta"><span class="badge">Featured</span><span>'+meta+'</span></div><h3><a href="'+href+'">'+title+'</a></h3><p>'+summary+'</p>'+tags(e)+'<div class="inline-actions">'+actions+'</div></div>'+(cover?'<img class="feature-cover" src="'+esc(cover)+'" alt="Project cover">':e.id==='project-1'?diagram():'<div class="feature-cover graphic-fallback">'+icon+'</div>')+bodyTemplate(e)+'</article>';
 return '<article class="entry searchable" data-kind="project"'+attrs(e)+' data-keywords="'+keyword+'"><div class="entry-icon '+(e.id==='project-3'?'amber':'slate')+'">'+(cover?'<img src="'+esc(cover)+'" alt="Project cover">':(projectIcons[e.id]||icon))+'</div><div class="entry-body"><div class="meta">'+meta+'</div><h3><a href="'+href+'">'+title+'</a></h3><p>'+summary+'</p><div class="entry-foot">'+tags(e)+(repo?'<a class="plain-link" href="'+esc(repo)+'">GitHub</a>':'')+'</div></div>'+bodyTemplate(e)+'</article>';
}
function cats(e){const q=[category(e),...list(e.tags)].join(' ').toLowerCase();return [q.includes('blue team')||q.includes('soc')?'blue':'',q.includes('network')?'network':'',q.includes('open source')?'opensource':''].filter(Boolean).join(' ')}
function dateLabel(e){if(/^\d{4}-\d{2}-\d{2}$/.test(s(e.date))){const [y,m,d]=e.date.split('-');return '<strong>'+esc(d)+'</strong><span>'+esc(['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][Number(m)-1]||'')+' '+esc(y)+'</span>'}return '<strong>—</strong><span>'+esc(e.date||'ARTICLE')+'</span>'}
function writing(e){const keyword=esc([e.title,e.summary,e.category,e.meta,e.body,...list(e.tags)].join(' ')),cover=coverPath(e);return '<article class="writeup searchable" data-kind="writing"'+attrs(e)+' data-category="'+cats(e)+'" data-keywords="'+keyword+'"><div class="write-date">'+dateLabel(e)+'</div><div><div class="meta">'+esc(e.meta||category(e))+'</div><h3><a href="'+esc(entryLink(e))+'">'+esc(e.title)+'</a></h3><p>'+esc(e.summary)+'</p>'+(cover?'<img class="article-cover-thumb" src="'+esc(cover)+'" alt="Article cover">':'')+'</div>'+bodyTemplate(e)+'</article>'}

// Only published content is represented in the static HTML; no credentials or drafts.
export function normalizeEntry(input){
 const clean=(key,max,required=false)=>{
  const value=String(input[key]??'').trim();
  if((required&&!value)||value.length>max||/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value)) throw new Error('Invalid '+key+' (maximum '+max+' characters).');
  return value;
 };
 const e={id:clean('id',64,true),kind:clean('kind',12,true),title:clean('title',160,true),summary:clean('summary',1200,true),url:clean('url',2048),secondary:clean('secondary',2048),body:clean('body',50000),category:clean('category',80,true),date:clean('date',10),meta:clean('meta',120),cover:clean('cover',200),order:Number(input.order),featured:input.featured===true};
 if(!/^[a-z0-9][a-z0-9-]{0,63}$/.test(e.id)||!['project','writing'].includes(e.kind))throw new Error('Invalid entry ID or type.');
 if(!Number.isInteger(e.order)||e.order<1||e.order>9999)throw new Error('Order must be between 1 and 9999.');
 if(e.url&&!safeLink(e.url)||e.secondary&&!safeLink(e.secondary))throw new Error('Links must be HTTPS URLs without embedded credentials.');
 if(!e.url&&!e.body)throw new Error('Add a link or article body.');
 if(e.cover&&!coverPath(e))throw new Error('Cover must be a local assets/ PNG, JPEG or WebP path.');
 if(e.date&&!/^\d{4}(-\d{2}-\d{2})?$/.test(e.date))throw new Error('Use YYYY or YYYY-MM-DD for date.');
 if(e.date.length===10){const d=new Date(e.date+'T00:00:00Z');if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==e.date)throw new Error('Invalid calendar date.');}
 if(!Array.isArray(input.tags)||input.tags.length>12)throw new Error('Use at most 12 tags.');
 e.tags=input.tags.map(t=>String(t).trim()).filter(Boolean);
 if(e.tags.some(t=>t.length>40||/[\x00-\x1f\x7f]/.test(t)))throw new Error('Tags must be at most 40 characters.');
 if(e.kind!=='project')e.featured=false;
 return e;
}
export function normalizeEntries(items){
 if(!Array.isArray(items)||items.length>200)throw new Error('Maximum 200 entries.');
 const entries=items.map(normalizeEntry);
 if(new Set(entries.map(e=>e.id)).size!==entries.length)throw new Error('Duplicate entry IDs.');
 return entries.sort((a,b)=>a.order-b.order||a.id.localeCompare(b.id));
}
export function extractEntries(doc){
 return normalizeEntries([...doc.querySelectorAll('article[data-kind][data-id]')].map(el=>{
  const d=el.dataset;
  return {id:d.id,kind:d.kind,title:el.querySelector('h3').textContent,summary:el.querySelector('p').textContent,url:d.entryUrl,secondary:d.secondary,category:d.entryCategory,date:d.date,meta:d.meta,cover:d.cover,order:d.order,featured:d.featured==='true',tags:JSON.parse(d.tags),body:el.querySelector('template.entry-detail')?.content.textContent||''};
 }));
}
export function replaceRegion(source,name,html){
 const start='<!-- PORTFOLIO:'+name+':START -->',end='<!-- PORTFOLIO:'+name+':END -->';
 const a=source.indexOf(start),b=source.indexOf(end);
 if(a<0||b<a||source.indexOf(start,a+1)!==-1||source.indexOf(end,b+1)!==-1)throw new Error('Missing or duplicate '+name+' section.');
 return source.slice(0,a+start.length)+'\n'+html+'\n'+source.slice(b);
}
export function buildPortfolio(source,items){
 const entries=normalizeEntries(items);
 source=replaceRegion(source,'PROJECTS',entries.filter(e=>e.kind==='project').map(project).join('\n'));
 source=replaceRegion(source,'WRITING',entries.filter(e=>e.kind==='writing').map(writing).join('\n'));
 const recent=[...entries].sort((a,b)=>b.date.localeCompare(a.date)||a.order-b.order).slice(0,4);
 return replaceRegion(source,'RECENT',recent.map(e=>'<a href="'+esc(entryLink(e))+'">'+esc(e.title)+'<span>'+(e.kind==='project'?'Project':'Write-up')+'</span></a>').join('\n')||'<p>No entries yet.</p>');
}
export function renderDetail(root,e){
 root.innerHTML='<p class="eyebrow">'+esc(category(e))+' · '+esc(e.date)+'</p><h1>'+esc(e.title)+'</h1><p class="intro-copy">'+esc(e.summary)+'</p>'+(coverPath(e)?'<img class="detail-cover" src="'+esc(coverPath(e))+'" alt="Cover image">':'')+(e.body?esc(e.body).split(/\n\s*\n/).map(t=>'<p>'+t.replace(/\n/g,'<br>')+'</p>').join(''):'')+tags(e)+(safeLink(e.url)?'<a class="button primary" href="'+esc(safeLink(e.url))+'">'+(e.kind==='project'?'View GitHub project':'Read original write-up')+'</a>':'');
}
