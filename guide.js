// „Praktika majanduses“ ja „Projektipraktika“ on eraldi ained.
// Õppeainete, praktikavormide ja juhendajate sisu kasutavad nii valikud kui ka otsing.
const links={practice:'https://praktika.ut.ee/',projects:'https://praktika.ut.ee/projektipraktika/',skills:'https://praktika.ut.ee/tulevikuoskused/',ois:'https://ois2.ut.ee/'};
const a=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
const skillsLink=a(links.skills,'Tulevikuoskused');
const ois=a(links.ois,'ÕIS');
const coordinator='<a href="mailto:anneli.lorenz@ut.ee">Anneli Lorenz – anneli.lorenz@ut.ee</a>';
// Üks allikas otsingu, küsimuste, praktikavormide ja tegevusplaani jaoks.
// Ained on eraldi. Ühelgi praktikavormi valikul ei ole projektipraktika ainekoodi.
const projectName = 'Projektipraktika (SVMJ.02.014)';
const projectContact = '<a href="mailto:anneli.lorenz@ut.ee">anneli.lorenz@ut.ee</a>';
const projectStart = 'Projektipraktika algab tavaliselt teistest ainetest hiljem, <strong>veebruari keskpaigas</strong>.';
const projectChoice = 'Liitu '+a(links.projects,'Praktikaveebis')+' sobiva projektiga.';
const projectEnrol = 'Õppeainele ei saa ise registreeruda. Sind registreerib vastutav õppejõud';
const projectAdmission = '<p><strong>„Projektipraktika“ (SVMJ.02.014)</strong> on eraldi õppeaine. '+projectStart+'</p><p>'+projectEnrol+' Anneli Lorenz ('+projectContact+').</p>';
const projectAccess = 'Pääsed Moodle’i kursusele siis, kui oled ainele registreeritud ja Anneli Lorenz on sidunud kursuse ainekavaga. Kursusega on kõige parem tutvuda <strong>semestri alguses</strong>.';
const projectStudy = '<p>Lahendad koos meeskonnaga praktilise probleemi. Tiimi võivad kuuluda eri erialade ja õppetasemete üliõpilased. Projekt kestab enamasti ühe semestri.</p>';
// Sama lühike tegevuste järjestus on nii tegevusplaanis kui ka otsinguvastustes.
const projectRoles={uni:'Ülikoolipoolne juhendaja',host:'Projekti esitaja',both:'Mõlemad juhendajad'};
const projectHost='<p>Projekti esitaja on <strong>organisatsioonipoolne juhendaja</strong>. Pärast avaseminari arutab tiim temaga projekti läbi ning lepib kokku projekti eesmärgi ja ülesanded.</p>';
const projectUni='<p>Projektipraktika vastutav õppejõud on <strong>Anneli Lorenz</strong> ('+projectContact+'). Tema registreerib sind õppeainele. Ise registreeruda ei saa.</p>';
const formWorkload='<p>Praktika maht on <strong>6 EAP ehk 156 tundi</strong>. Sellest 140 tundi on praktiline tegevus ja 16 tundi iseseisev töö Moodle’is.</p>';
const projectBeginning = 'Esmalt toimub avaseminar. Seejärel kohtub tiim projekti esitajaga ehk organisatsioonipoolse juhendajaga, et projekt läbi arutada ning eesmärk ja ülesanded kokku leppida. Tiim koostab ja esitab projektiplaani.';
const projectPersonal = 'Hinda oma tulevikuoskusi, sea isiklik eesmärk ja sõnasta oma ülesanded.';
const projectLater = projectPersonal+' Vaheseminarile järgnevad projekti lõppraport, individuaalne eneseanalüüs ja lõpuseminar.';
const projectGuidance = 'Ülesannete täpsed kirjeldused ja juhised on Moodle’is.';
const projectGoals = '<p>Eesmärgid lepitakse kokku pärast projekti algust. '+projectBeginning+'</p><p>'+projectPersonal+'</p>';
const projectSequence = '<p><strong>Pärast projekti algust</strong></p><p>'+projectBeginning+'</p><p>'+projectLater+'</p><p>'+projectGuidance+'</p>';
const projectDetails = [
 {id:'project-host',title:projectRoles.host,body:projectHost},
 {id:'project-uni',title:projectRoles.uni,body:projectUni},
 {id:'project-load',title:'Kui suur on projektipraktika maht?',body:'<p>Projektipraktika maht on 6 EAP ehk 156 tundi. Planeeri 140 tundi projektitööks ja 16 tundi iseseisvaks tööks.</p>'},
 {id:'project-registration',title:'Kuidas projektipraktikale registreeruda ja millal aine algab?',body:projectAdmission},
 {id:'project-date',title:'Projektipraktika algus ja registreerumine',body:projectAdmission+'<p>Täpse kuupäeva või registreerumistähtaja saad üle küsida õppejõult.</p>'},
 {id:'project-access',title:'Millal pääsen projektipraktika Moodle’i kursusele?',body:'<p>'+projectAccess+'</p>'},
 {id:'project-join',title:'Kuidas projektiga liituda?',body:'<p>'+projectChoice+'</p>'+projectAdmission},
 {id:'course-difference',title:'Kuidas erineb kahe õppeaine registreerumine?',body:`${projectAdmission}<p>Ainele <strong>„Praktika majanduses“ (MJRI.02.074)</strong> registreerud ise ${ois}is enne semestri algust.</p>`},
 {id:'project-seminars',title:'Millistel seminaridel projektipraktikas osalen?',body:'<p>Projektipraktikas osaled avaseminaril, vaheseminaril ja lõpuseminaril. Seminaride täpseid kuupäevi küsi õppejõult Anneli Lorenzilt ('+projectContact+').</p>'}
].map(item=>({...item,cat:'Õppeaine · '+projectName,keywords:''}));

function namesProject(s){
  return /projekti? ?prakti|futulab|\bsvmj ?02 ?014\b|\bprojektiaine|\bprojekti ?(?:juhendaja|esitaja|pakkuja|telli)|\bprojektiplaan|\bprojekti (?:vali|leid|otsi)|\b(?:valin?|valida|leia|leida|leian) (?:sobiva? )?projekti?\b|\bprojekti (?:loppraport|tegevusplaan|esitaja)|\bprojekti? ?idee|\bprojektiga liit|\bliitu\w* .*projektiga|\bprojektile\b|\bprojekti (?:algu|regist)|\bregist\w* .*projekti\b/.test(s);
}
function namesEconomics(s){
  return /praktika majanduses|\bmjri ?02 ?074\b/.test(s);
}
function courseTopic(s,project){
  if(namesProject(s)&&namesEconomics(s))return 'course-difference';
  if(!project)return '';
  const registration=/regist|\brega|\bregi[nsb]\b|kirja (?:pan|saa)|pan\w* .*kirja|\bois\w*\b|ain(?:esse|ele) lisa|enda lisam|lisab .*ain|kuidas .*ainele saa|vastuvott/.test(s);
  const idea=/projekti? ?idee|\bidee\w* (?:esita|pakk|saat)|(?:esita|paku)\w* (?:oma )?idee/.test(s);
  const join=/projektiga liit|liitu\w* .*projektiga|projektile|projekti (?:leid|vali|otsi)|(?:vali|leia|leida|valida|valin|leian) (?:sobiva? )?projekti?\b|osaleda projekti/.test(s);
  if(/moodle/.test(s)&&taskTopic(s,'project')==='moodle-access')return 'project-access';
  if(idea&&!registration)return 'project-join';
  if(!registration&&!/kuupaev|mis ajaks|tahtae|tahtaj|kellele|kuhu|kinnit|juhendaj|tagasiside|leping|tagantjar/.test(s)){
    if(/tegevusplaan|tegevuste jarjekord|(?:millises|mis) jarjekorras|(?:projekti|projektipraktika) (?:etap|samm)|loppraport|parast (?:projekti|projektipraktika) algust|parast (?:ava|vahe)seminari/.test(s)
       || /^(?:kuidas (?:toimub|kaib) (?:projektipraktika|aine)|kuidas projektipraktika (?:toimub|kaib))$/.test(s)
       || /(?:millal|mis ajal).*projektiplaan|tulevikuoskuste enesehindami|individuaalne eneseanaluus|ulesannete kirjeldus/.test(s))return 'project-tasks';
    if(/projekti ?esitajaga|(?:millal|enne |parast |mis ajal|millises etapis).*(?:eesmar|isiklik.*ulesan)|eesmar.*(?:enne |parast |millal)/.test(s)&&!/moodle|esitama|esitada/.test(s))return 'project-goals';
  }
  if(!registration&&!/eesmar|ulesan|seminar|millal|mis ajal|tahta|kuupaev|juhend|leping|moodle/.test(s)
    && /esimene samm|enne projektiga alustamist|enne projekti algust|kuidas .*alusta|kuidas .*valmistu|kuidas (?:saa[nmb]? )?liituda$/.test(s))return 'project-join';
  if(!/eesmar|ulesan|roll|esita|leping|tagasisid|praktikakohapool|ettevottepool|projekti juhendaj|praktikapool|kohustus|kasutaj|moodle/.test(s)){
    if(/e ?mail|e ?post|kontakt|kuhu poordu|oppejou|^projektipraktika juhendaja$|kes on (?:ulikoolipoolne )?(?:praktika)?juhendaja|praktika ?vorm|praktikalii/.test(s))return 'project-registration';
    if(/tahtaeg|tahtajad/.test(s)&&!/seminar|plaan|aruann|kokkuvot/.test(s))return 'project-date';
  }
  if(join&&(!registration||!/aine|ois/.test(s)))return 'project-join';
  if(/seminar|kaitsm/.test(s)&&/millal|mis ajal|kuupaev|mis kuus|mis paeval/.test(s))return 'project-seminars';
  if(/kas .*praktika ?vorm|eraldi (?:oppe)?aine|sama (?:oppe)?aine|aine ?kood|koodiga|mis kood|mis aine|millis\w* aine|teine aine/.test(s))return 'project-registration';
  if(registration||(/algab|algavad|algus|alusta|pihta hak|hakkab|millal .*toimub|veebruar|hiljem|^millal|^kuidas (?:saab |saan )?liit|liituda aine|aine (?:vastutav )?oppejoud|kes .*oppejoud|kelle (?:kaudu|poole)|kellele .*kirjut|kuidas .*osale|soovin .*projektipraktik|kuidas .*projektipraktika(le|sse)\b|^svmj ?02 ?014$/.test(s)&&
     !/leping|kokkulep|ulesan|artikk|artikl|moodle|eesmar|seminar|kohtumi|tagasisid|allkirja|kest|projektiplaan|kokkuvot/.test(s))){
    return /kuupaev|tapselt|tapne |tahtaeg|mis paeval|viimane paev|mis ajaks/.test(s)?'project-date':'project-registration';
  }
  return '';
}

const practiceForms = {
  company:'Praktika ettevõttes või organisatsioonis',
  research:'Osalemine uurimisrühmas', micro:'Mikropraktika', abroad:'Praktika välismaal',
  enterprise:'Ettevõtluspraktika'
};
const sharedTasks = `<ol class="task-list">
  <li>Hinda oma ${a(links.skills,'tulevikuoskusi')}.</li>
  <li>Püstita praktika eesmärk ja sõnasta ülesanded <strong>SMART-mudeli</strong> alusel.</li>
  <li>Sõlmi koostöökokkulepe.</li>
  <li>Analüüsi kolme teadusartiklit, lähtudes praktikal püstitatud probleemist.</li>
  <li>Koosta eneseanalüüs <strong>STARR-mudeli</strong> alusel.</li>
  <li>Küsi juhendajalt või juhendajatelt tagasisidet.</li>
  <li>Osale lõpuseminaril.</li>
</ol>`;
const fourForms = 'Praktika majanduses (ettevõttes või organisatsioonis), osalemine uurimisrühmas, mikropraktika ja praktika välismaal';
const courseAccess = 'Moodle’i kursusele pääsed siis, kui oled ÕISis ainele registreerunud ja õppejõud Anneli Lorenz on sidunud Moodle’i kursuse ainekavaga. Kursusega on kõige parem tutvuda <strong>semestri alguses</strong>.';
const accessNote = `<p class="notice">${courseAccess}</p>`;
const courseInfo = '<p>Ülesanded tuleb esitada praktika ajal.</p>' + accessNote;
const extraSeminars = '<p>Lõpuseminarile <strong>võivad lisanduda avaseminar ja vaheseminar</strong>.</p>';
const enterpriseInfo = `<p>Ettevõtluspraktika ülesannete ja seminaride täpset loetelu selles juhendis ei ole. Kui vajad infot enne semestri algust, küsi õppejõult.</p>` + accessNote;
function taskOverview(form='') {
  if(form==='enterprise')return enterpriseInfo;
  if(form==='project')return projectSequence;
  const intro=form?'<p><strong>'+practiceForms[form]+'</strong></p>':'<p>Järgmised ülesanded on ühised neljale praktikavormile.</p><p>'+fourForms+'.</p>';
  return intro+sharedTasks+extraSeminars+courseInfo;
}
function seminarOverview(form='') {
  if(form==='enterprise')return enterpriseInfo;
  if(form==='project')return '<p>Projektipraktikas osaled avaseminaril, vaheseminaril ja lõpuseminaril.</p>';
  return '<p><strong>'+(form?practiceForms[form]:fourForms)+'</strong></p>'+extraSeminars;
}
function isCreditQuestion(s) {
  return /\bvota(?:ga|st|t|s|le|ks)?\b(?! uhendust| arvesse| kaasa| vastu)/.test(s) ||
    /(?:enne (?:praegus\w* )?oping|opingute ajal .*?(?:tehtud|labitud|soorita|tegin|arvesta)|varasem|eelnev|varem (?:tehtud|labitud)|enne ulikooli).*(?:praktik|tookogem|arvesta|tood\b|kogemus)|opingute ajal.*(?:praktik|tookogem).*(?:arvesta|arvesse|labitud|tehtud|tegin|soorita)|(?:praktik|tookogem).*(?:enne (?:praegus\w* )?(?:oping|ulikooli)|opingute ajal).*(?:arvesta|labitud|tehtud|tegin|soorita)|(?:arvesta|tegin|tehtud|labitud|soorita).*(?:praktik|tookogem).*(?:enne (?:praegus\w* )?oping|opingute ajal)/.test(s);
}
function taskTopic(s, form) {
  s=s.replace(/\bmoodle (isse|sse|is|i|ist|s|le|iga|ile)\b/g,'moodle$1');
  const access = /moodle\w* (?:i |isse |sse )?(?:link|aadress|saan|saab|saada|minna|laheb|sisse)|moodle.{0,30} (?:saan|saab)$|^moodle(?: i)? kursus$|ligipaas|juurdepaas|paase|paas[uet]|avan|nahta|ei nae|ei leia|liitu|sisse log|sisse saa|ei saa (?:sisse|moodle)|ei ole veel|kattesaadav|pole avan|millal .*kursus|kus .*kursus|moodle\w* (?:on |juba )?(?:lahti|avatud|kinni)|moodle\w* (?:link|aadress)|seotud|ainekavaga|\buhenda|millal .*moodle\w*$|saan .*moodle\w*$|^moodle$|millal .*tutvu/;
  if(/moodle/.test(s) && (access.test(s) || /regist|regan|regada/.test(s) && !/ulesan|tahta/.test(s)) &&
     !/esita|tagantjar|tagasiside|millal .*ulesan.*teha/.test(s)) return 'moodle-access';
  // Tähtajad, juhendajate rollid ja eesmärgi esitamine on eraldi küsimused.
  if(/tagasisid/.test(s) && /veebijuhen|juhendi kohta|juhendile|juhendi kohta tagasisid|sellele lehele|veebilehe|selle vastuse|^anna tagasisidet$/.test(s)) return 'guide-feedback';
  if(/(?:ava|vahe) ?seminar/.test(s) && /millal|kuupaev|mis ajal/.test(s))return 'seminar-list';
  if(/millal|mis ajaks|tahta|kuupaev|tagant ?jar|hiline|hiljem|parast .*lopp|kui kaua|kui pikk|kus toimub|puudu[dm]|ei saa osal|failivorm|allkirja|kellele|kuhu|kuidas .*vormista/.test(s)) return '';
  if(/(?:ava|vahe) ?seminar|millis\w* .*seminar|mis seminar|mitu .*seminar|(?:seminar|lopuseminar)\w* .*kohustus|kas .*lopuseminar\w* .*osal|^seminarid$/.test(s)) return 'seminar-list';
  if(/juhendaj|juhenduste|eesmar|heaks ?ki|kinnit|tagasisid|praktikakoh[a-z]* roll|vota\b/.test(s)) return '';
  if(/meeskonna ?too ?kokkule/.test(s))return 'project-agreement';
  if(/projekti? ?plaan|(?:projekti|projektipraktika) ?kokkuvot/.test(s) ||
     (form==='project' && /lisandu|lisaks|lisaulesan|erisus|erineb|erinevus|erinevad/.test(s))) return 'project-extras';
  if(form==='project' && /(?:koostoo ?kokkulep|praktikaleping|\bleping)/.test(s) &&
     /kas |pean |tuleb |kohustus/.test(s) && !/kes |kuidas |kellega |kus |enne |vormi|saata/.test(s)) return 'project-agreement';
  if(/starr/.test(s)) return 'reflection';
  if(/smart/.test(s)) return 'smart';
  if(/(?:artikl|artikk|teadusartik)/.test(s)&&/probleem|lahtud|seost|on seotud|lahtuma/.test(s)) return 'articles';
  if(/artikli|artikle|artikk|teadusartik|eneseanalu|enesehinda/.test(s)) return '';
  if(/moodle/.test(s) && /projektiprakt|uurimisruhm|mikropraktik|valisprakt/.test(s) && !/tunn|maht|eap|leping|vaata/.test(s)) return 'moodle-tasks';
  if((/ulesan/.test(s) && /moodle|praktik|^ulesan|^mis |^millis|^mida |^mis on |loetelu|nimekir|kohustus/.test(s)) ||
     (/moodle/.test(s) && /mida|mis on|mis tuleb|tegevu|taitma|esitama|ules laad|^moodle$/.test(s)) ||
     (form && /mida .*(?:tegema|teha|esitama|esitada)|millis\w* .*tegevus|praktika .*etap|praktika .*samm/.test(s))) return 'moodle-tasks';
  return '';
}
const taskEntries = [
  {id:'moodle-access',title:'Millal pääsen Moodle’i kursusele?',keywords:'moodle ligipääs juurdepääs registreerumine kursus ainekava semester',body:`<p>${courseAccess}</p><p>Praktikavormide ja ülesannetega saad juba praegu siin juhendis tutvuda.</p>`},
  {id:'moodle-tasks',title:'Millised ülesanded on Moodle’is?',keywords:'moodle ülesanded ülesannete loetelu praktikavormid esitamine',body:taskOverview()},
  {id:'project-tasks',title:'Millised on projektipraktika peamised tegevused?',keywords:'projektipraktika ülesanded moodle',body:taskOverview('project')},
  {id:'project-extras',title:'Millises järjekorras projektipraktika toimub?',keywords:'projektiplaan projekti lõppraport avaseminar vaheseminar',body:projectSequence},
  {id:'seminar-list',title:'Millistel seminaridel pean osalema?',keywords:'seminarid avaseminar vaheseminar lõpuseminar osalemine',body:seminarOverview()},
  {id:'project-agreement',title:'Kas projektipraktikas on vaja koostöökokkulepet?',keywords:'koostöökokkulepe meeskonnatöö',body:`<p>Jah. Koostöökokkulepe on üks projektipraktika ülesannetest. Projektipraktikas sõlmid tiimiga ka eraldi <strong>meeskonnatöö kokkuleppe</strong>.</p>`},
  {id:'guide-feedback',title:'Kuidas anda veebijuhendi kohta tagasisidet?',keywords:'veebijuhend parandusettepanek',body:'<p>Kasuta <a href="#tagasiside">lehe lõpus olevat nuppu</a>. See avab kirja Anneli Lorenzile. Tagasiside jõuab kohale siis, kui saadad kirja oma e-posti rakenduses.</p>'}
].map(item=>({...item,cat:item.id==='guide-feedback'?'Veebijuhend':'Moodle’i ülesanded ja seminarid'}));


const data=[
 ...taskEntries,
 ...projectDetails,
 {id:'purpose',cat:'Praktika eesmärk',title:'Miks praktikat teha?',keywords:'eesmärk mõte kasu õpiväljund areng karjäär tööturg kogemus väärtus',body:`<p>Praktika aitab ühendada ülikoolis õpitut päris töökeskkonnaga, arendada erialaseid teadmisi ja tulevikuoskusi ning saada paremini aru oma tugevustest ja arenguvajadustest.</p><p>Praktikakohta valides mõtle: mida soovin õppida, milliseid uusi ülesandeid proovida ja kuidas see mind edasi aitab?</p><p>Vaata ka: ${skillsLink}.</p>`},
 {id:'workload',cat:'Praktika korraldus',title:'Kui suur on praktika maht?',keywords:'maht eap 6 156 140 16 tund tundi tunnid töömaht koormus iseseisev töö praktikatunnid ainepunkt',body:`<p><strong>Praktika majanduses</strong> kogumaht on 6 EAP ehk 156 tundi.</p><ul><li><strong>140 tundi</strong> praktilist tegevust praktikabaasis, uurimisrühmas või muus valitud praktikavormis.</li><li><strong>16 tundi</strong> iseseisvat tööd Moodle’i keskkonnas.</li></ul><p>Arvesta oma praktikat planeerides mõlema osaga.</p>`},
 {id:'registration',cat:'Registreerumine',title:'Kuidas registreeruda ainele „Praktika majanduses“?',keywords:'registreerimine registreerida registreerun õis ainele semestrid sügis kevad aeg tähtajad millal tingimused praktikakoht enne',body:`<p>Aines „Praktika majanduses“ saab praktikat teha aasta läbi. Registreerumine toimub <strong>kaks korda aastas enne semestri algust</strong>.</p><p>Kui tead, et lähed semestri jooksul praktikale, registreeru ÕISis ainesse „Praktika majanduses“ (MJRI.02.074) nagu tavalisele õppeainele. Praktikakoht ei pea registreerumise hetkeks veel leitud olema.</p><p>Kui hea praktikavõimalus tekib semestri ajal, aruta ülikoolipoolse praktikajuhendajaga läbi praktikakoha sobivus ja praktika läbimise tingimused. Sel juhul on võimalik praktikale minna ning lasta end ainesse lisada ka semestri keskel.</p><p>Praktika lõpuseminarid toimuvad üldjuhul <strong>mais ja augustis</strong> (kevadsemester) ning <strong>detsembris ja jaanuaris</strong> (sügissemester).</p><div class="notice"><strong>Kui teed praktikat suvel, registreeru kindlasti kevadsemestri ainesse.</strong></div><p>Täpsed semestripõhised registreerumiskuupäevad leiad ${ois}ist.</p>${accessNote}`},
 {id:'firstyear',cat:'Registreerumine',title:'Kas esimese kursuse üliõpilane saab praktikale minna?',keywords:'esimene esimese esimesel 1 kursus esimene aasta bakalaureuse erand',body:`<p>Esimesel kursusel praktikale üldjuhul minna ei saa. Kui sul on siiski väga hea praktikavõimalus ja põhjendus, tuleb see <strong>enne praktika alustamist</strong> praktikakoordinaatoriga läbi arutada.</p>`},
 {id:'late',cat:'Registreerumine',title:'Mis siis, kui praktikavõimalus tekib semestri keskel?',keywords:'hilines hiljaks hiljem lõppenud möödas erand registreerimistähtaeg registreerida pärast semestri keskel lisada hea võimalus',body:`<p>Kui hea praktikavõimalus tekib pärast tavapärast ainele registreerumise aega või semestri jooksul, tuleb ülikoolipoolse praktikajuhendajaga läbi rääkida <strong>praktikakoha sobivus ja praktika läbimise tingimused</strong>.</p><p>Sellisel juhul on võimalik praktikale minna ja lasta end praktikaainesse lisada ka semestri keskel. Võta ühendust: ${coordinator}.</p>`},
 {id:'place',cat:'Praktikakoha leidmine',title:'Kus võib praktikat teha ja kust otsida praktikakohta?',keywords:'kus otsida leidmine leida ettevõte organisatsioon praktikakoht kandideerida otsing avalik era kolmas sektor tööandja',body:`<p>Praktikat saab teha avalikus, era- või kolmandas sektoris. Praktikakoha valikul ei ole piiranguid, kui ülesanded pakuvad väljakutset, annavad võimaluse teha midagi uut ja toetavad sinu arengut.</p><p>Praktikakohta saad otsida:</p><ul><li>${a(links.practice,'Praktikaveebist')};</li><li>huvipakkuvate organisatsioonide kodulehtedelt;</li><li>võttes ise organisatsiooniga otse ühendust.</li></ul><p>Ära piirdu ainult suurte ettevõtetega. Sobiv võimalus võib olla ka iduettevõttes, avaliku sektori asutuses või vabaühenduses.</p>`},
 {id:'own-job',cat:'Praktikakoha leidmine',title:'Kas praktikat võib teha oma praeguses töökohas?',keywords:'praegune olemasolev töökoht oma töökohal töötan igapäevatöö igapäevane tööülesanne uus organisatsioon bakalaureuseõpe töö praktika töökoht ülemus',body:`<p>Praktikat võib teha oma praeguses töökohas ainult siis, kui saad <strong>täiesti uue, oma arengut toetava väljakutse</strong>. Igapäevaste tööülesannete täitmise eest praktikat arvestada ei saa.</p><p>Bakalaureuseõppes eeldatakse, et üliõpilane läheb praktikale uude organisatsiooni.</p><div class="notice"><strong>Praktikavõimaluse sobivus tuleb läbi arutada ülikoolipoolse praktikajuhendajaga.</strong></div><p>Võta ühendust: ${coordinator}.</p>`},
 {id:'vota',cat:'Praktika korraldus',title:'Kas praktikat saab arvestada VÕTA kaudu?',keywords:'võta vota varasem eelnev kogemus töö kogemuse arvestamine varasem töökogemus taotlus ainepunkt ülekandmine varasemad õpingud',body:`<p><strong>Õpingute ajal tehtud praktikat</strong> saab arvestada VÕTA kaudu. Selleks täida VÕTA taotlus ning analüüsi omandatud kogemust ja ${a(links.skills,'tulevikuoskusi')} lähtuvalt praktikaaine õpiväljunditest.</p>
<p>Kui tegid praktika või omandasid töökogemuse <strong>enne praeguste õpingute algust</strong>, võta ühendust ülikoolipoolse praktikajuhendaja Anneli Lorenziga (<a href="mailto:anneli.lorenz@ut.ee">anneli.lorenz@ut.ee</a>).</p>`},
 {id:'apply',cat:'Praktikakoha leidmine',title:'Kuidas valmistuda praktikakohale kandideerimiseks?',keywords:'kandideerimine kandideerida cv motivatsioonikiri intervjuu vestlus tööintervjuu kontakt kiri töökoht',body:`<p><strong>Enne kandideerimist</strong> mõtle läbi, millised ülesanded ja töökeskkond sind huvitavad ning mida tahad praktika jooksul õppida.</p><ol><li>Uuri organisatsiooni tegevust ning põhjenda enda jaoks, miks just see organisatsioon sobib.</li><li>Vaata üle oma CV ja valmistu selgitama, miks soovid seal praktikat teha.</li><li>Kirjuta organisatsioonile konkreetselt, millist võimalust otsid ja millist panust saad pakkuda.</li><li>Vestlusel täpsusta praktikaperiood, ülesanded ning juhendamise võimalus.</li></ol><p>Kasuta AI-tööriista soovi korral CV või kirja tagasiside saamiseks, kuid enda motivatsioon ja kogemus sõnasta kõigepealt ise. Need on soovitused, mitte universaalsed kandideerimisdokumendid.</p>`},
 {id:'types',cat:'Praktikaliigid',title:'Milliseid praktikavorme saan valida?',keywords:'praktikaliik liigid vorm tüübid valik võimalus erinevad tüüpi praktika variant',body:`<p>Praktikavormi valides mõtle, millises keskkonnas soovid õppida.</p><ol><li><strong>Praktika ettevõttes või organisatsioonis</strong> – erialased ülesanded päris töökeskkonnas.</li><li><strong>Ettevõtluspraktika</strong> – äriplaani elluviimine ja ettevõtte arendamise kogemus.</li><li><strong>Praktika uurimisrühmas</strong> – konkreetse uurimisülesande lahendamine.</li><li><strong>Praktika välismaal</strong> – rahvusvaheline töökogemus.</li><li><strong>Mikropraktika</strong> – lühikesed erialased tööülesanded või projektid.</li></ol><p>Mõtle, milline vorm võimaldab sul tegutseda uues olukorras ja teadlikult arendada oma erialaseid teadmisi ning tulevikuoskusi. ${skillsLink}.</p>`},
 {id:'company',cat:'Praktikaliigid',title:'Praktika ettevõttes või organisatsioonis',duration:'Enamasti 1–2 kuud',desc:'Erialased ülesanded päris töökeskkonnas.',keywords:'ettevõte organisatsioon töökeskkond iduettevõte asutus 1–2 kuud kestus',body:`<p>Praktika toimub töökeskkonnas avalikus, era- või kolmandas sektoris ja kestab enamasti 1–2 kuud.</p><p>Vali ülesanded, mis pakuvad väljakutset, annavad võimaluse teha midagi uut ja toetavad sinu arengut. Praktikakohta saab otsida ${a(links.practice,'Praktikaveebist')}, organisatsioonide kodulehtedelt või pöördudes otse huvipakkuva organisatsiooni poole.</p>`},
 {id:'project',cat:'Eraldi õppeaine',title:'Projektipraktika',duration:'Enamasti üks semester',desc:'Lahenda päris probleem interdistsiplinaarses meeskonnas.',keywords:'projekt projektipraktika futulab meeskond projektiga liitumine',body:'<p>'+projectChoice+'</p>'+projectAdmission+projectStudy},
 {id:'enterprise',cat:'Praktikaliigid',title:'Ettevõtluspraktika',duration:'Äriplaani elluviimine',desc:'Õpi ettevõtet arendades ning reaalseid äriotsuseid tehes.',keywords:'ettevõtluspraktika äriplaan ettevõtlus asutamine müük turuuring ettevõtlusvorm vabatahtlik',body:`<p>Ettevõtluspraktikas saad ellu viia õppeainetes koostatud äriplaani. Praktikat soovitatakse pärast ettevõtlusainete, näiteks „Ettevõtluse alused ja äriplaan“ või „Praktiline väikeettevõtlus“ läbimist.</p><p>Praktika hõlmab ettevõtte asutamise ja arendamise etappe, tegelikke otsustusprotsesse, turu-uuringuid, meeskonnatööd ja suhtlemist institutsioonidega. Tutvud peamiste ettevõtlusvormide ja nende registreerimisega Eestis.</p><p>Viid läbi ühe reaalse müügiprotsessi või teed ühe ettevõtte tegevusalale iseloomuliku projektipõhise ülesande. <strong>Ettevõtte asutamine on soovituslik ja vabatahtlik.</strong></p>`},
 {id:'research',cat:'Praktikaliigid',title:'Praktika uurimisrühmas',duration:'1–2 kuud',desc:'Saa praktiline uurimistöö kogemus.',keywords:'teadusrühm uurimisgrupp teadus uurimistöö uurimisoskused',body:`<p>Lahendad teadusrühma uurimistööga seotud konkreetse ülesande. Saad praktilise uurimistöö kogemuse ja arendad uurimisoskusi. Praktika kestab 1–2 kuud.</p>`},
 {id:'abroad',cat:'Praktikaliigid',title:'Praktika välismaal',duration:'Rahvusvaheline töökeskkond',desc:'Rakenda erialaseid teadmisi rahvusvahelises keskkonnas.',keywords:'välismaal välispraktika erasmus rahvusvaheline välisriik',body:`<p>Välispraktika võimaldab rakendada oma teadmisi ja oskusi rahvusvahelises töökeskkonnas. Praktika toimub enamasti Erasmuse programmi kaudu, kuid praktikakoha võid ka ise leida.</p><p>Konkreetse võimaluse ja rahastuse tingimused täpsusta ametlikes Erasmuse ja praktikaaine kanalites.</p>`},
 {id:'micro',cat:'Praktikaliigid',title:'Mikropraktika',duration:'1 nädal kuni 1 kuu',desc:'Paindlikud erialased ülesanded või lühikesed projektid.',keywords:'mikropraktika mikro lühike lühiajaline tund 140 töökoormus tasustamine palk tasustatud kaug kaugtöö osaline',body:`<p>Mikropraktika on ühe nädala kuni ühe kuu pikkune erialane tööülesanne või projekt. Võimaluse korral on see tasustatud. Mikropraktikat saab teha aasta läbi, ka kaugtööna ning õpingute või töö kõrvalt.</p><p>Mitme lühikese tööülesande või projekti arvestuslik kogumaht on <strong>140 tundi</strong> praktilist tegevust. Lisaks tuleb teha 16 tundi iseseisvat tööd Moodle’is, kokku 156 tundi ehk 6 EAP. Eri ettevõtetes tehtavad ülesanded võimaldavad laiendada erialast võrgustikku ning arendada eriala- ja tulevikuoskusi. ${skillsLink}.</p><p>Mikropraktika võib sobida, kui sul ei ole võimalik teha pikemat tasustamata praktikat või vajad paindlikkust. Tööpakkumisi ja tasustamist ei saa ette lubada.</p>`},
 {id:'micro-availability',cat:'Praktikaliigid',title:'Kas mikropraktika pakkumisi on palju?',keywords:'mikropraktika kui palju kasutaja mitu üliõpilast pakkumisi kättesaadavus leidub kogemus',body:`<p>Senise kogemuse põhjal on mikropraktika võimalust kasutanud umbes viis üliõpilast ja lühiajalisi projekte pakutakse veel vähe. See ei ole ajakohane statistika ega garantii, et konkreetne pakkumine on saadaval. Vaata ${a(links.practice,'Praktikaveebi')} ja mõtle ka ise võimalike organisatsioonide poole pöördumisele.</p>`},
 {id:'stages',cat:'Praktika protsess',title:'Millised on praktika peamised etapid?',keywords:'etapid ülesanded plaan protsess aruanne praktika jooksul aine struktuur kokkuvõte sammud seminar analüüs',
  body:taskOverview() + `<p>Praktika kogumaht on 156 tundi (6 EAP), millest 140 tundi on praktiline tegevus ja 16 tundi iseseisev töö Moodle’is.</p><div class="notice">Ülesannete tagantjärele tegemine ei ole lubatud ning toob kaasa praktika kordamise.</div>`},
 {id:'smart',cat:'Praktika protsess',title:'Kuidas praktika eesmärke püstitada?',keywords:'smart eesmärk eesmärgid ülesannete püstitamine eesmärgi näide sõnastamine konkreetne',body:`<p>Praktika eesmärgid peavad olema <strong>SMART</strong>: spetsiifilised (S), mõõdetavad (M), saavutatavad (A), realistlikud (R) ja ajaliselt määratletud (T).</p>`},
 {id:'agreement',cat:'Dokumendid ja kokkulepped',title:'Millal tuleb sõlmida praktikaleping või koostöökokkulepe?',keywords:'praktikaleping leping koostöölepe koostöökokkulepe kokkulepe sõlmimine allkirjastamine dokumendid ülikool juhendaja teine nädal varem',body:`<p>Koostöökokkulepe või praktikaleping sõlmitakse pärast seda, kui üliõpilane on praktikapoolse juhendajaga läbi rääkinud eesmärgi ja ülesanded, esitanud need Moodle’is ning saanud ülikoolipoolse praktikajuhendaja heakskiidu.</p><p>Leping sõlmitakse soovitatavalt <strong>praktika teisel nädalal</strong>. Kui leping on vaja sõlmida varem, saab seda teha.</p>`},
 {id:'documents',cat:'Dokumendid ja kokkulepped',title:'Mida tuleb praktikapoolse juhendajaga kokku leppida?',keywords:'praktikapoolne juhendaja esitada dokument ülesanded juhendamine ettevõtte juhendaja plaan tegevused leping moodle tagasiside eesmärk',body:`<ol><li>Räägi praktikapoolse juhendajaga läbi praktika eesmärk ja ülesanded.</li><li>Kui kursus on sulle avatud, esitad eesmärgi ja ülesanded <strong>Moodle’is</strong>.</li><li>Ülikoolipoolne praktikajuhendaja annab Moodle’is tagasisidet. Vajadusel täienda eesmärki ja ülesandeid.</li><li>Pärast heakskiitu sõlmi koostöökokkulepe või praktikaleping, soovitatavalt praktika teisel nädalal. Vajadusel saab lepingu sõlmida varem.</li><li>Praktika lõpus saada praktikapoolsele juhendajale tagasisidevormi link, mille juhendaja täidab.</li></ol>${accessNote}`},
 {id:'supervisor-feedback',cat:'Dokumendid ja kokkulepped',title:'Kuidas toimub praktikapoolse juhendaja tagasiside?',keywords:'tagasisidevorm küsimustik juhendaja hindamine hinnang link vorm praktika lõpus juhendaja tagasisidet saata kes täidab',body:`<p>Praktika lõpus täidab praktikapoolne juhendaja tagasisidevormi. <strong>Üliõpilane saadab juhendajale tagasisidevormi lingi.</strong></p>`},
 {id:'supervisor-roles',cat:'Juhendajad',title:'Kuidas erinevad praktikapoolse ja ülikoolipoolse juhendaja rollid?',keywords:'juhendaja roll erinevus kumb juhendajale kes juhendab',body:`<p><strong>Praktikapoolne juhendaja</strong> on praktikakohas: arutad temaga läbi praktika eesmärgi ja ülesanded. Praktika lõpus saadad talle tagasisidevormi lingi, mille ta täidab.</p><p><strong>Ülikoolipoolne praktikajuhendaja</strong> on Anneli Lorenz: esitad eesmärgi ja ülesanded Moodle’is, kus saad tagasisidet ja heakskiidu enne lepingu sõlmimist. Temaga arutad ka praktikakoha sobivust ja aine korraldust.</p><p>Kui küsid juhendaja kohta, täpsusta, kumba juhendajat mõtled.</p>`},
 {id:'university-supervisor',cat:'Juhendajad',title:'Mis on ülikoolipoolse praktikajuhendaja roll?',keywords:'ülikoolipoolne õppejõud anneli koordinaator heakskiit moodle tagasiside',body:'<p>Ülikoolipoolne praktikajuhendaja on aine õppejõud <strong>Anneli Lorenz</strong> ('+projectContact+'). Temaga saad arutada praktikavõimaluse sobivust ja aine korraldust.</p><p>Kui Moodle’i kursus on avatud, esita seal oma eesmärk ja ülesanded. Õppejõud annab tagasisidet. Enne lepingu sõlmimist oota ära tema heakskiit.</p>'},
 {id:'placement-supervisor',cat:'Juhendajad',title:'Mis on praktikapoolse juhendaja roll?',keywords:'praktikapoolne praktikakohapoolne ettevõtte organisatsiooni kohapealne juhendaja',body:'<p>Aruta praktikakohapoolse juhendajaga läbi <strong>praktika eesmärk ja ülesanded</strong>.</p><p>Praktika lõpus saada talle tagasisidevormi link. Vormi täidab praktikakohapoolne juhendaja.</p>'},
 {id:'contact',cat:'Kontakt',title:'Kelle poole pöörduda praktika küsimustega?',keywords:'kontakt juhendaja koordinaator õppejõud e-post email anneli telefon kelle poole pöörduma vastutav konsultatsioon abi',body:`<p>Kõikide praktikavormide kontaktisik on ülikoolipoolne praktikajuhendaja <strong>Anneli Lorenz</strong>.</p><p>E-post: <a href="mailto:anneli.lorenz@ut.ee">anneli.lorenz@ut.ee</a>.</p><p>Praktikakoha sobivus, semestri keskel ainele lisamine ja muud individuaalsed korralduslikud küsimused tuleb temaga läbi arutada.</p>`},
 {id:'articles',cat:'Praktika protsess',title:'Kas praktika ajal tuleb analüüsida teadusartikleid?',keywords:'artiklid artikkel teadusartikkel kolm 3 analüüs probleem kirjandus allikad',body:`<p>Jah. Analüüsi <strong>kolme teadusartiklit</strong>, lähtudes praktikal püstitatud probleemist.</p>`},
 {id:'assessment',cat:'Praktika protsess',title:'Millal tuleb Moodle’i ülesanded esitada?',keywords:'moodle tähtaeg tagantjärele esitada hilinemine hiljem kordama aruanded ülesanded praktika lõppenud varem tehtud',body:`<div class="notice"><strong>Kõik Moodle’i ülesanded tuleb esitada praktika ajal.</strong> Ülesannete tagantjärele tegemine ei ole lubatud ja toob kaasa praktika kordamise.</div><p>Praktika kavandamisel arvesta aega nii erialaste ülesannete tegemiseks kui ka kursuse ülesanneteks.</p>`},
 {id:'seminar',cat:'Praktika protsess',title:'Millal toimub praktika lõpuseminar?',keywords:'lõpuseminar seminar kaitsmine kaitsta mai mais august augustis detsember detsembris jaanuar jaanuaris',body:`<p>Ettevõttes või organisatsioonis praktika, uurimisrühmas osalemise, mikropraktika ja välispraktika puhul võivad lõpuseminarile lisanduda ava- ja vaheseminar.</p><p>Praktika lõpuseminarid toimuvad üldjuhul <strong>mais ja augustis</strong> kevadsemestril ning <strong>detsembris ja jaanuaris</strong> sügissemestril.</p><p>Suvel praktikat tehes registreeru kevadsemestri praktikaainesse.</p>`},
 {id:'future',cat:'Tulevikuoskused',title:'Milliseid tulevikuoskusi praktika arendab?',keywords:'tulevikuoskus tulevikuoskused oskus enesejuhtimine suhtlemis koostöö probleemilahendus loovus kriitiline digi ettevõtlikkus kestlik',body:`<p>Praktika on võimalus lisaks erialastele oskustele teadlikult arendada tulevikuoskusi. Tartu Ülikool toetab nende arengut kogu õppe jooksul.</p><ul><li>Enesejuhtimine</li><li>Suhtlemisoskus</li><li>Koostööoskus</li><li>Probleemilahendusoskus</li><li>Loovus</li><li>Kriitiline mõtlemine</li><li>Digioskused</li><li>Ettevõtlikkus</li><li>Kestlik mõtteviis</li></ul><p>Vaata oskuste kirjeldusi: ${a(links.skills,'praktika.ut.ee/tulevikuoskused/')}.</p><p>Praktikaks valmistudes mõtle, milliseid oskusi vajad ning millised ülesanded annaksid sulle võimaluse neid päriselt rakendada ja arendada.</p>`},
 {id:'reflection',cat:'Praktika protsess',title:'Mida praktika käigus eneseanalüüsida?',keywords:'starr eneseanalüüs refleksioon enesehindamine analüüs tagasiside praktika kogemus',body:`<p>Koosta eneseanalüüs <strong>STARR-mudeli</strong> alusel. Too välja, mida praktikal õppisid ja milles soovid veel areneda. Võta arvesse oma tulevikuoskuste enesehindamist ja juhendajate tagasisidet.</p><p>${a(links.skills,"Tutvu tulevikuoskustega")}.</p>`},
 {id:'ai',cat:'Praktikaks valmistumine',title:'Kuidas kasutada AI-d praktikaks valmistumisel?',keywords:'ai tehisintellekt chatgpt tööriist prompt kasutamine abi',body:`<p>Kasuta AI-d mõtlemise, planeerimise ja eneseväljenduse toetajana, mitte enda eest otsustajana. Näiteks võid küsida tagasisidet CV, motivatsioonikirja või praktikavõimaluse uurimise kohta.</p><p>Enne AI poole pöördumist mõtle läbi, mida täpselt tahad teada ja miks. Kontrolli pakutud infot ametlikest kanalitest ning ära esita enda eest genereeritud teksti oma isikliku analüüsina.</p><p>Praktika ajal järgi iga ülesande puhul selle AI kasutamise nõudeid.</p>`}
];
const byId=id=>data.find(x=>x.id===id);

data.push({
  id:'project-goals',cat:'Projektipraktika · SVMJ.02.014',
  title:'Kuidas lepitakse kokku projekti eesmärk ja ülesanded?',
  body:projectGoals
});
const projectNote='<p>Juhend ei täpsusta seda. '+projectGuidance+'</p>';
