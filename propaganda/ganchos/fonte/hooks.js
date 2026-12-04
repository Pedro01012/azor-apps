// Peças dos vídeos de "gancho": gravação real do app (quadros extraídos em /foot/<clip>/), legendas no estilo nativo e textos.
import {ease, prog, lerp, clamp, $, el} from '/kit.js';

export const FOOT = {A: 610, B: 180};   // quadros a 30 fps (1080 x 1090)
const CSS = `
.fl{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;z-index:15}
.fl .bgv{position:absolute;left:-140px;top:-120px;width:1360px;height:2160px;object-fit:cover;filter:blur(38px) brightness(.45) saturate(1.2)}
.fl .mv{position:absolute;left:0;top:415px;width:1080px;height:1090px;transform-origin:50% 50%}
.cap{position:absolute;left:60px;right:60px;text-align:center;font:700 66px/1.12 Geist;letter-spacing:-.02em;color:#fff;z-index:60;
  -webkit-text-stroke:12px #000;paint-order:stroke fill;text-shadow:0 6px 18px rgba(0,0,0,.5)}
.snap{position:absolute;left:0;right:0;height:84px;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;
  font:500 40px Geist;color:#fff;z-index:60;letter-spacing:.01em}
.chipx{position:absolute;left:50%;transform:translateX(-50%);padding:12px 26px;border-radius:999px;background:rgba(10,8,14,.78);
  border:1.5px solid rgba(255,255,255,.14);font:600 30px Geist;color:#f7f3fa;z-index:60;white-space:nowrap}
.chipx i{display:inline-block;width:12px;height:12px;border-radius:50%;background:#ff3fc4;margin-right:12px;vertical-align:2px}
.real{position:absolute;left:0;right:0;bottom:70px;text-align:center;font:500 22px GeistMono;letter-spacing:.24em;color:rgba(247,243,250,.5);z-index:60;text-transform:uppercase}
`;
let styled = false;
const style = () => { if (styled) return; styled = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); };
export const frameURL = (clip, t) => `/foot/${clip}/f${String(clamp(Math.round(t * 30) + 1, 1, FOOT[clip])).padStart(4, '0')}.jpg`;
async function load(img, url) { if (img.dataset.u === url) return; img.dataset.u = url; img.src = url; try { await img.decode(); } catch (e) {} }

// camada de vídeo: fundo desfocado + gravação no centro
export function footLayer(z = 15) {
  style();
  const e = el('div', 'fl', $('stage'), `<img class="bgv"><img class="mv">`); e.style.zIndex = z;
  const bg = e.querySelector('.bgv'), mv = e.querySelector('.mv');
  e.set = async ({clip = 'A', t = 0, o = 1, s = 1, ox = 540, oy = 545, x = 0, y = 0, blur = 0, bright = 1}) => {
    e.style.visibility = o > .002 ? 'visible' : 'hidden'; e.style.opacity = o;
    if (o <= .002) return;
    const u = frameURL(clip, t); await Promise.all([load(mv, u), load(bg, u)]);
    mv.style.transformOrigin = `${ox}px ${oy}px`; mv.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    mv.style.filter = blur > .05 || bright !== 1 ? `blur(${blur}px) brightness(${bright})` : 'none';
  };
  return e;
}
export function cap(html, top) {
  style(); const e = el('div', 'cap', $('stage'), html); e.style.top = top + 'px';
  e.anim = (t, t0, t1, {pop = true} = {}) => { const v = t >= t0 && t < t1; e.style.visibility = v ? 'visible' : 'hidden'; if (!v) return;
    const k = pop ? ease.back(prog(t, t0, t0 + .25)) : 1; e.style.transform = `scale(${lerp(.82, 1, k)})`; };
  return e;
}
export function snap(text, top) { style(); const e = el('div', 'snap', $('stage'), text); e.style.top = top + 'px';
  e.anim = (t, t0, t1) => { e.style.visibility = t >= t0 && t < t1 ? 'visible' : 'hidden'; }; return e; }
export function chipx(html, top) { style(); const e = el('div', 'chipx', $('stage'), `<i></i>${html}`); e.style.top = top + 'px';
  e.anim = (t, t0, t1) => { const v = t >= t0 && t < t1; e.style.visibility = v ? 'visible' : 'hidden'; if (!v) return;
    const k = ease.expo(prog(t, t0, t0 + .4)); e.style.opacity = k * (1 - prog(t, t1 - .2, t1)); e.style.transform = `translateX(-50%) translateY(${(1 - k) * 20}px)`; }; return e; }
export function real(text = 'Gravação real do AZOR') { style(); const e = el('div', 'real', $('stage'), text);
  e.anim = (t, t0, t1) => { e.style.opacity = clamp(prog(t, t0, t0 + .4)) * (1 - prog(t, t1 - .3, t1)); }; return e; }
// mapeia um trecho do vídeo final para um trecho da gravação (com aceleração opcional)
export const seg = (t, a, b, s0, s1) => lerp(s0, s1, clamp((t - a) / (b - a)));
