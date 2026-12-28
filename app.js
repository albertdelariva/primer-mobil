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
const answers=Array(6).fill(false),family={},selected=Array.from({length:baseCount+addons.flat().length},(_,i)=>i<baseCount),enabled=addons.map(()=>false),addonFields=addons.map(()=>({scope:"",review:""})),contact={topic:'idea',message:'',state:''}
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
function home(){return `<div class="hero"><div><h1>${t.headline.split('~')[0]}<br><span>${t.headline.split('~')[1]}</span></h1><p>${t.intro}</p><div class="actions">${link('first',t.start,'btn')}${link('first/yes',t.already,'line')}</div></div><img src="familia.webp" width="1536" height="1024" alt="" fetchpriority="high"></div>
<section class="resources"><h2>${t.explore}</h2><div class="tiles">${['first','contract','setup'].map((k,i)=>link(k,art(i)+'<h3>'+(i+1)+'. '+t[k]+'</h3><p>'+t['desc'+k]+'</p>','tile t'+i)).join('')}</div></section>
<div class="more"><h2>${t.more}</h2>${['ages','research'].map(k=>link(k,t[k]+' →','line')).join('')}</div><section class="introbox"><div><h2>${t.principle}</h2><p>${t.quote}</p></div><div>${link('about',t.about,'line')} ${link('contact',t.contact,'line')}</div></section>
<div class="alert"><strong>${t.urgent}</strong> ${link('help',t.help,'line')}</div>`}
function head(k,sub='',title=t[k]){return `<div class="head"><div class="crumb">${link('home')} / ${t[k]}</div><h1>${title}</h1>${sub?'<p>'+sub+'</p>':''}</div>`}
const box=(title,txt,cls='')=>'<section class="box '+cls+'"><h2>'+title+'</h2><p>'+txt+'</p></section>'
const tab=(url,label,active)=>link(url,label,active?'on':'')
const actionLinks=()=>'<div class="actions">'+link('contract',t.contract,'btn')+link('setup',t.setup,'line')+'</div>'
const fieldNames=['child','parents','date','allowed','hours']
function ruleCheck(j){return '<label class="check"><input data-rule="'+j+'" type="checkbox" '+(selected[j]?'checked':'')+'>'+t['c'+j]+'</label>'}
function addonToggle(i){return '<section class="addon-card" data-addon-card="'+i+'"><label class="addon-toggle"><input data-addon="'+i+'" type="checkbox" '+(enabled[i]?'checked':'')+'><span>'+t.chaptertitles.split('~')[i]+'<small class="addon-status">'+(enabled[i]?t.chapteron:t.chapteroff)+'</small></span></label><div class="addon-options" '+(enabled[i]?'':'hidden')+'><p>'+t.annexterms+'</p><label>'+t.scope+'<textarea data-addonfield="'+i+'" data-key="scope" rows="2" maxlength="240">'+esc(addonFields[i].scope)+'</textarea></label><label>'+t.chapterreview+'<input type="date" data-addonfield="'+i+'" data-key="review" value="'+esc(addonFields[i].review)+'"></label>'+addons[i].map(ruleCheck).join('')+'</div></section>'}
function contract(){return head('contract',t.contractintro)+`<div class="columns"><div class="controls"><div class="fields">${fieldNames.map(k=>'<label>'+t[k]+'<input type="'+(k==='date'?'date':'text')+'" data-field="'+k+'" maxlength="'+(k==='allowed'?240:100)+'" placeholder="'+(k==='hours'?t.example:k==='allowed'?t.allowhint:'')+'" value="'+esc(family[k])+'"></label>').join('')}</div>
<p class="scope-note">${t.initialNote}</p>
<h2>${t.rules}</h2><p aria-live="polite" class="contract-count"><span id="base-count"></span></p>${rules()}
<label>${t.custom}<textarea data-field="custom" rows="3" maxlength="800">${esc(family.custom)}</textarea></label>
<h2>${t.addchapters}</h2><p>${t.chapterintro}</p><p aria-live="polite" class="contract-count"><span id="addon-count"></span></p><div class="addons">${addons.map((_,i)=>addonToggle(i)).join('')}</div>
</div><div id="paper" tabindex="-1"><div id="preview"></div><div class="paper-actions"><button class="btn" id="print">${t.print}</button><button class="line" id="printAddenda">${t.addprint}</button></div></div></div><div class="models">${note('privacycontract',['privacyES','privacyUNICEF'],'t0')}${box(t.models,t.modelnote+'<br>'+['m0','m4','m5','m6','m7','m1','m2','m3'].map(source).join(' · ')+'<br><a class="line" href="docs/Contracte'+(lang==='ca'?'':'.'+lang)+'.md">'+t.doccontract+'</a>')}</div>`}
const dateLabel=v=>v?esc(new Date(v+'T12:00:00').toLocaleDateString(lang)):'________________'
const entry=(k,v)=>'<p><b>'+t[k]+'</b> '+(v?esc(v):'________________')+'</p>'
const signatures=(date=false)=>'<div class="sign">'+(date?t.signDate+' __________________':t.sign)+'<div>'+t.parents+'</div><div>'+t.child+'</div></div>'
function preview(){
 tally()
 const count=selected.slice(0,baseCount).filter(Boolean).length,active=enabled.filter(Boolean).length
 $('#base-count').textContent=t.rulescount+' · '+count+' / '+baseCount
 $('#addon-count').textContent=t.annexcount+' · '+active+' / '+addons.length
 $('#preview').innerHTML='<h2 id="base-title">'+t.agree+'</h2><h2 id="annex-title">'+t.annex+'</h2>'+fieldNames.slice(0,2).map(k=>entry(k,family[k])).join('')+'<section id="baseAgreement">'+entry('date',family.date?dateLabel(family.date):'')+entry('allowed',family.allowed)+entry('hours',family.hours)+'<p class="initial-print-note">'+t.initialNote+'</p><ol>'+loop(baseCount,i=>selected[i]?'<li>'+t['c'+i]+'</li>':'')+'</ol><p class="preserve">'+esc(family.custom||'')+'</p>'+signatures(true)+'</section>'+(active?'<div id="annexes"><h2 class="annex-heading">'+t.annex+'</h2>'+addons.map((group,i)=>enabled[i]?'<section class="printed-annex"><h3>'+t.chaptertitles.split('~')[i]+'</h3><p class="annex-terms">'+t.annexterms+'</p>'+entry('scope',addonFields[i].scope.trim())+entry('chapterreview',addonFields[i].review?dateLabel(addonFields[i].review):'')+(!addonFields[i].scope.trim()?'<p class="annex-warning">'+t.annexempty+'</p>':'')+'<ol>'+group.map(j=>selected[j]?'<li>'+t['c'+j]+'</li>':'').join('')+'</ol>'+signatures(true)+'</section>':'').join('')+'</div>':'')
 $('#print').disabled=!count&&!family.custom?.trim()&&!active
 $('#print').textContent=$('#print').disabled?t.empty:t.print
 $('#printAddenda').disabled=!active
}
function syncAddon(i){
 const card=$('[data-addon-card="'+i+'"]')
 card.querySelector('.addon-options').hidden=!enabled[i]
 card.querySelector('.addon-status').textContent=enabled[i]?t.chapteron:t.chapteroff
 card.querySelector('[data-addon]').checked=enabled[i]
 card.querySelectorAll('[data-rule]').forEach(x=>x.checked=selected[+x.dataset.rule])
}
function source(id){return '<a class="line" rel="noreferrer" target="_blank" href="'+sources[id][1].replace('?hl=es','?hl='+(lang==='ca'?'es':lang)).replace('/es-es/','/'+({ca:'es-es',es:'es-es',fr:'fr-fr',en:'en-us',de:'de-de'})[lang]+'/')+'">'+sources[id][0]+'</a>'}
const note=(k,ref=[],cls='',prefix='')=>{let [h,b]=t[k].split('~');return box(prefix+h,b+(ref.length?'<br>'+ref.map(source).join(' · '):''),cls)}
function first(){
 const y=route[1]==='yes'
 return head('first',t.firstintro,t.firsttitle)+'<article class="guide"><div class="tabs">'+tab('first',t.before,!y)+tab('first/yes',t.already,y)+'</div>'+
 (y?note('b7',[],'t1'):'')+loop(7,i=>note('b'+i,[],i===2?'t0':'',(i+1)+'. ')+(i===4?link('contract',t.contract,'btn'):i===5?link('setup',t.setup,'btn'):''))+
 actionLinks()+'<p>'+link('ages',t.ages,'line')+' · '+link('research',t.research,'line')+'</p></article>'
}
function ages(){
 const n=/^[0-5]$/.test(route[1])?[0,0,1,1,2,3][Number(route[1])]:2,j=[0,2,4,5][n],y=route[2]==='yes'
 return head('ages',t.choose)+'<div class="tabs years">'+bands.map((b,i)=>tab('ages/'+[0,2,4,5][i]+(y?'/yes':''),b+' '+t.years,n===i)).join('')+'</div><article class="guide"><h2>'+t['age'+j]+'</h2><div class="tabs">'+tab('ages/'+j,t.before,!y)+tab('ages/'+j+'/yes',t.already,y)+'</div>'+
 box(t.guide,t['r'+[0,2,3,4][n]]+' '+source(n===3?'aap':'aep')+' · '+link('research',t.source,'line'),'t2')+
 box(t.today,t[(y?'has':'pre')+j],'t0')+box(t.screens,t['screen'+j])+box(t.say,'«'+t['talk'+j]+'»','t1 say')+box(t.next,t['test'+j]+' '+link('review',t.review,'line'))+
 '<p>'+link(y?'first/yes':'first',t.firsttitle,'line')+'</p>'+actionLinks()+'</article>'
}
function rules(){return '<div class="actions">'+['view','allrules','none','reset'].map(k=>'<button class="line" id="'+k+'">'+t[k]+'</button>').join('')+'</div>'+cgroups.map((group,i)=>'<details class="fold" '+(i?'':'open')+'><summary>'+t.groups.split('~')[i]+' <small></small></summary>'+group.map(ruleCheck).join('')+'</details>').join('')}
function tally(){document.querySelectorAll('.fold').forEach(d=>{let a=d.querySelectorAll('input:checked').length,b=d.querySelectorAll('input').length;d.querySelector('summary small').textContent=a+' / '+b;d.classList.toggle('complete',a===b)})}
function setup(){
 const sys=['ios','legacy'].includes(route[1])?route[1]:'android',existing=route[2]==='existing',url='setup/'+sys
 const list=chapters[sys].map(x=>existing?({an:'ax',inw:'ix'}[x]||x):x)
 const keys=list.map(k=>t[k].split('~').slice(1).map((_,i)=>'v2-'+sys+'-'+k+'-'+i))
 let opened=list.findIndex((k,i)=>keys[i].some(x=>!get(x)))
 return head('setup',t.setupintro)+'<div class="tabs">'+['android','ios','legacy'].map((k,i)=>tab('setup/'+k+(existing?'/existing':''),['Android · Family Link','iPhone · iOS 27','iPhone · iOS 26'][i],k===sys)).join('')+'</div><div class="guide"><div class="tabs">'+tab(url,t.fresh,!existing)+tab(url+'/existing',t.existing,existing)+'</div><p>'+t.tip+'</p><div class="meter">'+t.done+' <b id="count"></b><progress max="'+keys.flat().length+'"></progress></div>'+list.map((k,i)=>{
 const [h,...steps]=t[k].split('~')
 return '<details class="fold" '+(i===opened?'open':'')+'><summary>'+(i+1)+'. '+h+' <small></small></summary><ol>'+steps.map((txt,j)=>{
 let id=keys[i][j],ids=shots[k]?.[j+1]?.split(' ')||[]
 return '<li><label class="check"><input type="checkbox" data-step="'+id+'" '+(get(id)?'checked':'')+'>'+txt+'</label>'+ids.map((x,r)=>'<a class="capture line" target="_blank" rel="noreferrer" href="'+screens[x]+'">'+t.capture+' · '+(x[0]==='i'?'Apple ES':'Internet Matters EN')+(ids.length>1?' '+(r+1):'')+' ↗</a>').join('')+'</li>'
 }).join('')+'</ol>'+(manuals[k]?'<p class="manual">'+t.manual+' · '+source(manuals[k])+(k==='ag'?' · '+source('g3'):k==='ib'?' · '+source('i5'):'')+'</p>':'')+'</details>'
 }).join('')+'<p><button class="line" id="clear">'+t.clear+'</button></p>'+link('contract',t.contract,'btn')+'</div>'
}
function progress(){let n=document.querySelectorAll('[data-step]:checked').length;$('#count').textContent=n+' / '+$('progress').max;$('progress').value=n;tally()}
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
 if(el.id==='reset'){selected.forEach((_,i)=>selected[i]=i<baseCount);enabled.fill(false);addonFields.forEach(f=>{f.scope='';f.review='' });render()}
 if(el.id==='view'){$('#paper').focus();$('#paper').scrollIntoView()}
 if(el.id==='none'){selected.fill(false,0,baseCount);document.querySelectorAll('[data-rule]').forEach(x=>{if(+x.dataset.rule<baseCount)x.checked=false});preview()}
 if(el.id==='allrules')document.querySelectorAll('.fold').forEach(x=>x.open=true)
 if(el.id==='clear'){document.querySelectorAll('[data-step]').forEach(x=>{x.checked=false;put(x.dataset.step,null)});progress()}
 if(el.dataset.jump)document.getElementById(el.dataset.jump)?.scrollIntoView()
 if(el.id==='again'){answers.fill(false);render(true)}
 if(el.id==='print'||el.id==='printAddenda'){document.body.classList.toggle('print-addenda',el.id==='printAddenda');try{window.print()}finally{document.body.classList.remove('print-addenda')}}
 if(el.hash==='#main'){e.preventDefault();$('#main').focus()}
 if(el.hash&&el.hash===location.hash&&!el.target){e.preventDefault();render(true)}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('header details[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()})})
document.addEventListener('input',({target:x})=>{
 if(x.dataset.question!=null){answers[Number(x.dataset.question)]=x.checked;advice()}
 if(x.dataset.field){family[x.dataset.field]=x.value;preview()}
 if(x.dataset.rule!=null){selected[+x.dataset.rule]=x.checked;preview()}
 if(x.dataset.addon!=null){const i=+x.dataset.addon;enabled[i]=x.checked;addons[i].forEach(j=>selected[j]=x.checked);syncAddon(i);preview()}
 if(x.dataset.addonfield!=null){addonFields[+x.dataset.addonfield][x.dataset.key]=x.value;preview()}
 if(x.dataset.step){put(x.dataset.step,x.checked?'1':null);progress()}
 if(x.name==='email'||x.name==='message'||x.name==='topic'){contact[x.name]=x.value;if(contact.state!=='busy'){contact.state='';$('#form [role=status]').textContent=''}}
})
window.addEventListener('hashchange',()=>render(true))
render()
if(!get('lang'))fetch('https://get.geojs.io/v1/ip/geo.json',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(3500)}).then(r=>r.json()).then(data=>{let l=regional(data);if(!get('lang')&&l!==lang&&!document.activeElement?.matches('input,textarea,select,summary')){lang=l;render()}}).catch(()=>{})
function review(){return head('review',t.reviewintro)+'<article class="guide">'+loop(6,i=>'<label class="check"><input type="checkbox" data-question="'+i+'" '+(answers[i]?'checked':'')+'>'+t['q'+i].split('~')[0]+'</label>')+'<section aria-live="polite" class="box t0" id="advice"></section>'+actionLinks()+'<p><button id="again" class="line">'+t.another+'</button></p></article>'}
function advice(){const i=answers.indexOf(false);$('#advice').innerHTML='<h2>'+t.done+' · '+answers.filter(Boolean).length+' / 6</h2><p>'+(i<0?t.qend:t['q'+i].split('~')[1])+'</p>'}
