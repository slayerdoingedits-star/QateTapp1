/* ҚатеТап — student self-service level generation (online only). */
(function(){
"use strict";
var B=window.QateTapBridge;
if(!B)return;
var D={text:"",focus:"mixed",difficulty:"5"};
var I={
  toggle:{ru:"✨ Создать себе уровень",kz:"✨ Өзіңе деңгей жасау"},
  sub:{ru:"Тема → ИИ → сразу играем. Только онлайн.",kz:"Тақырып → ИИ → бірден ойнаймыз. Тек онлайн."},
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
  ".grid.sg-open{grid-template-columns:430px 1fr}"+
  "@media(max-width:860px){.grid.sg-open{grid-template-columns:1fr}}"+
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
function syncGrid(box){
  var g=document.querySelector("#tabPlay .grid");
  if(g)g.classList.toggle("sg-open",!!box.open);
}
function render(){
  capture();
  var sel=document.getElementById("levelSelect");if(!sel||!sel.parentNode)return;
  var box=document.getElementById("selfGenBox");
  if(!box){
    box=document.createElement("details");box.id="selfGenBox";box.className="selfgen-panel";box.open=true;
    box.addEventListener("toggle",function(){syncGrid(box);});
  }
  if(sel.nextSibling!==box)sel.parentNode.insertBefore(box,sel.nextSibling);
  syncGrid(box);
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
  try{
    var r=await fetch("https://trycloudflare.com",{method:"POST",body:fd}),j=await r.json();


    if(!r.ok||!j.ok)throw new Error(j.error||"error");
    var lv=j.level;lv.id="lvl-self-"+Date.now();lv.self=true;
    B.setPreview(lv);B.publish(true);B.playLevel(lv.id);
    var s=document.getElementById("sgStatus");if(s)s.textContent="✓ "+tr("done");
  }catch(e){
    var s2=document.getElementById("sgStatus");
    if(s2)s2.textContent=(e instanceof TypeError)?tr("noServer"):tr("error")+" ("+String(e.message||e).slice(0,90)+")";
  }finally{btn.disabled=false;}
}
style();render();
window.addEventListener("qatetap:render",render);
})();
