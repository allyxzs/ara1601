export const pageHTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1601</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:radial-gradient(900px 500px at 85% -10%,#a3e63533,transparent),#070b12;color:#e8eef7;min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.badge{background:#a3e635;color:#081018;font-weight:800;border-radius:999px;padding:6px 14px;font-size:22px}
h1{font-size:clamp(24px,4vw,40px);margin:0;line-height:1.1}.sub{color:#9fb2c8;margin:4px 0 0;max-width:640px}
.langs{display:flex;gap:6px;flex-wrap:wrap}.langs button{background:#ffffff14;color:#e8eef7;border:1px solid #ffffff2a;border-radius:999px;padding:8px 16px;cursor:pointer;font-weight:700}
.langs button.on{background:#a3e635;color:#081018;border-color:#a3e635}
.hero{margin:20px 0;background:linear-gradient(145deg,#ffffff14,#ffffff06);border:1px solid #ffffff22;border-radius:24px;padding:20px;backdrop-filter:blur(10px);overflow:hidden}
.hero h2{margin:0 0 6px;color:#a3e635;font-size:15px;letter-spacing:.14em;text-transform:uppercase}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:16px}
.card{background:#ffffff0d;border:1px solid #ffffff1f;border-radius:20px;padding:18px;min-width:0}
.card h3{margin:0 0 10px;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:#9fb2c8}
textarea{width:100%;min-height:150px;background:#05080e;color:#d7f9e8;border:1px solid #ffffff26;border-radius:14px;padding:12px;font-family:ui-monospace,monospace;font-size:13px}
pre{white-space:pre-wrap;word-break:break-word;background:#05080e;border:1px solid #ffffff1c;border-radius:14px;padding:12px;min-height:150px;font-size:13px;margin:0}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
.btns button{border:0;border-radius:999px;padding:11px 20px;font-weight:800;cursor:pointer;background:#a3e635;color:#081018}
.btns button.ghost{background:#ffffff14;color:#e8eef7;border:1px solid #ffffff2a}
.pill{display:inline-block;border:1px solid #a3e63588;color:#a3e635;border-radius:999px;padding:3px 12px;font-size:12px;font-weight:700}
footer{color:#7d90a8;font-size:13px;margin-top:22px}
.wall{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(84px,100%),1fr));gap:10px;margin:14px 0}.tile{background:#ffffff10;border:1px solid #a3e63555;border-radius:14px;padding:14px 10px;text-align:center}.tile b{display:block;font-size:26px}.tile small{color:#9fb2c8}.tile.hot{background:#a3e635;color:#16210a}.tile.hot small{color:#3f6212}
</style></head><body><div class="wrap">
<header><div class="brand"><span class="badge">1601</span><div>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div></div>
<nav class="langs" aria-label="Language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
</nav></header>
<section class="hero"><h2 data-i18n="hero"></h2><div class="wall"><div class="tile hot"><b>H</b><small>1</small></div><div class="tile"><b>C</b><small>6</small></div><div class="tile"><b>N</b><small>7</small></div><div class="tile"><b>O</b><small>8</small></div><div class="tile"><b>Na</b><small>11</small></div><div class="tile hot"><b>Cl</b><small>17</small></div><div class="tile"><b>Fe</b><small>26</small></div><div class="tile"><b>Cu</b><small>29</small></div><div class="tile"><b>Ag</b><small>47</small></div><div class="tile"><b>I</b><small>53</small></div><div class="tile hot"><b>Au</b><small>79</small></div><div class="tile"><b>U</b><small>92</small></div></div><p class="sub" data-i18n="note"></p></section>
<div class="grid">
<section class="card"><h3 data-i18n="input"></h3>
<textarea id="inp">{
 "query": "ferro"
}</textarea>
<div class="btns"><button id="run" data-i18n="run"></button>
<button id="demo" class="ghost" data-i18n="demo"></button></div>
<p><span class="pill" data-i18n="local"></span></p></section>
<section class="card"><h3 data-i18n="result"></h3><pre id="out"></pre></section>
</div>
<footer data-i18n="footer"></footer></div>
<script>
const I18N={"en":{"run":"Run analysis","demo":"Load demo","input":"Input (JSON)","result":"Result","local":"Local only · 127.0.0.1","footer":"Runs entirely on your machine. No account, no cloud, no telemetry.","waiting":"Press Run analysis or Load demo.","title":"Periodic Table Explorer","subtitle":"Interactive periodic table with element cards and trends.","hero":"Element tile wall","note":"Search by symbol, atomic number or name in English, Português or Español; filter by category or period."},"pt":{"run":"Executar análise","demo":"Carregar demo","input":"Entrada (JSON)","result":"Resultado","local":"Somente local · 127.0.0.1","footer":"Roda inteiramente na sua máquina. Sem conta, sem nuvem, sem telemetria.","waiting":"Clique em Executar análise ou Carregar demo.","title":"Explorador da Tabela Periódica","subtitle":"Tabela periódica interativa com cartões de elementos e tendências.","hero":"Parede de azulejos de elementos","note":"Busque por símbolo, número atômico ou nome em inglês, português ou espanhol; filtre por categoria ou período."},"es":{"run":"Ejecutar análisis","demo":"Cargar demo","input":"Entrada (JSON)","result":"Resultado","local":"Solo local · 127.0.0.1","footer":"Funciona totalmente en tu máquina. Sin cuenta, sin nube, sin telemetría.","waiting":"Pulsa Ejecutar análisis o Cargar demo.","title":"Explorador de la Tabla Periódica","subtitle":"Tabla periódica interactiva con tarjetas de elementos y tendencias.","hero":"Muro de fichas de elementos","note":"Busca por símbolo, número atómico o nombre en inglés, portugués o español; filtra por categoría o período."}};
let lang=localStorage.getItem('ara1601-lang')||'en';
if(!I18N[lang])lang='en';
function apply(l){lang=l;localStorage.setItem('ara1601-lang',l);
document.documentElement.lang=(l==='pt'?'pt-BR':l);
document.querySelectorAll('[data-i18n]').forEach(function(el){el.textContent=I18N[l][el.getAttribute('data-i18n')]||'';});
document.querySelectorAll('[data-lang]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-lang')===l);});
var out=document.getElementById('out');if(!out.dataset.filled)out.textContent=I18N[l].waiting;}
document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-lang'));});});
function show(v){var o=document.getElementById('out');o.dataset.filled='1';o.textContent=(typeof v==='string')?v:JSON.stringify(v,null,2);}
document.getElementById('run').addEventListener('click',function(){
fetch('/api/explore',{method:'POST',headers:{'Content-Type':'application/json'},body:document.getElementById('inp').value})
.then(function(r){return r.json();}).then(show).catch(function(e){show(String(e));});});
document.getElementById('demo').addEventListener('click',function(){
fetch('/api/demo').then(function(r){return r.json();}).then(show).catch(function(e){show(String(e));});});
apply(lang);
</script></body></html>
`;
