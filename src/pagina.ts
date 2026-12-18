// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cooking Class Planner · ara1989</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#f8717133,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#f87171}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#f87171;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#f87171;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#f87171;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#f87171;border:1.5px solid #f87171;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#f8717114;border:1px solid #f8717155;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:#f87171;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(300px,7fr) minmax(260px,5fr);gap:22px}@media(max-width:760px){.wrap{grid-template-columns:1fr}}.wrap .hero{order:2}.form{grid-template-columns:1fr 1fr}.stat{border-top:3px solid #f87171}
</style></head><body>
<header><div><h1><span class="num">ara1989</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="hero"><g><rect x="18" y="14" width="92" height="72" rx="12" fill="#16202f" stroke="#f87171" stroke-width="3"/><circle cx="48" cy="44" r="16" fill="none" stroke="#f87171" stroke-width="3"/><circle cx="48" cy="44" r="5" fill="#f87171"/><circle cx="86" cy="42" r="12" fill="none" stroke="#9fb0c7" stroke-width="2"/><circle cx="36" cy="94" r="6" fill="#f87171"/><circle cx="64" cy="94" r="6" fill="#f87171"/><circle cx="92" cy="94" r="6" fill="#f87171"/></g><g><rect x="122" y="14" width="92" height="72" rx="12" fill="#16202f" stroke="#f59e0b" stroke-width="3"/><circle cx="152" cy="44" r="16" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="152" cy="44" r="5" fill="#f59e0b"/><circle cx="190" cy="42" r="12" fill="none" stroke="#9fb0c7" stroke-width="2"/><circle cx="140" cy="94" r="6" fill="#f59e0b"/><circle cx="168" cy="94" r="6" fill="#f59e0b"/><circle cx="196" cy="94" r="6" fill="#f59e0b"/></g><g><rect x="226" y="14" width="92" height="72" rx="12" fill="#16202f" stroke="#4ade80" stroke-width="3"/><circle cx="256" cy="44" r="16" fill="none" stroke="#4ade80" stroke-width="3"/><circle cx="256" cy="44" r="5" fill="#4ade80"/><circle cx="294" cy="42" r="12" fill="none" stroke="#9fb0c7" stroke-width="2"/><circle cx="244" cy="94" r="6" fill="#4ade80"/><circle cx="272" cy="94" r="6" fill="#4ade80"/><circle cx="300" cy="94" r="6" fill="#4ade80"/></g><g><rect x="18" y="108" width="92" height="72" rx="12" fill="#16202f" stroke="#38bdf8" stroke-width="3"/><circle cx="48" cy="138" r="16" fill="none" stroke="#38bdf8" stroke-width="3"/><circle cx="48" cy="138" r="5" fill="#38bdf8"/><circle cx="86" cy="136" r="12" fill="none" stroke="#9fb0c7" stroke-width="2"/><circle cx="36" cy="188" r="6" fill="#38bdf8"/><circle cx="64" cy="188" r="6" fill="#38bdf8"/><circle cx="92" cy="188" r="6" fill="#38bdf8"/></g><g><rect x="122" y="108" width="92" height="72" rx="12" fill="#16202f" stroke="#e879f9" stroke-width="3"/><circle cx="152" cy="138" r="16" fill="none" stroke="#e879f9" stroke-width="3"/><circle cx="152" cy="138" r="5" fill="#e879f9"/><circle cx="190" cy="136" r="12" fill="none" stroke="#9fb0c7" stroke-width="2"/><circle cx="140" cy="188" r="6" fill="#e879f9"/><circle cx="168" cy="188" r="6" fill="#e879f9"/><circle cx="196" cy="188" r="6" fill="#e879f9"/></g><g><rect x="226" y="108" width="92" height="72" rx="12" fill="#16202f" stroke="#facc15" stroke-width="3"/><circle cx="256" cy="138" r="16" fill="none" stroke="#facc15" stroke-width="3"/><circle cx="256" cy="138" r="5" fill="#facc15"/><circle cx="294" cy="136" r="12" fill="none" stroke="#9fb0c7" stroke-width="2"/><circle cx="244" cy="188" r="6" fill="#facc15"/><circle cx="272" cy="188" r="6" fill="#facc15"/><circle cx="300" cy="188" r="6" fill="#facc15"/></g></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Cooking Class Planner", "subtitle": "Menu, stations and timing for a class that ends on time", "hero": "Station tables from above, three cooks to a table", "run": "Plan the class", "demo": "Load demo", "result": "Class plan", "note": "Demo short, hands busy: most of the class should smell like food, not slides.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_students": "Students", "f_stations": "Stations (tables)", "f_class_min": "Class length (min)", "f_dishes": "Dishes on the menu", "f_instructors": "Instructors", "f_skill": "Group skill", "opt_beginner": "Beginner", "opt_intermediate": "Intermediate", "opt_advanced": "Advanced", "r_skill": "Group skill", "r_students": "Students", "r_students_per_station": "Students per station", "r_groups": "Groups", "r_demo_min": "Demo (min)", "r_hands_on_min": "Hands-on (min)", "r_tasting_min": "Tasting & wrap-up (min)", "r_rotation_min": "Minutes per dish", "r_portions_to_plate": "Portions to plate", "r_students_per_instructor": "Students per instructor", "r_warnings": "Warnings", "w_crowded_stations": "Crowded stations: above 4 per table, half the class only watches.", "w_tight_rotation": "Tight rotation: under 25 min per dish leaves no room for mistakes.", "w_instructor_load": "Heavy instructor load: above 12 students each, questions queue up.", "w_many_dishes": "Ambitious menu: more than 4 dishes usually means none is finished well.", "w_beginner_pace": "Beginners need slack: budget extra minutes for knife grip and mise en place."}, "pt": {"title": "Cooking Class Planner", "subtitle": "Cardápio, estações e tempos para uma aula que termina na hora", "hero": "Mesas das estações vistas de cima, três cozinheiros por mesa", "run": "Planejar a aula", "demo": "Carregar demo", "result": "Plano da aula", "note": "Demo curta, mãos ocupadas: a maior parte da aula deve cheirar a comida, não a slides.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_students": "Alunos", "f_stations": "Estações (mesas)", "f_class_min": "Duração da aula (min)", "f_dishes": "Pratos do cardápio", "f_instructors": "Instrutores", "f_skill": "Nível do grupo", "opt_beginner": "Iniciante", "opt_intermediate": "Intermediário", "opt_advanced": "Avançado", "r_skill": "Nível do grupo", "r_students": "Alunos", "r_students_per_station": "Alunos por estação", "r_groups": "Grupos", "r_demo_min": "Demonstração (min)", "r_hands_on_min": "Prática (min)", "r_tasting_min": "Degustação e fechamento (min)", "r_rotation_min": "Minutos por prato", "r_portions_to_plate": "Porções para empratar", "r_students_per_instructor": "Alunos por instrutor", "r_warnings": "Alertas", "w_crowded_stations": "Estações lotadas: acima de 4 por mesa, metade da turma só assiste.", "w_tight_rotation": "Rodízio apertado: menos de 25 min por prato não deixa margem para erros.", "w_instructor_load": "Instrutores sobrecarregados: acima de 12 alunos por instrutor, as dúvidas fazem fila.", "w_many_dishes": "Cardápio ambicioso: mais de 4 pratos costuma significar nenhum bem terminado.", "w_beginner_pace": "Iniciantes precisam de folga: reserve minutos extras para pegada da faca e mise en place."}, "es": {"title": "Cooking Class Planner", "subtitle": "Menú, estaciones y tiempos para una clase que termina a tiempo", "hero": "Mesas de estaciones desde arriba, tres cocineros por mesa", "run": "Planificar la clase", "demo": "Cargar demo", "result": "Plan de la clase", "note": "Demo corta, manos ocupadas: la mayor parte de la clase debe oler a comida, no a diapositivas.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_students": "Alumnos", "f_stations": "Estaciones (mesas)", "f_class_min": "Duración de la clase (min)", "f_dishes": "Platos del menú", "f_instructors": "Instructores", "f_skill": "Nivel del grupo", "opt_beginner": "Principiante", "opt_intermediate": "Intermedio", "opt_advanced": "Avanzado", "r_skill": "Nivel del grupo", "r_students": "Alumnos", "r_students_per_station": "Alumnos por estación", "r_groups": "Grupos", "r_demo_min": "Demostración (min)", "r_hands_on_min": "Práctica (min)", "r_tasting_min": "Degustación y cierre (min)", "r_rotation_min": "Minutos por plato", "r_portions_to_plate": "Porciones para emplatar", "r_students_per_instructor": "Alumnos por instructor", "r_warnings": "Avisos", "w_crowded_stations": "Estaciones saturadas: con más de 4 por mesa, la mitad solo mira.", "w_tight_rotation": "Rotación ajustada: menos de 25 min por plato no deja margen para errores.", "w_instructor_load": "Instructores sobrecargados: con más de 12 alumnos por instructor, las dudas hacen cola.", "w_many_dishes": "Menú ambicioso: más de 4 platos suele significar ninguno bien terminado.", "w_beginner_pace": "Los principiantes necesitan margen: reserva minutos extra para el agarre del cuchillo y la mise en place."}};
var FIELDS=[{"id": "students", "type": "number", "options": null, "default": 18}, {"id": "stations", "type": "number", "options": null, "default": 6}, {"id": "class_min", "type": "number", "options": null, "default": 150}, {"id": "dishes", "type": "number", "options": null, "default": 3}, {"id": "instructors", "type": "number", "options": null, "default": 2}, {"id": "skill", "type": "select", "options": ["beginner", "intermediate", "advanced"], "default": "beginner"}];

var lang=localStorage.getItem("ara1989-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function code(x){var v=t("c_"+x);return v!==("c_"+x)?v:t("opt_"+x)!==("opt_"+x)?t("opt_"+x):String(x).replace(/_/g," ");}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):code(x);}).join(" · ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return code(k)+": "+v[k];}).join(" · ");
  if(typeof v==="string")return code(v);
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/class",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1989-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
