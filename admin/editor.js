import {buildPortfolio,extractEntries,normalizeEntry,normalizeEntries} from '../content.js';
const $=id=>document.getElementById(id);
const form=$('entry-form'),fields=form.elements;
let entries=[],source='',selected='',baseline='',dirty=false,formDirty=false;
const fieldNames=['kind','order','title','summary','category','date','meta','url','secondary','cover','body','tags'];
function message(id,text,type='success'){$(id).textContent=text;$(id).className='form-message '+type;}
function emptyEntry(){return {id:'entry-'+crypto.randomUUID(),kind:'project',order:Math.min(9999,Math.max(0,...entries.map(e=>e.order))+1),title:'',summary:'',category:'',date:'',meta:'',url:'',secondary:'',cover:'',body:'',tags:[],featured:false};}
let draft=null;
function syncControls(){
 $('featured-line').hidden=fields.kind.value!=='project';
 $('copy').disabled=!dirty||formDirty;$('download').disabled=!dirty||formDirty;
 $('delete').hidden=!entries.some(e=>e.id===selected);
 $('entry-state').textContent=formDirty?'Unsaved fields':dirty?'Local changes':'Published version';
}
function current(){return entries.find(e=>e.id===selected)||draft;}
function load(e){
 draft=e;selected=e.id;
 for(const name of fieldNames)fields[name].value=name==='tags'?e.tags.join(', '):e[name];
 fields.featured.checked=e.featured;
 formDirty=false;
 $('form-heading').textContent=entries.some(x=>x.id===e.id)?'Edit entry':'Create entry';
 message('form-message','');syncControls();renderList();
}
function renderList(){
 const q=$('find').value.trim().toLowerCase(),host=$('entries');host.replaceChildren();
 $('count').textContent=String(entries.length);
 for(const e of entries.filter(e=>(e.title+' '+e.category).toLowerCase().includes(q))){
  const b=document.createElement('button');b.type='button';b.className='admin-entry'+(e.id===selected?' chosen':'');b.setAttribute('aria-pressed',String(e.id===selected));
  const kind=document.createElement('span');kind.className='entry-kind';kind.textContent=e.kind==='project'?'Project':'Write-up';
  const title=document.createElement('strong');title.textContent=e.title;
  const meta=document.createElement('small');meta.textContent=e.category+' · '+(e.date||'Undated');
  b.append(kind,title,meta);b.addEventListener('click',()=>{if(canLeave())load(e)});host.append(b);
 }
 if(!host.children.length){const p=document.createElement('p');p.textContent='No matching entries.';host.append(p);}
}
function canLeave(){return !formDirty||confirm('Discard unapplied field changes?');}
function updateDirty(){dirty=JSON.stringify(entries)!==baseline; $('output').hidden=true;message('publish-message','');syncControls();}
form.addEventListener('input',()=>{formDirty=true;syncControls()});
form.addEventListener('change',()=>{formDirty=true;syncControls()});
form.addEventListener('submit',e=>{
 e.preventDefault();
 try{
  const input={id:selected,featured:fields.featured.checked};
  for(const name of fieldNames)input[name]=name==='tags'?fields.tags.value.split(',').map(t=>t.trim()).filter(Boolean):fields[name].value;
  const entry=normalizeEntry(input);
  entries=normalizeEntries([...entries.filter(e=>e.id!==selected),entry]);
  load(entry);updateDirty();message('form-message','Changes applied locally. Publish through GitHub when ready.');
 }catch(error){message('form-message',error.message,'error');}
});
$('new').addEventListener('click',()=>{if(canLeave())load(emptyEntry())});
$('reset').addEventListener('click',()=>{if(canLeave())load(current())});
$('find').addEventListener('input',renderList);
$('delete').addEventListener('click',()=>{
 if(!entries.some(e=>e.id===selected)||!confirm('Remove this entry from the local published set?'))return;
 entries=entries.filter(e=>e.id!==selected);load(entries[0]||emptyEntry());updateDirty();message('form-message','Entry removed locally.');
});
function generated(){if(!dirty||formDirty)throw new Error('Apply your pending edits first.');return buildPortfolio(source,entries);}
async function checkFresh(){
 const response=await fetch('../index.html',{cache:'no-store'});
 if(!response.ok||await response.text()!==source)throw new Error('The published page changed since loading. Save your notes and reload the editor before publishing.');
}
$('copy').addEventListener('click',async()=>{
 try {
  const html=generated();await checkFresh();
  try{await navigator.clipboard.writeText(html);message('publish-message','Copied. Open GitHub, select all existing HTML, paste, review the diff and commit.');}
  catch {const out=$('output');out.hidden=false;out.value=html;out.focus();out.select();message('publish-message','Select and copy the generated HTML below.');}
 }catch(error){message('publish-message',error.message,'error');}
});
$('download').addEventListener('click',async()=>{
 try{const html=generated();await checkFresh();const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='index.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);message('publish-message','Download prepared. Use GitHub to commit the file.');}
 catch(error){message('publish-message',error.message,'error');}
});
window.addEventListener('beforeunload',e=>{if(dirty||formDirty){e.preventDefault();e.returnValue='';}});
try{
 const response=await fetch('../index.html',{cache:'no-store'});if(!response.ok)throw new Error('Cannot load the portfolio.');
 source=await response.text();entries=extractEntries(new DOMParser().parseFromString(source,'text/html'));
 // Confirm the source contains the required editable regions before showing the editor.
 buildPortfolio(source,entries);baseline=JSON.stringify(entries);
 $('status').hidden=true;$('editor').hidden=false;load(entries[0]||emptyEntry());
}catch(error){message('status','Editor unavailable: '+error.message,'error');}
