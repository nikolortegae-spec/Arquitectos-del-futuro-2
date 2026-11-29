<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Arquitectos del Futuro · Videojuego</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
<style>
:root{--cielo:#cfe6f5;--menta:#d5efe1;--terra:#e8b9a0;--mant:#fbf0b8;--lav:#e1d9f3;--tinta:#33415c}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;font-family:Nunito,"Trebuchet MS",sans-serif;font-size:1.1rem;color:var(--tinta);background:linear-gradient(180deg,#bfe3f7 0%,var(--mant) 55%,var(--menta) 100%);overflow-x:hidden}
h1,h2,h3,.nodo small{font-family:"Baloo 2",Nunito,sans-serif}
h2,h3{margin:.4rem 0}
header{text-align:center;padding:1.2rem 1rem .2rem;position:relative}
h1{margin:0;font-size:clamp(2rem,7vw,3.4rem);text-shadow:3px 3px 0 #fff}
#est{display:inline-block;background:#fff;border-radius:999px;padding:.2rem 1rem;font-weight:800;box-shadow:0 3px 0 var(--lav)}
.volver{display:inline-block;margin:.5rem 1rem;font-weight:800;color:var(--tinta)}
.nube{position:fixed;font-size:4rem;opacity:.8;animation:nube 40s linear infinite;pointer-events:none;z-index:0}
.n1{top:8%;left:-10%}.n2{top:30%;left:-10%;animation-duration:60s;animation-delay:-20s;font-size:3rem}.n3{top:60%;left:-10%;animation-duration:50s;animation-delay:-35s}
@keyframes nube{to{transform:translateX(120vw)}}
#mapa{display:flex;justify-content:center;flex-wrap:wrap;gap:.8rem;padding:1rem;position:relative;z-index:1}
.nodo{border:0;background:#fff;border-radius:1.2rem;width:92px;padding:.5rem .2rem;cursor:pointer;box-shadow:0 5px 0 var(--lav);font:inherit;color:var(--tinta);transition:transform .2s}
.nodo span{display:block;font-size:2rem}
.nodo small{font-size:.85rem;font-weight:800}
.nodo:hover:not(:disabled){transform:translateY(-4px)}
.nodo.act{background:var(--mant);animation:salto 1.2s ease-in-out infinite}
.nodo.hecho{background:var(--menta)}
.nodo:disabled{opacity:.45;cursor:not-allowed}
@keyframes salto{50%{transform:translateY(-8px)}}
main{max-width:760px;margin:0 auto 3rem;background:rgba(255,255,255,.92);border-radius:2rem;padding:1.5rem;box-shadow:0 8px 0 var(--lav);position:relative;z-index:1}
.burbuja{border:0;border-radius:999px;padding:.7rem 1.4rem;font:inherit;font-weight:800;background:var(--cielo);color:var(--tinta);box-shadow:0 4px 0 #9cc4de;cursor:pointer;margin:.3rem;transition:transform .15s}
.burbuja:hover:not(:disabled){transform:scale(1.06)}
.burbuja:active{transform:translateY(3px)}
.burbuja:disabled{opacity:.5;cursor:default}
.grande{font-size:1.25rem;background:var(--terra);box-shadow:0 4px 0 #c98f73}
:focus-visible{outline:3px solid var(--tinta);outline-offset:2px}
input[type=text],#nom{width:100%;font:inherit;border:3px solid var(--cielo);border-radius:1rem;padding:.6rem;margin:.4rem 0}
.fb{font-weight:800;min-height:1.6em}
.ok{background:var(--menta);border-radius:1rem;padding:.8rem 1rem;margin-top:1rem;text-align:center;font-weight:800;animation:pop .5s}
.ops{display:flex;flex-wrap:wrap}
.lluvia{position:relative;height:130px;background:linear-gradient(#9fb6c9,var(--cielo));border-radius:1rem;overflow:hidden;margin:.5rem 0}
.lluvia span{position:absolute;top:-20px;animation:cae 1.2s linear infinite}
@keyframes cae{to{transform:translateY(160px)}}
.lluvia.verde{background:linear-gradient(var(--cielo),var(--menta))}
.jardin{position:absolute;bottom:8px;width:100%;text-align:center;font-size:2.4rem;animation:crece .8s}
@keyframes crece{from{transform:scale(0)}}
.lab{display:flex;justify-content:space-around;align-items:flex-end;height:180px;background:var(--menta);border-radius:1rem;padding:1rem}
#sol,#pl{font-size:3.5rem;transition:transform .3s;transform-origin:bottom}
#luz{width:100%;margin:.8rem 0}
.guia{background:var(--mant);border-radius:1rem;padding:.5rem 1rem 1rem}
.plano{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}
.plano div{padding:1rem;border-radius:1rem;text-align:center;font-weight:800}
.z1{background:var(--menta)}.z2{background:var(--terra)}.z3{background:var(--cielo)}.z4{background:var(--lav)}
.paso{display:block;background:#fff;border:2px solid var(--cielo);border-radius:1rem;padding:.5rem .8rem;margin:.4rem 0;cursor:pointer}
.paso input{width:1.2rem;height:1.2rem;margin-right:.5rem}
.barra{height:14px;background:var(--lav);border-radius:99px;overflow:hidden}
.barra i{display:block;height:100%;width:0;background:var(--terra);transition:width .4s}
#pv{max-width:100%;border-radius:1rem;margin-top:.5rem}
.peq{font-size:.9rem}
.mats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.6rem}
.mat{border:3px solid var(--lav);border-radius:1rem;padding:.6rem;background:#fff;font:inherit;cursor:pointer;transition:transform .15s}
.mat:hover{transform:scale(1.04)}
.mat[aria-pressed=true]{border-color:var(--terra);background:var(--mant)}
.mat span{display:block;font-size:2rem}
.casa{text-align:center;font-size:2.6rem;min-height:130px}
.casa b{font-size:5rem;display:block}
.pop{display:inline-block;animation:pop .5s backwards}
@keyframes pop{from{transform:scale(0) rotate(-90deg)}}
.diploma{text-align:center;border:8px double var(--terra);border-radius:1.5rem;padding:1.5rem;background:var(--mant)}
.diploma p:first-child{font-size:3.5rem;margin:0;animation:salto 1.2s ease-in-out infinite}
#conf{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:5}
#conf span{position:absolute;top:-40px;font-size:2rem;animation:cae2 3s ease-in forwards}
@keyframes cae2{to{transform:translateY(110vh) rotate(360deg)}}
@media print{body *{visibility:hidden}.imprimir,.imprimir *{visibility:visible}.imprimir{position:absolute;left:0;top:0;width:100%}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<div class="nube n1">☁️</div><div class="nube n2">☁️</div><div class="nube n3">☁️</div>
<header>
  <h1>🏗️ Arquitectos del Futuro</h1>
  <div id="est">⭐ 0</div><br>
  <a class="volver" href="../index.html">← Volver al inicio</a>
</header>
<div id="mapa" aria-label="Mapa de niveles"></div>
<main id="escena"></main>
<div id="conf" aria-hidden="true"></div>

<script>
const $ = s => document.querySelector(s);
const NIV = [
  { n: 'La plaza', e: '🌧️' }, { n: 'Laboratorio', e: '🌱' }, { n: 'Maqueta', e: '📦' },
  { n: 'Taller', e: '🏠' }, { n: 'Diploma', e: '🏆' }
];
let est = 0, hechos = [], nombre = '';
const esc = $('#escena');

function mapa(act) {
  const m = $('#mapa'); m.innerHTML = '';
  NIV.forEach((n, i) => {
    const b = document.createElement('button');
    b.className = 'nodo' + (hechos.includes(i) ? ' hecho' : '') + (i === act ? ' act' : '');
    b.disabled = !nombre || !(i === 0 || hechos.includes(i - 1));
    b.innerHTML = `<span>${hechos.includes(i) ? '✅' : n.e}</span><small>${n.n}</small>`;
    b.onclick = () => ir(i);
    m.appendChild(b);
  });
  $('#est').textContent = '⭐ ' + est;
}
function ir(i) { mapa(i); esc.innerHTML = ''; L[i](esc); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function fin(i, s, msg) {
  if (!hechos.includes(i)) { hechos.push(i); est += s; }
  mapa(i); confeti();
  const d = document.createElement('div'); d.className = 'ok';
  const p = document.createElement('p'); p.textContent = msg + ' (+' + s + ' ⭐)'; d.appendChild(p);
  if (i < NIV.length - 1) {
    const b = document.createElement('button'); b.className = 'burbuja grande'; b.textContent = 'Siguiente nivel ➜';
    b.onclick = () => ir(i + 1); d.appendChild(b);
  }
  esc.appendChild(d); d.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function confeti() {
  const c = $('#conf');
  for (let k = 0; k < 28; k++) {
    const s = document.createElement('span');
    s.textContent = ['⭐', '🎉', '🌟', '💙', '🌿'][k % 5];
    s.style.left = Math.random() * 100 + '%'; s.style.animationDelay = Math.random() * .6 + 's';
    c.appendChild(s); setTimeout(() => s.remove(), 3800);
  }
}
function imprimir(id) { const e = document.getElementById(id); e.classList.add('imprimir'); window.print(); e.classList.remove('imprimir'); }

const L = [];

// NIVEL 1 · La plaza
L[0] = el => {
  el.innerHTML = `<h2>Nivel 1 · La plaza que se inundó 🌧️</h2>
  <p>Llovió y la plaza se llenó de agua. Si escuchaste el episodio 1 del podcast, ya sabes qué necesita el agua. ¿Cómo diseñarías la plaza?</p>
  <div class="lluvia" id="ll"></div>
  <div class="ops"><button class="burbuja" data-o="0">Poner más cemento</button><button class="burbuja" data-o="1">Hacer jardines con tierra</button><button class="burbuja" data-o="2">Construir un muro alto</button></div>
  <p class="fb" id="fb" role="status"></p>`;
  const ll = $('#ll');
  for (let k = 0; k < 14; k++) { const s = document.createElement('span'); s.textContent = '💧'; s.style.left = (k * 7 + 2) + '%'; s.style.animationDelay = (k % 5) * .3 + 's'; ll.appendChild(s); }
  el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    if (b.dataset.o === '1') {
      ll.classList.add('verde'); ll.innerHTML = '<div class="jardin">🌳🌿🌷🌿🌳</div>';
      $('#fb').textContent = '¡Sí! La tierra y las plantas absorben el agua.';
      el.querySelectorAll('[data-o]').forEach(x => x.disabled = true);
      fin(0, 1, '¡Plaza salvada!');
    } else $('#fb').textContent = 'Casi. El agua necesita un camino para entrar a la tierra. Prueba otra opción.';
  });
};

// NIVEL 2 · Laboratorio
L[1] = el => {
  el.innerHTML = `<h2>Nivel 2 · Laboratorio de la luz 🌱</h2>
  <p>Mueve la barra. Prueba con muy poca luz y con mucha luz, y mira qué le pasa a la planta.</p>
  <div class="lab"><div id="sol">☀️</div><div id="pl">🌱</div></div>
  <input id="luz" type="range" min="0" max="100" value="50" aria-label="Cantidad de luz">
  <p class="fb" id="fb" role="status">Luz: 50%</p>`;
  let mn = 100, mx = 0, ok = false;
  $('#luz').oninput = e => {
    const v = +e.target.value; mn = Math.min(mn, v); mx = Math.max(mx, v);
    $('#sol').style.transform = `scale(${.6 + v / 70})`; $('#pl').style.transform = `scale(${.7 + v / 60})`;
    $('#pl').textContent = v < 25 ? '🥀' : v > 75 ? '🌻' : '🌱';
    $('#fb').textContent = v < 25 ? 'Muy poca luz: la planta se debilita.' : v > 75 ? '¡Mucha luz: la planta crece fuerte!' : 'Luz: ' + v + '%';
    if (mn < 25 && mx > 75 && !ok) { ok = true; fin(1, 1, '¡Descubriste cómo la luz cambia a la planta!'); }
  };
};

// NIVEL 3 · Misión maqueta física
L[2] = el => {
  const pasos = ['Reúne los materiales', 'Arma la base de cartón: la plaza', 'Haz la zona verde con plastilina y papel', 'Construye el refugio de Doña Luz', 'Dibuja con flechas por dónde corre el agua'];
  el.innerHTML = `<h2>Nivel 3 · Misión maqueta 📦</h2>
  <p>Este nivel se juega con las manos. Construye una maqueta de la plaza en la vida real y vuelve aquí a registrar tu misión.</p>
  <div id="guia" class="guia">
    <h3>Materiales</h3>
    <p>📦 Cartón reciclado · 🪵 Palitos · 🧶 Fieltro o tela · 🌿 Papel de colores y plastilina · ✂️ Tijeras (con un adulto) · 🧴 Tapas y cajitas</p>
    <h3>Plano para tu maqueta</h3>
    <div class="plano"><div class="z1">🌳 Zona verde</div><div class="z2">🛖 Refugio de Doña Luz</div><div class="z3">💧 Camino del agua</div><div class="z4">🪑 Plaza</div></div>
    <h3>Reto</h3>
    <p>Cuando "llueva" (rocía un poquito de agua), el agua debe tener a dónde ir y Doña Luz debe quedar protegida.</p>
  </div>
  <button class="burbuja" id="imp">🖨️ Imprimir la guía</button>
  <h3>Mis pasos</h3><div id="pasos"></div><div class="barra"><i id="bar"></i></div>
  <h3>⏱️ Tiempo</h3><p><b id="tm">20:00</b> <button class="burbuja" id="tb">Empezar</button></p>
  <h3>📷 Foto de mi maqueta</h3>
  <input type="file" id="ft" accept="image/*"><img id="pv" alt="Foto de mi maqueta" hidden>
  <p class="peq">La foto se queda en tu dispositivo, no se sube a internet.</p>
  <p class="fb" id="fb" role="status"></p>`;
  $('#imp').onclick = () => imprimir('guia');
  let hecho = false;
  pasos.forEach(t => {
    const l = document.createElement('label'); l.className = 'paso';
    l.innerHTML = '<input type="checkbox"> '; l.appendChild(document.createTextNode(t));
    l.querySelector('input').onchange = () => {
      const n = el.querySelectorAll('.paso input:checked').length;
      $('#bar').style.width = (n / pasos.length * 100) + '%';
      if (n === pasos.length && !hecho) { hecho = true; fin(2, 3, '¡Misión maqueta cumplida! Ya eres constructor de verdad.'); }
    };
    $('#pasos').appendChild(l);
  });
  $('#ft').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { $('#pv').src = r.result; $('#pv').hidden = false; }; r.readAsDataURL(f);
  };
  let seg = 1200, id = null;
  $('#tb').onclick = () => {
    if (id) { clearInterval(id); id = null; $('#tb').textContent = 'Seguir'; return; }
    $('#tb').textContent = 'Pausa';
    id = setInterval(() => {
      const t = $('#tm'); if (!t) { clearInterval(id); return; }
      seg = Math.max(0, seg - 1);
      t.textContent = String(Math.floor(seg / 60)).padStart(2, '0') + ':' + String(seg % 60).padStart(2, '0');
      if (!seg) { clearInterval(id); id = null; t.textContent = '¡Tiempo!'; }
    }, 1000);
  };
};

// NIVEL 4 · Taller digital
L[3] = el => {
  const M = [['🪵', 'Madera pulida', ['lluvia']], ['🧶', 'Fieltro', ['calor']], ['📦', 'Cartón reciclado', ['reciclado']], ['🎋', 'Bambú', ['lluvia', 'reciclado']], ['🛍️', 'Plástico nuevo', []], ['🧱', 'Barro y paja', ['calor']]];
  el.innerHTML = `<h2>Nivel 4 · Taller de ensamblaje 🏠</h2>
  <p>Doña Luz necesita un refugio que la proteja de la <b>lluvia</b> y del <b>calor</b>, y que use materiales <b>reciclados</b>. Elige hasta 3 materiales.</p>
  <div class="mats" id="mats"></div>
  <button class="burbuja grande" id="cons">Construir refugio</button>
  <div class="casa" id="casa" aria-live="polite"></div>
  <p class="fb" id="fb" role="status"></p>`;
  const pick = new Set();
  M.forEach((m, i) => {
    const b = document.createElement('button'); b.className = 'mat'; b.type = 'button'; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<span>${m[0]}</span>${m[1]}`;
    b.onclick = () => { if (pick.has(i)) pick.delete(i); else if (pick.size < 3) pick.add(i); b.setAttribute('aria-pressed', pick.has(i)); };
    $('#mats').appendChild(b);
  });
  $('#cons').onclick = () => {
    if (!pick.size) { $('#fb').textContent = 'Elige al menos un material.'; return; }
    const c = $('#casa'); c.innerHTML = '<b class="pop">🏠</b>';
    [...pick].forEach((i, k) => { const s = document.createElement('span'); s.className = 'pop'; s.style.animationDelay = (k * .25) + 's'; s.textContent = M[i][0]; c.appendChild(s); });
    const cubre = new Set([...pick].flatMap(i => M[i][2]));
    const faltan = ['lluvia', 'calor', 'reciclado'].filter(x => !cubre.has(x));
    if (cubre.size === 3) { $('#fb').textContent = '¡Refugio completo! Protege de la lluvia y del calor, y es reciclado.'; fin(3, 3, '¡Doña Luz ya tiene su refugio!'); }
    else $('#fb').textContent = `Tu refugio cubre ${cubre.size} de 3 necesidades. Falta pensar en: ${faltan.join(', ')}. Cambia materiales y vuelve a construir.`;
  };
};

// NIVEL 5 · Diploma
L[4] = el => {
  el.innerHTML = `<div id="dip" class="diploma"><p>🏆</p><h2>Diploma de Arquitecto del Futuro</h2><p>Se le otorga a</p><h3 id="dn"></h3><p>por cuidar a las personas y al planeta con sus diseños.</p><p>⭐ ${est} estrellas</p></div>
  <p style="text-align:center"><button class="burbuja grande" id="imp2">🖨️ Imprimir diploma</button></p>`;
  $('#dn').textContent = nombre;
  $('#imp2').onclick = () => imprimir('dip');
  if (!hechos.includes(4)) hechos.push(4);
  mapa(4); confeti();
};

// INICIO
esc.innerHTML = `<h2>¡Bienvenido, explorador! 🌈</h2><p>Vas a recorrer 5 niveles: salvar una plaza, descubrir cómo crece una planta, construir una maqueta con tus manos y diseñar un refugio. ¿Cómo te llamas?</p>
<input id="nom" type="text" placeholder="Tu nombre" maxlength="30" aria-label="Tu nombre">
<button class="burbuja grande" id="go">Empezar la aventura ➜</button>`;
$('#go').onclick = () => { nombre = $('#nom').value.trim() || 'Explorador'; ir(0); };
mapa(-1);
</script>
</body>
</html>

 
    

   
