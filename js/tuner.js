// Settings panel for home.html. The values are kept in this browser only.
// To make them permanent, copy them into SETTINGS at the top of home.html
(() => {
  const KEY = "palm-tuner-2";
  const rows = [
    // label, min, max, step, unit, default, apply
    ["Скролл на одно фото", 40, 500, 10, " px", PHOTO_STEP, v => { PHOTO_STEP = v; show(); }],
    ["Проявление фото", 0, 2, .1, " с", PHOTO_FADE, v => { PHOTO_FADE = v; block.style.setProperty("--fade", v + "s"); }],
    ["Скорость скролла (меньше = мягче)", .02, .3, .01, "", SCROLL_SOFT, v => { SCROLL_SOFT = v; if (lenis) lenis.options.lerp = v; }],
    ["Магнит: радиус", 100, 1500, 20, " px", MAGNET_RADIUS, v => MAGNET_RADIUS = v],
    ["Магнит: сила (0 = выключен)", 0, 1, .05, "", MAGNET_FORCE, v => MAGNET_FORCE = v],
    ["Магнит: скорость", .02, .5, .01, "", MAGNET_SPEED, v => MAGNET_SPEED = v],
    ["След: время жизни", 0, 3, .1, " с", PHOTO_LIFE, v => PHOTO_LIFE = v],
    ["След: сколько фото", 0, 10, 1, "", PHOTO_TRAIL, v => PHOTO_TRAIL = v],
    ["След: скорость возврата", 0, .3, .01, "", PHOTO_RETURN, v => PHOTO_RETURN = v],
    ["След: растворение", 0, 3, .1, " с", PHOTO_DISSOLVE, v => PHOTO_DISSOLVE = v],
    ["Магнит: путь на одно фото (0 = без следа)", 0, 200, 10, " px", MAGNET_STEP, v => MAGNET_STEP = v],
    ["Магнит: пауза после скролла", .05, 3, .05, " с", MAGNET_WAIT, v => MAGNET_WAIT = v],
    ["След: ч/б (0 = цветной)", 0, 1, .05, "", PHOTO_GRAY, v => PHOTO_GRAY = v],
    ["След: за сколько станет ч/б", 0, 2, .05, " с", PHOTO_GRAY_TIME, v => PHOTO_GRAY_TIME = v]
  ];
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY)) || (JSON.parse(localStorage.getItem("palm-tuner")) || []).slice(0, 6); } catch {}
  document.head.insertAdjacentHTML("beforeend", `<style>
.tuner{position:fixed;z-index:10;right:var(--pad);bottom:var(--pad);width:min(300px,100vw - 2*var(--pad));background:var(--c1);color:var(--c2);border-radius:8px;font-size:15px;max-height:calc(100svh - var(--pad) - 130px);overflow-y:auto}
.tuner summary{padding:12px 16px;font-weight:600;cursor:pointer}
.tuner div{display:grid;gap:14px;padding:4px 16px 16px}
.tuner label{display:grid;grid-template-columns:1fr auto;gap:4px 12px}
.tuner input{grid-column:span 2;width:100%;height:24px;margin:0;accent-color:var(--c3);cursor:pointer}
.tuner button{min-height:40px;border:0;border-radius:8px;background:var(--c2);color:var(--c0);font:inherit;font-weight:600;cursor:pointer}
.tuner button:hover{background:var(--c3)}
</style>`);
  const panel = document.createElement("details");
  panel.className = "tuner";
  panel.dataset.lenisPrevent = "";
  panel.open = innerWidth > 760;
  panel.innerHTML = `<summary>Настройки</summary><div>${rows.map(([name, min, max, step]) => `<label>${name}<output></output><input type="range" min="${min}" max="${max}" step="${step}"></label>`).join("")}<button type="button">Сбросить</button></div>`;
  document.body.append(panel);
  const inputs = [...panel.querySelectorAll("input")], outs = [...panel.querySelectorAll("output")];
  function set(i, v) {
    inputs[i].value = v;
    const value = +inputs[i].value;
    outs[i].textContent = value + rows[i][4];
    rows[i][6](value);
  }
  rows.forEach((r, i) => {
    set(i, saved[i] ?? r[5]);
    inputs[i].oninput = () => {
      set(i, inputs[i].value);
      try { localStorage.setItem(KEY, JSON.stringify(inputs.map(x => +x.value))); } catch {}
    };
  });
  panel.querySelector("button").onclick = () => {
    rows.forEach((r, i) => set(i, r[5]));
    try { localStorage.removeItem(KEY); } catch {}
  };
})();
