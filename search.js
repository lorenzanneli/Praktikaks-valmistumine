'use strict';
// Kõik tagastatavad allikad on guide.js kirjed. Üksik märksõna (nt
// „juhendaja“) ei ole piisav tõend konkreetse küsimuse vastamiseks.
const roleNames={uni:'Ülikoolipoolne juhendaja',host:'Praktikakohapoolne juhendaja',both:'Mõlemad juhendajad'};
const formatNames={company:'Praktika ettevõttes või organisatsioonis',enterprise:'Ettevõtluspraktika',research:'Praktika uurimisrühmas',abroad:'Praktika välismaal',micro:'Mikropraktika'};
function normalize(input) {
  return String(input).toLocaleLowerCase('et').normalize('NFD').replace(/\p{M}/gu,'')
    .replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').replace(/\bu likool/g,'ulikool').replace(/\bpraktika kohapool/g,'praktikakohapool').trim();
}
function detectRoles(s) {
  const uni=/\b(?:ulikooli|kooli|teaduskonna|tu) ?pool|\b(?:ulikoolis?|koolis?|teaduskonna|tu) (?:minu |poolne )?(?:praktika ?)?juhend|\b(?:oppejou|anneli|lorenz|koordinaator|praktikakoordinaator)|juhendaj\w* (?:ulikoolis|ulikoolist|ulikooli poolt|koolist|koolis|tu s)\b|\b(?:ulikoolile|koolile)\b/.test(s);
  const host=/\bprojekti ?(?:esitaja|pakkuja|telli|juhendaja)|\b(?:praktika(?:koha|baasi|ettevotte|asutuse)?|tooandja|tookoha|ettevotte|organisatsiooni|firma|asutuse|projekti|projekti partneri|praktika koha|koha) ?pool|\b(?:praktika ?koha(?:s|l)?|praktika ?koht|praktikabaasi[st]?|praktikaettevotte|tooandja|tookoha[ls]?|ettevotte[st]?|organisatsiooni[st]?|firma[st]?|asutuse[st]?|projekti|kohapealne|kohapeal|kohaliku|valine) (?:minu |poolne |kohapealne )?(?:praktika ?)?juhend|juhendaj\w* (?:ettevottes|praktikakohas|firmas|tookohal|kohapeal|organisatsioonis|praktikabaasis)|\b(?:tooandjale|ettevottele|praktikakohale (?:esita|saat|saa[d]|edasta)|kohapealse)\b/.test(s);
  if ((uni&&host)||/molema\w* (?:praktika)?juhend|kahe juhendaj|juhendaja(?:te|d) (?:rolli|erinev|vahe|ulesan|kohustus)|kaks juhendajat/.test(s)) return 'both';
  return uni?'uni':host?'host':'';
}
function detectFormats(s){
  const found=[];
  if (/mikro ?prakt|\bmikro\b/.test(s)) found.push('micro');
  if (namesProject(s)||/projekti ?pakkuja|projekti ?esitaja|projekti ?telli|projekti (?:eesmar|ulesan|esitaja|telli|tiim|meeskon|uhis|loplik|ja isiklik|juhend|leping|tagasiside)|projektijuhend|tiimi (?:uhis|eesmar)|tiimilii|tiimi lii|projekti? ?prakti|futulab|projekti? ?idee|\bprojektiga liit|\bliitu\w* .*projektiga|\bprojektis\b|\bprojektile\b|\bprojekt\b$/.test(s)) found.push('project');
  if (/ettevotlus ?prakt|ariplaan|ettevotte asuta|ettevotet asuta|asutama ettevot/.test(s)) found.push('enterprise');
  if (/(?:teadus|uurimis) ?(?:ruhm|grup|prakt)|uurimisto[o]? praktik/.test(s)) found.push('research');
  if (/valis ?prakt|valismaa|erasmus|valisriigi/.test(s)) found.push('abroad');
  if (!found.length&&/(?:praktika\w* (?:[a-z]+ ){0,2}(?:ettevottes|organisatsioonis|firmas|asutuses)\b|(?:ettevottes|organisatsioonis|ettevotte|firma|asutuse|organisatsiooni) praktika|ettevottepraktik|^ettevote(?: voi organisatsioon)?$)/.test(s)) found.push('company');
  return found;
}

function searchGuide(input,options={}){
  const s=normalize(input).slice(0,500);
  const named=detectRoles(s),forms=detectFormats(s);
  const role=(options.resolveRole&&options.role)||named||options.role||'';
  // Projektipraktika on omaette aine. Sisemine 'project' hoiab ka varasemad päringud töös.
  const project=forms.includes('project')||(!namesEconomics(s)&&!forms.length&&(options.course==='project'||options.form==='project'));
  const form=project?'project':(options.resolveForm&&options.form)||forms[0]||options.form||'';
  const has=re=>re.test(s);
  const reply=(id,title='',body='',sources=[id],owner='')=>({
    kind:'answer',id,title:title||byId(id).title,body:body||byId(id).body,sources,owner,form
  });
  const ask=(type,choices,message)=>({kind:'clarify',id:type,choices,message,form});
  const unknown=(note='')=>({kind:'missing',id:'missing',note,form});
  const info=id=>reply(id);
  
  const formats=()=>ask('form',Object.keys(formatNames),'Millise praktikavormi kohta küsid?');
  if(!s){
    if(form==='project') return info('project');
    if(role) return roleInfo(role);
    if(form) return info(form);
    return ask('topic',[],'Kirjuta oma küsimus või vali üks levinud küsimustest.');
  }
  const specific=courseTopic(s,project);
  if(specific)return info(specific);
  if(!project&&forms.length>1&&!options.resolveForm) return ask('form',forms,'Küsimuses on mitu praktikavormi. Millise kohta soovid vastust?');
  if(!project&&options.form&&options.form!=='project'&&forms.length&&form!==options.form&&!options.resolveForm)
    return ask('form-conflict',[form,options.form],'Küsimus ja valitud praktikavorm erinevad. Kumba soovid kasutada?');
  if(!project&&options.role&&named&&named!=='both'&&options.role!==named&&options.role!=='both'&&!options.resolveRole)
    return ask('role-conflict',[named,options.role],'Küsimuses nimetatud juhendaja ja valitud roll erinevad. Kumba mõtled?');

  const supervisors=!!named||has(/juhendaj|juhenda[bt]|mentor/);
  const reg=has(/regist|regan |regada|kirja pan|\bois\b|ainesse lisa|ainele lisa/);
  const end=has(/(?:praktika|praktikaaja|praktikaperioodi|praktikat|praktika sooritamise) (?:lop|jarel)|parast (?:\w+ )?praktik|lopus|lopetades|loputagasisid/);
  const feedback=has(/tagasisid|hinnang/);
  const questionnaire=has(/tagasiside ?(?:vorm|link|ankeet|kusimustik|leht)|kusimustik|tagasisideks ling|vormi lin[kgi]|lingi tagasiside|anke[et]+|tagasiside.*(?:tait|lin[kgi])/);
  const goal=has(/eesmar|ulesan|ulesa[nm]|tegevusplaan/);
  const approve=has(/heaks ?kii|heaks ?ki[tdu]|kiida|kinnit|kooskolast|heaks peab|heaks saab/);
  const discuss=has(/aruta|kokku lep|kokku pean|raaki|raagi|lep[i]+n|pustita|lepin kokku|labiraak|s[oa]nasta.*kellega/);
  const submit=has(/\b(?:esit(?!aja)|sisesta|saada|saat|saats|edasta|naita|andma|anda|jaga|laadi|laen ules|ules pan|viima|edasi and|toimeta)/);
  const docs=has(/dokument|paber|\bdokud|blanket/);
  const contract=has(/leping|koostoo ?(?:lepe|lep|kokkulep)|praktika ?kokkulep|allkirja/)&&!has(/\blepin (?:kokku|lab[i]|juhendajaga|eesmar)/);
  const who=has(/\b(?:kes|kelle\w*|kumb|kummal\w*|kumma\w*|kuhu|kust)\b/);
  const date=has(/kuupaev|mis paeval|kella(aeg|st)|mis kell|mis kuupaev|tapne (?:aeg|tahtaeg)|tapselt (?:millal|mis ajal)|millal tapselt|\b20[2-9]\d\b/);
  const mood=has(/moodle/);
  const seminar=has(/seminar|kaitsm|kaitse|kaitsta/);
  const suitability=has(/sobivus|sobib (?:mu |minu |see |valitud )?(?:praktika|koht)|(?:praktikakoht|praktikavoimalus|praktikapaik|praktika koht|ettevote|tooandja) (?:ikka |mulle |on )?sobi|praktikakoha (?:kooskolas|kinnita|heaks)|(?:kinnita|kooskolast|heaks).*praktikakoh|kahtle.*sobi|praktikakoht sobi/);
  const vota=isCreditQuestion(s)||has(/(?:varasem|varem tehtud|eelnev|senine|seni[st]|omandatud|eelmi|juba tehtud).*?(?:kogemus|tookogem|too\b|tood\b|oping|arvesta)|tookogem\w*.*(?:arves|ule kand|taotl)|varasemate oping/);
  const projectIdea=has(/projekti? ?idee|idee\w* (?:esit|saat|pakk)|(?:esita|paku)\w* (?:oma )?idee/)||(form==='project'&&has(/\bidee/));
  const later=has(/semestri (?:keske|keset|ajal|jooksul|vahel)|keset (?:\w+ )?semestr|poole semestri|parast semestri algust|hilj[aie]|mooda[s]|labi (?:sai|on)|maha maga|ei joudnud|mo[o]da las|parast (?:ainele )?registr|registr\w* (?:aeg )?(?:on |juba |sai )*(?:lopp|labi|kinni)|hilines|peale (?:ainele )?regist/)&&!has(/enne (?:\w+ )?semestri algust/);
  const first=has(/(?:esime\w*|\b1|\bi|esmakurs\w*) (?:\w+ )?(?:kursus|oppeaast)|esmakursus|esmakurs[il]|rebane\b/);
  const pay=has(/tasust|praktikatasu|palka?|makst|tootasu|tasuli|tasuta|maksa|stipend|raha|tasu\b/);
  const duration=has(/kest|kaua|pikk\w* (?:on |peab |voib )?(?:\w+ )?praktik|mitu (?:nadal|kuu|paev)|kui pik|perioodi pikk/);
  const hours=has(/\beap|ainepunkt|\b(?:140|156|16)\b|(?:too|kogu|praktika)?maht|mitu (?:\w+ )?tundi|palju (?:\w+ )?(?:too)?tund|praktikatund|tootund|tundid|tundide|kui suur on (?:\w+ )?koormus/);
  const placeOfWork=has(/(?:oma|praegus|olemasolev|sama|senis|tanases|endis)\w* (?:\w+ ){0,2}(?:tookoh|tooandja|ettevot|organisatsioon|firmas)|igapaeva\w* ?too|juba tootan|kus (?:ma )?tootan|\btootan\b|\btookoha[sl]\b/);

  const generalRole=has(/roll|ulesan|kohustu|vastutu|vastuta|tegema|teeb|kuidas .*juhendab\b|mida (?:peab |teeb |teevad )?(?:[a-z]+ )?(?:praktika)?juhendaja (?:teeb|peab|tege|korrald)|mille eest|juhendaja too|kes (?:mind |on )?(?:mu |minu )?(?:praktika)?juhend|erinev|vahe|molema|kes mida|kumb|kes millega|mis on .*juhendaja roll/);
  const roleWanted=role||'both';
  const email=has(/kontakt|e ?post|meili|email|kirjuta\w* (?:kelle|juhend)|kellele .*kirjut|kelle (?:poole|kaest)|uhendust|kust .*abi/);
  const formCtx=has(/praktikavorm|praktikalii|praktika ?lii[kg]|praktika ?vorm|liike|praktika tuu|praktikavoimalus[ie]|kuus praktika|erineva\w* praktik|millis\w* praktika\w* (?:on |saab |voib )|praktika vari|kuus voimalust/);
  const byRole={
    uni:'<p>Kui kursus on sulle avatud, esita <strong>eesmärk ja ülesanded Moodle’is</strong>. Ülikoolipoolne juhendaja annab seal tagasisidet. Vajadusel täienda esitatut. Oota enne lepingu sõlmimist heakskiitu.</p>',
    host:'<p>Aruta juhendajaga läbi <strong>praktika eesmärk ja ülesanded</strong>. Praktika lõpus saada talle <strong>tagasisidevormi link</strong>. Vormi täidab praktikakohapoolne juhendaja.</p>'
  };
  function roleInfo(which,mode='duties'){
    const uni=which==='uni',send=mode==='submit',fb=mode==='feedback';
    if(which==='both'){
      const title=send?'Mida kummalegi juhendajale esitada?':fb?'Kuidas juhendajad tagasisidet annavad?':'Kuidas jagunevad juhendajate ülesanded?';
      return {id:mode+'-both',title,kind:'compare',form,owner:'both',parts:[roleInfo('uni',mode),roleInfo('host',mode)]};
    }
    const body=fb?(uni?'<p>Ülikoolipoolne juhendaja annab <strong>Moodle’is tagasisidet eesmärgi ja ülesannete kohta</strong>. Vajadusel täienda neid. Heakskiitu on vaja enne lepingu sõlmimist.</p>':'<p>Praktika lõpus täidab praktikakohapoolne juhendaja <strong>tagasisidevormi</strong>. Saada talle ise tagasisidevormi link.</p>'):send?byRole[which]:uni?
    '<p><strong>Anneli Lorenz</strong> arutab sinuga praktikavõimaluse sobivust ja aine korraldust. Ta annab Moodle’is tagasisidet eesmärgi ja ülesannete kohta ning kiidab need enne lepingu sõlmimist heaks.</p>':
    '<p>Praktikakohapoolne juhendaja arutab sinuga läbi <strong>praktika eesmärgi ja ülesanded</strong>. Praktika lõpus täidab ta sinu saadetud lingi kaudu tagasisidevormi.</p>';
    const sources=uni?(send||fb?['university-supervisor','agreement']:['university-supervisor','contact']):(fb?['supervisor-feedback']:['placement-supervisor','supervisor-feedback']);
    return reply(mode+'-'+which,roleNames[which],body,sources,which);
  }

  const topic=vota?'':taskTopic(s,form);
  if(project&&topic==='moodle-access')return info('project-access');
  if(topic==='moodle-tasks') {
    const source=form==='project'?'project-tasks':'moodle-tasks';
    return reply(topic,byId(source).title,taskOverview(form),form==='enterprise'?['enterprise']:[source]);
  }
  if(topic==='seminar-list')return reply(topic,'',seminarOverview(form),[form==='enterprise'?'enterprise':topic]);
  if(topic)return info(topic);

  // Küsimuse täpne objekt on tähtsam kui roll või teemaga kattuv sõna.
  // Ära omista tundmatut kohustust juhendajale ega ajasta detaili teema üldvastusega.
  if(form==='project'&&!projectIdea&&!vota&&!suitability&&
     (feedback||questionnaire||contract||docs||approve||has(/tagantjar|vormi tai|taida.*vormi|koostoo.?lepe|aruann|aruande|mis ajaks|parast (?:praktika|projekti) lopp|millal .*moodle|kes (?:peab )?esita/)||
     (submit&&(supervisors||mood||goal||has(/mida |kuhu |kellele |kuidas /))))) return unknown(projectNote);
  if(has(/kasutajanimi|millise fail|osalejate arv|piirang.*regist|regist.*piirang|kas .*piiratud|kui kaua .*regist|regist.*kest|regist.*kinni pandud|kas .*na[dg]alal|kuus korda|kord nadalas|millal .*kohtuma|kuidas .*vormista|kes .*vormista|mis saab kui .*ei ole|kuidas .*kirjuta.*leping|kui pikk .*leping|leping.*kehtib|kes .*katab|kellele .*cv|kui kaua .*tagasisid|millal .*vastu vot|kellele .*kirja esitan|millal .*vastama/))return unknown();
  if(has(/parkim|parkida|tuusik|buss|transpor|soidukul|kompenseer|huvita[bmt]|kulude|louna(?:so|paus)|toiduraha|majut|kindlust|viisa|tervisetoend|vaktsiin|isikuand|isiku[kc]ood|salason|parool|riiet|tooriie|puhkus|puhkepae|nadalavahetus|haig|toograafi|ootoo|vanusepiir|arvuti|telefon|mobiil|maksud|maksust|pangakonto|tulumaks|puudumi|puududa|sertifikaat|konfidents|saladus|akadeemili\w* puh|stipend|stipendiu|tooohutus|oppe[mv]aks|viivis|trahv|lisa[a-z]*tasu|elukoha kul|tootukassa|toetus|toetuse|hinnet|lopphin|hinde|punkti saan|paevik|tunnileht|tabeli|failivorming|failit[uü][uü]p|pdf|wordi|malle|markusleht|aruande|aruann|lopparuan|soovituski|tunnistus|toend(i|it|ama)|aadressil|auditoor|krediit|ruum[i ]|kulub aega.*vast|koosolek|vastuvotua|vastuvotu|kvalifik|magistrikraad|vahetad|avaldus|tooleping|hooldus|tyhist|tuhist|katkest|pikenda|muutmine|mitterahuld|eelkurs|eeldusain|eeldusaine|vastamata|ei vasta|ei saa katte|ei taida|ei ole nous|keeldu|ei kinnita|ei kiida|ei anna|ei saa osal|puudub.*juhend|juhendaja puudub|juhendajat ei ole|juhendajat pole|pole juhendaj|juhendajata|ilma juhendaj|pereliige|sugulan|sober|valja arvata|vaidlust|kaeba|keelenoue|inglise keele|eesti keele|kee[l]es|kvaliteedinoue|vastamisaeg|vastab|kui kiiresti|mitme paeva|mitu paeva|sagedus|kui tihti|mitu korda.*juhend|vanemahuvit|toograaf|osakoorm|nadalas|paevas|tooajal|allkirjastaj|faili (?:suurus|maht)/))
    return unknown();
  if(has(/kes .*allkir|kes allkir|(?:kelle|kumb).*allkir|allkirjasta\w* .*kes\b|kes (?:peab |voib )?(?:praktika)?lepin\w* (?:solmi|allkir)|digiallkir|(?:kuidas|kuhu|kellele|kas.*juhendaja).*allkir|(?:saada|esita|laadi|saat|kuhu|kellele).*(?:praktika)?leping|lepin\w* (?:saata|esitada|ules laadi)|lepingu (?:vorm|naidis|sisu)|lepingu\w* (?:lopeta|pikenda)/)&&!has(/millal|mis ajal|enne (?:praktika ?)?lepin/))
    return unknown('Lepingu vormi ja allkirjastamise korda siin juhendis ei täpsustata.');
  if(date&&!project&&(reg||seminar||projectIdea||contract||goal||feedback||docs||duration)) return unknown(reg?'Semestri täpseid registreerumiskuupäevi kontrolli ÕISist.':'Selles juhendis pole semestri täpseid kuupäevi.');
  if(vota){
    if(has(/hind\b|maksab|tahta|tasul|dokument|lisad|mitu |kui kaua|tasu|vormi link|(?:kuhu|kellele|kust|kuidas|millal).*?(?:taotlu|avaldus|esita|maksa)|kes .*otsusta/)) return unknown();
    return info('vota');
  }
  if(pay){
    if(form==='micro'&&!has(/summa|euro|kui suur|kui palju|miinimum|tunnihind|tunnitasu|palga suurus/))
      return reply('micro-pay','Kas mikropraktika on tasustatud?','<p>Võimaluse korral on mikropraktika tasustatud. Konkreetset pakkumist ega tasu ei saa ette lubada.</p>',['micro']);
    return unknown();
  }
  if(projectIdea)return info('project-join');
  if(project){
    if(seminar)return info('project-seminars');
    if(reg||later||first||has(/suvepraktik|aasta labi|millal .*praktika[tle]* (?:teha|minna)|praktikaks valmistu|valmistuda praktikaks/))return info('project-registration');
    if(hours)return info('project-load');
  }
  if(first&&!project&&!has(/kus leida|otsida/)) return info('firstyear');
  if(seminar&&(!reg||has(/millal .*seminar|millal .*kaits/))){
    if(has(/kohustu|mida|kes |kuidas|esita|valmist|kaasa|veebi|zoom|milline|pikk|kest|osal|kus |pean .*minema|pean .*tulema/)) return unknown('Selles juhendis pole lõpuseminari täpseid nõudeid.');
    return info('seminar');
  }
  if(later&&(reg||has(/praktikavoi|praktikakoh|praktika ?aine|praktikale|praktika pakkum|praktikapak/))&&!mood&&!feedback&&!goal) return info('late');
  if(!project&&placeOfWork&&!has(/kellele|tagasiside|dokumen|juhendaja.*(?:esit|saat|roll|ulesan)/)&&!reg) return info('own-job');
  if(!project&&has(/millal .*praktikakoht .*olemas|registreerimise (?:aeg|ajal).*koht|mis ajaks .*praktikakoh/)&&!has(/kuupaev|millal tapselt/))
    return reply('place-timing','Kas koht peab registreerudes olemas olema?','<p>Registreerumise ajaks ei pea praktikakoht veel leitud olema. Juhend ei määra koha leidmiseks täpset kuupäeva.</p>',['registration']);
  if(suitability||has(/kellega.*(?:sobiv|sobilik)|praktikakoh(?:t|a) .*aruta|praktikavoimalus\w* .*aruta/)&&!goal){
    return reply('suitability','Kellega arutada praktikavõimaluse sobivust?','<p><strong>Praktikavõimaluse sobivus tuleb läbi arutada ülikoolipoolse praktikajuhendajaga.</strong> Kõigi praktikavormide puhul on selleks '+coordinator+'.</p>',['contact','own-job'],'uni');
  }


  const summer=has(/suve|suvi|su[uv]is|juuni|juuli/);
  const join=has(/liitu|kust .*projekt|projekt\w* (?:leid|otsi)|osaleda projekti|kuidas .*projekti saada/);
  if(reg&&has(/ettevott[e]* (?:asut|regist)|registreeri\w* (?:oma )?ettevot/)) return unknown();
  if(reg&&has(/dokumen|esitama|lisa[d ]|maks|kuidas .*loobu|muuda|toend|kustuta|tuhis|maha vott|kes .*registreerib/)) return unknown();
  if(!project&&(reg||summer&&!goal&&!docs&&!contract&&!feedback&&!supervisors&&!hours&&!duration&&!form||has(/mis (?:aine|on aine) ?kood|mjri|millal .*praktika[tle]* (?:teha|minna)|kas .*praktika\w* .*aasta labi|kas .*aasta labi .*praktik/))){
    if(has(/\bseminar|kaitsmis/)) return unknown();
    return reply(summer?'summer':'registration',summer?'Millal suvepraktikaks registreeruda?':'Millal ja kuidas praktikaainele registreeruda?',
      (summer?'<p><strong>Suvepraktikaks registreeru kevadsemestri ainesse.</strong></p>':'')+
      '<p>Registreeru '+ois+'is ainesse <strong>„Praktika majanduses“ (MJRI.02.074)</strong>. Registreerumine toimub kaks korda aastas enne semestri algust. Praktikakoht ei pea selleks ajaks leitud olema.</p>'+
      (summer?'':'<p>Praktikat saab teha aasta läbi. Suveks registreeru kevadsemestri ainesse.</p>')+
      '<p>Kui võimalus tekib semestri keskel, aruta sobivust ja läbimise tingimusi ülikoolipoolse juhendajaga. Siis on võimalik sind ka hiljem ainesse lisada.</p>'+
      accessNote,['registration']);
  }
  if(form==='project'&&join&&!supervisors&&!goal&&!feedback&&!docs&&!contract) return info('project');
  const stages=has(/etapi|etapp|protsess|peamise\w* (?:osa|samm)|praktika (?:samm|ulesanded|sisu)|kokkuvot|koondul|ulevaa[dt]|mis .*koosneb|mida .*praktikal tegema|mida .*praktika (?:ajal|jooksul) (?:tegema|teha)/);
  const projectPerson=has(/projekti ?esitaja|projekti ?pakkuja|projekti ?telli|tiimilii|tiimi lii/);
  const proj=form==='project';
  if(proj&&email&&!goal&&!submit) return info('project-registration');
  if(proj&&(mood&&!hours||has(/aruand|mida .*taitma/))){
    return unknown(projectNote);
  }
  if(proj&&has(/(?:kes on .*juhend|juhendaja roll|mille eest .*juhendaja vastuta|juhendaja (?:ulesan|kohust|vastut))/)&&!has(/eesmar|esitajaga|tiimi/))return unknown(projectNote);
  if(proj&&(goal||projectPerson||has(/mida .*meeskond|mida .*tiim|kohtu.*esitaj|kes osaleb kohtumisel/)||discuss||stages||has(/meeskonnaliik|uhine|isiklik|individuaal|tiimiliik|tiimi (?:roll|liige)|milles .*kokku/))){
    if(has(/mitu |arv |pikkus|ajaks|mis ajal|millal|tahta|kellele|kuhu|kinnit|hindab|juhendab|kes on/)) return unknown();
    return info('project-goals');
  }
  if(proj&&supervisors&&role==='uni'&&has(/kes on|kontakt/)) return info('project-uni');
  if(proj&&(supervisors||role&&generalRole||has(/lepe|juhend|leping|tagasiside/)))
    return unknown(projectNote);

  if(has(/\b(?:juhendaja|juhendajad) (?:paneb|panevad|annab|annavad) (?:hinnet|hinde|punkt|lopliku)|kas .*pean .*paevikut/))return unknown();
  if(hours&&!feedback&&!contract&&!supervisors&&!has(/artik|tahta|kinnit|arvesta.*(?:varase|tookogem)/)) return info(form==='micro'?'micro':'workload');
  if(has(/hiljaks .*regist|regist.*tahtaeg .*moodas/)&&!mood&&!docs&&!goal) return info('late');
  if(has(/kas .*enne .*leping|millal .*leping|lepin\w* .*millal|koostoo.*millal|(?:solmi|allkirja).*varem|lepin\w* .*varem/) && contract) return info('agreement');
  if(contract&&has(/enne (?:praktika ?)?lepin/) && !has(/kes .*solmib|allkirja/)){
    if(approve) return reply('approval','Kelle heakskiitu vajan enne lepingu sõlmimist?','<p>Oota ära <strong>ülikoolipoolse juhendaja heakskiit</strong> Moodle’is esitatud eesmärgile ja ülesannetele.</p>',['university-supervisor','agreement'],'uni');
    if(submit&&supervisors)return roleInfo(roleWanted,'submit');
    if(!has(/millal/))return info('agreement');
  }
  if(contract && has(/kohustus|kas .*peab .*olema|(?:kas|kes) .*juhendaja.*(?:solmi|kinnita)|millis\w* leping|pooled|kus .*solm|mitu |(?:kas|on) .*vajal|kelle vahel|kellega .*solmi|kes .*lepin/)&&!has(/eesmar|ulesan/)) return unknown();
  const genericForm=has(/\bvormi (?:taida|peab .*tait)|taida\w* .*vormi\b/)&&supervisors;
  if(questionnaire||genericForm||role==='host'&&has(/\b(?:lingi|lin[kgi]i?)\b/)&&submit||feedback&&end&&!goal||end&&role!=='uni'&&submit&&supervisors){
    if(has(/hinda\w* (?:mis|kuidas|mill|mida)|mitu|kui kaua|millis\w* kusim|mida .*kirjut|vormi sisu|mis (?:paev|ajaks)|anonuum|hinne|vormi naid|mida .*hinda/)) return unknown();
    return reply('end-feedback','Kes saadab lingi ja kes täidab vormi?',(genericForm&&!questionnaire?'<p>Kui mõtled praktika lõpu tagasisidevormi, kehtib järgmine juhis.</p>':'')+'<p><strong>Üliõpilane</strong> saadab praktika lõpus tagasisidevormi lingi <strong>praktikakohapoolsele juhendajale</strong>. Vormile vastab praktikakohapoolne juhendaja.</p>',['supervisor-feedback'],'host');
  }
  if(end&&submit&&role==='uni'&&!mood) return unknown('Juhend ei nimeta eraldi dokumenti, mis tuleks praktika lõpus otse ülikoolipoolsele juhendajale saata.');
  if(has(/tagant ?jar|parast (?:praktika|praktikaaja) lopp|hiljem .*esita|esita\w* (?:ka )?hiljem|moodle.*(?:millal|tahta|mis ajaks)|millal .*moodle|mis ajaks .*moodle|kas .*hiline|praktika on (?:juba )?(?:labi|loppe)/)&&!feedback&&!contract) return info('assessment');
  if(has(/\b(?:artik|teadusartik)/)){
    if(has(/millis|kust|kuidas|kuhu|kunas|millal|val[ie]|pikk|vana|aasta|tase|vanus|keel|moju|teema|ajakirja|allika|h ind|doi|viita/))return unknown('Analüüsi kolme teadusartiklit, lähtudes praktikal püstitatud probleemist. Artiklite valiku üksikasju see juhend ei täpsusta.');
    return info('articles');
  }
  if(has(/eneseanalu|refleks|enesehinda|starr/)&&!has(/kuhu|millal|kui pikk|kellele/))return info('reflection');
  if(has(/(?:praktika )?eesmar\w* (?:arv|pikkus)|mitu .*eesmar|mitu .*ulesan|(?:u?lesann|eesmar).*mitu|millal .*eesmar.*(?:esita|kinnit)|mis ajaks .*eesmar|millal .*tagasisid|tahtaeg .*eesmar/)) return unknown();
  if(approve&&(goal||supervisors&&has(/mida .*kinnita|mida .*kiida|mille .*kiida/)&&!contract||has(/enne (?:praktika)?lepin|moodle|kes (?:annab )?heakski|kelle heakski|kellelt .*heakski/))){
    return reply('approval','Kes kiidab eesmärgi ja ülesanded heaks?','<p><strong>Ülikoolipoolne juhendaja</strong> annab Moodle’is tagasisidet ja kiidab eesmärgi ning ülesanded enne lepingu sõlmimist heaks. Vajadusel täienda neid tagasiside põhjal.</p>',['university-supervisor','agreement'],'uni');
  }
  if(contract) return info('agreement');
  if(approve) return unknown();
  if(has(/\bsmart|kuidas .*eesmar.*(?:sead|sonasta|pustita|kirj|koosta)|kuidas .*pustita.*eesmar|eesmar\w* (?:naid|pustitamine)|millis\w* .*eesmar.*olema/)&&!who) return info('smart');
  if(goal&&discuss&&(who||supervisors||has(/kokku lep/))&&!submit&&!feedback)
    return reply('discussion','Kellega leppida kokku eesmärk ja ülesanded?','<p>Aruta eesmärk ja ülesanded läbi <strong>praktikakohapoolse juhendajaga</strong>. Kursuse avanedes esitad need Moodle’is ülikoolipoolsele juhendajale tagasiside ja heakskiidu saamiseks.</p>',['documents'],'host');
  if(feedback&&has(/kellele .*annan|kellele .*saadan|kuhu .*tagasiside (?:saata|esitada)/)) return unknown();
  if(feedback&&has(/moodle|eesmar|ulesan/)) return roleInfo('uni','feedback');
  if(feedback&&!has(/\bcv\b|\bai\b|kandideer/)){
    if(!has(/kelle|kes |kumb|mis vahe|kuidas|mida|annab|saab|saan|andma|millist|juhendaja tagasiside|^tagasiside$/))return unknown();
    return roleInfo(roleWanted,'feedback');
  }
  if(goal&&submit&&!has(/mida |mis dokum|millis\w* dokum|millised ulesan/)) return reply('submit-goals','Kuhu esitada eesmärk ja ülesanded?','<p>Kui kursus on sulle avatud, esitad eesmärgi ja ülesanded <strong>Moodle’is ülikoolipoolsele juhendajale</strong>. Enne esitamist aruta need praktikakohapoolse juhendajaga läbi. Vajadusel täienda neid pärast tagasisidet.</p>',['university-supervisor'],'uni');
  if(role==='uni'&&has(/juhendaja nimi|kes .*juhendaja on/)) return info('contact');
  if(email||has(/kes on (?:minu |mu )?(?:ulikooli\w* |tu )?(?:praktika)?(?:koordinaator|oppejoud)|kes on .*ulikooli\w* .*juhend|^anneli( lorenz)?$/)){
    if(role==='host'&&!has(/kelle poole|kellele|kellega/))return unknown('Praktikakohapoolse juhendaja kontaktandmeid juhendis ei ole.');
    return info('contact');
  }
  if(has(/kes on (?:mu |minu )?.*juhend/) && role==='host') return unknown('Sinu praktikakohapoolse juhendaja nime juhendis ei ole.');
  if((supervisors||role)&&has(/^\w* (?:on |annab )?(?:mu |minu )?(?:\w+ )?(?:praktika)?juhendaj\w* (?:lemmik|elukoht)/))return unknown();
  if(has(/mida .*mulle (?:andma|saatma|esitama)|mida .*juhendaja .*mulle|mida .*juhendaja (?:esitab|saadab|esitama|saatma)|mida .*juhendaja .*esita|mida .*juhendaja .*saat/))return unknown();
  if(docs||has(/^mida (?:ma )?(?:pean |tuleb )?esita(?:ma|da|n)$/)||((submit||discuss)&&(supervisors||role))){
    if(has(/millal|mis ajaks|kuupaev|enne praktika|enne alust|peale praktika|kus (?:asub|on)|dokumendi naid|koopia|originaal|kui palju|mitu |kas .*vaja .*saata/)) return unknown();
    if(discuss&&!docs&&!submit) return roleInfo(roleWanted);
    if(!supervisors&&!role)
      return reply('documents','Milliseid dokumente ja kokkuleppeid on vaja?','<p>Räägi eesmärk ja ülesanded läbi praktikakohapoolse juhendajaga. Kursuse avanedes esitad need Moodle’is ülikoolipoolsele juhendajale. Pärast heakskiitu sõlmi koostöökokkulepe või praktikaleping, soovitatavalt teisel nädalal.</p><p>Praktika lõpus saada praktikakohapoolsele juhendajale tagasisidevormi link.</p>',['documents','agreement']);
    if(has(/mida|mis |millis|kellele|mille |kuhu|dokum|milleks|miski|^esita/)) return roleInfo(roleWanted,'submit');
    return unknown();
  }
  if(has(/milleks .*praktik|miks .*praktik|miks .*aine.*olulin|mis on (?:praktika|aine|praktikaaine) (?:peamine )?eesmar|praktika eesm[a-z]+ ja sisu|^praktika eesmark$|^eesmark$|^miks praktikat teha/)) return info('purpose');
  if(has(/tulevikuosk|enesejuhti|suhtlemisosku|koostooosku|probleemilahend|loovus|kriitiline motlem|digiosku|ettevotlikkus|kestlik motte|millis\w* oskus/)) return info('future');
  if(has(/\bai\b|tehisintellekt|chatgpt/)) return info('ai');
  if(has(/kandideer|\bcv\b|motivatsioonikir|intervjuu|toovestlus/)&&!has(/millal|mis ajaks|tahta|kohustus/)) return info('apply');
  if(stages) return info('stages');
  if(has(/millal .*ulesan|mis ajaks .*ulesan|moodle\w*.*esita|moodle i ulesanded|^moodle$|ulesan\w* .*tahtaeg/)) return info('assessment');
  if( (supervisors||role)&&(generalRole||has(/^((?:\w+ ){0,2})(?:praktika)?juhendaja[d]?$|^juhendajate erinevus$|^juhendajad$|millega (?:tegeleb|aitab)|kuidas erine|mis vahe|kumb|mille eest/))&&!has(/hinda|tootaja|kas .*voib|kuidas .*saada|mis kell|mida .*arvab/)) return roleInfo(roleWanted);
  if(has(/kuidas .*leia.*praktikakoh|kust .*praktikakoh|kust .*(?:leida|otsi|saada).*praktika|praktikakoh\w* (?:leid|otsi)|kus .*prakti\w* teha|kus .*soorita.*praktik|kuidas .*leida.*praktika|^praktikakoht$/)&&!supervisors) return info(form||'place');
  if(form==='research'&&/^(?:(?:mis on|kuidas toimub|praktika|osalemine|kirjelda) )?(?:(?:praktika|osalemine) )?(?:teadus|uurimis)(?:ruhm|grup)\w*(?: praktika)?$/.test(s))return info('research');
  if(!project&&(formCtx&&!duration&&!form||has(/^praktika(?:liigid|vormid|voimalused)$|millis\w* on praktikavorm/)))return info('types');
  if(duration&&!supervisors){
    if(!form) return formats();
    return ['company','research','micro','project'].includes(form)?info(form):unknown();
  }
  if(form==='micro'&&has(/pakkum|statisti|kasutan|kattesaad|palju .*kasuta|palju .*tudeng|palju .*uliopila/))return info('micro-availability');
  if(form==='micro'&&has(/millal|kaugtoo|kodust|distants|osalise|to[o]? korvalt|aasta labi|paindlik|luhikes|opingu/))return info('micro');
  if(form==='enterprise'&&has(/asutam|asutad|asutama|loo[mn]|vajalik .*ettevot|oma ettevot|ariplaan|muugi|tur[u ]uuring/))return info('enterprise');
  if(form==='abroad'&&has(/ise (?:leid|otsi)|valismaa\w* .*voib|kas .*valismaa|erasmus\w* .*kaudu|valispraktika voimal/))return info('abroad');
  if(form==='project'&&has(/kes .*ide|meeskon|kes .*projekt|projekti liit/))return info('project');
  if(form&&has(/^(?:(?:mis|milline|mida|kuidas) (?:on |toimub |tahendab |kujutab endast |tehakse )?|ra[a]?gi (?:mulle )?|kirjelda )?(?:prak[t]?ika (?:ettevottes(?: voi organisatsioonis)?|organisatsioonis|valismaal|teadusruhmas(?: voi uurimisgrupis)?|uurimisgrupis)|(?:projekti?|ettevotlus|mikro|valis|teadus|ettevotte) ?praktika\w*|erasmus|mikro|projekt|ettevote|futulab|teadusruhm|uurimisgrupp)(?: kohta)?$/))return info(form);
  if(has(/^(?:kuidas (?:praktikaks valmistuda|valmistuda praktikaks|praktikaga alustada)|mida (?:ma )?pean enne praktikat tegema)$/))
    return reply('prepare','Kuidas praktikaks valmistuda?','<p>Mõtle läbi, mida tahad õppida. Leia sobiv praktikavõimalus ja kontrolli ÕISis registreerumisaega. Koht ei pea registreerumisel veel leitud olema. Planeeri 140 tundi praktiliseks tegevuseks ja 16 tundi iseseisvaks tööks Moodle’is.</p>',['purpose','registration','workload']);
  if(!form&&has(/^kuidas alustada$|^mida (?:ma )?pean tegema$/))return info('stages');
  return unknown();
}

// Üks ja sama juhendaja kirjeldus nii valiku kui ka otsingu jaoks.
function supervisorSummary(course,role,form=''){
  const project=course==='project';
  const scope=project?'project':form;
  if(role==='both'){
    return {kind:'compare',id:'duties-both',form:scope,owner:'both',
      title:'Kuidas jagunevad juhendajate ülesanded?',
      parts:['uni','host'].map(r=>supervisorSummary(course,r,form))};
  }
  const uni=role==='uni';
  const entry=byId(project?'project-'+role:uni?'university-supervisor':'placement-supervisor');
  return {kind:'answer',id:project?entry.id:'duties-'+role,form:scope,owner:role,
    title:project?projectRoles[role]:roleNames[role],body:entry.body,sources:[entry.id]};
}

// Valik ei sõltu otsingu sisestamisest. Vaates on ainult valitud vormi või rolli puudutav info.
function selectedGuide(course,form,role){
  const project=course==='project';
  if(project)form='';
  if(role)return {title:form?formatNames[form]:project?'Projektipraktika':'Praktika majanduses',
    result:supervisorSummary(course,role,form)};
  if(!form)return null;
  const entry=byId(form);
  const items=[];
  if(form==='micro')items.push(byId('micro-availability'));
  items.push({title:'Ülesanded ja seminarid',body:form==='enterprise'?enterpriseInfo:sharedTasks+extraSeminars+courseInfo});
  if(form!=='micro')items.push({title:'Kui suur on praktika maht?',body:formWorkload});
  const registration=byId('registration');
  items.push({...registration,body:registration.body.replace(accessNote,'')});
  return {title:formatNames[form],intro:entry.body,items};
}
function projectRoleQuestion(s,role){
  if(/vorm|leping|tagasisid|tahta|tasust|hindab|allkirja|kinnita|heakskiit|koostoo|kellele .*esita|mida .*esita(?:da|ma|n)\b|telef|nimega|mis .*nimi|millal .*kohtu/.test(s))return '';
  const person=/projekti ?esitaja|projekti ?pakkuja|projektijuhendaja|projekti ?telli/.test(s);
  const general=/juhend|mentor|^kes (?:mind |meid )?juhenda|juhenda[bt]/.test(s);
  const duties=/kes on|kes .*juhenda|roll|ulesan|kohust|vastut|mida .*teeb|mis .*vahe|erinev|molema|kellega .*aruta|kellega .*lepi|^juhendajad?$|^mida ta teeb|^kes ta on/.test(s);
  if(role==='uni'&&/oppejou.*(?:roll|teeb|ulesan|kohust)/.test(s))return 'uni';
  if(!general&&!person&&!(role&&/^(?:tema |ta )?roll|^kes ta on|mida ta teeb|tema ulesan/.test(s)))return '';
  if(/regist|algab|millal|ainekood/.test(s))return '';
  if(!general&&person&&/mida aruta|eesmar|millest|kohtumi/.test(s))return '';
  if(!duties&&!/^(?:projekti ?esitaja|.*juhendaja|.*juhendajad)$/.test(s)&&!(person&&general))return '';
  if(role==='both')return 'both';
  if(person)return 'host';
  return role||'both';
}
function search(input,options={}){
  const s=normalize(input).slice(0,500);
  const project=options.course==='project'||options.form==='project'||namesProject(s)||detectFormats(s).includes('project');
  const course=project?'project':'economics';
  const form=project?'project':options.form||'';
  const role=options.role||'';
  const named=detectRoles(s);
  const outOfScope=()=>({kind:'missing',id:'scope',form,note:'Sellele küsimusele pole valitud vaates vastust. Muuda või tühista valikuid, et otsida teistest teemadest.'});
  if(!s&&role)return supervisorSummary(course,role,form);
  if(!s&&form&&!project)return {kind:'answer',id:form,form,title:formatNames[form],body:byId(form).body,sources:[form]};
  if(role&&role!=='both'&&named&&named!=='both'&&role!==named&&!options.resolveRole){
    return {kind:'clarify',id:'role-conflict',choices:[named,role],message:'Küsimus ja valitud juhendaja erinevad. Kumba mõtled?',form};
  }
  if(project&&!namesEconomics(s)){
    const who=projectRoleQuestion(s,options.resolveRole?role:(named||role));
    if(who)return supervisorSummary(course,role&&role!=='both'?role:who);
    if((named==='host'||/projekti ?esitaja/.test(s))&&/telef|kontakt|meil|e ?post|nimi|nimega/.test(s))
      return {id:'missing',kind:'missing',form,note:'Projekti esitaja nime ja kontaktandmeid juhend ei täpsusta.'};
  }
  if(!project&&/^(?:praktika majanduses|mjri 02 074|(?:millis\w* |mis )?(?:on )?(?:aine )?praktika majanduses (?:praktika)?vormid)$/.test(s)){
    if(role)return supervisorSummary(course,role,form);
    if(form)return search('',options);
    return {id:'types',kind:'answer',title:byId('types').title,body:byId('types').body,form:'',sources:['types']};
  }
  if(role&&/^(?:kes (?:ta )?on|kes ta on|mida ta teeb|tema roll|mis on (?:tema )?roll|mida (?:ma )?pean tegema|millised on (?:tema )?ulesanded|kuidas alustada|roll|ulesanded|tema ulesanded)$/.test(s)){
    return supervisorSummary(course,role,form);
  }
  if(!project&&!/kes on (minu|mu) .*juhendaja|nimi|kontakt|meil|telefon|kuidas maar|kes maar|kes valib|kes .*saab|kes .*voib/.test(s)
      && /^(?:kes on (?:minu |mu )?(?:\w+ ){0,3}(?:praktika)?juhendaja[d]?|(?:praktika)?juhendaja[d]?)$/.test(s)&&named!=='uni'){
    return supervisorSummary(course,role||named||'both',form||detectFormats(s)[0]||'');
  }
  if(!project&&form&&!role&&/^(?:kuidas alustada|mis see on|kirjelda|mida (?:see|siin) tehakse|praktikavormid)$/.test(s))return search('',options);
  const result=searchGuide(input,options);
  if(result.kind==='clarify'||result.kind==='missing')return result;
  if(result.form==='project'&&result.id!=='course-difference'){
    // Projektile ei laiene teise aine juhendajate tööjaotus ega tagasisidevormi kord.
    const distinct=result.sources?.every(id=>id.startsWith('project')||['seminar-list','guide-feedback'].includes(id));
    if(!distinct)return {kind:'missing',id:'missing',form:'project',note:projectNote};
  }
  if(!project&&form&&!role){
    if(result.id==='types')return search('',{...options,role:''});
    if(result.id==='workload')result.body=formWorkload;
    if(result.id==='seminar'&&form!=='enterprise')result.body=extraSeminars+result.body.slice(result.body.indexOf('</p>')+4);
    if(form==='enterprise'&&result.id==='agreement')return {id:'missing',kind:'missing',note:'Ettevõtluspraktika kokkuleppe korda juhend ei täpsusta.',form};
    if(result.id==='stages')return {...result,id:'moodle-tasks',title:'Ülesanded ja seminarid',body:taskOverview(form),sources:['moodle-tasks']};
    if(result.id==='place'||result.id==='purpose')return role?outOfScope():search('',{...options,role:''});
    if(form==='enterprise'&&['articles','smart','reflection','assessment','seminar'].includes(result.id))
      return {kind:'missing',id:'missing',note:enterpriseInfo,form};
  }
  if(!role||result.id==='guide-feedback')return result;
  if(result.kind==='compare')return role==='both'?result:result.parts.find(part=>part.owner===role)||outOfScope();
  if(result.owner&&role!=='both'&&result.owner!==role)return outOfScope();
  if(result.owner){
    if(role==='uni'&&result.id==='submit-goals')result.body='<p>Kui kursus on avatud, esita eesmärk ja ülesanded Moodle’is ülikoolipoolsele juhendajale. Vajadusel täienda neid pärast tagasisidet.</p>';
    return result;
  }
  if(project){
    if(result.id==='project-goals'&&role!=='uni')return supervisorSummary('project','host');
    if(['project-registration','project-date'].includes(result.id)&&role!=='host')return result;
    return outOfScope();
  }
  if(result.id==='agreement'&&role!=='host'&&form!=='enterprise')return supervisorSummary(course,'uni',form);
  if(['contact','approval','suitability','late'].includes(result.id)&&role!=='host')return result;
  if(['discussion','supervisor-roles','documents'].includes(result.id))return supervisorSummary(course,role,form);
  if(result.id==='end-feedback'&&role!=='uni')return result;
  return outOfScope();
}
