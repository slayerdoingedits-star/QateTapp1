/* ҚатеТап — history, photo buffer and mutual error hunt. Offline-first. */
(function(){
"use strict";
var KEY="qatetap_social_v1";
var B=window.QateTapBridge;
var S=load();
var sub="progress";
var teacherMode=!!S.teacherMode;
function isTeacherB(){var s=st(),p=s.profile;return !!(s.profileAuthed&&p&&p.role==="teacher");}
var timer=null;
var draft={login:"",title:"",correction:"",category:"signs",duration:"10"};
var pendingPin=null;

var I={
 tabSocial:{ru:"🔄 Обмен работами",kz:"🔄 Жұмыстар алмасуы"},
 navProgress:{ru:"📈 История",kz:"📈 Тарих"},
 navBuffer:{ru:"🗂 Буфер работ",kz:"🗂 Жұмыс буфері"},
 navGame:{ru:"⏱ Взаимная проверка",kz:"⏱ Өзара тексеру"},
 progressTitle:{ru:"История и прогресс",kz:"Тарих және прогресс"},
 progressSub:{ru:"Результаты сохраняются в этом браузере. График строится по последним играм.",kz:"Нәтижелер осы браузерде сақталады. График соңғы ойындар бойынша құрылады."},
 totalGames:{ru:"Игр",kz:"Ойындар"},
 foundTotal:{ru:"Найдено ошибок",kz:"Табылған қателіктер"},
 avgFindings:{ru:"В среднем за игру",kz:"Ойынға орташа"},
 streak:{ru:"Серия дней",kz:"Күндер сериясы"},
 noHistory:{ru:"Пока нет истории. Сыграй или поучаствуй в обмене работами.",kz:"Әзірге тарих жоқ. Ойна немесе жұмыс алмасуына қатыс."},
 activity:{ru:"Активность за 14 дней",kz:"14 күндік белсенділік"},
 byCategory:{ru:"Найдено по категориям",kz:"Санаттар бойынша табылды"},
 signs:{ru:"Знаки",kz:"Таңбалар"},
 logic:{ru:"Логика",kz:"Логика"},
 mixed:{ru:"Смешанные",kz:"Аралас"},
 bufferTitle:{ru:"Буфер реальных работ",kz:"Нақты жұмыстар буфері"},
 bufferSub:{ru:"Скинь фото тетради/ФО/СОР. Фото перекодируется без метаданных: во время игры виден только логин владельца.",kz:"Дәптер/ФО/СОР фотосын салыңыз. Фото метадеректерсіз қайта кодталады: ойын кезінде тек иесінің логині көрінеді."},
 uploadLogin:{ru:"Логин владельца",kz:"Иесінің логині"},
 uploadTitle:{ru:"Название работы (без ФИО)",kz:"Жұмыс атауы (ФИО-сыз)"},
 uploadPhoto:{ru:"Фото работы",kz:"Жұмыс фотосы"},
 addWork:{ru:"Добавить в буфер",kz:"Буферге қосу"},
 myWorks:{ru:"Мои работы",kz:"Менің жұмыстарым"},
 otherWorks:{ru:"Работ других логинов",kz:"Басқа логиндердің жұмыстары"},
 noWorks:{ru:"В буфере пока пусто.",kz:"Буфер әзірге бос."},
 delete:{ru:"Удалить",kz:"Жою"},
 downloadBuffer:{ru:"Скачать буфер JSON",kz:"Буферді JSON жүктеу"},
 uploadBuffer:{ru:"Загрузить буфер JSON",kz:"Буферді JSON-дан жүктеу"},
 privacyNote:{ru:"Не пиши ФИО, школу или класс в названии — в игре доступен только логин.",kz:"Атауға ФИО, мектеп немесе сынып жазбаңыз — ойында тек логин қолжетімді."},
 workAdded:{ru:"Работа добавлена в буфер",kz:"Жұмыс буферге қосылды"},
 workDeleted:{ru:"Работа удалена",kz:"Жұмыс жойылды"},
 loginRequired:{ru:"Укажи логин",kz:"Логинді көрсетіңіз"},
 photoRequired:{ru:"Выбери фото",kz:"Фотоны таңдаңыз"},
 titleRequired:{ru:"Укажи название работы",kz:"Жұмыс атауын көрсетіңіз"},
 tooBig:{ru:"Фото слишком большое для offline-буфера",kz:"Фото офлайн-буфер үшін тым үлкен"},
 badImage:{ru:"Не удалось прочитать фото",kz:"Фотоны оқу мүмкін болмады"},
 invalidBuffer:{ru:"Неверный файл буфера",kz:"Буфер файлы қате"},
 imported:{ru:"Буфер обновлён",kz:"Буфер жаңартылды"},
 storageFull:{ru:"Не хватает места в localStorage",kz:"localStorage-да орын жеткіліксіз"},
 gameTitle:{ru:"Взаимная проверка работ",kz:"Жұмыстарды өзара тексеру"},
 gameSub:{ru:"Учитель запускает таймер. Каждому достаётся работа другого логина — ФИО не раскрываются.",kz:"Мұғалім таймерді іске қосады. Әркім басқа логиннің жұмысын алады — ФИО ашылмайды."},
 teacherToggle:{ru:"Я учитель",kz:"Мен мұғаліммін"},
 durationLabel:{ru:"Время игры",kz:"Ойын уақыты"},
  onlyTeacherNote:{ru:"Запуск и таблицы доступны только верифицированному учителю",kz:"Іске қосу және кестелер тек расталған мұғалімге қолжетімді"},
  ratingTitle:{ru:"Рейтинг учеников",kz:"Оқушылар рейтингі"},
  colRank:{ru:"№",kz:"№"},colGames:{ru:"Игр",kz:"Ойындар"},colFound:{ru:"Найдено",kz:"Табылды"},colScore:{ru:"Очков",kz:"Ұпай"},
 startGame:{ru:"Начать игру",kz:"Ойынды бастау"},
 endGame:{ru:"Завершить досрочно",kz:"Мерзімінен бұрын аяқтау"},
 participants:{ru:"Участников",kz:"Қатысушылар"},
 needTwo:{ru:"Нужны минимум 2 разных логина с фото",kz:"Фотосы бар кемінде 2 түрлі логин керек"},
 gameActive:{ru:"Игра идёт",kz:"Ойын жүріп жатыр"},
 timeLeft:{ru:"Осталось",kz:"Қалды"},
 opponentLogin:{ru:"Работа логина",kz:"Логин жұмысы"},
 clickImageHint:{ru:"Кликни по месту ошибки на фото, затем опиши исправление",kz:"Фотодағы қателік орнын басып, түзетуді жазыңыз"},
 categoryLabel:{ru:"Категория ошибки",kz:"Қателік санаты"},
 correctionLabel:{ru:"В чём ошибка и как исправить",kz:"Қателік неде және қалай түзету керек"},
 saveFinding:{ru:"Сохранить находку",kz:"Табылғанын сақтау"},
 findings:{ru:"Мои находки",kz:"Менің табылымдарым"},
 noFindings:{ru:"Пока нет находок",kz:"Әзірге табылым жоқ"},
 remove:{ru:"Убрать",kz:"Алып тастау"},
 finishGame:{ru:"Завершить и сохранить",kz:"Аяқтап, сақтау"},
 noAssignment:{ru:"Для твоего логина нет назначенной работы. Дождись запуска учителем или добавь фото в буфер.",kz:"Сіздің логиніңізге тағайындалған жұмыс жоқ. Мұғалімнің бастауын күтіңіз немесе буферге фото салыңыз."},
 progressTable:{ru:"Прогресс участников",kz:"Қатысушылардың прогрессі"},
 colLogin:{ru:"Логин",kz:"Логин"},
 colOwner:{ru:"Чья работа",kz:"Кімнің жұмысы"},
 colFindings:{ru:"Находок",kz:"Табылымдар"},
 colStatus:{ru:"Статус",kz:"Күйі"},
 statusDone:{ru:"завершил",kz:"аяқтады"},
 statusWorking:{ru:"ищет",kz:"Іздеп жатыр"},
 gameStarted:{ru:"Игра началась",kz:"Ойын басталды"},
 gameEndedToast:{ru:"Игра завершена, результаты в журнале",kz:"Ойын аяқталды, нәтижелер журналда"},
 resultSaved:{ru:"Находка сохранена",kz:"Табылым сақталды"},
 endConfirm:{ru:"Завершить игру досрочно?",kz:"Ойынды мерзімінен бұрын аяқтау ма?"},
 autoEnded:{ru:"Время вышло — игра завершена",kz:"Уақыт бітті — ойын аяқталды"},
 exchangeLevel:{ru:"Взаимная проверка",kz:"Өзара тексеру"},
 min:{ru:" мин",kz:" мин"},
 noProfileLogin:{ru:"Добавь логин в профиле или укажи его в форме загрузки",kz:"Профильде логин қосыңыз немесе жүктеу формасында көрсетіңіз"},
 hiddenNote:{ru:"Идентификация только по логину",kz:"Сәйкестендіру тек логин бойынша"}
,
  joinTitle:{ru:"Участие в игре",kz:"Ойынға қатысу"},
  joinSub:{ru:"Добавь фото своей работы — ты станешь участником. В игре будет виден только твой логин.",kz:"Жұмысыңның фотосын қоссаң, қатысушы боласың. Ойында тек сенің логинің көрінеді."},
  takePhoto:{ru:"📷 Снять фото",kz:"📷 Фото түсіру"},
  fromGallery:{ru:"🖼 Из галереи",kz:"🖼 Галереядан"},
  joinButton:{ru:"Добавить фото и участвовать",kz:"Фото қосып, қатысу"},
  joinedWorks:{ru:"Твои работы в буфере",kz:"Буфердегі жұмыстарыңыз"},
  joinedList:{ru:"Уже участвуют",kz:"Казір қатысып жатыр"},
  readyToStart:{ru:"Достаточно логинов — можно начинать",kz:"Логин жеткілікті — бастауға болады"},
  waitingForOthers:{ru:"Нужно минимум 2 разных логина",kz:"Кемінде 2 түрлі логин керек"}
};


function defaults(){return {works:[],game:null,history:[],teacherMode:false};}
function load(){
  try{var raw=localStorage.getItem(KEY);return Object.assign(defaults(),raw?JSON.parse(raw):{});}
  catch(e){return defaults();}
}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){if(B)B.toast(tr("storageFull"));}}
function st(){return B?B.getState():{};}
function lang(){return st().lang||"ru";}
function tr(k){var r=I[k]||{};return r[lang()]||r.ru||k;}
function esc(s){return B?B.esc(s):String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function toast(m){if(B)B.toast(m);}
function login(){var p=st().profile;return (p&&p.login)||draft.login||"";}
function findWork(id){return (S.works||[]).filter(function(w){return w.id===id;})[0];}
function fmtTime(ms){var s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
function download(text,name,type){
  var blob=new Blob([text],{type:type||"application/json"});
  var url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=name;document.body.appendChild(a);a.click();
  setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(url);},300);
}
function injectStyle(){
  var css=""+
  ".soc-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}"+
  ".soc-tabs button{border:1px solid var(--line);background:var(--card);color:var(--txt);border-radius:999px;padding:8px 14px;font-weight:700}"+
  ".soc-tabs button.on{background:var(--violet);color:#171033;border-color:var(--violet)}"+
  ".soc-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}"+
  "@media(max-width:760px){.soc-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}"+
  ".soc-stat{background:#101a34;border:1px solid var(--line);border-radius:12px;padding:12px}"+
  ".soc-stat span{display:block;color:var(--muted);font-size:12px}.soc-stat strong{font-size:22px;color:var(--accent)}"+
  ".soc-chart{background:#101a34;border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:12px;overflow:auto}"+
  ".soc-chart h4{margin:0 0 8px}.soc-chart svg{width:100%;max-width:640px;height:auto;display:block}"+
  ".soc-form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px}"+
  "@media(max-width:760px){.soc-form{grid-template-columns:1fr}}"+
  ".soc-form label{margin-top:10px}.soc-form input[type=file]{padding:8px}"+
  ".soc-notice{border:1px solid var(--line);background:#101a34;border-radius:10px;padding:10px;margin:12px 0;font-size:12px;color:var(--muted)}"+
  ".soc-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin-top:12px}"+
  ".soc-work{border:1px solid var(--line);border-radius:12px;background:#101a34;padding:8px;position:relative}"+
  ".soc-work img{width:100%;height:110px;object-fit:cover;border-radius:8px;display:block}"+
  ".soc-work p{margin:8px 0 4px;font-size:12px;overflow-wrap:anywhere}.soc-work small{color:var(--muted)}"+
  ".soc-work button{margin-top:6px}"+
  ".soc-game{display:grid;grid-template-columns:minmax(280px,1.2fr) minmax(240px,.8fr);gap:14px}"+
  "@media(max-width:860px){.soc-game{grid-template-columns:1fr}}"+
  ".soc-photo{position:relative;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#0b1020;cursor:crosshair}"+
  ".soc-photo img{width:100%;display:block;user-select:none;-webkit-user-drag:none}"+
  ".soc-pin{position:absolute;width:26px;height:26px;border-radius:50%;background:var(--red);color:#1a0b10;border:2px solid #fff;font-weight:900;transform:translate(-50%,-50%);pointer-events:none;font-size:12px}"+
  ".soc-pin.pending{background:var(--accent);animation:pulse 1s infinite}"+
  "@keyframes pulse{50%{transform:translate(-50%,-50%) scale(1.25)}}"+
  ".soc-timer{font-size:28px;font-weight:900;color:var(--accent)}"+
  "table.soc-table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}"+
  "table.soc-table th,table.soc-table td{border-bottom:1px solid var(--line);padding:8px;text-align:left}"+
  ".soc-find{border-bottom:1px solid var(--line);padding:8px 0;font-size:13px}.soc-find p{margin:4px 0 0;color:var(--muted)}";
  var el=document.createElement("style");el.textContent=css;document.head.appendChild(el);
}
function capture(){
  var q=function(id){return document.getElementById(id);};
  if(q("socLogin"))draft.login=q("socLogin").value;
  if(q("socGameLogin"))draft.login=q("socGameLogin").value;
  if(q("socTitle"))draft.title=q("socTitle").value;
  if(q("socGameTitle"))draft.title=q("socGameTitle").value;
  if(q("socCorrection"))draft.correction=q("socCorrection").value;
  if(q("socCategory"))draft.category=q("socCategory").value;
  if(q("socDuration"))draft.duration=q("socDuration").value;
}
function render(){
  capture();
  if(timer){clearInterval(timer);timer=null;}
  var teacher=isTeacherB();
  teacherMode=teacher&&!!S.teacherMode;
  if(!teacher){teacherMode=false;S.teacherMode=false;}
  renderRating(teacher);
  var btn=document.getElementById("tabSocialBtn");if(btn)btn.textContent=tr("tabSocial");
  var root=document.getElementById("socialRoot");if(!root)return;
  root.innerHTML=""+
    "<div class='panel'><h2>"+esc(tr("progressTitle"))+"</h2><p class='sub'>"+esc(tr("progressSub"))+"</p>"+
    "<div class='soc-tabs'>"+
      ["progress","buffer","game"].map(function(k){return "<button type='button' data-soc='"+k+"' class='"+(sub===k?"on":"")+"'>"+esc(tr("nav"+k.charAt(0).toUpperCase()+k.slice(1)))+"</button>";}).join("")+
    "</div><div id='socBody'></div></div>";
  Array.prototype.forEach.call(root.querySelectorAll("[data-soc]"),function(b){
    b.onclick=function(){sub=b.getAttribute("data-soc");render();};
  });
  renderSub();
}
function renderRating(teacher){
  var host=document.querySelector("#tabTeacher .panel");if(!host)return;
  var box=document.getElementById("socialRating");
  if(!teacher){if(box&&box.parentNode)box.parentNode.removeChild(box);return;}
  if(!box){
    box=document.createElement("div");box.id="socialRating";
    box.style.marginTop="18px";box.style.borderTop="1px solid var(--line)";box.style.paddingTop="14px";
    host.appendChild(box);
  }
  var map={};
  (B.getState().results||[]).forEach(function(r){
    var k=r.login||r.name||"—";
    if(!map[k])map[k]={login:k,games:0,found:0,score:0};
    map[k].games++;
    var f=(Number(r.explicit)||0)+(Number(r.sign)||0)+(Number(r.logic)||0);
    map[k].found+=f;map[k].score+=f*10+(r.assistant?20:0);
  });
  var rows=Object.keys(map).map(function(k){return map[k];}).sort(function(a,b){return b.score-a.score;});
  var html="<h3>"+esc(tr("ratingTitle"))+"</h3>";
  if(!rows.length){box.innerHTML=html+"<p class='mini'>"+esc(tr("noHistory"))+"</p>";return;}
  html+="<table class='soc-table'><thead><tr><th>"+esc(tr("colRank"))+"</th><th>"+esc(tr("colLogin"))+
    "</th><th>"+esc(tr("colGames"))+"</th><th>"+esc(tr("colFound"))+"</th><th>"+esc(tr("colScore"))+"</th></tr></thead><tbody>"+
    rows.map(function(r,i){return "<tr><td>"+(i+1)+"</td><td>"+esc(r.login)+"</td><td>"+r.games+"</td><td>"+r.found+"</td><td>"+r.score+"</td></tr>";}).join("")+
    "</tbody></table>";
  box.innerHTML=html;
}
function historyForMe(){
  var l=login(),p=st().profile||{};
  return (S.history||[]).filter(function(h){return h.login===l;});
}
function renderProgress(){
  var h=historyForMe();
  var games=h.length, found=0, cat={signs:0,logic:0,mixed:0}, days={};
  h.forEach(function(x){
    found+=x.findings||0;
    ["signs","logic","mixed"].forEach(function(k){cat[k]+=(x.category&&x.category[k])||0;});
    var d=String(x.date||"").slice(0,10);days[d]=(days[d]||0)+1;
  });
  var dates=Object.keys(days).sort();
  var streak=0,cur=new Date();cur.setHours(0,0,0,0);
  for(var i=0;i<400;i++){
    var key=cur.toISOString().slice(0,10);
    if(days[key]){streak++;cur.setDate(cur.getDate()-1);}
    else if(i>0)break;else cur.setDate(cur.getDate()-1);
  }
  var html=""+
    "<div class='soc-stats'>"+
      "<div class='soc-stat'><span>"+esc(tr("totalGames"))+"</span><strong>"+games+"</strong></div>"+
      "<div class='soc-stat'><span>"+esc(tr("foundTotal"))+"</span><strong>"+found+"</strong></div>"+
      "<div class='soc-stat'><span>"+esc(tr("avgFindings"))+"</span><strong>"+(games?(found/games).toFixed(1):"0")+"</strong></div>"+
      "<div class='soc-stat'><span>"+esc(tr("streak"))+"</span><strong>"+streak+"</strong></div>"+
    "</div>";
  if(!games){document.getElementById("socBody").innerHTML=html+"<p class='mini'>"+esc(tr("noHistory"))+"</p>";return;}
  var last=[],d0=new Date();d0.setHours(0,0,0,0);
  for(var j=13;j>=0;j--){var d=new Date(d0);d.setDate(d.getDate()-j);var k=d.toISOString().slice(0,10);last.push({key:k,label:k.slice(5),v:days[k]||0});}
  var max=Math.max.apply(null,last.map(function(x){return x.v;}))||1;
  var bars=last.map(function(x,i){
    var bh=Math.round(x.v/max*64),bx=18+i*39;
    return "<rect x='"+bx+"' y='"+(82-bh)+"' width='24' height='"+bh+"' rx='4' fill='"+(x.v?"#c4b5fd":"#2b3a5e")+"'/>"+
      "<text x='"+(bx+12)+"' y='102' text-anchor='middle' font-size='9' fill='#a7b4d0'>"+esc(x.label)+"</text>"+
      "<text x='"+(bx+12)+"' y='"+(76-bh)+"' text-anchor='middle' font-size='10' fill='#ffd166'>"+x.v+"</text>";
  }).join("");
  html+="<div class='soc-chart'><h4>"+esc(tr("activity"))+"</h4><svg viewBox='0 0 580 112'>"+bars+"</svg></div>";
  var cmax=Math.max(cat.signs,cat.logic,cat.mixed,1);
  html+="<div class='soc-chart'><h4>"+esc(tr("byCategory"))+"</h4>"+
    ["signs","logic","mixed"].map(function(k){
      var w=Math.round(cat[k]/cmax*100);
      return "<div style='margin:8px 0'><div style='font-size:12px;color:var(--muted)'>"+esc(tr(k))+" — "+cat[k]+"</div>"+
        "<div style='height:10px;background:#2b3a5e;border-radius:6px;overflow:hidden'><div style='height:100%;width:"+w+"%;background:"+(k==="signs"?"#60a5fa":k==="logic"?"#4ade80":"#ffd166")+"'></div></div></div>";
    }).join("")+"</div>";
  document.getElementById("socBody").innerHTML=html;
}
function workCard(w,canDelete){
  return "<div class='soc-work'><img src='"+esc(w.data)+"' alt=''>"+
    "<p><b>"+esc(w.title||"—")+"</b></p><small>"+esc(tr("opponentLogin"))+": "+esc(w.login)+" · "+esc(String(w.createdAt||"").slice(0,10))+"</small>"+
    (canDelete?"<br><button type='button' class='btn small ghost' data-del='"+esc(w.id)+"'>"+esc(tr("delete"))+"</button>":"")+"</div>";
}
function renderBuffer(){
  var l=login(),mine=(S.works||[]).filter(function(w){return w.login===l;});
  var others=(S.works||[]).length-mine.length;
  var html=""+
    "<div class='soc-notice'>🔒 "+esc(tr("privacyNote"))+"</div>"+
    "<div class='soc-form'>"+
      "<div><label for='socLogin'>"+esc(tr("uploadLogin"))+"</label><input id='socLogin' value='"+esc(l)+"' autocomplete='off'></div>"+
      "<div><label for='socTitle'>"+esc(tr("uploadTitle"))+"</label><input id='socTitle' value='"+esc(draft.title)+"' autocomplete='off'></div>"+
      "<div><label for='socPhoto'>"+esc(tr("uploadPhoto"))+"</label><input id='socPhoto' type='file' accept='image/*'></div>"+
    "</div>"+
    "<div class='tools'><button type='button' class='btn primary' id='socAdd'>"+esc(tr("addWork"))+"</button>"+
      "<button type='button' class='btn' id='socExport'>"+esc(tr("downloadBuffer"))+"</button>"+
      "<label class='btn ghost' style='display:inline-block'>"+esc(tr("uploadBuffer"))+"<input id='socImport' type='file' accept='application/json,.json' class='hidden'></label></div>"+
    "<h3 style='margin-top:18px'>"+esc(tr("myWorks"))+" ("+mine.length+")</h3>"+
    "<p class='mini'>"+esc(tr("otherWorks"))+": "+others+"</p>";
  html+=(S.works||[]).length?"<div class='soc-list'>"+S.works.map(function(w){return workCard(w,w.login===l);}).join("")+"</div>":"<p class='mini'>"+esc(tr("noWorks"))+"</p>";
  document.getElementById("socBody").innerHTML=html;
  document.getElementById("socAdd").onclick=addWork;
  document.getElementById("socExport").onclick=exportBuffer;
  document.getElementById("socImport").onchange=importBuffer;
  Array.prototype.forEach.call(document.querySelectorAll("[data-del]"),function(b){
    b.onclick=function(){S.works=S.works.filter(function(w){return w.id!==b.getAttribute("data-del");});persist();render();toast(tr("workDeleted"));};
  });
}
function uniqueLogins(){
  var seen={},out=[];
  (S.works||[]).forEach(function(w){if(!seen[w.login]){seen[w.login]=true;out.push(w.login);}});
  return out;
}
function addWorkFrom(prefix){
  capture();
  var base=prefix||"soc";
  var li=document.getElementById(base==="soc"?"socLogin":"socGameLogin");
  var ti=document.getElementById(base==="soc"?"socTitle":"socGameTitle");
  var pi=document.getElementById(base==="soc"?"socPhoto":"socGamePhoto");
  var gi=document.getElementById(base==="soc"?"socPhoto":"socGameGallery");
  var l=li?li.value.trim():"",title=ti?ti.value.trim():"";
  var file=(pi&&pi.files&&pi.files[0])||(gi&&gi.files&&gi.files[0])||null;
  if(!l){toast(tr("loginRequired"));return;}
  if(!title){toast(tr("titleRequired"));return;}
  if(!file){toast(tr("photoRequired"));return;}
  draft.login=l;draft.title=title;
  readImage(file,function(err,img){
    if(err){toast(err);return;}
    if(img.data.length>900000){toast(tr("tooBig"));return;}
    S.works.push({id:"w"+Date.now()+Math.random().toString(36).slice(2,7),login:l,title:title,data:img.data,w:img.w,h:img.h,createdAt:new Date().toISOString()});
    persist();render();toast(tr("workAdded"));
  });
}
function addWork(){addWorkFrom("soc");}
function readImage(file,cb){
  var fr=new FileReader();
  fr.onerror=function(){cb(tr("badImage"));};
  fr.onload=function(){
    var im=new Image();
    im.onerror=function(){cb(tr("badImage"));};
    im.onload=function(){
      var max=1100,scale=Math.min(1,max/Math.max(im.width||1,im.height||1));
      var c=document.createElement("canvas");
      c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));
      c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      cb(null,{data:c.toDataURL("image/jpeg",0.72),w:c.width,h:c.height});
    };
    im.src=fr.result;
  };
  fr.readAsDataURL(file);
}
function exportBuffer(){
  var safe={works:S.works.map(function(w){return {id:w.id,login:w.login,title:w.title,data:w.data,w:w.w,h:w.h,createdAt:w.createdAt};})};
  download(JSON.stringify(safe),"qatetap-buffer-"+new Date().toISOString().slice(0,10)+".json","application/json");
}
function importBuffer(e){
  var f=e.target.files[0];if(!f)return;
  var fr=new FileReader();
  fr.onload=function(){
    try{
      var obj=JSON.parse(fr.result);
      if(!obj||!Array.isArray(obj.works))throw new Error("bad");
      var ids={};S.works.forEach(function(w){ids[w.id]=true;});
      obj.works.forEach(function(w){if(w&&w.id&&w.login&&w.data&&!ids[w.id])S.works.push(w);});
      persist();render();toast(tr("imported"));
    }catch(x){toast(tr("invalidBuffer"));}
  };
  fr.readAsText(f);
}
function derange(logins){
  if(logins.length<2)return null;
  for(var k=0;k<300;k++){
    var a=logins.slice();
    for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),tmp=a[i];a[i]=a[j];a[j]=tmp;}
    if(a.every(function(x,i){return x!==logins[i];}))return a;
  }
  return null;
}
function startGame(){
  if(!isTeacherB())return;
  var latest={};
  (S.works||[]).forEach(function(w){if(!latest[w.login]||w.createdAt>latest[w.login].createdAt)latest[w.login]=w;});
  var logins=Object.keys(latest),map=derange(logins);
  if(!map){toast(tr("needTwo"));return;}
  var assignments={};
  logins.forEach(function(l,i){assignments[l]=latest[map[i]].id;});
  var dur=Number(document.getElementById("socDuration").value)||10,now=Date.now();
  S.game={id:"g"+now,duration:dur,startedAt:now,endsAt:now+dur*60000,assignments:assignments,findings:{},finished:{},status:"active",endedAt:null};
  pendingPin=null;persist();render();toast(tr("gameStarted"));
}
function endGame(auto){
  if(!isTeacherB())return;
  var g=S.game;
  if(!g||g.status!=="active")return;
  g.status="ended";g.endedAt=new Date().toISOString();
  Object.keys(g.assignments).forEach(function(l){
    var wid=g.assignments[l],work=findWork(wid);
    var fs=(g.findings[wid]||[]).filter(function(f){return f.byLogin===l;});
    var c={signs:0,logic:0,mixed:0};
    fs.forEach(function(f){if(c[f.category]!=null)c[f.category]++;});
    if(B)B.addResult({id:Date.now()+Math.random(),name:l,login:l,level:tr("exchangeLevel")+" "+g.duration+tr("min"),
      explicit:c.mixed,sign:c.signs,logic:c.logic,missed:0,assistant:true,
      school:"",grade:"",teacher:"",exchange:true,workOwner:work?work.login:"",date:new Date().toISOString()});
    S.history.push({id:"h"+Date.now()+Math.random(),date:new Date().toISOString(),login:l,duration:g.duration,findings:fs.length,category:c,
      seconds:Math.round((Date.now()-g.startedAt)/1000)});
  });
  persist();render();toast(auto?tr("autoEnded"):tr("gameEndedToast"));
}
function bindTeacherToggle(){
  var el=document.getElementById("socTeacher");
  if(el)el.onchange=function(){teacherMode=el.checked;S.teacherMode=teacherMode;persist();render();};
}
function renderGame(){
  var g=S.game,l=login(),html="";
  html+="<div class='panel'><div style='display:flex;gap:12px;align-items:center;flex-wrap:wrap'>"+
    (isTeacherB()
      ? "<label style='margin:0;display:flex;gap:8px;align-items:center'><input type='checkbox' id='socTeacher' "+(teacherMode?"checked":"")+">"+esc(tr("teacherToggle"))+"</label>"
      : "<span class='mini'>🔒 "+esc(tr("onlyTeacherNote"))+"</span>")+
    "<span class='mini'>"+esc(tr("participants"))+": "+((g&&g.assignments)?Object.keys(g.assignments).length:uniqueLogins().length)+"</span>"+
    "<div style='flex:1'></div>"+
    (g&&g.status==="active"?"<strong class='soc-timer' id='socTimer'>"+esc(tr("timeLeft"))+" "+fmtTime(g.endsAt-Date.now())+"</strong>":"")+
    "</div><p class='sub'>"+esc(tr("gameSub"))+"</p>";
  if(teacherMode){
    html+="<div class='tools' style='margin-bottom:12px'>"+
      "<label for='socDuration' style='margin:0'>"+esc(tr("durationLabel"))+"</label>"+
      "<select id='socDuration' style='max-width:130px'>"+[5,10,15,20,30].map(function(d){return "<option value='"+d+"' "+((d===Number(draft.duration))?"selected":"")+">"+d+tr("min")+"</option>";}).join("")+"</select>"+
      "<button type='button' class='btn primary' id='socStart' "+((g&&g.status==="active")?"disabled":"")+">"+esc(tr("startGame"))+"</button>"+
      (g&&g.status==="active"?"<button type='button' class='btn ghost' id='socEnd'>"+esc(tr("endGame"))+"</button>":"")+
      "</div>";
  }
  html+="<p class='mini'>🔒 "+esc(tr("hiddenNote"))+" · "+esc(tr("noProfileLogin"))+"</p></div>";
  if(!g||g.status!=="active"){
    var logins=uniqueLogins();
    var mine=(S.works||[]).filter(function(w){return w.login===l;});
    html+="<div class='soc-game'><div class='panel'>"+
      "<h3>"+esc(tr("joinTitle"))+"</h3><p class='mini'>"+esc(tr("joinSub"))+"</p>"+
      "<div class='soc-form'>"+
        "<div><label for='socGameLogin'>"+esc(tr("uploadLogin"))+"</label><input id='socGameLogin' value='"+esc(l)+"' autocomplete='off'></div>"+
        "<div><label for='socGameTitle'>"+esc(tr("uploadTitle"))+"</label><input id='socGameTitle' value='"+esc(draft.title)+"' autocomplete='off'></div>"+
        "<div><label>"+esc(tr("uploadPhoto"))+"</label><div class='tools'>"+
          "<label class='btn primary' style='display:inline-block'>"+esc(tr("takePhoto"))+"<input id='socGamePhoto' type='file' accept='image/*' capture='environment' class='hidden'></label>"+
          "<label class='btn ghost' style='display:inline-block'>"+esc(tr("fromGallery"))+"<input id='socGameGallery' type='file' accept='image/*' class='hidden'></label>"+
        "</div></div>"+
      "</div>"+
      "<div class='tools' style='margin-top:12px'><button type='button' class='btn primary' id='socGameAdd'>"+esc(tr("joinButton"))+"</button></div>"+
      "<p class='mini'>"+esc(tr("joinedWorks"))+": "+mine.length+"</p>"+
      "</div><div class='panel'>"+
        "<h3>"+esc(tr("joinedList"))+" ("+logins.length+")</h3>"+
        (logins.length?"<div class='chips'>"+logins.map(function(x){return "<span class='chip'>"+esc(x)+"</span>";}).join("")+"</div>":"<p class='mini'>"+esc(tr("noWorks"))+"</p>")+
        "<p class='mini'>"+esc(logins.length>=2?tr("readyToStart"):tr("waitingForOthers"))+"</p>"+
      "</div></div>";
    document.getElementById("socBody").innerHTML=html;
    bindTeacherToggle();
    if(teacherMode)document.getElementById("socStart").onclick=startGame;
    document.getElementById("socGameAdd").onclick=function(){addWorkFrom("socGame");};
    return;
  }
  var wid=g.assignments[l],work=wid?findWork(wid):null;
  var findings=wid?(g.findings[wid]||[]):[];
  html+="<div class='soc-game'><div class='panel'>";
  if(work&&work.login!==l){
    html+="<h3>"+esc(tr("opponentLogin"))+": <b>"+esc(work.login)+"</b></h3>"+
      "<p class='mini'>"+esc(tr("clickImageHint"))+"</p>"+
      "<div class='soc-photo' id='socPhotoBox'><img src='"+esc(work.data)+"' alt=''>"+
        findings.map(function(f,i){return "<span class='soc-pin' style='left:"+f.x+"%;top:"+f.y+"%'>"+(i+1)+"</span>";}).join("")+
        (pendingPin?"<span class='soc-pin pending' style='left:"+pendingPin.x+"%;top:"+pendingPin.y+"%'>＋</span>":"")+
      "</div>";
  }else{
    html+="<p class='mini'>"+esc(tr("noAssignment"))+"</p>";
  }
  html+="</div><div class='panel'>";
  if(work&&work.login!==l){
    html+="<label for='socCategory'>"+esc(tr("categoryLabel"))+"</label>"+
      "<select id='socCategory'>"+["signs","logic","mixed"].map(function(k){return "<option value='"+k+"' "+((draft.category===k)?"selected":"")+">"+esc(tr(k))+"</option>";}).join("")+"</select>"+
      "<label for='socCorrection'>"+esc(tr("correctionLabel"))+"</label>"+
      "<textarea id='socCorrection' rows='4'>"+esc(draft.correction)+"</textarea>"+
      "<div class='tools'><button type='button' class='btn primary' id='socSaveFinding' "+((pendingPin)?"":"disabled")+">"+esc(tr("saveFinding"))+"</button>"+
      "<button type='button' class='btn violet' id='socFinish'>"+esc(tr("finishGame"))+"</button></div>"+
      "<h3 style='margin-top:14px'>"+esc(tr("findings"))+" ("+findings.length+")</h3>";
    html+=findings.length?findings.map(function(f,i){
      return "<div class='soc-find'><b>"+(i+1)+". "+esc(tr(f.category||"mixed"))+"</b><p>"+esc(f.correction)+"</p>"+
        "<button type='button' class='btn small ghost' data-unfind='"+esc(f.id)+"'>"+esc(tr("remove"))+"</button></div>";
    }).join(""):"<p class='mini'>"+esc(tr("noFindings"))+"</p>";
  }
  if(teacherMode){
    html+="<h3 style='margin-top:16px'>"+esc(tr("progressTable"))+"</h3><table class='soc-table'><thead><tr><th>"+esc(tr("colLogin"))+"</th><th>"+esc(tr("colOwner"))+"</th><th>"+esc(tr("colFindings"))+"</th><th>"+esc(tr("colStatus"))+"</th></tr></thead><tbody>"+
      Object.keys(g.assignments).map(function(who){
        var owner=findWork(g.assignments[who]);
        var cnt=(g.findings[g.assignments[who]]||[]).filter(function(f){return f.byLogin===who;}).length;
        return "<tr><td>"+esc(who)+"</td><td>"+esc(owner?owner.login:"—")+"</td><td>"+cnt+"</td><td>"+esc(g.finished[who]?tr("statusDone"):tr("statusWorking"))+"</td></tr>";
      }).join("")+"</tbody></table>";
  }
  html+="</div></div>";
  document.getElementById("socBody").innerHTML=html;
  bindTeacherToggle();
  if(teacherMode)document.getElementById("socStart").onclick=startGame;
  if(teacherMode)document.getElementById("socEnd").onclick=function(){if(window.confirm(tr("endConfirm")))endGame(false);};
  var box=document.getElementById("socPhotoBox");
  if(box)box.onclick=function(e){
    var r=box.getBoundingClientRect();
    pendingPin={x:Math.round((e.clientX-r.left)/r.width*1000)/10,y:Math.round((e.clientY-r.top)/r.height*1000)/10};
    capture();render();
  };
  if(document.getElementById("socSaveFinding"))document.getElementById("socSaveFinding").onclick=function(){
    capture();
    var corr=document.getElementById("socCorrection").value.trim();
    if(!pendingPin||!corr)return;
    if(!g.findings[wid])g.findings[wid]=[];
    g.findings[wid].push({id:"f"+Date.now()+Math.random().toString(36).slice(2,6),x:pendingPin.x,y:pendingPin.y,
      category:draft.category,correction:corr,byLogin:l,createdAt:new Date().toISOString()});
    pendingPin=null;draft.correction="";persist();render();toast(tr("resultSaved"));
  };
  if(document.getElementById("socFinish"))document.getElementById("socFinish").onclick=function(){
    g.finished[l]=true;persist();render();
  };
  Array.prototype.forEach.call(document.querySelectorAll("[data-unfind]"),function(b){
    b.onclick=function(){
      g.findings[wid]=(g.findings[wid]||[]).filter(function(f){return f.id!==b.getAttribute("data-unfind");});
      persist();render();
    };
  });
  timer=setInterval(function(){
    var el=document.getElementById("socTimer");
    if(!el||!S.game||S.game.status!=="active"){if(timer){clearInterval(timer);timer=null;}return;}
    el.textContent=tr("timeLeft")+" "+fmtTime(S.game.endsAt-Date.now());
    if(S.game.endsAt<=Date.now())endGame(true);
  },1000);
}
function renderSub(){
  capture();
  if(sub==="progress")renderProgress();
  else if(sub==="buffer")renderBuffer();
  else renderGame();
}
injectStyle();
if(B){
  render();
  window.addEventListener("qatetap:render",function(){render();});
}
})();
