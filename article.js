import {extractEntries,renderDetail} from './content.js';
const root=document.querySelector('#article-root');
try {
 const id=new URLSearchParams(location.search).get('id');
 if(!id||!/^[a-z0-9][a-z0-9-]{0,63}$/.test(id)) throw new Error('Not found');
 const response=await fetch('index.html',{cache:'no-store'});
 if(!response.ok)throw new Error('Unavailable');
 const parsed=new DOMParser().parseFromString(await response.text(),'text/html');
 const entry=extractEntries(parsed).find(e=>e.id===id);
 if(!entry){root.textContent='Article not found.';}
 else {document.title=entry.title+' | Anudev VP';renderDetail(root,entry);}
}catch {root.textContent='This article is unavailable. Return to the portfolio to browse other entries.';}
