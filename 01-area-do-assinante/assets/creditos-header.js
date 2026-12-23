/* Área do Assinante — créditos no header: botão com o saldo e o cartão com "Ver usos" e "Comprar créditos".
   Um só arquivo para todos os headers da plataforma (telas novas, telas capturadas, Hub de Questões,
   barra do editor de produto e editor do site). As telas trazem uma cópia embutida dele
   (bloco com data-embutido). Depois de editar este arquivo, rode "python assets/embutir.py"
   na raiz do repositório para atualizar as cópias. */
(function () {
  var SALDO = 125, FRANQUIA = 500, USADOS = 455, RENOVA = '01/01/2027';
  var PASTA = '/01-area-do-assinante/', p = location.href.split(/[?#]/)[0], i = p.lastIndexOf(PASTA);
  var BASE = (i < 0 ? '' : p.slice(0, i) + PASTA) + '08-configuracoes/05-creditos/';

  var CSS = [
    '.ai-credits{box-sizing:border-box;display:inline-flex;align-items:center;gap:8px;flex-shrink:0;height:36px;margin:0;padding:0 14px 0 11px;border:1px solid transparent;border-radius:999px;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(120deg,#F59E0B,#E8761A 45%,#7C3AED) border-box;font-family:Montserrat,sans-serif;font-size:13.5px;font-weight:500;line-height:1;color:#27272a;cursor:pointer;white-space:nowrap;transition:box-shadow .15s}',
    '.ai-credits:hover{box-shadow:0 2px 10px rgba(232,118,26,.18)}',
    '.ai-credits:focus-visible,.ai-pop a:focus-visible{outline:none;box-shadow:0 0 0 2px #fff,0 0 0 4px #c85d0f}',
    '.ai-credits[aria-expanded="true"]{box-shadow:0 2px 12px rgba(124,58,237,.18)}',
    '.ai-credits strong{font-weight:700;color:#18181b;font-variant-numeric:tabular-nums}',
    '.ai-spark{display:block;width:17px;height:17px;flex-shrink:0}',
    /* telas capturadas: header mais baixo */
    '.ai-credits--cap{height:30px;padding:0 12px 0 9px;margin-right:6px;font-size:13px}',
    '.ai-credits--cap .ai-spark{width:16px;height:16px}',
    /* topbar do celular */
    '.ai-credits--mob{position:absolute;top:50%;right:52px;height:32px;padding:0 10px 0 8px;gap:5px;font-size:13px;transform:translateY(-50%)}',
    '.ai-credits--mob .ai-spark{width:15px;height:15px}',
    '.ai-credits--mob .ai-word{display:none}',
    '.mobile-topbar>.ai-credits--mob{right:16px}',
    /* topbar do Hub, vazia no computador */
    'header.topbar.ai-host{display:flex;align-items:center;justify-content:flex-end;padding:0 24px;box-sizing:border-box}',
    '@media (max-width:768px){header.topbar.ai-host>.ai-credits{display:none}}',
    /* barra do editor de produto: não desloca o título, que é centralizado */
    '.ai-side{position:relative;display:flex;align-items:center;flex-shrink:0}',
    '.ai-side>.ai-credits{position:absolute;top:50%;right:calc(100% + 16px);height:32px;transform:translateY(-50%)}',
    '@media (max-width:900px){.ai-side>.ai-credits{display:none}}',
    '.pb-topright>.ai-credits{height:32px;margin-right:4px;font-size:13px}',
    '@media (max-width:480px){.ai-credits--cap .ai-word{display:none}}',
    '.ai-pop{box-sizing:border-box;position:fixed;z-index:2000;width:320px;max-width:calc(100vw - 16px);padding:18px;border:1px solid #e4e4e7;border-radius:12px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.12);font-family:Montserrat,sans-serif;line-height:1.4;text-align:left;color:#1a1a1a}',
    '.ai-pop[hidden]{display:none}.ai-pop *{box-sizing:border-box}',
    '.ai-pop-head{display:flex;align-items:center;gap:10px;margin-bottom:14px}',
    '.ai-pop-icon{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#FFF4E8,#F1E8FF)}',
    '.ai-pop-icon .ai-spark{width:20px;height:20px}',
    '.ai-pop-title{margin:0;font-size:14.5px;font-weight:700;color:#18181b}',
    '.ai-pop-sub{margin:1px 0 0;font-size:12.5px;color:#71717a}',
    '.ai-pop-num{display:flex;align-items:baseline;gap:6px;margin:0 0 8px;font-size:13px;color:#71717a}',
    '.ai-pop-num strong{font-size:26px;font-weight:800;color:#18181b;font-variant-numeric:tabular-nums}',
    '.ai-bar{height:8px;overflow:hidden;border-radius:999px;background:#f4f4f5}',
    '.ai-bar span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#F59E0B,#E8761A 50%,#7C3AED)}',
    '.ai-pop-meta{display:flex;justify-content:space-between;margin:8px 0 16px;font-size:12px;color:#71717a}',
    '.ai-pop-actions{display:grid;grid-template-columns:1fr 1.35fr;gap:8px}',
    '.ai-pop-actions a{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:40px;padding:0 10px;border:1.5px solid #e4e4e7;border-radius:8px;background:#fff;font-size:13.5px;font-weight:600;line-height:1;color:#1a1a1a;text-decoration:none;white-space:nowrap}',
    '.ai-pop-actions a:hover{background:#fafafa;border-color:#d4d4d8}',
    '.ai-pop-actions a.ai-main{background:#E8761A;border-color:#E8761A;color:#fff}',
    '.ai-pop-actions a.ai-main:hover{background:#c85d0f;border-color:#c85d0f}',
    '.ai-ext{width:14px;height:14px;flex-shrink:0;opacity:.85}',
    '.ai-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}'
  ].join('\n');
  var SPARK = '<svg class="ai-spark" viewBox="0 0 24 24" aria-hidden="true"><path fill="url(#aiG)" d="M10 2.5c.4 3.9 2.6 6.1 6.5 6.5-3.9.4-6.1 2.6-6.5 6.5-.4-3.9-2.6-6.1-6.5-6.5 3.9-.4 6.1-2.6 6.5-6.5zM18 13c.25 2.2 1.3 3.25 3.5 3.5-2.2.25-3.25 1.3-3.5 3.5-.25-2.2-1.3-3.25-3.5-3.5 2.2-.25 3.25-1.3 3.5-3.5z"/></svg>';
  var NOVA = '<svg class="ai-ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg><span class="ai-sr"> (abre em nova aba)</span>';

  var style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  var defs = document.createElement('div');
  defs.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="aiG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F59E0B"/><stop offset=".5" stop-color="#E8761A"/><stop offset="1" stop-color="#7C3AED"/></linearGradient></defs></svg>';
  var pop = document.createElement('div');
  pop.className = 'ai-pop'; pop.id = 'aiPop'; pop.hidden = true;
  pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-labelledby', 'aiPopTitle');
  pop.innerHTML = '<div class="ai-pop-head"><span class="ai-pop-icon">' + SPARK + '</span><div><p class="ai-pop-title" id="aiPopTitle">Créditos de IA</p><p class="ai-pop-sub">Usados nas ferramentas com IA</p></div></div>' +
    '<p class="ai-pop-num"><strong>' + SALDO + '</strong> créditos disponíveis</p>' +
    '<div class="ai-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + FRANQUIA + '" aria-valuenow="' + SALDO + '" aria-label="Créditos disponíveis"><span style="width:' + SALDO / FRANQUIA * 100 + '%"></span></div>' +
    '<div class="ai-pop-meta"><span>' + USADOS + ' usados este mês</span><span>Renova em ' + RENOVA + '</span></div>' +
    '<div class="ai-pop-actions"><a href="' + BASE + 'index.html" target="_blank" rel="noopener">Ver usos' + NOVA + '</a>' +
    '<a class="ai-main" href="' + BASE + '01-comprar-creditos/index.html" target="_blank" rel="noopener">Comprar créditos' + NOVA + '</a></div>';

  function botao(cls) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ai-credits' + (cls ? ' ' + cls : ''); b.setAttribute('data-ai', '');
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', 'Créditos de IA: ' + SALDO + ' disponíveis');
    b.innerHTML = SPARK + '<span><strong>' + SALDO + '</strong><span class="ai-word"> créditos</span></span>';
    return b;
  }
  function tem(el) { return el.querySelector(':scope > .ai-credits'); }
  function cada(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  /* Coloca o botão em cada header que ainda não tem. Pode rodar de novo quando a tela refaz o header. */
  function montar() {
    if (!document.body.contains(pop)) { document.body.appendChild(defs); document.body.appendChild(pop); }
    cada('.pl-app-header > .pl-header-btn', function (s) { if (!tem(s.parentElement)) s.parentElement.insertBefore(botao(), s.parentElement.querySelector('.pl-header-btn')); });
    cada('.pl-mobile-topbar > .pl-header-btn', function (s) { if (!tem(s.parentElement)) s.parentElement.insertBefore(botao('ai-credits--mob'), s); });
    cada('button.chakra-menu__menu-button[aria-label="Notificações"]:not([disabled])', function (s) {
      var linha = s.parentElement.parentElement; if (!tem(linha)) linha.insertBefore(botao('ai-credits--cap'), linha.firstChild);
    });
    cada('.mobile-topbar', function (h) { if (!tem(h)) h.appendChild(botao('ai-credits--mob')); });
    cada('header.topbar', function (h) { if (!tem(h)) { h.classList.add('ai-host'); h.appendChild(botao()); } });
    cada('.topbar > .sales-link, a.chakra-button[title="Visualizar Página de Vendas"]', function (l) {
      if (l.parentElement.classList.contains('ai-side')) return;
      var w = document.createElement('div'); w.className = 'ai-side';
      l.parentElement.insertBefore(w, l); w.appendChild(botao()); w.appendChild(l);
    });
    cada('.pb-topright', function (h) { if (!tem(h)) h.insertBefore(botao(), h.firstChild); });
  }

  var cur = null;
  function fechar(foco) { if (pop.hidden) return; pop.hidden = true; if (cur) { cur.setAttribute('aria-expanded', 'false'); if (foco) cur.focus(); } cur = null; }
  function abrir(b) {
    cur = b; b.setAttribute('aria-expanded', 'true'); pop.hidden = false;
    var r = b.getBoundingClientRect(), w = pop.offsetWidth;
    pop.style.top = (r.bottom + 8) + 'px'; pop.style.left = Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8)) + 'px';
  }
  /* Na captura: os scripts das telas capturadas também escutam cliques */
  window.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ai]');
    if (b) { e.preventDefault(); e.stopPropagation(); if (cur === b) fechar(); else { fechar(); abrir(b); } return; }
    if (pop.contains(e.target)) { e.stopPropagation(); return; }
    fechar();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(true); });
  window.addEventListener('resize', function () { fechar(); });
  window.addEventListener('scroll', function () { fechar(); }, { passive: true });

  montar();
  var espera = 0;
  new MutationObserver(function () { if (!espera) espera = requestAnimationFrame(function () { espera = 0; montar(); }); }).observe(document.body, { childList: true, subtree: true });
})();
