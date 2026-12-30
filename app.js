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
const projectBeginning = 'Esmalt toimub avaseminar. Seejärel kohtub tiim projekti esitajaga, et projekt läbi arutada ning eesmärk ja ülesanded kokku leppida. Tiim koostab ja esitab projektiplaani.';
const projectPersonal = 'Hinda oma tulevikuoskusi, sea isiklik eesmärk ja sõnasta oma ülesanded.';
const projectLater = projectPersonal+' Vaheseminarile järgnevad projekti lõppraport, individuaalne eneseanalüüs ja lõpuseminar.';
const projectGuidance = 'Ülesannete täpsed kirjeldused ja juhised on Moodle’is.';
const projectGoals = '<p>Eesmärgid lepitakse kokku pärast projekti algust. '+projectBeginning+'</p><p>'+projectPersonal+'</p>';
const projectSequence = '<p><strong>Pärast projekti algust</strong></p><p>'+projectBeginning+'</p><p>'+projectLater+'</p><p>'+projectGuidance+'</p>';
const projectDetails = [
 {id:'project-load',title:'Kui suur on projektipraktika maht?',body:'<p>Projektipraktika maht on 6 EAP ehk 156 tundi. Planeeri 140 tundi projektitööks ja 16 tundi iseseisvaks tööks.</p>'},
 {id:'project-registration',title:'Kuidas projektipraktikale registreeruda ja millal aine algab?',body:projectAdmission},
 {id:'project-date',title:'Projektipraktika algus ja registreerumine',body:projectAdmission+'<p>Täpse kuupäeva või registreerumistähtaja saad üle küsida õppejõult.</p>'},
 {id:'project-access',title:'Millal pääsen projektipraktika Moodle’i kursusele?',body:'<p>'+projectAccess+'</p>'},
 {id:'project-join',title:'Kuidas projektiga liituda?',body:'<p>'+projectChoice+'</p>'+projectAdmission},
 {id:'course-difference',title:'Kuidas erineb kahe õppeaine registreerumine?',body:`${projectAdmission}<p>Ainele <strong>„Praktika majanduses“ (MJRI.02.074)</strong> registreerud ise ${ois}is enne semestri algust.</p>`},
 {id:'project-seminars',title:'Millistel seminaridel projektipraktikas osalen?',body:'<p>Projektipraktikas osaled avaseminaril, vaheseminaril ja lõpuseminaril. Seminaride täpseid kuupäevi küsi õppejõult Anneli Lorenzilt ('+projectContact+').</p>'}
].map(item=>({...item,cat:'Õppeaine · '+projectName,keywords:''}));

function namesProject(s){
  return /projekti? ?prakti|futulab|\bsvmj ?02 ?014\b|\bprojektiaine|\bprojektiplaan|\bprojekti (?:vali|leid|otsi)|\b(?:valin?|valida|leia|leida|leian) (?:sobiva? )?projekti?\b|\bprojekti (?:loppraport|tegevusplaan|esitaja)|\bprojekti? ?idee|\bprojektiga liit|\bliitu\w* .*projektiga|\bprojektile\b|\bprojekti (?:algu|regist)|\bregist\w* .*projekti\b/.test(s);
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
  company:'Praktika majanduses (ettevõttes või organisatsioonis)',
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
 {id:'project-goals',cat:'Projektipraktika · SVMJ.02.014',title:'Kuidas lepime kokku projekti eesmärgi ja ülesanded?',keywords:'',body:projectGoals},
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
 {id:'types',cat:'Praktikaliigid',title:'Milliseid praktikavorme saan valida?',keywords:'praktikaliik liigid vorm tüübid valik võimalus erinevad tüüpi praktika variant',body:`<p>Praktikavormi valides mõtle, millises keskkonnas soovid õppida.</p><ol><li><strong>Praktika ettevõttes või organisatsioonis</strong> – erialased ülesanded päris töökeskkonnas.</li><li><strong>Ettevõtluspraktika</strong> – äriplaani elluviimine ja ettevõtte arendamise kogemus.</li><li><strong>Praktika teadusrühmas või uurimisgrupis</strong> – konkreetse uurimisülesande lahendamine.</li><li><strong>Praktika välismaal</strong> – rahvusvaheline töökogemus.</li><li><strong>Mikropraktika</strong> – lühikesed erialased tööülesanded või projektid.</li></ol><p>Mõtle, milline vorm võimaldab sul tegutseda uues olukorras ja teadlikult arendada oma erialaseid teadmisi ning tulevikuoskusi. ${skillsLink}.</p>`},
 {id:'company',cat:'Praktikaliigid',title:'Praktika ettevõttes või organisatsioonis',duration:'Enamasti 1–2 kuud',desc:'Erialased ülesanded päris töökeskkonnas.',keywords:'ettevõte organisatsioon töökeskkond iduettevõte asutus 1–2 kuud kestus',body:`<p>Praktika toimub töökeskkonnas avalikus, era- või kolmandas sektoris ja kestab enamasti 1–2 kuud.</p><p>Vali ülesanded, mis pakuvad väljakutset, annavad võimaluse teha midagi uut ja toetavad sinu arengut. Praktikakohta saab otsida ${a(links.practice,'Praktikaveebist')}, organisatsioonide kodulehtedelt või pöördudes otse huvipakkuva organisatsiooni poole.</p>`},
 {id:'project',cat:'Eraldi õppeaine',title:'Projektipraktika',duration:'Enamasti üks semester',desc:'Lahenda päris probleem interdistsiplinaarses meeskonnas.',keywords:'projekt projektipraktika futulab meeskond projektiga liitumine',body:'<p>'+projectChoice+'</p>'+projectAdmission+projectStudy},
 {id:'enterprise',cat:'Praktikaliigid',title:'Ettevõtluspraktika',duration:'Äriplaani elluviimine',desc:'Õpi ettevõtet arendades ning reaalseid äriotsuseid tehes.',keywords:'ettevõtluspraktika äriplaan ettevõtlus asutamine müük turuuring ettevõtlusvorm vabatahtlik',body:`<p>Ettevõtluspraktikas saad ellu viia õppeainetes koostatud äriplaani. Praktikat soovitatakse pärast ettevõtlusainete, näiteks „Ettevõtluse alused ja äriplaan“ või „Praktiline väikeettevõtlus“ läbimist.</p><p>Praktika hõlmab ettevõtte asutamise ja arendamise etappe, tegelikke otsustusprotsesse, turu-uuringuid, meeskonnatööd ja suhtlemist institutsioonidega. Tutvud peamiste ettevõtlusvormide ja nende registreerimisega Eestis.</p><p>Viid läbi ühe reaalse müügiprotsessi või teed ühe ettevõtte tegevusalale iseloomuliku projektipõhise ülesande. <strong>Ettevõtte asutamine on soovituslik ja vabatahtlik.</strong></p>`},
 {id:'research',cat:'Praktikaliigid',title:'Praktika teadusrühmas või uurimisgrupis',duration:'1–2 kuud',desc:'Saa praktiline uurimistöö kogemus.',keywords:'teadusrühm uurimisgrupp teadus uurimistöö uurimisoskused',body:`<p>Lahendad teadusrühma uurimistööga seotud konkreetse ülesande. Saad praktilise uurimistöö kogemuse ja arendad uurimisoskusi. Praktika kestab 1–2 kuud.</p>`},
 {id:'abroad',cat:'Praktikaliigid',title:'Praktika välismaal',duration:'Rahvusvaheline töökeskkond',desc:'Rakenda erialaseid teadmisi rahvusvahelises keskkonnas.',keywords:'välismaal välispraktika erasmus rahvusvaheline välisriik',body:`<p>Välispraktika võimaldab rakendada oma teadmisi ja oskusi rahvusvahelises töökeskkonnas. Praktika toimub enamasti Erasmuse programmi kaudu, kuid praktikakoha võid ka ise leida.</p><p>Konkreetse võimaluse ja rahastuse tingimused täpsusta ametlikes Erasmuse ja praktikaaine kanalites.</p>`},
 {id:'micro',cat:'Praktikaliigid',title:'Mikropraktika',duration:'1 nädal kuni 1 kuu',desc:'Paindlikud erialased ülesanded või lühikesed projektid.',keywords:'mikropraktika mikro lühike lühiajaline tund 140 töökoormus tasustamine palk tasustatud kaug kaugtöö osaline',body:`<p>Mikropraktika on ühe nädala kuni ühe kuu pikkune erialane tööülesanne või projekt. Võimaluse korral on see tasustatud. Mikropraktikat saab teha aasta läbi, ka kaugtööna ning õpingute või töö kõrvalt.</p><p>Mitme lühikese tööülesande või projekti arvestuslik kogumaht on <strong>140 tundi</strong> praktilist tegevust. Lisaks tuleb teha 16 tundi iseseisvat tööd Moodle’is, kokku 156 tundi ehk 6 EAP. Eri ettevõtetes tehtavad ülesanded võimaldavad laiendada erialast võrgustikku ning arendada eriala- ja tulevikuoskusi. ${skillsLink}.</p><p>Mikropraktika võib sobida, kui sul ei ole võimalik teha pikemat tasustamata praktikat või vajad paindlikkust. Tööpakkumisi ja tasustamist ei saa ette lubada.</p>`},
 {id:'micro-availability',cat:'Praktikaliigid',title:'Kas mikropraktika pakkumisi on palju?',keywords:'mikropraktika kui palju kasutaja mitu üliõpilast pakkumisi kättesaadavus leidub kogemus',body:`<p>Senise kogemuse põhjal on mikropraktika võimalust kasutanud umbes viis üliõpilast ja lühiajalisi projekte pakutakse veel vähe. See ei ole ajakohane statistika ega garantii, et konkreetne pakkumine on saadaval. Vaata ${a(links.practice,'Praktikaveebi')} ja mõtle ka ise võimalike organisatsioonide poole pöördumisele.</p>`},
 {id:'stages',cat:'Praktika protsess',title:'Millised on praktika peamised etapid?',keywords:'etapid ülesanded plaan protsess aruanne praktika jooksul aine struktuur kokkuvõte sammud seminar analüüs',
  body:taskOverview() + `<p>Praktika kogumaht on 156 tundi (6 EAP), millest 140 tundi on praktiline tegevus ja 16 tundi iseseisev töö Moodle’is.</p><div class="notice">Ülesannete tagantjärele tegemine ei ole lubatud ning toob kaasa praktika kordamise.</div>`},
 {id:'smart',cat:'Praktika protsess',title:'Kuidas praktika eesmärke püstitada?',keywords:'smart eesmärk eesmärgid ülesannete püstitamine eesmärgi näide sõnastamine konkreetne',body:`<p>Praktika eesmärgid peavad olema <strong>SMART</strong>: spetsiifilised (S), mõõdetavad (M), saavutatavad (A), realistlikud (R) ja ajaliselt määratletud (T).</p>`},
 {id:'agreement',cat:'Dokumendid ja kokkulepped',title:'Millal tuleb sõlmida praktikaleping või koostöökokkulepe?',keywords:'praktikaleping leping koostöölepe koostöökokkulepe kokkulepe sõlmimine allkirjastamine dokumendid ülikool juhendaja teine nädal varem',body:`<p>Koostöökokkulepe või praktikaleping sõlmitakse pärast seda, kui üliõpilane on praktikapoolse juhendajaga läbi rääkinud eesmärgi ja ülesanded, esitanud need Moodle’is ning saanud ülikoolipoolse praktikajuhendaja heakskiidu.</p><p>Leping sõlmitakse soovitatavalt <strong>praktika teisel nädalal</strong>. Kui leping on vaja sõlmida varem, saab seda teha.</p>`},
 {id:'documents',cat:'Dokumendid ja kokkulepped',title:'Mida tuleb praktikapoolse juhendajaga kokku leppida?',keywords:'praktikapoolne juhendaja esitada dokument ülesanded juhendamine ettevõtte juhendaja plaan tegevused leping moodle tagasiside eesmärk',body:`<ol><li>Räägi praktikapoolse juhendajaga läbi praktika eesmärk ja ülesanded.</li><li>Kui kursus on sulle avatud, esitad eesmärgi ja ülesanded <strong>Moodle’is</strong>.</li><li>Ülikoolipoolne praktikajuhendaja annab Moodle’is tagasisidet. Vajadusel täienda eesmärki ja ülesandeid.</li><li>Pärast heakskiitu sõlmi koostöökokkulepe või praktikaleping, soovitatavalt praktika teisel nädalal. Vajadusel saab lepingu sõlmida varem.</li><li>Praktika lõpus saada praktikapoolsele juhendajale tagasisidevormi link, mille juhendaja täidab.</li></ol>${accessNote}`},
 {id:'supervisor-feedback',cat:'Dokumendid ja kokkulepped',title:'Kuidas toimub praktikapoolse juhendaja tagasiside?',keywords:'tagasisidevorm küsimustik juhendaja hindamine hinnang link vorm praktika lõpus juhendaja tagasisidet saata kes täidab',body:`<p>Praktika lõpus täidab praktikapoolne juhendaja tagasisidevormi. <strong>Üliõpilane saadab juhendajale tagasisidevormi lingi.</strong></p>`},
 {id:'contact',cat:'Kontakt',title:'Kelle poole pöörduda praktika küsimustega?',keywords:'kontakt juhendaja koordinaator õppejõud e-post email anneli telefon kelle poole pöörduma vastutav konsultatsioon abi',body:`<p>Kõikide praktikavormide kontaktisik on ülikoolipoolne praktikajuhendaja <strong>Anneli Lorenz</strong>.</p><p>E-post: <a href="mailto:anneli.lorenz@ut.ee">anneli.lorenz@ut.ee</a>.</p><p>Praktikakoha sobivus, semestri keskel ainele lisamine ja muud individuaalsed korralduslikud küsimused tuleb temaga läbi arutada.</p>`},
 {id:'articles',cat:'Praktika protsess',title:'Kas praktika ajal tuleb analüüsida teadusartikleid?',keywords:'artiklid artikkel teadusartikkel kolm 3 analüüs probleem kirjandus allikad',body:`<p>Jah. Analüüsi <strong>kolme teadusartiklit</strong>, lähtudes praktikal püstitatud probleemist.</p>`},
 {id:'assessment',cat:'Praktika protsess',title:'Millal tuleb Moodle’i ülesanded esitada?',keywords:'moodle tähtaeg tagantjärele esitada hilinemine hiljem kordama aruanded ülesanded praktika lõppenud varem tehtud',body:`<div class="notice"><strong>Kõik Moodle’i ülesanded tuleb esitada praktika ajal.</strong> Ülesannete tagantjärele tegemine ei ole lubatud ja toob kaasa praktika kordamise.</div><p>Praktika kavandamisel arvesta aega nii erialaste ülesannete tegemiseks kui ka kursuse ülesanneteks.</p>`},
 {id:'seminar',cat:'Praktika protsess',title:'Millal toimub praktika lõpuseminar?',keywords:'lõpuseminar seminar kaitsmine kaitsta mai mais august augustis detsember detsembris jaanuar jaanuaris',body:`<p>Ettevõttes või organisatsioonis praktika, uurimisrühmas osalemise, mikropraktika ja välispraktika puhul võivad lõpuseminarile lisanduda ava- ja vaheseminar.</p><p>Praktika lõpuseminarid toimuvad üldjuhul <strong>mais ja augustis</strong> kevadsemestril ning <strong>detsembris ja jaanuaris</strong> sügissemestril.</p><p>Suvel praktikat tehes registreeru kevadsemestri praktikaainesse.</p>`},
 {id:'future',cat:'Tulevikuoskused',title:'Milliseid tulevikuoskusi praktika arendab?',keywords:'tulevikuoskus tulevikuoskused oskus enesejuhtimine suhtlemis koostöö probleemilahendus loovus kriitiline digi ettevõtlikkus kestlik',body:`<p>Praktika on võimalus lisaks erialastele oskustele teadlikult arendada tulevikuoskusi. Tartu Ülikool toetab nende arengut kogu õppe jooksul.</p><ul><li>Enesejuhtimine</li><li>Suhtlemisoskus</li><li>Koostööoskus</li><li>Probleemilahendusoskus</li><li>Loovus</li><li>Kriitiline mõtlemine</li><li>Digioskused</li><li>Ettevõtlikkus</li><li>Kestlik mõtteviis</li></ul><p>Vaata oskuste kirjeldusi: ${a(links.skills,'praktika.ut.ee/tulevikuoskused/')}.</p><p>Praktikaks valmistudes mõtle, milliseid oskusi vajad ning millised ülesanded annaksid sulle võimaluse neid päriselt rakendada ja arendada.</p>`},
 {id:'reflection',cat:'Praktika protsess',title:'Mida praktika käigus eneseanalüüsida?',keywords:'starr eneseanalüüs refleksioon enesehindamine analüüs tagasiside praktika kogemus',body:`<p>Koosta eneseanalüüs <strong>STARR-mudeli</strong> alusel. Too välja, mida praktikal õppisid ja milles soovid veel areneda. Võta arvesse oma tulevikuoskuste enesehindamist ja juhendajate tagasisidet.</p><p>${a(links.skills,"Tutvu tulevikuoskustega")}.</p>`},
 {id:'ai',cat:'Praktikaks valmistumine',title:'Kuidas kasutada AI-d praktikaks valmistumisel?',keywords:'ai tehisintellekt chatgpt tööriist prompt kasutamine abi',body:`<p>Kasuta AI-d mõtlemise, planeerimise ja eneseväljenduse toetajana, mitte enda eest otsustajana. Näiteks võid küsida tagasisidet CV, motivatsioonikirja või praktikavõimaluse uurimise kohta.</p><p>Enne AI poole pöördumist mõtle läbi, mida täpselt tahad teada ja miks. Kontrolli pakutud infot ametlikest kanalitest ning ära esita enda eest genereeritud teksti oma isikliku analüüsina.</p><p>Praktika ajal järgi iga ülesande puhul selle AI kasutamise nõudeid.</p>`}
];
const byId=id=>data.find(x=>x.id===id);
const icons={calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5 2 2 4-4"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5c0-1 1-2 2-2h4c1 0 2 1 2 2v2M3 13h18m-11 0v2h4v-2"/>',route:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a2 2 0 0 1 0-4h6"/>',file:'<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z"/><path d="M13 3v7h7M8 14h8m-8 3h6"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9L12 3z"/>'};
const topics=[{id:'registration',icon:'calendar',name:'Registreerumine',desc:'Millal registreeruda ja mida teha semestri keskel.',related:['firstyear','late','seminar','contact']},{id:'place',icon:'search',name:'Praktikakoha leidmine',desc:'Kust otsida ja kas oma töökohas võib praktikat teha.',related:['apply','own-job','contact']},{id:'types',icon:'briefcase',name:'Praktikaliigid ja maht',desc:'Praktikavormid, 6 EAP ehk 156 tundi.',related:['workload','vota']},{id:'stages',icon:'route',name:'Praktika protsess',desc:'Moodle’i ülesanded ja seminarid praktikavormide kaupa.',related:['smart','articles','reflection','assessment','seminar']},{id:'agreement',icon:'file',name:'Dokumendid ja kokkulepped',desc:'Moodle’i tagasiside, leping ja juhendaja tagasisidevorm.',related:['documents','supervisor-feedback']},{id:'future',icon:'star',name:'Tulevikuoskused',desc:'Mida praktika ajal teadlikult arendada.',related:['purpose','reflection','ai']}];
const practiceIds=['company','enterprise','research','abroad','micro'];
const frequent=['moodle-access','moodle-tasks','registration','workload','firstyear','place','own-job','types','agreement','documents','supervisor-feedback','smart','assessment','articles','seminar','late','vota','contact'];
const checklist=['Olen läbi mõelnud, mida tahan praktikal õppida.','Olen uurinud erinevaid praktikavorme.','Olen valinud sobiva praktikavõimaluse või alustanud otsinguid.','Olen kontrollinud ÕISis aine „Praktika majanduses“ registreerimisaega.','Olen planeerinud 140 tundi praktiliseks tegevuseks ja 16 tundi iseseisvaks tööks Moodle’is.'];
const dialog=document.querySelector('#detail-dialog');
function showDetail(id,related=[]){const item=byId(id);if(!item)return;document.querySelector('#detail-category').textContent=item.cat;document.querySelector('#detail-title').textContent=item.title;const body=document.querySelector('#detail-body');body.innerHTML=item.body;

if(related.length){const heading=document.createElement('h3');heading.textContent='Veel samal teemal';body.append(heading);const ul=document.createElement('ul');for(const r of related){const li=document.createElement('li');const link=document.createElement('a');link.href='#';link.textContent=byId(r).title;link.addEventListener('click',e=>{e.preventDefault();showDetail(r,related.filter(x=>x!==r));dialog.scrollTop=0;});li.append(link);ul.append(li)}body.append(ul)}if(!dialog.open)dialog.showModal();dialog.scrollTop=0;}
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const bounds=dialog.getBoundingClientRect();if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)dialog.close();}});
const grid=document.querySelector('#topic-grid');for(const topic of topics){const b=document.createElement('button');b.type='button';b.className='topic';b.innerHTML=`<span class="topic-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[topic.icon]}</svg></span><span class="topic-title">${topic.name}<span class="topic-arrow" aria-hidden="true">›</span></span><span class="topic-desc">${topic.desc}</span>`;b.addEventListener('click',()=>showDetail(topic.id,topic.related));grid.append(b)}
for(const id of practiceIds){const item=byId(id);const b=document.createElement('button');b.type='button';b.className='type-card';b.innerHTML=`<span class="type-name">${item.title}</span><p>${item.desc}</p><span class="type-meta">${item.duration} · Loe lähemalt</span>`;b.addEventListener('click',()=>showDetail(id,[...(id==='enterprise'?[]:['moodle-tasks']),'workload',...(id==='micro'?['micro-availability']:[])]));document.querySelector('#types-grid').append(b)}
for(const id of frequent){const item=byId(id);const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent=item.title;const answer=document.createElement('div');answer.className='answer';answer.innerHTML=item.body;details.append(summary,answer);document.querySelector('#faq-list').append(details)}
let checked=[];try{checked=JSON.parse(localStorage.getItem('praktika.checklist.v1')||'[]');if(!Array.isArray(checked))checked=[];}catch{}const checkEls=[];checklist.forEach((text,i)=>{const label=document.createElement('label');label.className='check-row';const input=document.createElement('input');input.type='checkbox';input.checked=checked.includes(i);input.addEventListener('change',updateProgress);const span=document.createElement('span');span.textContent=text;label.append(input,span);document.querySelector('#checklist').append(label);checkEls.push(input)});function updateProgress(){const selected=checkEls.flatMap((x,i)=>x.checked?[i]:[]);try{localStorage.setItem('praktika.checklist.v1',JSON.stringify(selected));}catch{}document.querySelector('#progress-label').textContent=`${selected.length}/${checklist.length} tehtud`;document.querySelector('#progress-fill').style.width=`${selected.length/checklist.length*100}%`;}updateProgress();
const stop=new Set(['kas','mis','millal','kuidas','mida','kus','on','peab','saab','saan','minu','ma','mul','või','kui','ning','ja','et','seda','praktika','praktikal','praktikale','praktikat','praktikaaine','milline','milliseid','millalgi','tuleb','olla','tegema','tahaks','tahan','teha','vaja','mulle','kasutan','palun','kohta','saavad']);
const normalize=s=>s.toLocaleLowerCase('et').normalize('NFC').replace(/[^\p{L}\p{N}\s-]/gu,' ').replace(/\s+/g,' ').trim();
function tokens(s){return normalize(s).split(' ').filter(x=>x.length>1&&!stop.has(x));}
function matchToken(t,words){return words.some(w=>w===t||((t.length>=5&&w.length>=5)&&(w.startsWith(t.slice(0,5))||t.startsWith(w.slice(0,5)))));}
function search(q){const query=normalize(q);let terms=tokens(query);if(!terms.length){if(/miks|milleks/.test(query))return [byId('purpose')];if(/millal/.test(query))return [byId('registration'),byId('seminar')];return [];}const ranked=data.filter(item=>item.id!=='project'&&!item.id.startsWith('project-')&&!projectDetails.includes(item)&&!taskEntries.includes(item)).map(item=>{const title=normalize(item.title).split(' '),kw=normalize(item.keywords).split(' '),cat=normalize(item.cat).split(' ');const matches=terms.filter(t=>matchToken(t,title.concat(kw,cat)));let score=0;for(const t of matches){if(matchToken(t,title))score+=4;if(matchToken(t,kw))score+=3;if(matchToken(t,cat))score+=1;}score=score*(matches.length/terms.length);if(query.includes(normalize(item.title)))score+=20;if(item.id==='micro-availability'&&!terms.some(t=>/pakkum|palju|statisti|kasutan|kättesaad/.test(t)))score-=10;return {item,score,matches:matches.length}}).filter(x=>x.score>=2&&x.matches>=Math.max(1,Math.ceil(terms.length/3))).sort((a,b)=>b.score-a.score);if(!ranked.length)return [];const threshold=Math.max(2,ranked[0].score*0.40);return ranked.filter(x=>x.score>=threshold).slice(0,4).map(x=>x.item);}
const searchForm=document.querySelector('#search-form'),searchInput=document.querySelector('#search-input'),resultSection=document.querySelector('#search-results'),resultList=document.querySelector('#result-list'),normal=document.querySelector('#normal-content');searchForm.addEventListener('submit',e=>{e.preventDefault();const q=searchInput.value.trim();if(!q){resetSearch();return}inferCourse(q);const result=search(q,currentCourse);document.querySelector('#result-title').textContent=result.length===1?'Vastus juhendist':result.length?`${result.length} asjakohast vastust`:'Meil pole sellele küsimusele veel vastust';resultList.replaceChildren();if(result.length){for(const item of result){const card=document.createElement('article');card.className='result-card';const cat=document.createElement('span');cat.className='eyebrow';cat.textContent=item.cat;const title=document.createElement('h3');title.textContent=item.title;const body=document.createElement('div');body.className='answer';body.innerHTML=item.body;card.append(cat,title,body);resultList.append(card)}}else{const no=document.createElement('div');no.className='empty';no.innerHTML=`<h3>Täpsusta oma küsimust.</h3><p>Proovi märksõna, näiteks „registreerumine“, „praktikaleping“, „mikropraktika“ või „lõpuseminar“. Kui vajad täpsemat vastust juba enne semestri algust, küsi praktikaaine õppejõult.</p>`;resultList.append(no)}normal.hidden=true;resultSection.hidden=false;resultSection.scrollIntoView({behavior:'smooth',block:'start'});});function resetSearch(focus=true){searchInput.value='';resultSection.hidden=true;normal.hidden=currentCourse==='project';if(focus)searchInput.focus();}document.querySelector('#clear-search').addEventListener('click',resetSearch);searchInput.addEventListener('search',()=>{if(!searchInput.value)resetSearch()});

// Lähtudes algse plugini soovitatud avalikest küsimustest.
const quickQuestions=[
 {text:'Millised ülesanded on Moodle’is?',id:'moodle-tasks',related:['smart','articles','reflection','seminar-list']},
 {text:'Millal pääsen Moodle’i kursusele?',id:'moodle-access',related:['registration','moodle-tasks']},
 {text:'Mis on praktika eesmärk ja sisu?',id:'purpose',related:['stages','future']},
 {text:'Millal ja kuidas registreeruda?',id:'registration',related:['firstyear','late','seminar']},
 {text:'Kust leida sobiv praktikakoht?',id:'place',related:['apply','types']},
 {text:'Milliseid dokumente pean täitma?',id:'agreement',related:['documents','stages']}
];
for(const q of quickQuestions){const b=document.createElement('button');b.type='button';b.className='quick-question';const title=document.createElement('span');title.textContent=q.text;const arrow=document.createElement('span');arrow.textContent='›';arrow.setAttribute('aria-hidden','true');b.append(title,arrow);b.addEventListener('click',()=>showDetail(q.id,q.related));document.querySelector('#quick-questions').append(b)}

searchForm.addEventListener('submit',()=>{const empty=resultList.querySelector('.empty');if(empty){const p=document.createElement('p');p.innerHTML=`Praktikaküsimustega aitab sind ${coordinator}.`;empty.append(p)}});

// Samm-sammuline, reeglitel põhinev planeerija. Ei kogu vastuseid ega kasuta AI-teenust.
const plannerQuestions=[
 {title:'Mitmendal kursusel sa õpid?',options:[['first','Esimesel kursusel'],['later','Teisel või hilisemal kursusel']]},
 {title:'Millal soovid praktikat teha?',options:[['summer','Suvel'],['fall','Sügissemestril'],['spring','Kevadsemestril'],['unknown','Aeg pole veel kindel']]},
 {title:'Kas sul on praktikakoht olemas?',options:[['yes','Jah, mul on praktikakoht olemas'],['own-job','Soovin teha praktikat oma praeguses töökohas'],['no','Ei, alles otsin sobivat võimalust'],['unsure','Mul on mõtteid, kuid pole veel kokku leppinud']]},
 {title:'Kas oled registreerunud ainele „Praktika majanduses“ (MJRI.02.074)?',options:[['registered','Jah'],['notyet','Ei, registreerimine on veel võimalik'],['late','Ei, registreerimisaeg on möödas'],['unsure','Ei tea veel, pean kontrollima']]}
];
const plannerState={step:0,answers:[]};
const planner=document.querySelector('#planner');
function renderPlanner(){planner.replaceChildren();if(plannerState.step>=plannerQuestions.length){renderPlan();return;}const i=plannerState.step,q=plannerQuestions[i];const label=document.createElement('div');label.className='planner-step';label.textContent=`Samm ${i+1} / ${plannerQuestions.length}`;const track=document.createElement('div');track.className='planner-progress';const fill=document.createElement('div');fill.style.width=`${(i+1)/plannerQuestions.length*100}%`;track.append(fill);const title=document.createElement('h3');title.textContent=q.title;const opts=document.createElement('div');opts.className='planner-options';const actions=document.createElement('div');actions.className='planner-actions';const back=document.createElement('button');back.type='button';back.className='planner-back';back.textContent='Eelmine';back.disabled=i===0;back.style.visibility=i===0?'hidden':'visible';back.addEventListener('click',()=>{plannerState.step--;renderPlanner()});const next=document.createElement('button');next.type='button';next.className='planner-button';next.textContent=i===plannerQuestions.length-1?'Koosta tegevusplaan':'Järgmine';next.disabled=!plannerState.answers[i];next.addEventListener('click',()=>{if(!plannerState.answers[i])return;plannerState.step++;renderPlanner()});for(const [value,text] of q.options){const b=document.createElement('button');b.type='button';b.textContent=text;b.className='planner-option';b.setAttribute('aria-pressed',String(plannerState.answers[i]===value));b.addEventListener('click',()=>{plannerState.answers[i]=value;plannerState.answers.length=i+1;for(const peer of opts.children)peer.setAttribute('aria-pressed',String(peer===b));next.disabled=false});opts.append(b)}actions.append(back,next);planner.append(label,track,title,opts,actions);}
function renderPlan(){const [year,when,place,reg]=plannerState.answers;const title=document.createElement('h3');title.textContent='Sinu tegevusplaan';const result=document.createElement('div');result.className='plan-result';let items=[];if(year==='first')items.push(`<strong>Räägi kõigepealt praktikakoordinaatoriga.</strong> Esimesel kursusel praktikale minna ei saa, välja arvatud juhul, kui sul on väga hea põhjendatud võimalus ja oled selle enne praktika alustamist koordinaatoriga läbi arutanud. ${coordinator}.`);if(when==='summer')items.push('<strong>Suvepraktika:</strong> registreeru kevadsemestri praktikaainesse. Lõpuseminarid toimuvad tavaliselt mais ja augustis.');else if(when==='fall')items.push('<strong>Sügissemester:</strong> lõpuseminarid toimuvad üldjuhul detsembris ja jaanuaris. Kontrolli täpset registreerimisaega ÕISist.');else if(when==='spring')items.push('<strong>Kevadsemester:</strong> lõpuseminarid toimuvad üldjuhul mais ja augustis. Kontrolli täpset registreerimisaega ÕISist.');else items.push('<strong>Vali praktikaperiood.</strong> Praktikat saab teha aasta läbi, kuid registreerimine toimub kaks korda aastas enne semestrit.');if(reg==='late')items.push(`<strong>Võta ühendust ülikoolipoolse praktikajuhendajaga.</strong> Räägi läbi praktikakoha sobivus ja praktika läbimise tingimused; pärast kokkulepet on võimalik ainesse lisamine ka semestri keskel. ${coordinator}.`);else if(reg==='registered')items.push(`Oled ainele registreerunud. Moodle’i kursusele pääsed siis, kui õppejõud Anneli Lorenz on sidunud kursuse ainekavaga. Kursusega on kõige parem tutvuda <strong>semestri alguses</strong>.`);else items.push(`Kui tead, et lähed semestri jooksul praktikale, registreeru ${ois}is ainesse „Praktika majanduses“ (MJRI.02.074) nagu tavalisele õppeainele. Praktikakoht ei pea veel leitud olema.`);if(place==='own-job')items.push(`<strong>Praktika oma töökohas:</strong> igapäevase töö eest praktikat arvestada ei saa. Vajalik on täiesti uus väljakutse. Bakalaureuseõppes eeldatakse praktikat uues organisatsioonis. <strong>Praktikavõimaluse sobivus tuleb läbi arutada ülikoolipoolse praktikajuhendajaga:</strong> ${coordinator}.`);else items.push(`Mõtle, milline praktikavorm sobib. Vaata ${a(links.practice,'Praktikaveebi')}, organisatsioonide kodulehti või pöördu otse organisatsiooni poole.`);items.push(`<strong>Planeeri 156 tundi (6 EAP):</strong> 140 tundi praktilist tegevust ja 16 tundi iseseisvat tööd Moodle’is.`);items.push(`Mõtle, milliseid eriala- ja tulevikuoskusi soovid praktikal arendada. Vaata ${skillsLink}.`);if(place==='yes'||place==='own-job'){items.push(`Räägi praktikapoolse juhendajaga läbi eesmärk ja ülesanded, mis esitad kursuse avanedes Moodle’is ülikoolipoolsele juhendajale tagasiside saamiseks. Pärast heakskiitu sõlmi leping soovitatavalt praktika teisel nädalal; vajadusel saab lepingu sõlmida varem.`);items.push('Praktika lõpus saada praktikapoolsele juhendajale tagasisidevormi link, mille juhendaja täidab.');}result.innerHTML=`<ol>${items.map(x=>`<li>${x}</li>`).join('')}</ol><div class="notice"><strong>Oluline:</strong> kõik Moodle’i ülesanded peavad olema tehtud praktika ajal. Tagantjärele tegemine ei ole lubatud ja toob kaasa praktika kordamise.</div>`;const actions=document.createElement('div');actions.className='planner-actions';const back=document.createElement('button');back.type='button';back.className='planner-back';back.textContent='Muuda vastuseid';back.addEventListener('click',()=>{plannerState.step=plannerQuestions.length-1;renderPlanner()});const restart=document.createElement('button');restart.type='button';restart.className='planner-button';restart.textContent='Alusta uuesti';restart.addEventListener('click',()=>{plannerState.answers=[];plannerState.step=0;renderPlanner()});actions.append(back,restart);const tasksButton=document.createElement('button');
tasksButton.type='button';
tasksButton.className='planner-back';
tasksButton.textContent='Näita ülesandeid siin juhendis';
tasksButton.addEventListener('click',()=>showDetail('moodle-tasks'));
actions.prepend(tasksButton);
planner.append(title,result,actions)}
renderPlanner();

// Täpsusta üldist päringut, selle asemel et jätta muljet automaatsest AI vastusest.
const originalSearch=search;
search=function(q,course='economics'){
  const normalized=normalize(q);
  const s=normalized.normalize('NFD').replace(/\p{M}/gu,'').replace(/-/g,' ');
  const project=namesProject(s)||/projektis|projekti (ulesan|eesmar|esitaja)|tiimilii/.test(s)||
    (course==='project'&&!namesEconomics(s)&&!/mikro ?prakt|valis ?prakt|uurimisruhm|ettevotlus ?prakt/.test(s));
  const form=project?'project':/mikro ?prakt/.test(s)?'micro':
    /ettevotlus ?prakt/.test(s)?'enterprise':/(teadus|uurimis) ?(ruhm|grup)/.test(s)?'research':
    /valis ?prakt|valismaa|erasmus/.test(s)?'abroad':/ettevottes|organisatsioonis|ettevotteprakt|praktika majanduses/.test(s)?'company':'';
  const specific=courseTopic(s,project);
  if(specific)return [byId(specific)];
  if(isCreditQuestion(s))return [byId('vota')];
  const topic=taskTopic(s,form);
  if(project&&topic==='moodle-access')return [byId('project-access')];
  if(topic==='moodle-tasks')return [{...byId(form==='project'?'project-tasks':topic),body:taskOverview(form)}];
  if(topic==='seminar-list')return [{...byId(topic),body:seminarOverview(form)}];
  if(topic)return [byId(topic)];
  if(project){
    if(/seminar/.test(s))return [byId('project-seminars')];
    if(/eap|tund|maht/.test(s))return [byId('project-load')];
    if(/artikl|artikkel/.test(s))return [byId('articles')];
    if(/eesmar|meeskon|tiimilii|tiimiga|esitajaga/.test(s))return [byId('project-goals')];
    if(/ulesan|projektiplaan|etapid|mida .*teha/.test(s))return [byId('project-tasks')];
    if(/moodle/.test(s))return [byId('project-access')];
    if(/juhendaj|leping|tagasiside|dokument/.test(s))return [];
    return /projekt|futulab|kest|praktika|aine|kuidas .*alusta/.test(s)?[byId('project')]:[];
  }
  if(/praktika ?vorm|praktikalii/.test(s))return [byId('types')];
  if(/regist|regada|regan|kirja pan|aine ?kood|mjri|\bois\w*\b/.test(s)&&!/moodle|ettevotet|tootaja|tagasisid/.test(s)){
    return [byId(/hiljaks|moodas|semestri keskel/.test(s)?'late':'registration')];
  }
  if(/moodle/.test(s)&&/millal|tahta|mis ajaks|tagantjar/.test(s))return [byId('assessment')];
  if(/teadusartik|artikl|artikkel/.test(s))return [byId('articles')];
  if(/oma.*tööko|praegu.*tööko|igapäeva.*töö/.test(normalized))return [byId('own-job')];if(/\beap\b|\b156\b|\b140\b|\b16 tundi\b|praktika.*maht|mitu tundi|palju tunde/.test(normalized)&&!/mikropraktik/.test(normalized))return [byId('workload')];if(/kokkuvõt|koondülevaade/.test(normalized))return [byId('stages'),byId('purpose')];if(/miks.*aine.*olulin|milleks.*praktik|praktika eesmärk ja sisu/.test(normalized))return [byId('purpose'),byId('stages')];if(/milliseid dokument|mis dokument|juhendajale esita/.test(normalized))return [byId('documents'),byId('agreement')];if(/tagasisidevorm|juhendaja.*tagasiside|tagasiside.*juhendaj/.test(normalized))return [byId('supervisor-feedback'),byId('documents')];if(/e-post|email|kontaktisik|kelle poole.*pöörd/.test(normalized))return [byId('contact')];return originalSearch(q)};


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
function setSubject(course,keepQuery=false){
  const project=course==='project';
  const query=keepQuery?courseSearch.value:'';
  currentCourse=course;
  document.body.dataset.course=course;
  resetSearch(false);
  courseSearch.value=query;
  const results=document.querySelector('#result-list');
  results.replaceChildren();
  projectHome.hidden=!project;
  document.querySelector('#normal-content').hidden=project;
  subjectButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.subject===course)));
  courseLead.textContent=project?'Leia infot projektiga liitumise, ainele registreerumise ja meeskonnatöö kohta.':initialLead;
  courseSearch.placeholder=project?'Kuidas projektipraktikale registreeruda?':initialPrompt;
  document.querySelector('#footer-course').textContent=project?'Projektipraktika · SVMJ.02.014':'Praktika majanduses · MJRI.02.074';
  document.querySelector('#footer-note').textContent=project?'Tartu Ülikooli majandusteaduskond':'Aine „Praktika majanduses“ ametliku info ja registreerumistähtajad leiad ÕISist.';
  for(const [i,[link,href,label]] of baseNav.entries()){
    const [target,text]=project?projectNav[i]:[href,label];
    link.setAttribute('href',target);link.textContent=text;
  }
}
function inferCourse(input){
  const s=input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  if(namesProject(s)&&!namesEconomics(s)&&currentCourse!=='project')setSubject('project',true);
  else if(currentCourse==='project'&&!namesProject(s)&&(namesEconomics(s)||/mikro ?prakt|valis ?prakt|praktika valismaal|uurimisruhm|ettevotlus ?prakt|praktika ettevottes/.test(s)))setSubject('economics',true);
}
for(const button of subjectButtons)button.addEventListener('click',()=>setSubject(button.dataset.subject));
for(const button of document.querySelectorAll('[data-open-project]'))button.addEventListener('click',()=>{
  setSubject('project');
  subjectButtons[1].focus({preventScroll:true});
  document.querySelector('.subject-choice').scrollIntoView({block:'start'});
});
for(const [link] of baseNav)link.addEventListener('click',()=>{
  if(currentCourse==='project'&&!document.querySelector('#search-results').hidden)resetSearch(false);
});
