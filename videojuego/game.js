(() => {
  const scenes = [...document.querySelectorAll('.scene')];
  const nav = document.getElementById('nav');
  const starsEl = document.getElementById('stars');
  let S;
  try { S = JSON.parse(localStorage.getItem('adf')) || { stars: 0, done: [] }; } catch (e) { S = { stars: 0, done: [] }; }
  let cur = 0;

  const save = () => { try { localStorage.setItem('adf', JSON.stringify(S)); } catch (e) {} };
  const unlocked = i => i === 0 || S.done.includes(i - 1);

  function render() {
    starsEl.textContent = S.stars;
    scenes.forEach((s, i) => s.classList.toggle('on', i === cur));
    nav.querySelectorAll('button').forEach((b, i) => {
      b.disabled = !unlocked(i);
      b.setAttribute('aria-current', i === cur);
    });
  }
  function complete(i, stars) {
    if (!S.done.includes(i)) { S.done.push(i); S.stars += stars; save(); }
    if (i + 1 < scenes.length) cur = i + 1;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scenes.forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = s.dataset.title;
    b.onclick = () => { cur = i; render(); };
    nav.appendChild(b);
  });

  // Escena 1: pregunta con retroalimentación (se puede reintentar)
  const quiz = document.querySelector('.quiz');
  quiz.querySelector('button').onclick = () => {
    const v = quiz.querySelector('input:checked');
    const fb = quiz.querySelector('.fb');
    if (!v) { fb.textContent = 'Elige una opción para comprobar.'; return; }
    if (v.value === quiz.dataset.ok) { fb.textContent = '¡Así es! +1 estrella'; setTimeout(() => complete(0, 1), 900); }
    else fb.textContent = 'Casi. Vuelve a escuchar a Luna y Mateo y prueba otra vez.';
  };

  // Escena 2: laboratorio de la planta
  const luz = document.getElementById('luz'), plant = document.getElementById('plant'), txt = document.getElementById('lab-txt');
  let min = 100, max = 0;
  luz.oninput = () => {
    const v = +luz.value; min = Math.min(min, v); max = Math.max(max, v);
    plant.style.transform = `scale(${0.6 + v / 100})`;
    plant.textContent = v < 25 ? '🥀' : v > 75 ? '🌻' : '🌱';
    txt.textContent = v < 25 ? `Luz: ${v}%. Con tan poca luz la planta se debilita.`
      : v > 75 ? `Luz: ${v}%. ¡Con mucha luz la planta crece fuerte!` : `Luz: ${v}%.`;
    if (min < 25 && max > 75) complete(1, 1);
  };

  // Escena 3: taller de ensamblaje
  const MATS = [
    { n: 'Madera pulida', t: ['lluvia'] }, { n: 'Fieltro', t: ['calor'] },
    { n: 'Cartón reciclado', t: ['reciclado'] }, { n: 'Bambú', t: ['lluvia', 'reciclado'] },
    { n: 'Plástico nuevo', t: [] }, { n: 'Barro y paja', t: ['calor'] }
  ];
  const box = document.getElementById('mats'), pick = new Set();
  MATS.forEach((m, i) => {
    const b = document.createElement('button');
    b.className = 'mat'; b.type = 'button'; b.textContent = m.n; b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      if (pick.has(i)) pick.delete(i); else if (pick.size < 3) pick.add(i);
      b.setAttribute('aria-pressed', pick.has(i));
    };
    box.appendChild(b);
  });
  document.getElementById('build').onclick = () => {
    const fb = document.getElementById('build-fb');
    if (!pick.size) { fb.textContent = 'Elige al menos un material.'; return; }
    const cubre = new Set([...pick].flatMap(i => MATS[i].t));
    const n = cubre.size;
    const faltan = ['lluvia', 'calor', 'reciclado'].filter(x => !cubre.has(x));
    fb.textContent = n === 3
      ? '¡Refugio completo! Protege de la lluvia y del calor, y es reciclado. +3 estrellas'
      : `Tu refugio cubre ${n} de 3 necesidades. Falta pensar en: ${faltan.join(', ')}. Puedes cambiar materiales y volver a construir.`;
    if (n === 3) setTimeout(() => complete(2, 3), 1200);
  };

  // Escena 4: microcine
  document.getElementById('yt-btn').onclick = () => {
    const u = document.getElementById('yt').value.trim();
    const m = u.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
    const out = document.getElementById('yt-box');
    if (!m) { out.textContent = 'Pega un enlace de YouTube válido.'; return; }
    out.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Mi microcine" allowfullscreen></iframe>`;
    complete(3, 1);
  };
  document.getElementById('yt-skip').onclick = () => complete(3, 0);

  // Escena 5: diario de a bordo
  const d = document.getElementById('diario');
  try { d.value = localStorage.getItem('adf-diario') || ''; } catch (e) {}
  document.getElementById('guardar').onclick = () => {
    try { localStorage.setItem('adf-diario', d.value); } catch (e) {}
    if (!S.done.includes(4)) { S.done.push(4); S.stars += 1; save(); }
    document.getElementById('fin').textContent = `¡Misión cumplida, Arquitecto del Futuro! Ganaste ${S.stars} estrellas.`;
    render();
  };

  render();
})();
