/* ҚатеТап — manual level editor for teachers. Offline, no Gemini needed. */
(function(){
"use strict";
var B=window.QateTapBridge;
if(!B)return;
var D={
  subjectRu:"Математика · 7–9 классы",subjectKz:"Математика · 7–9 сынып",
  titleRu:"",titleKz:"",statementRu:"",statementKz:"",focus:"signs",difficulty:"5",
  steps:[
    {textRu:"",textKz:"",error:false,category:"sign",fixRu:"",fixKz:"",explainRu:"",explainKz:"",solutionRu:"",solutionKz:"",examplesRu:"",examplesKz:""},
    {textRu:"",textKz:"",error:true,category:"sign",fixRu:"",fixKz:"",explainRu:"",explainKz:"",solutionRu:"",solutionKz:"",examplesRu:"",examplesKz:""},
    {textRu:"",textKz:"",error:true,category:"logic",fixRu:"",fixKz:"",explainRu:"",explainKz:"",solutionRu:"",solutionKz:"",examplesRu:"",examplesKz:""},
    {textRu:"",textKz:"",error:false,category:"sign",fixRu:"",fixKz:"",explainRu:"",explainKz:"",solutionRu:"",solutionKz:"",examplesRu:"",examplesKz:""}
  ]
};
var I={
 toggle:{ru:"✍️ Создать уровень вручную (без ИИ)",kz:"✍️ Деңгейді қолмен жасау (ИИ-сыз)"},
 sub:{ru:"Учитель сам задаёт условие, шаги, ошибки и полный разбор. Уровень публикуется офлайн и появляется у учеников в списке.",kz:"Мұғалім шартты, қадамдарды, қателіктерді және толық талдауды өзі жазады. Деңгей офлайн жарияланып, оқушылар тізімінде пайда болады."},
 subject:{ru:"Предмет",kz:"Пән"},title:{ru:"Название уровня",kz:"Деңгей атауы"},statement:{ru:"Условие / ситуация",kz:"Шарт / жағдаят"},
 focus:{ru:"Акцент ловушек",kz:"Тұзақтар акценті"},difficulty:{ru:"Сложность 1–10",kz:"Күрделілік 1–10"},step:{ru:"Шаг",kz:"Қадам"},text:{ru:"Текст шага",kz:"Қадам мәтіні"},
 isError:{ru:"Ошибка в этом шаге",kz:"Бұл қадамда қателік бар"},category:{ru:"Категория",kz:"Санат"},
 fix:{ru:"Правильный вариант",kz:"Дұрыс нұсқа"},explain:{ru:"Разбор ошибки",kz:"Қателікті талдау"},
 solution:{ru:"Шешение по шагам (по строке на шаг)",kz:"Қадамдық шешім (әр жол — бір қадам)"},
 examples:{ru:"3 примера: вопрос | ответ | подсказка",kz:"3 мысал: сұрақ | жауап | кеңес"},
 addStep:{ru:"Добавить шаг",kz:"Қадам қосу"},removeStep:{ru:"Удалить",kz:"Жою"},save:{ru:"Сохранить и опубликовать уровень",kz:"Деңгейді сақтап, жариялау"},
 saved:{ru:"Уровень опубликован — виден в списке ученика",kz:"Деңгей жарияланды — оқушы тізімінде көрінеді"},
 needTitle:{ru:"Введите название уровня",kz:"Деңгей атауын енгізіңіз"},
 needStatement:{ru:"Введите условие",kz:"Шартты енгізіңіз"},
 needErrors:{ru:"Нужны минимум 2 шага с ошибками",kz:"Қателігі бар кемінде 2 қадам керек"},
 needFix:{ru:"Заполните исправление для каждой ошибки",kz:"Әр қателік үшін түзетуді толтырыңыз"},
 needSolution:{ru:"Добавьте решение по шагам для каждой ошибки",kz:"Әр қателік үшін қадамдық шешім қосыңыз"},
 needExamples:{ru:"Добавьте 3 примера для каждой ошибки",kz:"Әр қателік үшін 3 мысал қосыңыз"},
 sign:{ru:"Знаки",kz:"Таңбалар"},logic:{ru:"Логика",kz:"Логика"},mixed:{ru:"Смешанные",kz:"Аралас"},
 langRu:{ru:" RU",kz:" RU"},langKz:{ru:" KZ",kz:" KZ"},
 stepShort:{ru:"Шаг",kz:"Қадам"}
};
function lang(){return B.getState().lang||"ru";}
function tr(k){var r=I[k]||{};return r[lang()]||r.ru||k;}
function esc(s){return B.esc(s);}
function toast(m){B.toast(m);}
function val(id){var e=document.getElementById(id);return e?e.value:"";}
function checked(id){var e=document.getElementById(id);return !!(e&&e.checked);}
function injectStyle(){
  var css=""+
  ".manual-box{margin-top:18px;border-top:1px solid var(--line);padding-top:14px}"+
  ".manual-box summary{cursor:pointer;font-weight:800;color:var(--violet)}"+
  ".manual-box[open] summary{margin-bottom:10px}"+
  ".mgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}"+
  "@media(max-width:760px){.mgrid{grid-template-columns:1fr}}"+
  ".mgrid label{margin-top:10px}"+
  ".mstep{border:1px solid var(--line);border-radius:12px;background:#101a34;padding:12px;margin-top:10px}"+
  ".mstep input,.mstep textarea,.mstep select{width:100%;margin-top:4px}"+
  ".mstep textarea{min-height:62px;resize:vertical}"+
  ".mstep .mhead{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}"+
  ".mstep .mhead label{margin:0;display:flex;gap:8px;align-items:center;text-transform:none;letter-spacing:0}";
  var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
}
function capture(){
  D.subjectRu=val("mSubjectRu")||D.subjectRu;D.subjectKz=val("mSubjectKz")||D.subjectKz;
  D.titleRu=val("mTitleRu");D.titleKz=val("mTitleKz");
  D.statementRu=val("mStatementRu");D.statementKz=val("mStatementKz");
  D.focus=val("mFocus")||D.focus;D.difficulty=val("mDifficulty")||D.difficulty;
  D.steps.forEach(function(s,i){
    var p="mS"+i+"_";
    if(!document.getElementById(p+"textRu"))return;
    s.textRu=val(p+"textRu");s.textKz=val(p+"textKz");
    var cb=document.getElementById(p+"error");if(cb)s.error=cb.checked;
    var c=document.getElementById(p+"category");if(c)s.category=c.value;
    s.fixRu=val(p+"fixRu");s.fixKz=val(p+"fixKz");
    s.explainRu=val(p+"explainRu");s.explainKz=val(p+"explainKz");
    s.solutionRu=val(p+"solutionRu");s.solutionKz=val(p+"solutionKz");
    s.examplesRu=val(p+"examplesRu");s.examplesKz=val(p+"examplesKz");
  });
}
function field(id,label,value,area){
  return "<div><label for='"+id+"'>"+esc(label)+"<span class='mini'>"+esc(tr(id.indexOf("Kz")>=0?"langKz":"langRu"))+"</span></label>"+
    (area?"<textarea id='"+id+"'>"+esc(value)+"</textarea>":"<input id='"+id+"' value='"+esc(value)+"' autocomplete='off'>")+"</div>";
}
function renderSteps(){
  var host=document.getElementById("mSteps");if(!host)return;
  host.innerHTML=D.steps.map(function(s,i){
    var p="mS"+i+"_";
    var h="<div class='mstep'><div class='mhead'><b>"+esc(tr("stepShort"))+" "+(i+1)+"</b>"+
      "<label><input type='checkbox' id='"+p+"error' "+(s.error?"checked":"")+">"+esc(tr("isError"))+"</label>"+
      "<button type='button' class='btn small ghost' data-mrm='"+i+"'>"+esc(tr("removeStep"))+"</button></div>"+
      "<div class='mgrid'>"+field(p+"textRu",tr("text"),s.textRu)+field(p+"textKz",tr("text"),s.textKz)+"</div>";
    if(s.error){
      h+="<div class='mgrid'><div><label for='"+p+"category'>"+esc(tr("category"))+"</label><select id='"+p+"category'>"+
        ["sign","logic","mixed"].map(function(k){return "<option value='"+k+"' "+((s.category===k)?"selected":"")+">"+esc(tr(k))+"</option>";}).join("")+"</select></div></div>"+
        "<div class='mgrid'>"+
          field(p+"fixRu",tr("fix"),s.fixRu)+field(p+"fixKz",tr("fix"),s.fixKz)+
          field(p+"explainRu",tr("explain"),s.explainRu,true)+field(p+"explainKz",tr("explain"),s.explainKz,true)+
          field(p+"solutionRu",tr("solution"),s.solutionRu,true)+field(p+"solutionKz",tr("solution"),s.solutionKz,true)+
          field(p+"examplesRu",tr("examples"),s.examplesRu,true)+field(p+"examplesKz",tr("examples"),s.examplesKz,true)+
        "</div>";
    }
    return h+"</div>";
  }).join("");
  Array.prototype.forEach.call(host.querySelectorAll("[data-mrm]"),function(b){
    b.onclick=function(){capture();D.steps.splice(Number(b.getAttribute("data-mrm")),1);renderSteps();};
  });
  D.steps.forEach(function(s,i){
    var cb=document.getElementById("mS"+i+"_error");
    if(cb)cb.onchange=function(){capture();renderSteps();};
  });
}
function render(){
  capture();
  var host=document.querySelector("#tabTeacher .panel");if(!host)return;
  var box=document.getElementById("manualBox");
  if(!B.isTeacher()){
    if(box)box.parentNode.removeChild(box);
    return;
  }
  if(!box){box=document.createElement("details");box.id="manualBox";box.className="manual-box";host.appendChild(box);}
  var wasOpen=box.open;
  box.innerHTML="<summary>"+esc(tr("toggle"))+"</summary>"+
    "<p class='mini'>"+esc(tr("sub"))+"</p>"+
    "<div class='mgrid'>"+
      field("mSubjectRu",tr("subject"),D.subjectRu)+field("mSubjectKz",tr("subject"),D.subjectKz)+
      field("mTitleRu",tr("title"),D.titleRu)+field("mTitleKz",tr("title"),D.titleKz)+
      "<div><label for='mFocus'>"+esc(tr("focus"))+"</label><select id='mFocus'>"+
        ["sign","logic","mixed"].map(function(k){return "<option value='"+k+"' "+((D.focus===k)?"selected":"")+">"+esc(tr(k))+"</option>";}).join("")+"</select></div>"+
      "<div><label for='mDifficulty'>"+esc(tr("difficulty"))+"</label><select id='mDifficulty'>"+
        [1,2,3,4,5,6,7,8,9,10].map(function(d){return "<option value='"+d+"' "+((String(D.difficulty)===String(d))?"selected":"")+">"+d+"</option>";}).join("")+"</select></div>"+
    "</div>"+
    field("mStatementRu",tr("statement"),D.statementRu,true)+field("mStatementKz",tr("statement"),D.statementKz,true)+
    "<div id='mSteps'></div>"+
    "<div class='tools'><button type='button' class='btn' id='mAdd'>"+esc(tr("addStep"))+"</button>"+
    "<button type='button' class='btn primary' id='mSave'>"+esc(tr("save"))+"</button></div>"+
    "<p class='mini' id='manualStatus'></p>";
  box.open=wasOpen||true;
  renderSteps();
  document.getElementById("mAdd").onclick=function(){
    capture();D.steps.push({textRu:"",textKz:"",error:false,category:"sign",fixRu:"",fixKz:"",explainRu:"",explainKz:"",solutionRu:"",solutionKz:"",examplesRu:"",examplesKz:""});renderSteps();
  };
  document.getElementById("mSave").onclick=saveLevel;
}
function bi(ru,kz){return {ru:ru||"",kz:kz||ru||""};}
function splitLines(ru,kz){
  var a=String(ru||"").split(/\r?\n/).map(function(x){return x.trim();}).filter(Boolean);
  var b=String(kz||"").split(/\r?\n/).map(function(x){return x.trim();}).filter(Boolean);
  while(b.length<a.length)b.push(a[b.length]);
  while(a.length<b.length)a.push(b[a.length]);
  return a.map(function(x,i){return bi(x,b[i]);});
}
function parseExamples(text){
  return String(text||"").split(/\r?\n/).map(function(line){
    var p=line.split("|").map(function(x){return x.trim();});
    return p.length>=2?{q:p[0],a:p[1],hint:p[2]||""}:null;
  }).filter(Boolean);
}
function buildExamples(ru,kz){
  var a=parseExamples(ru),b=parseExamples(kz);
  var out=[];
  for(var i=0;i<3;i++){
    var r=a[i]||{q:"—",a:"—",hint:""},k=b[i]||r;
    out.push({q:bi(r.q,k.q),a:bi(r.a,k.a),hint:bi(r.hint,k.hint)});
  }
  return out;
}
function saveLevel(){
  capture();
  if(!D.titleRu.trim()){toast(tr("needTitle"));return;}
  if(!D.statementRu.trim()){toast(tr("needStatement"));return;}
  var errs=D.steps.filter(function(s){return s.error;});
  if(errs.length<2){toast(tr("needErrors"));return;}
  for(var i=0;i<errs.length;i++){
    var e=errs[i];
    if(!e.fixRu.trim()||!e.explainRu.trim()){toast(tr("needFix"));return;}
    if(splitLines(e.solutionRu,e.solutionKz).length<2){toast(tr("needSolution"));return;}
    if(parseExamples(e.examplesRu).length<3){toast(tr("needExamples"));return;}
  }
  var level={
    id:"lvl-manual-"+Date.now(),source:"manual",focus:D.focus,difficulty:Math.max(1,Math.min(10,Number(D.difficulty)||5)),
    subject:bi(D.subjectRu,D.subjectKz),title:bi(D.titleRu,D.titleKz),
    statement:bi(D.statementRu,D.statementKz),
    steps:D.steps.map(function(s,i){
      var error=null;
      if(s.error)error={category:s.category,fix:bi(s.fixRu,s.fixKz),explain:bi(s.explainRu,s.explainKz),
        solution:splitLines(s.solutionRu,s.solutionKz),examples:buildExamples(s.examplesRu,s.examplesKz)};
      return {id:"ms"+(i+1),text:bi(s.textRu,s.textKz),error:error};
    })
  };
  B.setPreview(level);B.publish();B.render();
  var status=document.getElementById("manualStatus");
  if(status)status.textContent="✓ "+tr("saved")+" — "+level.title.ru;
}
injectStyle();
render();
window.addEventListener("qatetap:render",render);
})();
