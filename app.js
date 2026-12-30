'use strict';
const $=sel=>document.querySelector(sel);
const searchForm=$('#search-form'), question=$('#search-input'), roleSelect=$('#role'), typeSelect=$('#practice');
const resultArea=$('#search-results'), list=$('#result-list'), pageTitle=$('#result-title');
const quick=$('#quick-questions'), menu=$('#menu'), nav=$('#navigation');
const make=(tag,cls='',text='')=>{
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text)el.textContent=text;
  return el;
};
const drawings={
  calendar:icons.calendar,
  document:icons.file,
  group:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M16 5a3.5 3.5 0 0 1 0 7m2 3a5 5 0 0 1 4 5"/>',
  timer:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  place:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  check:'<path d="M20 11v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10M8 11l4 4 9-11"/>',
  book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  uni:'<path d="M2 9h20L12 3 2 9Zm1 12h18M5 18v-6m5 6v-6m4 6v-6m5 6v-6"/>',
  host:icons.briefcase
};
function icon(key){
  const node=make('span','symbol '+key);
  node.setAttribute('aria-hidden','true');
  node.innerHTML='<svg viewBox="0 0 24 24">'+drawings[key]+'</svg>';
  return node;
}
document.querySelector('.brand').addEventListener('click',()=>resetSearch(false));

const quickQuestions=[
 {text:'Millised ülesanded on Moodle’is?',id:'moodle-tasks',related:['smart','articles','reflection','seminar-list']},
 {text:'Millal pääsen Moodle’i kursusele?',id:'moodle-access',related:['registration','moodle-tasks']},
 {text:'Mis on praktika eesmärk ja sisu?',id:'purpose',related:['stages','future']},
 {text:'Millal ja kuidas registreeruda?',id:'registration',related:['firstyear','late','seminar']},
 {text:'Kust leida sobiv praktikakoht?',id:'place',related:['apply','types']},
 {text:'Milliseid dokumente pean täitma?',id:'agreement',related:['documents','stages']}
];
for(const q of quickQuestions){const b=document.createElement('button');b.type='button';b.className='quick-question';const title=document.createElement('span');title.textContent=q.text;const arrow=document.createElement('span');arrow.textContent='›';arrow.setAttribute('aria-hidden','true');b.append(title,arrow);b.addEventListener('click',()=>showDetail(q.id,q.related));document.querySelector('#quick-questions').append(b)}

// Kasutaja küsimust ei lisata HTML-i. Kuvame üksnes kohaliku juhendi kirjeid.
// Juhendiosa nimi säilitab viite ilma küsimust ja vastust kordamata.
function sourceLabel(ids){
  const sections=[...new Set(ids.map(id=>byId(id).cat))];
  const label=make('p','source-label');
  label.append(icon('book'),make('span','', (sections.length===1?'Juhendiosa':'Juhendiosad')+' · '+sections.join(' · ')));
  return label;
}
function resultCard(part,paired,source=true){
  const roles=part.form==='project'?projectRoles:roleNames;
  const box=make('article','response'+(paired?' paired':''));
  if(part.owner==='uni'||part.owner==='host'){
    const line=make('div','owner');
    line.append(icon(part.owner),make(paired?'h3':'span','',roles[part.owner]));
    box.append(line);
  }
  if(!paired&&part.title!==roles[part.owner])box.append(make('h3','',part.title));
  const body=make('div','answer response-body');
  body.innerHTML=displayBody(part);
  box.append(body);
  if(source)box.append(sourceLabel(part.sources));
  return box;
}
function showResult(r){
  list.replaceChildren();
  let label=r.kind==='compare'?r.title:r.kind==='missing'?'Juhendist ei leitud vastust':r.kind==='clarify'?'Täpsusta küsimust':'Vastus juhendist';
  pageTitle.textContent=label;
  if(selection.hidden&&r.form&&r.kind!=='clarify'&&r.form!=='project')list.append(make('p','context','Praktikavorm · '+formatNames[r.form]));
  if(r.id==='scope'){
    pageTitle.textContent='Valitud vaade';
    list.append(make('p','response no-result',r.note));
    return;
  }
  if(r.kind==='clarify'){
    const div=make('div','response');
    div.append(make('p','',r.message));
    const actions=make('div','pick');
    const isRole=r.id.startsWith('role');
    for(const id of r.choices){
      const b=make('button','pick-item',(isRole?(currentCourse==='project'?projectRoles:roleNames):formatNames)[id]);
      b.type='button';
      b.onclick=()=>{
        (isRole?roleSelect:typeSelect).value=id;
        refreshSelection();
        // Säilita algne küsimus ja kasutaja teadlik täpsustus kuni teksti muutmiseni.
        resolved[isRole?'resolveRole':'resolveForm']=true;
        runSearch();
      };
      actions.append(b);
    }
    div.append(actions);list.append(div);
  }else if(r.kind==='missing'){
    const box=make('div','response no-result answer');
    const project=r.form==='project';
    const intro=r.note&&r.note.startsWith('<p>')?'':project?'Projektipraktika juhend ei anna sellele küsimusele täpset vastust.':'Sellele küsimusele ei leidnud ma praktikajuhendist kindlat vastust.';
    box.innerHTML=(intro?'<p>'+intro+'</p>':'')+(r.note?(r.note.startsWith('<p>')?r.note:'<p>'+r.note+'</p>'):'')+
      (roleSelect.value==='host'?'':'<p>Kui vajad täpsustust, aitab sind '+coordinator+'.</p>');
    list.append(box);
  }else if(r.kind==='compare'){
    const grid=make('div','comparison');
    r.parts.forEach(part=>grid.append(resultCard(part,true)));
    list.append(grid);
  }else list.append(resultCard(r,false));
}
const selection=$('#selection-info'), selectedTitle=$('#selection-title'),selectedBody=$('#selection-body');
const clearFilters=$('#clear-filters'),normalContent=$('#normal-content');
const selectionNav=[['#guide-filters','Muuda valikut'],['#selection-info','Valitud info'],['#tagasiside','Tagasiside']];
function syncSections(){
  const active=!selection.hidden;
  const project=currentCourse==='project';
  const searching=!resultArea.hidden;
  selectedBody.hidden=searching;
  projectHome.hidden=!project||active||searching;
  normalContent.hidden=project||active||searching;
  $('#footer-note').hidden=active;
  for(const [i,[link,href,label]] of baseNav.entries()){
    const item=active?selectionNav[i]:project?projectNav[i]:[href,label];
    link.hidden=!item;
    if(item){link.setAttribute('href',item[0]);link.textContent=item[1];}
  }
}
function refreshSelection(){
  const model=selectedGuide(currentCourse,typeSelect.value,roleSelect.value);
  selection.hidden=!model;
  selectedBody.replaceChildren();
  if(model){
    selectedTitle.textContent=model.title;
    if(model.result){
      const parts=model.result.parts||[model.result];
      const row=make('div',parts.length>1?'comparison':'single-supervisor');
      for(const part of parts)row.append(resultCard(part,true,false));
      selectedBody.append(row);
    }else{
      const intro=make('div','answer scope-intro');
      intro.innerHTML=model.intro;
      selectedBody.append(intro);
      const group=make('div','faq');
      for(const item of model.items){
        const d=make('details'),body=make('div','answer');
        body.innerHTML=displayBody(item);
        d.append(make('summary','',item.title),body);
        group.append(d);
      }
      selectedBody.append(group);
    }
  }
  syncSections();
}
function moveToInfo(area,title){
  title.focus({preventScroll:true});
  if(area.getBoundingClientRect().top<0||area.getBoundingClientRect().bottom>window.innerHeight-16)area.scrollIntoView({block:'start'});
}
function selectPractice(form){
  if(dialog.open)dialog.close();
  typeSelect.value=form;
  roleSelect.value='';
  clearQuestion();
  moveToInfo(selection,selectedTitle);
}
let resolved={};
function runSearch(opts={},move=true){
  if(move)inferCourse(question.value);
  if(!question.value.trim()){
    clearQuestion();
    if(move&&!selection.hidden)moveToInfo(selection,selectedTitle);
    else if(move)question.focus();
    return;
  }
  const r=search(question.value,{...resolved,...opts,role:roleSelect.value,course:currentCourse,form:typeSelect.value});
  if(!move&&!selection.hidden&&r.id==='scope'){
    resultArea.hidden=true;
    list.replaceChildren();
    syncSections();
    return;
  }
  showResult(r);
  resultArea.hidden=false;
  syncSections();
  if(move)moveToInfo(resultArea,pageTitle);
}
function clearQuestion(focus=false){
  resolved={};
  question.value='';
  resultArea.hidden=true;
  list.replaceChildren();
  refreshSelection();
  if(focus)question.focus();
}
function resetSearch(focus=true){
  typeSelect.value='';
  roleSelect.value='';
  clearQuestion(focus);
}
searchForm.addEventListener('submit',e=>{e.preventDefault();runSearch()});
$('#clear-search').addEventListener('click',()=>clearQuestion(true));
clearFilters.addEventListener('click',()=>{
  typeSelect.value='';roleSelect.value='';resolved={};
  refreshSelection();
  if(question.value.trim())runSearch({},false);
  (currentCourse==='project'?roleSelect:typeSelect).focus();
});
question.addEventListener('input',()=>{
  resolved={};
  resultArea.hidden=true;
  list.replaceChildren();
  syncSections();
});
for(const select of [roleSelect,typeSelect]){
  select.addEventListener('change',()=>{
    resolved={};
    const searched=!resultArea.hidden;
    refreshSelection();
    if(searched&&question.value.trim())runSearch({},false);
    if(!selection.hidden&&selection.getBoundingClientRect().top>window.innerHeight-180)
      $('#guide-filters').scrollIntoView({block:'start'});
  });
}

// Õppeaine valik määrab otsingu, registreerumisjuhise ja tegevusplaani.
let currentCourse='economics';
const subjectButtons=[...document.querySelectorAll('.subject-buttons button')];
const projectHome=document.querySelector('#project-home');
const projectFaq=document.querySelector('#project-faq');
const courseSearch=document.querySelector('#search-input');
const courseLead=document.querySelector('#course-lead');
const initialLead=courseLead.textContent;
const initialPrompt=courseSearch.placeholder;
const baseNav=[...document.querySelectorAll('#navigation a[href^="#"]')].map(link=>[link,link.getAttribute('href'),link.textContent]);
const projectNav=[['#project-choice-step','Registreerumine'],['#project-plan','Tegevusplaan'],['#project-questions','KKK'],['#project-enrol','Kontakt']];
document.querySelector('#project-start').innerHTML=projectStart;
document.querySelector('#project-enrol-info').innerHTML=coordinator;
document.querySelector('#project-choice').innerHTML=projectChoice+' '+projectEnrol+'.';
document.querySelector('#project-beginning').textContent=projectBeginning;
document.querySelector('#project-later').textContent=projectLater;
document.querySelector('#project-guidance').textContent=projectGuidance;
for(const [id,title,html] of [
  ['content','Mis on projektipraktika?',projectStudy],
  ['load',byId('project-load').title,byId('project-load').body],
  ['access',byId('project-access').title,byId('project-access').body]
]){
  const item=document.createElement('details'),head=document.createElement('summary'),answer=document.createElement('div');
  item.id='project-faq-'+id;
  head.textContent=title;
  answer.className='answer';
  answer.innerHTML=html;
  item.append(head,answer);
  projectFaq.append(item);
}
const compactSelect=window.matchMedia('(max-width:480px)');
function roleOptions(){
  const compact=compactSelect.matches;
  const project=currentCourse==='project';
  roleSelect.querySelector('option[value="host"]').textContent=project?
    (compact?'Projekti esitaja':'Projekti esitaja (organisatsioonipoolne juhendaja)'):
    (compact?'Praktikakohapoolne':roleNames.host);
  roleSelect.querySelector('option[value="uni"]').textContent=compact?'Ülikoolipoolne':roleNames.uni;
}
compactSelect.addEventListener('change',roleOptions);
function setSubject(course,keepQuery=false){
  const project=course==='project';
  const query=keepQuery?courseSearch.value:'';
  currentCourse=course;
  document.body.dataset.course=course;
  const practiceLabel=$('label[for="practice"]');
  practiceLabel.hidden=project;
  typeSelect.disabled=project;
  roleOptions();
  resetSearch(false);
  courseSearch.value=query;
  subjectButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.subject===course)));
  courseLead.textContent=project?'Otsi vastust või vali juhendaja, et näha tema rolli projektipraktikas.':initialLead;
  courseSearch.placeholder=project?'Kuidas projektipraktikale registreeruda?':initialPrompt;
  document.querySelector('#footer-course').textContent=project?'Projektipraktika · SVMJ.02.014':'Praktika majanduses · MJRI.02.074';
  document.querySelector('#footer-note').textContent=project?'Tartu Ülikooli majandusteaduskond':'Aine „Praktika majanduses“ ametliku info ja registreerumistähtajad leiad ÕISist.';
}
function inferCourse(input){
  const s=input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const forms=detectFormats(s);
  if(forms.includes('project')&&!namesEconomics(s)&&currentCourse!=='project')setSubject('project',true);
  else if(currentCourse==='project'&&!forms.includes('project')&&(namesEconomics(s)||forms.length))setSubject('economics',true);
}
for(const button of subjectButtons)button.addEventListener('click',()=>setSubject(button.dataset.subject));
for(const button of document.querySelectorAll('[data-open-project]'))button.addEventListener('click',()=>{
  setSubject('project');
  subjectButtons[1].focus({preventScroll:true});
  document.querySelector('.subject-choice').scrollIntoView({block:'start'});
});
for(const [link] of baseNav)link.addEventListener('click',()=>{
  if(!resultArea.hidden)clearQuestion();
});
setSubject('economics');
