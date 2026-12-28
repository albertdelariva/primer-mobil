const $=s=>document.querySelector(s)
const languages={ca:'Català',es:'Español',en:'English',fr:'Français',de:'Deutsch'}
const get=k=>{try{return localStorage.getItem('mf:'+k)}catch{return null}}
function put(k,v){try{v==null?localStorage.removeItem('mf:'+k):localStorage.setItem('mf:'+k,v)}catch{}}
function regional({country_code:c,region:r='',city=''}) {
 if(c==='AD'||(c==='ES'&&/catal(onia|unya|uña|ogne|onia autonomous community)|barcelona|lleida|tarragona|girona|gerona|lerida|^ct\b/i.test(r.trim()+' '+city)))return 'ca'
 if('ES MX AR BO CL CO CR CU DO EC GQ GT HN NI PA PE PR PY SV UY VE'.split(' ').includes(c))return 'es'
 if(['FR','MC','SN','CI','BF','ML','NE','BJ','TG','GA','CD','CG','GN','HT','MG'].includes(c)||/qu[eé]bec|wallonia|gen[eè]ve|vaud|neuch[aâ]tel/i.test(r))return 'fr'
 if(['DE','AT','LI','CH'].includes(c))return 'de'
 if(['GB','US','IE','NZ','AU','ZA','CA','IN'].includes(c))return 'en'
 return fallback()
}
function fallback(){return (navigator.languages||[navigator.language]).map(x=>x.slice(0,2)).find(x=>Object.hasOwn(languages,x))||'en'}
let lang=Object.hasOwn(languages,get('lang'))?get('lang'):fallback(),t,route,section;
const answers=Array(6).fill(false),family={},selected=Array.from({length:cgroups.flat().length},(_,i)=>modes[0].includes(i)),
contact={topic:'idea',message:'',state:''}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const link=(path,label=t[path],cls='')=>'<a href="#'+path+'" class="'+cls+'" '+(section===path?'aria-current="page"':'')+'>'+label+'</a>'
const flag=l=>'<span aria-hidden="true" class="flag '+l+'"></span>'
const brand=()=>link('home','<img width="44" height="46" src="logo.svg" alt="">'+t.brand,'brand')
const nav=()=>['first','contract','setup','ages','research'].map(k=>link(k)).join('')
const topbar=()=>`<a class="skip" href="#main">${t.skip}</a><header><div class="wrap bar">${brand()}<nav>${nav()}</nav>
<details id="langs"><summary aria-label="${t.lang}">${flag(lang)}<span>${languages[lang]}</span><i></i></summary><div class="popover">${Object.keys(languages).map(l=>'<button data-lang="'+l+'" lang="'+l+'" aria-pressed="'+(lang===l)+'">'+flag(l)+languages[l]+'</button>').join('')}<button data-lang="auto">${t.auto}</button></div></details>
<details id="menu"><summary aria-label="${t.menu}"><svg width="25" height="22" viewBox="0 0 25 22" stroke="currentColor" stroke-width="2.5"><path d="M1 4h23M1 11h23M1 18h23"/></svg></summary><div class="popover">${nav()}${link('help')}${link('contact')}</div></details></div></header>`
const footer=()=>`<footer><div class="wrap"><div class="foot">${brand()}${link('help')}${link('about')}${link('contact')}${link('about/privacy',t.privacy)}${link('docs')}</div></div></footer>`
const drawings=[
'<g transform="rotate(-8 38 40)"><path fill="#fff9e6" d="M6 18q15-6 30 2 16-8 30-1v40q-14-4-30 3-16-7-30-2z"/><path d="M36 20v41M14 31l14-1m-14 8 14-1m-14 8h10m17-1 8-10 5 3 8-10m-6 0h6v6"/></g><path d="m7 9 3 3M21 3v6m46-1-4 4"/>',
'<g transform="rotate(7 34 34)"><rect x="10" y="10" width="42" height="54" rx="4" fill="#fffdf5"/><rect x="21" y="5" width="20" height="10" rx="4" fill="#f4b63d"/><path d="m17 27 3 3 5-6m-8 15 3 3 5-6m5-8h13m-13 12h9M17 53h12"/></g><path fill="#ffb626" d="m37 58 2-10 21-23q5-3 9 5L47 54z"/><path d="m40 48 7 6m10-25 7 6"/>',
'<g transform="rotate(-8 30 36)"><rect x="11" y="6" width="35" height="57" rx="7" fill="#fffaf0"/><path d="M24 12h9m-8 46h6m-12-34h19M19 34h15"/><circle cx="26" cy="24" r="3.5" fill="#ffb83d"/></g><path fill="#76bea3" d="M50 27q8 6 17 6 1 23-17 31-16-8-17-31 9 0 17-6Z"/><path d="m42 44 6 6 10-12M52 15l4-7m3 13 7-3"/>',
'<g transform="rotate(-6 35 35)"><path fill="#fffaf0" d="M10 8h34l9 10v44H10z"/><path d="M43 9v11h10M18 21h14M18 30h12M18 39h7M18 48h9"/></g><circle cx="44" cy="38" r="16" fill="#b6d9ff"/><path d="m56 50 11 12" stroke-width="8"/><path d="m36 41 6-7 4 5 6-8m7-15 4-6m0 12 7-1"/>']
const art=i=>'<svg class="art" aria-hidden="true" viewBox="0 0 75 70" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">'+drawings[i]+'</svg>'
function home(){return `<div class="hero"><div><h1>${t.headline.split('~')[0]}<br><span>${t.headline.split('~')[1]}</span></h1><p>${t.intro}</p><div class="actions">${link('first',t.start+' →','btn')}</div></div><img src="familia.webp" width="1536" height="1024" alt="" fetchpriority="high"></div>
<section class="resources"><h2>${t.explore}</h2><div class="tiles">${['first','contract','setup'].map((k,i)=>link(k,art(i)+'<h3>'+(i+1)+'. '+(i===0?t.firsttitle:t[k])+'</h3><p>'+t['desc'+k]+'</p>','tile t'+i)).join('')}</div></section>
<section class="more"><h2>${t.more}</h2><div>${[['first/yes',t.already],['ages',t.ages],['research',t.research],['review',t.review]].map(([k,v])=>link(k,v+' →','line')).join('')}</div></section>
<div class="alert"><strong>${t.urgent}</strong> ${link('help',t.help,'line')}</div>`}
function chapter(k,idx){
 let [title,...pars]=t[k].split('~')
 return '<section class="lesson"><h2>'+(idx?idx+'. ':'')+title+'</h2>'+pars.map(x=>'<p>'+x+'</p>').join('')+'</section>'
}
function first(){
 if(route[1]==='yes')return head('first','',t.already)+'<article class="guide">'+chapter('b7')+actionLinks()+'<p>'+link('first/follow',t.later,'line')+'</p></article>'
 const follow=route[1]==='follow'
 return head('first',follow?t.b4.split('~')[1]:t.firstintro,follow?t.later:t.firsttitle)+'<article class="guide lessons">'+
 (follow?link('first','← '+t.firsttitle,'line'):chapter('b0',1)+chapter('b1',2)+chapter('b2',3)+link('contract',t.contractLink+' →','btn')+chapter('b3',4)+link('setup',t.setupLink+' →','btn')+chapter('b4',5))+
 ['follow1','follow2','follow3','follow4'].map(k=>chapter(k)).join('')+
 '<div class="actions">'+link('review',t.review,'line')+link('ages',t.ages,'line')+link('research',t.research,'line')+'</div></article>'
}
const fieldNames=['child','parents','date','allowed','hours']
let mode=0,editing=false
const pdfUrl=()=> 'pdf/primer-smartphone-'+lang+'.pdf'
const preset=i=>modes[i].includes.bind(modes[i])
const ruleCheck=j=>'<label class="check"><input data-rule="'+j+'" type="checkbox" '+(selected[j]?'checked':'')+'>'+t['c'+j]+'</label>'
function categoryChecks(){return cgroups.map((group,i)=>'<details class="fold" '+(i===0?'open':'')+'><summary>'+t.groups.split('~')[i]+' <small></small></summary>'+([2,3].includes(i)?'<p class="hint">'+(i===2?t.exclusive:t.socialNote)+'</p>':'')+group.map(ruleCheck).join('')+'</details>').join('')}
function contract(){
 const choices=t.profiles.split('~').map((name,i)=>'<button type="button" class="preset" data-mode="'+i+'" aria-pressed="'+(mode===i)+'"><strong>'+name+'</strong><span>'+t.descriptions.split('~')[i]+'</span></button>').join('')
 const sample='<section class="sample"><div class="sample-head"><div><h2>'+t.profiles.split('~')[0]+'</h2><p>'+t.descriptions.split('~')[0]+'</p></div></div>'+agreement(false)+'</section>'
 return head('contract',t.contractintro,t.agree)+
 '<div class="contract-nav"><a class="btn" href="'+pdfUrl()+'" download>'+t.download+' ↓</a><button type="button" class="line" id="customJump">'+t.personal+' ↓</button></div>'+sample+
 '<section class="edit-panel"><button type="button" id="customToggle" aria-expanded="'+editing+'" aria-controls="editor">'+t.personal+'<span aria-hidden="true">'+(editing?'−':'+')+'</span></button><div id="editor" '+(editing?'':'hidden')+'><div class="presets">'+choices+'</div><p class="hint">'+t.switchNote+'</p><p class="scope-note">'+t.private+'</p><div class="columns"><div class="controls"><div class="fields">'+fieldNames.map(k=>'<label>'+t[k]+'<input autocomplete="off" type="'+(k==='date'?'date':'text')+'" data-field="'+k+'" maxlength="'+(k==='allowed'?320:110)+'" placeholder="'+(k==='hours'?t.example:k==='allowed'?t.allowhint:'')+'" value="'+esc(family[k])+'"></label>').join('')+'</div><h2>'+t.rules+'</h2><p aria-live="polite" class="contract-count" id="base-count"></p><div class="actions">'+['view','allrules','none','reset'].map(k=>'<button class="line" id="'+k+'">'+t[k]+'</button>').join('')+'</div>'+categoryChecks()+'<label>'+t.custom+'<textarea autocomplete="off" data-field="custom" maxlength="800" rows="3">'+esc(family.custom)+'</textarea></label></div><div id="paper" tabindex="-1"><div id="preview"></div><div class="paper-actions"><button class="btn" id="print">'+t.print+'</button></div></div></div></div></section>'+
 '<div class="actions next-setup">'+link('setup',t.setupLink+' →','btn')+'</div><div class="models">'+note('privacycontract',['privacyES','privacyUNICEF'],'t0')+box(t.models,t.modelnote+'<br>'+['m0','m4','m5','m6','m7','m1','m2','m3'].map(source).join(' · ')+'<br><a class="line" href="docs/Contracte'+(lang==='ca'?'':'.'+lang)+'.md">'+t.doccontract+'</a>')+'</div>'
}
function agreement(custom){
 const f=custom?family:{},has=custom?(j=>selected[j]):preset(0)
 const fields=fieldNames.map(k=>'<p><b>'+t[k]+'</b> '+(f[k]?esc(k==='date'?new Date(f[k]+'T12:00:00').toLocaleDateString(lang):f[k]):'________________')+'</p>').join('')
 let no=1
 const groups=cgroups.map((g,i)=>{
  const set=g.filter(has)
  if(!set.length)return ''
  const html='<section class="terms"><h3>'+t.groups.split('~')[i]+'</h3><ol start="'+no+'">'+set.map(j=>'<li>'+t['c'+j]+'</li>').join('')+'</ol></section>'
  no+=set.length
  return html
 }).join('')
 return (custom?'<h2>'+t.agree+'</h2>'+fields:'')+groups+(f.custom?'<p class="preserve">'+esc(f.custom)+'</p>':'')+(custom?'<div class="sign">'+t.signDate+' _______________<div>'+t.parents+'</div><div>'+t.child+'</div></div>':'')
}
function preview(){
 tally()
 const count=selected.filter(Boolean).length
 $('#base-count').textContent=t.rulescount+' · '+count+' / '+selected.length
 $('#preview').innerHTML=agreement(true)
 $('#print').disabled=!count&&!family.custom?.trim()
 $('#print').textContent=$('#print').disabled?t.empty:t.print
 document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.mode===mode)))
}
function setMode(n){
 mode=n
 selected.forEach((v,i)=>selected[i]=n>=0&&modes[n].includes(i))
 syncChecks()
}
function syncChecks(){document.querySelectorAll('[data-rule]').forEach(x=>x.checked=selected[+x.dataset.rule]);preview()}
function chooseRule(i,on){
 selected[i]=on
 if(on)for(const alternatives of [[6,56,57],[5,36]])if(alternatives.includes(i))alternatives.forEach(j=>selected[j]=j===i)
 mode=modes.findIndex(m=>selected.every((v,j)=>v===m.includes(j)))
 syncChecks()
}
function openEditor(on){
 editing=on
 $('#editor').hidden=!on
 $('#customToggle').setAttribute('aria-expanded',String(on))
 $('#customToggle span').textContent=on?'−':'+'
 if(on){$('#customToggle').focus({preventScroll:true});$('#customToggle').scrollIntoView({block:'start'})}
}

function head(k,sub='',title=t[k]){return `<div class="head"><div class="crumb">${link('home')} / ${t[k]}</div><h1>${title}</h1>${sub?'<p>'+sub+'</p>':''}</div>`}
const box=(title,txt,cls='')=>'<section class="box '+cls+'"><h2>'+title+'</h2><p>'+txt+'</p></section>'
const tab=(url,label,active)=>link(url,label,active?'on':'')
const actionLinks=()=>'<div class="actions">'+link('contract',t.contractLink,'btn')+link('setup',t.setupLink,'line')+'</div>'
function source(id){return '<a class="line" rel="noreferrer" target="_blank" href="'+sources[id][1].replace('?hl=es','?hl='+(lang==='ca'?'es':lang)).replace('/es-es/','/'+({ca:'es-es',es:'es-es',fr:'fr-fr',en:'en-us',de:'de-de'})[lang]+'/')+'">'+sources[id][0]+'</a>'}
const note=(k,ref=[],cls='',prefix='')=>{let [h,b]=t[k].split('~');return box(prefix+h,b+(ref.length?'<br>'+ref.map(source).join(' · '):''),cls)}
function ages(){
 const n=/^[0-5]$/.test(route[1])?[0,0,1,1,2,3][Number(route[1])]:2,j=[0,2,4,5][n],y=route[2]==='yes'
 return head('ages',t.choose)+'<div class="tabs years">'+bands.map((b,i)=>tab('ages/'+[0,2,4,5][i]+(y?'/yes':''),b+' '+t.years,n===i)).join('')+'</div><article class="guide"><h2>'+t['age'+j]+'</h2><div class="tabs">'+tab('ages/'+j,t.before,!y)+tab('ages/'+j+'/yes',t.already,y)+'</div>'+
 box(t.guide,t['r'+[0,2,3,4][n]]+' '+source(n===3?'aap':'aep')+' · '+link('research',t.source,'line'),'t2')+
 box(t.today,t[(y?'has':'pre')+j],'t0')+box(t.screens,t['screen'+j])+box(t.say,'«'+t['talk'+j]+'»','t1 say')+box(t.next,t['test'+j]+' '+link('review',t.review,'line'))+
 '<p>'+link(y?'first/yes':'first',y?t.already:t.firsttitle,'line')+'</p>'+actionLinks()+'</article>'
}

function tally(){document.querySelectorAll('.fold').forEach(d=>{let a=d.querySelectorAll('input:checked').length,b=d.querySelectorAll('input').length;d.querySelector('summary small').textContent=a+' / '+b;d.classList.toggle('complete',a===b)})}
function setup(){
 const sys=['ios','legacy'].includes(route[1])?route[1]:'android',existing=route[2]==='existing',url='setup/'+sys
 const list=chapters[sys].map(x=>existing?({an:'ax',inw:'ix'}[x]||x):x)
 const keys=list.map(k=>t[k].split('~').slice(1).map((_,i)=>'v4-'+sys+'-'+(existing?'old-':'new-')+k+'-'+i))
 const opened=list.findIndex((k,i)=>!get(keys[i][0]+'-skip')&&keys[i].some(x=>!get(x)))
 return head('setup',t.setupintro)+'<div class="tabs">'+['android','ios','legacy'].map((k,i)=>tab('setup/'+k+(existing?'/existing':''),['Android · Family Link','iPhone · iOS 27','iPhone · iOS 26'][i],k===sys)).join('')+'</div><div class="guide"><div class="tabs">'+tab(url,t.fresh,!existing)+tab(url+'/existing',t.existing,existing)+'</div><p class="setup-note">'+(sys==='android'?t.androidNote+' '+source('g0'):t.appleNote+' '+source('i9'))+'</p><p class="hint">'+t.tip+'</p><div class="meter">'+t.done+' <b id="count"></b><progress max="1"></progress></div>'+list.map((k,i)=>{
 const [h,...steps]=t[k].split('~')
 const devices=where[k]||'A',tag=j=>devices.length===1?devices:devices[j],label=j=>tag(j)==='K'?t.kid:t.adult
 const optional=['alt','acalls','ix','ax'].includes(k),skipped=optional&&!!get(keys[i][0]+'-skip')
 const tips=[k==='an'||k==='ax'?t.existingNote+' '+source('g0'):'',k==='ax'?t.newAlready:'',noteKeys[k]?t[noteKeys[k]]:''].filter(Boolean)
 return '<details class="fold'+(skipped?' omitted':'')+'" '+(i===opened?'open':'')+'><summary><span><em class="device '+tag(0)+'">'+label(0)+'</em>'+(i+1)+'. '+h+'</span><small></small></summary>'+
 tips.map(v=>'<p class="hint">'+v+'</p>').join('')+
 (optional?'<button type="button" class="line omit" data-omit="'+keys[i][0]+'-skip">'+(skipped?t.undo:t.optional)+'</button>':'')+
 (startKeys[k]?'<p class="path">'+t[startKeys[k]]+'</p>':'')+
 '<ol>'+steps.map((txt,j)=>{
 let id=keys[i][j],ids=(sys==='legacy'?[]:shots[k]?.[j+1]?.split(' ')||[])
 if(k==='childSign'&&existing&&j===0)txt=t.accept
 return '<li class="'+(j&&tag(j)!==tag(j-1)?'device-change':'')+'"><label class="check"><input type="checkbox" data-step="'+id+'" '+(get(id)?'checked':'')+' '+(skipped?'disabled':'')+'><span><em class="device '+tag(j)+'">'+label(j)+'</em>'+txt+'</span></label>'+ids.map(x=>'<button class="capture line" data-shot="'+x+'" data-source="'+manuals[k]+'">'+t.capture+' · '+(x[0]==='i'?'Apple ES':'Google')+' ＋</button>').join('')+'</li>'
 }).join('')+'</ol>'+(manuals[k]?'<p class="manual">'+t.manual+' · '+source(manuals[k])+(k==='ag'?' · '+source('g3'):'')+'</p>':'')+'</details>'
 }).join('')+'<p><button class="line" id="clear">'+t.clear+'</button></p>'+link('first/follow',t.later+' →','btn')+'</div><dialog id="shotDialog" aria-labelledby="shotTitle"></dialog>'
}
function showShot(el){
 const dialog=$('#shotDialog'),url=screens[el.dataset.shot]
 if(!url)return
 const step=el.closest('li').querySelector('.check').innerText
 dialog.innerHTML='<div class="shot-bar"><button type="button" id="zoom" class="line">'+t.zoom+' ＋</button><a class="line" target="_blank" rel="noreferrer" href="'+url+'">'+t.openimg+' ↗</a><button type="button" id="closeImage" class="btn">'+t.close+' ×</button></div><h3 id="shotTitle">'+esc(step)+'</h3><div class="shot-viewport"><img referrerpolicy="no-referrer" alt="'+esc(step)+'"></div><p class="hint">'+t.manual+' · '+source(el.dataset.source)+'</p>'
 const img=dialog.querySelector('img')
 img.onerror=()=>{dialog.querySelector('.shot-viewport').textContent=t.noimage;$('#zoom').disabled=true}
 img.src=url
 dialog.showModal()
}
function progress(){
 const all=document.querySelectorAll('[data-step]:not(:disabled)').length,n=document.querySelectorAll('[data-step]:checked:not(:disabled)').length
 $('#count').textContent=n+' / '+all;$('progress').max=all;$('progress').value=n;tally()
 document.querySelectorAll('.omitted summary small').forEach(x=>x.textContent='—')
}

function research(){
 return head('research',t.researchintro)+'<article class="guide"><h2>'+t.why+'</h2>'+note('chain0',['pdf','review'])+note('chain1',['review','care'])+note('chain2',['aep'],'t2')+
 '<p>'+link('ages',t.ages,'line')+'</p>'+note('method',[],'t0')+'<div class="tabs jump">'+Object.keys(egroups).map(k=>'<button class="line" data-jump="'+k+'">'+t[k]+'</button>').join('')+'</div>'+
 Object.entries(egroups).map(([k,arr])=>'<h2 id="'+k+'">'+t[k]+'</h2>'+arr.map(i=>note('e'+i,['e'+i])).join('')).join('')+actionLinks()+'</article>'
}
function help(){return head('help',t.urgent)+'<article class="guide">'+loop(4,i=>{let [title,body]=t['help'+i].split('~');return box(title,body+'<br>'+helprefs[i].map(source).join(' · '),i===0?'t1':'')})+'</article>'}
function about(){return head('about','',t.abouttitle)+'<article class="guide"><p>'+t.about0+'</p><p>'+t.about1+'</p>'+box(t.principle,t.about2,'t0')+'<p>'+t.invite+'</p>'+link('contact',t.contact,'btn')+'<div id="privacy">'+box(t.privacy,t.policy+' '+source('geo')+' · '+source('git'))+'</div>'+link('docs',t.docs,'line')+'</article>'}
function inbox(){return head('contact',t.invite)+`<form class="guide" id="form"><label>${t.topic}<select name="topic">${t.topics.split('~').map((v,i)=>{let k=['idea','article','error','altres'][i];return '<option value="'+k+'" '+(contact.topic===k?'selected':'')+'>'+v+'</option>'}).join('')}</select></label><label>${t.message}<textarea rows="7" minlength="10" maxlength="1800" name="message" required>${esc(contact.message)}</textarea></label>
<label>${t.email}<input type="email" name="email" maxlength="254" autocomplete="email" value="${esc(contact.email)}"></label><input type="text" name="website" tabindex="-1" hidden autocomplete="off">
<p>${t.notice} ${link('help',t.help,'line')} · ${link('about/privacy',t.privacy,'line')}</p><button class="btn" ${contact.state==='busy'?'disabled':''}>${t.send}</button><p role="status">${t[contact.state]||''}</p></form>`}
async function submit(e){
 e.preventDefault();const form=e.target,body=Object.fromEntries(new FormData(form));if(contact.state==='busy')return
 contact.state='busy';form.querySelector('button').disabled=true;form.querySelector('[role=status]').textContent='…';form.querySelector('textarea').readOnly=true;form.elements.email.readOnly=true
 try{
 const res=await fetch('https://mobil-familia-bustia.holistic-0976.chatgpt.site/contact',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,lang}),signal:AbortSignal.timeout(14000)})
 contact.state=res.status===201?'sent':res.status===422?'bad':res.status===429?'duplicate':'fail'
 if(contact.state==='sent'&&contact.message===body.message){contact.message='';contact.email=''}
 }catch{contact.state='fail'}
 if(section==='contact'){let f=$('#form');f.querySelector('button').disabled=false;f.querySelector('textarea').readOnly=false;f.elements.email.readOnly=false;f.querySelector('textarea').value=contact.message;f.elements.email.value=contact.email||'';f.querySelector('[role=status]').textContent=t[contact.state]}
}
function docs(){return head('docs')+'<article class="guide">'+['Guia','FR','TR','Plan','Contracte'].map((k,i)=>'<p><a class="line" href="docs/'+k+(lang==='ca'?'':'.'+lang)+'.md">'+t[['content','fr','tr','plan','doccontract'][i]]+'</a></p>').join('')+'</article>'}
function render(scroll=false){
 route=location.hash.slice(1).split('/');section=route[0]||'home';t=content[lang]
 const pages={home,first,ages,review,contract,setup,research,help,contact:inbox,about,docs}
 if(!Object.hasOwn(pages,section))section='home'
 document.documentElement.lang=lang;document.title=section==='home'?t.brand:t[section]+' · '+t.brand
 $('#app').innerHTML=topbar()+'<main id="main" tabindex="-1" class="wrap '+section+'">'+pages[section]()+'</main>'+footer()
 if(section==='contract')preview()
 if(section==='review')advice()
 if(section==='setup')progress()
 if(section==='contact')$('#form').onsubmit=submit
 if(scroll){$('#main').focus({preventScroll:true});scrollTo(0,0)}
 if(section==='about'&&route[1]==='privacy')$('#privacy').scrollIntoView()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button')
 document.querySelectorAll('header details[open]').forEach(d=>{if(!d.contains(e.target)||el)d.open=false})
 if(!el)return
 if(el.dataset.lang){let l=el.dataset.lang;if(l==='auto'){put('lang',null);location.reload();return}put('lang',l);lang=l;render();$('#langs summary').focus({preventScroll:true})}
 if(el.id==='reset')setMode(0)
 if(el.id==='customJump')openEditor(true)
 if(el.id==='customToggle')openEditor(!editing)
 if(el.dataset.mode!=null)setMode(+el.dataset.mode)
 if(el.id==='view'){$('#paper').focus();$('#paper').scrollIntoView()}
 if(el.id==='none')setMode(-1)
 if(el.id==='allrules')document.querySelectorAll('.fold').forEach(x=>x.open=true)
 if(el.id==='clear'){document.querySelectorAll('[data-step]').forEach(x=>put(x.dataset.step,null));document.querySelectorAll('[data-omit]').forEach(x=>put(x.dataset.omit,null));render(true)}
 if(el.dataset.shot)showShot(el)
 if(el.id==='closeImage')$('#shotDialog').close()
 if(el.id==='zoom'){$('.shot-viewport').classList.toggle('zoomed');el.textContent=t.zoom+($('.shot-viewport').classList.contains('zoomed')?' −':' ＋')}
 if(el.dataset.omit){const card=el.closest('details'),skip=!card.classList.contains('omitted');card.classList.toggle('omitted',skip);put(el.dataset.omit,skip?'1':null);card.querySelectorAll('[data-step]').forEach(x=>x.disabled=skip);el.textContent=skip?t.undo:t.optional;progress()}
 
if(el.dataset.jump)document.getElementById(el.dataset.jump)?.scrollIntoView()
 if(el.id==='again'){answers.fill(false);render(true)}
 if(el.id==='print')window.print()
if(el.hash==='#main'){e.preventDefault();$('#main').focus()}
 if(el.hash&&el.hash===location.hash&&!el.target){e.preventDefault();render(true)}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('header details[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()})})
document.addEventListener('input',({target:x})=>{
 if(x.dataset.question!=null){answers[Number(x.dataset.question)]=x.checked;advice()}
 if(x.dataset.field){family[x.dataset.field]=x.value;preview()}
 if(x.dataset.rule!=null)chooseRule(+x.dataset.rule,x.checked)
if(x.dataset.step){put(x.dataset.step,x.checked?'1':null);progress()}
 if(x.name==='email'||x.name==='message'||x.name==='topic'){contact[x.name]=x.value;if(contact.state!=='busy'){contact.state='';$('#form [role=status]').textContent=''}}
})
window.addEventListener('hashchange',()=>render(true))
render()
if(!get('lang'))fetch('https://get.geojs.io/v1/ip/geo.json',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(3500)}).then(r=>r.json()).then(data=>{let l=regional(data);if(!get('lang')&&l!==lang&&!document.activeElement?.matches('input,textarea,select,summary')){lang=l;render()}}).catch(()=>{})
function review(){return head('review',t.reviewintro)+'<article class="guide">'+loop(6,i=>'<label class="check"><input type="checkbox" data-question="'+i+'" '+(answers[i]?'checked':'')+'>'+t['q'+i].split('~')[0]+'</label>')+'<section aria-live="polite" class="box t0" id="advice"></section>'+actionLinks()+'<p><button id="again" class="line">'+t.another+'</button></p></article>'}
function advice(){const i=answers.indexOf(false);$('#advice').innerHTML='<h2>'+t.done+' · '+answers.filter(Boolean).length+' / 6</h2><p>'+(i<0?t.qend:t['q'+i].split('~')[1])+'</p>'}
