/* ҚатеТап — student self-service level generation (online only). */
(function(){
"use strict";
var B=window.QateTapBridge;
if(!B)return;
var D={text:"",focus:"mixed",difficulty:"5"};
var I={
  toggle:{ru:"✨ Создать себе уровень",kz:"✨ Өзіңе деңгей жасау"},
  sub:{ru:"Тема → ИИ или шаблон → сразу играем.",kz:"Тақырып → ИИ немысе үлгі → бірден ойнаймыз."},
  text:{ru:"О чём задача",kz:"Тапсырма не туралы"},
  placeholder:{ru:"Например: минус перед скобками и 20% от 50",kz:"Мысалы: жақша алдындағы минус және 50-дің 20%-ы"},
  focus:{ru:"Акцент",kz:"Акцент"},
  diff:{ru:"Сложность 1–10",kz:"Күрделілік 1–10"},
  signs:{ru:"Знаки",kz:"Таңбалар"},logic:{ru:"Логика",kz:"Логика"},mixed:{ru:"Смешанные",kz:"Аралас"},
  btn:{ru:"Создать и сыграть →",kz:"Жасап, ойнау →"},
  examples:{ru:"Быстрые темы:",kz:"Жылдам тақырыптар:"},
  ex1:{ru:"скобки и минус",kz:"жақша және минус"},
  ex2:{ru:"проценты и скидка",kz:"пайыз және жеңілдік"},
  ex3:{ru:"тариф и таблица",kz:"тариф және кесте"},
  generating:{ru:"Создаю уровень…",kz:"Деңгей жасалып жатыр…"},
  needText:{ru:"Введите тему задания",kz:"Тапсырма тақырыбын енгізіңіз"},
  offline:{ru:"Генерация онлайн. Включите «Онлайн (ИИ)» в шапке.",kz:"Генерация тек онлайн. Шапкада «Онлайн (ИИ)»-ды қосыңыз."},
  noServer:{ru:"Нет связи с сервером. Откройте по IP ПК, не 127.0.0.1.",kz:"Сервермен байланыс жоқ. 127.0.0.1 емес, ПК IP арқылы ашыңыз."},
  error:{ru:"Не удалось создать уровень",kz:"Деңгейді жасау мүмкін болмады"},
  done:{ru:"Уровень готов — играй!",kz:"Деңгей дайын — ойнаңыз!"}
};
function lang(){return B.getState().lang||"ru";}
function tr(k){var r=I[k]||{};return r[lang()]||r.ru||k;}
function esc(s){return B.esc(s);}
function style(){
  var css=""+
  ".grid > .selfgen-panel{grid-column:1/-1}"+
  ".selfgen-panel{margin-top:10px;border:1px solid var(--violet);border-radius:14px;padding:10px;"+
    "background:linear-gradient(120deg,rgba(139,92,246,.14),rgba(59,130,246,.06))}"+
  ".selfgen-panel summary{cursor:pointer;font-weight:800;color:var(--violet);list-style:none;font-size:13px}"+
  ".selfgen-panel summary::-webkit-details-marker{display:none}"+
  ".selfgen-panel summary:before{content:'▸ '}.selfgen-panel[open] summary:before{content:'▾ '}"+
  ".selfgen-panel[open] summary{margin-bottom:8px}"+
  ".selfgen-panel .mini{margin:0 0 8px}"+
  ".selfgen-panel textarea{min-height:62px;resize:vertical}"+
  ".sg-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}"+
  ".sg-two label{margin-top:8px}"+
  ".sg-actions{margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}"+
  ".sg-actions .btn{padding:9px 12px}"+
  ".sg-status{max-width:100%;min-height:16px}"+
  ".sg-chips{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}"+
  ".sg-chip{border:1px solid var(--line);background:#101a34;color:var(--muted);border-radius:999px;padding:3px 8px;font-size:11px;cursor:pointer}"+
  ".sg-chip:hover{border-color:var(--violet);color:#fff}";
  var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
}
function capture(){
  var t=document.getElementById("sgText"),f=document.getElementById("sgFocus"),d=document.getElementById("sgDifficulty");
  if(t)D.text=t.value;if(f)D.focus=f.value;if(d)D.difficulty=d.value;
}
function render(){
  capture();
  var grid=document.querySelector("#tabPlay .grid");if(!grid)return;
  var box=document.getElementById("selfGenBox");
  if(!box){box=document.createElement("details");box.id="selfGenBox";box.className="selfgen-panel";box.open=true;}
  if(box.parentNode!==grid)grid.appendChild(box);
  var open=box.open,status=document.getElementById("sgStatus");
  var msg=status?status.textContent:"";
  box.innerHTML="<summary>"+esc(tr("toggle"))+"</summary>"+
    "<p class='mini'>"+esc(tr("sub"))+"</p>"+
    "<label for='sgText'>"+esc(tr("text"))+"</label>"+
    "<textarea id='sgText' placeholder='"+esc(tr("placeholder"))+"'>"+esc(D.text)+"</textarea>"+
    "<div class='sg-chips'><span class='mini'>"+esc(tr("examples"))+"</span>"+
      ["ex1","ex2","ex3"].map(function(k){return "<button type='button' class='sg-chip' data-sg='"+k+"'>"+esc(tr(k))+"</button>";}).join("")+"</div>"+
    "<div class='sg-two'><div><label for='sgFocus'>"+esc(tr("focus"))+"</label><select id='sgFocus'>"+
      ["mixed","signs","logic"].map(function(k){return "<option value='"+k+"' "+((D.focus===k)?"selected":"")+">"+esc(tr(k))+"</option>";}).join("")+"</select></div>"+
      "<div><label for='sgDifficulty'>"+esc(tr("diff"))+"</label><select id='sgDifficulty'>"+
      [1,2,3,4,5,6,7,8,9,10].map(function(d){return "<option value='"+d+"' "+((String(D.difficulty)===String(d))?"selected":"")+">"+d+"</option>";}).join("")+"</select></div></div>"+
    "<div class='sg-actions'><button type='button' class='btn violet' id='sgBtn'>"+esc(tr("btn"))+"</button>"+
      "<span class='mini sg-status' id='sgStatus'></span></div>";
  box.open=open;
  document.getElementById("sgStatus").textContent=msg;
  document.getElementById("sgBtn").onclick=generate;
  Array.prototype.forEach.call(box.querySelectorAll("[data-sg]"),function(b){
    b.onclick=function(){D.text=tr(b.getAttribute("data-sg"));document.getElementById("sgText").value=D.text;document.getElementById("sgText").focus();};
  });
}
function templateLevel(){
  var topic=D.text.trim()||"математика",diff=Number(D.difficulty)||5,focus=D.focus;
  var base=10*(2+rnd(7)),pct=[10,20,25,30][rnd(4)],disc=Math.round(base*pct/100);
  var extra=1+rnd(4),price=100*(2+rnd(4)),extraCost=extra*price,final=base-disc+extraCost;
  var nerr=diff>=7?3:2,t=topic.length>70?topic.slice(0,70)+"…":topic;
  function err(cat,answers,fix,explain,solution,examples){return {category:cat,answers:answers,fix:fix,explain:explain,solution:solution,examples:examples};}
  var e1=err("explicit",[String(disc),String(base-disc)],
    L("Скидка: "+base+" × "+(pct/100)+" = "+disc,"Жеңілдік: "+base+" × "+(pct/100)+" = "+disc),
    L("Процент — сотая часть. "+pct+"% от "+base+" = "+disc+", а не "+pct+".","Пайыз — жүздік бөлік. "+base+"-дің "+pct+"%-ы "+disc+", "+pct+" емес."),
    [L("Переведи "+pct+"% в дробь: "+(pct/100),""+pct+"%-ды бөлшекке айналдыр: "+(pct/100)),
     L("Умножь: "+base+" × "+(pct/100)+" = "+disc,"Көбейт: "+base+" × "+(pct/100)+" = "+disc),
     L("Вычти: "+base+" − "+disc+" = "+(base-disc),"Алып таста: "+base+" − "+disc+" = "+(base-disc))],
    [{q:L("10% от 200 = ?","200-дің 10%-ы = ?"),a:L("20","20"),hint:L("200 × 0,1","200 × 0,1")},
     {q:L("25% от 400 = ?","400-дің 25%-ы = ?"),a:L("100","100"),hint:L("400 × 0,25","400 × 0,25")},
     {q:L("500 со скидкой 20% — сколько?","500-ден 20% жеңілдікпен қанша?"),a:L("400","400"),hint:L("Скидка 100.","Жеңілдік 100.")}]);
  var e2=err("sign",[String(base-disc),String(final)],
    L("Скидку вычитают один раз: "+base+" − "+disc+" = "+(base-disc),"Жеңілдік бір рет алынады: "+base+" − "+disc+" = "+(base-disc)),
    L("Минус применён дважды к одной скидке. Повторно вычитать нельзя.","Минус бір жеңілдікке екі рет қолданылды. Қайта алуға болмайды."),
    [L("Раздели плату и лишние ГБ.","Төлем мен артық ГБ-ны бөл."),
     L("Скидка уже учтена — не вычитаем ещё раз.","Жеңілдік ескерілген — қайта алмаймыз."),
     L("Лишние ГБ: "+extra+" × "+price+" = "+extraCost,"Артық ГБ: "+extra+" × "+price+" = "+extraCost)],
    [{q:L("−(x − 3) = ?","−(x − 3) = ?"),a:L("−x + 3","−x + 3"),hint:L("Минус меняет оба знака.","Минус екі таңбаны өзгертеді.")},
     {q:L("600 − 200 − 100 = ?","600 − 200 − 100 = ?"),a:L("300","300"),hint:L("Слева направо.","Солдан оңға қарай.")},
     {q:L("−|4| = ?","−|4| = ?"),a:L("−4","−4"),hint:L("Сначала модуль.","Алдымен модуль.")}]);
  var e3=err("logic",[String(extraCost),String(final)],
    L("Сноску нужно учесть, итог = "+final,"Ескертуді ескеру керек, қорытынды = "+final),
    L("Звёздочка * отсылает к условию, а не к рекламе.","Жұлдызша * жарнама емес, шартқа сілтейді."),
    [L("Увидел * — прочитай сноску.","* көрдің бе — ескертуді оқы."),
     L("Выпиши правило про "+extra+" ГБ.","Артық "+extra+" ГБ ережесін жазып ал."),
     L("Их цена: "+extraCost,"Олардың бағасы: "+extraCost),
     L("Итог: "+final,"Қорытынды: "+final)],
    [{q:L("Тариф 1000, скидка 10% не действует в первый месяц. Сколько за первый месяц?","Тариф 1000, 10% жеңілдік бірінші айда жоқ. Бірінші айға қанша?"),a:L("1000","1000"),hint:L("Скидки нет.","Жеңілдік жоқ.")},
     {q:L("В тариф входит 3 ГБ, сверху 100 т за ГБ. Сколько доплатить за 5 ГБ?","Тарифке 3 ГБ кіреді, артығы 100 тг. 5 ГБ үшін қанша қосымша төлеу керек?"),a:L("200","200"),hint:L("5 − 3 = 2 ГБ, 2 · 100 = 200.","5 − 3 = 2 ГБ, 2 · 100 = 200.")},
     {q:L("Скидка только при оплате за 6 месяцев. За 3 месяца скидка есть?","Жеңілдік тек 6 ай төлегенде. 3 айға бар ма?"),a:L("Нет","Жоқ"),hint:L("Читай условие со звёздочкой.","Жұлдызшалы шартты оқы.")}]);
  var cats=focus==="sign"?["sign","explicit","logic"]:focus==="logic"?["logic","explicit","sign"]:["explicit","sign","logic"];
  e1.category=cats[0];e2.category=cats[1];e3.category=cats[2];
  var steps=[
    {id:"s1",text:L("Тариф "+base+" тенге в месяц. Учесть скидку "+pct+"% и "+extra+" ГБ сверх лимита.","Тариф айына "+base+" теңге. "+pct+"% жеңілдік пен "+extra+" ГБ ескеріледі."),error:null},
    {id:"s2",text:L("Скидка "+pct+"%: "+base+" − "+pct+" = "+(base-pct)+" тенге.","Жеңілдік "+pct+"%: "+base+" − "+pct+" = "+(base-pct)+" теңге."),error:e1},
    {id:"s3",text:L("Правильно: "+base+" − "+disc+" = "+(base-disc)+" тенге.","Дұрысы: "+base+" − "+disc+" = "+(base-disc)+" теңге."),error:null},
    {id:"s4",text:L("Вычтем скидку ещё раз: "+(base-disc)+" − "+disc+" = "+(base-2*disc)+" тенге.","Жеңілдікті тағы аламыз: "+(base-disc)+" − "+disc+" = "+(base-2*disc)+" теңге."),error:e2}
  ];
  if(nerr===3)steps.push({id:"s5",text:L("Сноску со звёздочкой можно не читать — это реклама.","Жұлдызшалы ескертуді оқудың қажеті жоқ — жарнама."),error:e3});
  steps.push({id:"s"+(steps.length+1),text:L("Сложим исправленную плату и доплату за трафик.","Түзетілген төлем мен трафик қосымшасын қосамыз."),error:null});
  return {id:"lvl-self-"+Date.now(),source:"template",self:true,focus:focus,difficulty:diff,
    subject:L("Математика · PISA · "+diff,"Математика · PISA · "+diff),
    title:L("Уровень по теме: "+t,"Тақырып бойынша деңгей: "+t),
    statement:L("Тема: "+topic+". Ученик посчитал стоимость тарифа и допустил ошибки. Найди и исправь их.","Тақырып: "+topic+". Оқушы тариф бағасын есептеп, қате жіберді. Оларды тауып, түзетіңіз."),
    steps:steps};
}
async function generate(){
  capture();
  var st=document.getElementById("sgStatus"),btn=document.getElementById("sgBtn");
  if(!B.getState().online){st.textContent=tr("offline");return;}
  var text=D.text.trim();
  if(!text){st.textContent=tr("needText");return;}
  btn.disabled=true;st.textContent=tr("generating");
  var fd=new FormData();
  fd.append("text",text);fd.append("lang",B.getState().lang||"ru");
  fd.append("focus",D.focus);fd.append("difficulty",D.difficulty);
  var lv=null;
  try{
    var r=await fetch("api/generate-level",{method:"POST",body:fd});
    if(r.ok){var j=await r.json();if(j.ok&&j.level)lv=j.level;}
  }catch(e){}
  if(lv){lv.id="lvl-self-"+Date.now();lv.self=true;}
  else lv=templateLevel();
  B.setPreview(lv);B.publish(true);B.playLevel(lv.id);
  var s=document.getElementById("sgStatus");
  if(s)s.textContent="✓ "+tr(lv.source==="template"?"doneTemplate":"done");
  btn.disabled=false;
}
style();render();
window.addEventListener("qatetap:render",render);
})();
