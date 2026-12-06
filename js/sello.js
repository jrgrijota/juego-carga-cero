// Sello «simulaciencia.es»: etiqueta pequeña en una esquina de la zona de simulación,
// enlazada a la web (a la portada del idioma activo), para que se sepa de dónde viene
// la simulación también cuando otra web la embebe. Detrás de una rayita lleva dos
// iconos que enlazan a las redes de SimulaCiencia (Instagram y Bluesky).
// Estructura: <span class="sc-sello"> <a class="sc-web">logo + texto</a> <i class="sc-sep"> <a class="sc-red">×2 </span>
// (.sc-sello sigue siendo el elemento que se coloca, así valen los ajustes de cada escena).
// Se configura con atributos de la etiqueta <script>:
//   data-contenedor  selector del elemento sobre el que se coloca
//   data-esquina     tl, tc, tr, bl, br (arriba/abajo, izquierda/centro/derecha)
//   data-esquina-movil  esquina con pantalla estrecha (opcional)
//   data-ancho-movil    ancho máximo en px que se considera móvil (por defecto 820)
//   data-margen-derecho  separación del borde derecho en px (por defecto 12), para no tapar un botón
//   data-arriba-movil    con pantalla estrecha, separación del borde superior en px (para dejar libre un rótulo)
(function () {
  var script = document.currentScript;
  var cfg = script ? script.dataset : {};
  var LANGS = { en: 1, ca: 1, eu: 1, gl: 1 };
  var lang = window.i18n && LANGS[window.i18n.lang] ? window.i18n.lang : null;
  var url = 'https://simulaciencia.es/' + (lang ? lang + '/' : '');
  var derecho = (parseInt(cfg.margenDerecho, 10) || 12) + 'px';
  var REDES = [
    ['https://www.instagram.com/simulaciencia/', 'SimulaCiencia · Instagram',
     '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2">' +
     '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>' +
     '<circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none"/></svg>'],
    ['https://bsky.app/profile/did:plc:bw7yiixsdd7rfz3o5ddm3gri', 'SimulaCiencia · Bluesky',
     '<svg viewBox="0 0 600 530" width="15" height="15" aria-hidden="true" fill="currentColor">' +
     '<path d="M135.7 44.3C202.4 94.4 274.1 195.9 300 249.5c25.9-53.6 97.6-155.1 164.3-205.2C512.5 8.1 590.6-19.9 590.6 69.1c0 17.8-10.2 149.2-16.2 170.5-20.8 74.2-96.4 93.1-163.7 81.6 117.6 20 147.5 86.3 82.9 152.6-122.7 125.9-176.4-31.6-190.1-72-2.5-7.4-3.7-10.9-3.7-7.9 0-3-1.2.5-3.7 7.9-13.7 40.4-67.4 197.9-190.1 72-64.6-66.3-34.7-132.6 82.9-152.6-67.3 11.5-142.9-7.4-163.7-81.6C19.6 218.3 9.4 86.9 9.4 69.1c0-89 78.1-61 126.3-24.8z"/></svg>']
  ];

  var POS = {
    tl: 'top:12px;left:12px;right:auto;bottom:auto;transform:none',
    tc: 'top:12px;left:50%;right:auto;bottom:auto;transform:translateX(-50%)',
    tr: 'top:12px;right:' + derecho + ';left:auto;bottom:auto;transform:none',
    bl: 'bottom:12px;left:12px;right:auto;top:auto;transform:none',
    br: 'bottom:12px;right:' + derecho + ';left:auto;top:auto;transform:none'
  };
  var esquina = POS[cfg.esquina] ? cfg.esquina : 'bl';
  var css =
    '.sc-sello{position:absolute;z-index:40;display:flex;align-items:center;gap:2px;' +
    'padding:0 3px 0 0;border-radius:999px;background:rgba(15,23,42,.72);' +
    'border:1px solid rgba(125,211,252,.3);font:600 11px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;' +
    'color:#e0f2fe;white-space:nowrap;opacity:.85;' +
    '-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transition:opacity .15s,border-color .15s;' +
    POS[esquina] + '}' +
    '.sc-sello:hover,.sc-sello:focus-within{opacity:1;border-color:rgba(125,211,252,.7)}' +
    '.sc-sello svg{flex:none;display:block}' +
    '.sc-sello .sc-web{display:flex;align-items:center;gap:6px;padding:4px 7px 4px 6px;color:inherit;text-decoration:none;border-radius:999px}' +
    '.sc-sello .sc-sep{flex:none;inline-size:1px;block-size:14px;background:currentColor;opacity:.35;margin-inline-end:2px}' +
    '.sc-sello .sc-red{flex:none;display:flex;align-items:center;justify-content:center;width:24px;height:24px;' +
    'border-radius:50%;color:inherit;text-decoration:none;transition:background-color .15s}' +
    '.sc-sello .sc-red:hover,.sc-sello .sc-red:focus-visible{background-color:rgba(125,211,252,.2)}' +
    // Si una escena gira el sello en vertical, los iconos de las redes se quedan derechos
    '.sc-sello.sc-vertical .sc-red svg{transform:rotate(90deg)}';
  if (POS[cfg.esquinaMovil]) {
    var movil = POS[cfg.esquinaMovil];
    if (cfg.arribaMovil) movil = movil.replace('top:12px', 'top:' + parseInt(cfg.arribaMovil, 10) + 'px');
    css += '@media (max-width:' + (parseInt(cfg.anchoMovil, 10) || 820) + 'px){.sc-sello{' + movil + '}}';
  }

  function enlace(clase, href, titulo, html) {
    var a = document.createElement('a');
    a.className = clase;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.title = titulo;
    a.innerHTML = html;
    return a;
  }

  function poner() {
    var cont = document.querySelector(cfg.contenedor || 'body');
    if (!cont) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    if (getComputedStyle(cont).position === 'static') cont.style.position = 'relative';
    var sello = document.createElement('span');
    sello.className = 'sc-sello';
    var titulo = window.i18n ? window.i18n.t('Más simulaciones en simulaciencia.es') : 'Más simulaciones en simulaciencia.es';
    sello.appendChild(enlace('sc-web', url, titulo,
      '<svg viewBox="0 0 64 64" width="14" height="14" aria-hidden="true">' +
      '<rect width="64" height="64" rx="14" fill="#0284c7"/>' +
      '<g fill="none" stroke="#fff" stroke-width="4"><ellipse cx="32" cy="32" rx="24" ry="9"/>' +
      '<ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(60 32 32)"/>' +
      '<ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(120 32 32)"/></g>' +
      '<circle cx="32" cy="32" r="5" fill="#00c8ff"/></svg><span>simulaciencia.es</span>'));
    var sep = document.createElement('i');
    sep.className = 'sc-sep';
    sep.setAttribute('aria-hidden', 'true');
    sello.appendChild(sep);
    REDES.forEach(function (r) {
      var a = enlace('sc-red', r[0], r[1], r[2]);
      a.setAttribute('aria-label', r[1]);
      sello.appendChild(a);
    });
    cont.appendChild(sello);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner);
  else poner();
})();
