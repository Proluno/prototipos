/* Área do Assinante — créditos no header: botão com o saldo e o cartão com "Ver usos" e "Comprar créditos".
   Também mostra o saldo baixo, o saldo congelado, a compra contestada e o aviso de bloqueio de uma ação.
   Para ver cada situação, abra a tela com ?creditos=baixo, insuficiente, congelado ou contestada.
   Um só arquivo para todos os headers da plataforma (telas novas, telas capturadas, Hub de Questões,
   barra do editor de produto e editor do site). As telas trazem uma cópia embutida dele
   (bloco com data-embutido). Depois de editar este arquivo, rode "python assets/embutir.py"
   na raiz do repositório para atualizar as cópias. */
(function () {
  var FRANQUIA = 500, RENOVA = '01/01/2027', LIMITE = 100;
  var ESTADOS = { baixo: [38, 542], insuficiente: [3, 577], congelado: [125, 455], contestada: [-75, 455] };
  var ESTADO = (/[?&]creditos=(\w+)/.exec(location.search) || [])[1]; if (!ESTADOS.hasOwnProperty(ESTADO)) ESTADO = '';
  var SALDO = ESTADO ? ESTADOS[ESTADO][0] : 125, USADOS = ESTADO ? ESTADOS[ESTADO][1] : 455;
  var PASTA = '/01-area-do-assinante/', p = location.href.split(/[?#]/)[0], i = p.lastIndexOf(PASTA);
  var BASE = (i < 0 ? '' : p.slice(0, i) + PASTA) + '08-configuracoes/05-creditos/';
  var COMPRAR = BASE + '01-comprar-creditos/index.html', PLANO = BASE + '../../09-ferramentas/07-meu-plano/index.html', SUPORTE = 'https://centralsuporte.proluno.com.br/proluno';

  var CSS = [
    '.ai-credits{box-sizing:border-box;display:inline-flex;align-items:center;gap:8px;flex-shrink:0;height:36px;margin:0;padding:0 14px 0 11px;border:1px solid transparent;border-radius:999px;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(120deg,#F59E0B,#E8761A 45%,#7C3AED) border-box;font-family:Montserrat,sans-serif;font-size:13.5px;font-weight:500;line-height:1;color:#27272a;cursor:pointer;white-space:nowrap;transition:box-shadow .15s}',
    '.ai-credits:hover{box-shadow:0 2px 10px rgba(232,118,26,.18)}',
    '.ai-credits:focus-visible,.ai-pop a:focus-visible{outline:none;box-shadow:0 0 0 2px #fff,0 0 0 4px #c85d0f}',
    '.ai-credits[aria-expanded="true"]{box-shadow:0 2px 12px rgba(124,58,237,.18)}',
    '.ai-credits strong{font-weight:700;color:#18181b;font-variant-numeric:tabular-nums}',
    '.ai-spark{display:block;width:17px;height:17px;flex-shrink:0}',
    '.ai-credits.is-low{border-color:#F59E0B;background:#FEF3C7;color:#92400E}.ai-credits.is-low strong{color:#92400E}',
    '.ai-credits.is-frozen{border-color:#D4D4D8;background:#F4F4F5;color:#52525B}.ai-credits.is-frozen strong{color:#3F3F46}',
    '.ai-credits.is-blocked{border-color:#F87171;background:#FEF2F2;color:#991B1B}.ai-credits.is-blocked strong{color:#991B1B}',
    '.ai-pop-note{margin:0 0 14px;padding:10px 12px;border-radius:8px;font-size:12.5px;line-height:1.5}',
    '.ai-pop-note.is-low{background:#FEF3C7;color:#92400E}.ai-pop-note.is-frozen{background:#F4F4F5;color:#3F3F46}.ai-pop-note.is-blocked{background:#FEF2F2;color:#991B1B}',
    /* aviso de saldo baixo, abaixo do selo */
    '.ai-tip{box-sizing:border-box;position:fixed;z-index:1500;width:300px;max-width:calc(100vw - 16px);padding:14px 40px 14px 16px;border:1px solid #F59E0B;border-radius:12px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.12);font-family:Montserrat,sans-serif;font-size:13px;line-height:1.5;text-align:left;color:#52525b}',
    '.ai-tip strong{display:block;margin-bottom:2px;font-size:14px;font-weight:700;color:#18181b}.ai-tip a{display:inline-flex;align-items:center;gap:5px;margin-top:8px;font-weight:600;color:#c85d0f;text-decoration:underline}',
    '.ai-x{position:absolute;top:8px;right:8px;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:8px;background:none;color:#71717a;cursor:pointer}.ai-x:hover{background:#f4f4f5}',
    /* aviso de bloqueio de uma ação */
    '.ai-lock{box-sizing:border-box;position:fixed;inset:0;z-index:3000;display:flex;padding:16px;overflow-y:auto;background:rgba(17,19,23,.5);font-family:Montserrat,sans-serif}.ai-lock *{box-sizing:border-box}',
    '.ai-lock-box{position:relative;width:100%;max-width:440px;margin:auto;padding:28px;border-radius:14px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.22);font-size:14px;line-height:1.55;text-align:left;color:#52525b}',
    '.ai-lock-ic{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin-bottom:14px;border-radius:12px;background:#FEF3C7;color:#92400E}.ai-lock-ic .ai-spark{width:22px;height:22px}',
    '.ai-lock-ic.is-frozen{background:#F4F4F5;color:#52525B}.ai-lock-ic.is-blocked{background:#FEF2F2;color:#B91C1C}.ai-lock-ic.is-ok{background:linear-gradient(135deg,#FFF4E8,#F1E8FF)}',
    '.ai-lock-box h2{margin:0 0 6px;padding-right:24px;font-size:19px;font-weight:700;line-height:1.3;color:#18181b}.ai-lock-box p{margin:0}',
    '.ai-lock-box dl{margin:18px 0 0;padding:4px 16px;border:1px solid #e4e4e7;border-radius:10px}.ai-lock-box dl div{display:flex;justify-content:space-between;gap:12px;padding:10px 0}.ai-lock-box dl div+div{border-top:1px solid #f4f4f5}',
    '.ai-lock-box dt{color:#71717a}.ai-lock-box dd{margin:0;font-weight:700;color:#18181b;font-variant-numeric:tabular-nums}.ai-lock-box dl .is-miss dd{color:#B91C1C}',
    '.ai-lock-box .ai-keep{margin-top:14px;font-size:13px;color:#71717a}',
    '.ai-lock .ai-pop-actions{margin-top:20px}.ai-lock .ai-pop-actions a,.ai-lock .ai-pop-actions button{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;padding:0 12px;border:1.5px solid #e4e4e7;border-radius:8px;background:#fff;font:600 13.5px/1 Montserrat,sans-serif;color:#1a1a1a;text-decoration:none;cursor:pointer}',
    '.ai-lock .ai-pop-actions .ai-main{background:#E8761A;border-color:#E8761A;color:#fff}.ai-lock .ai-pop-actions .ai-main:hover{background:#c85d0f;border-color:#c85d0f}',
    '.ai-lock a:focus-visible,.ai-lock button:focus-visible,.ai-tip a:focus-visible,.ai-x:focus-visible{outline:none;box-shadow:0 0 0 2px #fff,0 0 0 4px #c85d0f}',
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
  var TRI = '<svg class="ai-spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>';
  var CAD = '<svg class="ai-spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  var FECHA = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  function num(n) { return (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('pt-BR'); }
  function cred(n) { return num(n) + (Math.abs(n) === 1 ? ' crédito' : ' créditos'); }
  function link(url, txt, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + url + '" target="_blank" rel="noopener">' + txt + NOVA + '</a>'; }

  /* Situação do saldo: muda a cor do selo, o cartão e o aviso de bloqueio */
  function situacao() {
    if (ESTADO === 'congelado') return { cls: 'is-frozen', icone: CAD, nome: 'congelados', nota: '<b>Créditos congelados.</b> A assinatura da plataforma está com pagamento pendente.', acao: link(PLANO, 'Regularizar', 'ai-main') };
    if (ESTADO === 'contestada') return { cls: 'is-blocked', icone: TRI, nome: 'bloqueados', nota: '<b>Uso e compras bloqueados.</b> Uma compra de créditos foi contestada no cartão.', acao: link(SUPORTE, 'Falar com o suporte', 'ai-main') };
    var compra = link(COMPRAR, 'Comprar créditos', 'ai-main');
    if (SALDO < LIMITE) return { cls: 'is-low', icone: TRI, nome: 'disponíveis, saldo baixo', nota: '<b>Seu saldo está baixo.</b> Compre créditos para continuar usando as ações com IA.', acao: compra };
    return { cls: '', icone: SPARK, nome: 'disponíveis', nota: '', acao: compra };
  }
  function pintar(b) {
    var s = situacao();
    b.classList.remove('is-low', 'is-frozen', 'is-blocked'); if (s.cls) b.classList.add(s.cls);
    b.setAttribute('aria-label', 'Créditos de IA: ' + num(SALDO) + ' ' + s.nome);
    b.innerHTML = s.icone + '<span><strong>' + num(SALDO) + '</strong><span class="ai-word"> créditos</span></span>';
  }
  function pintarCartao() {
    var s = situacao();
    pop.innerHTML = '<div class="ai-pop-head"><span class="ai-pop-icon">' + SPARK + '</span><div><p class="ai-pop-title" id="aiPopTitle">Créditos de IA</p><p class="ai-pop-sub">Usados nas ferramentas com IA</p></div></div>' +
      (s.nota ? '<p class="ai-pop-note ' + s.cls + '">' + s.nota + '</p>' : '') +
      '<p class="ai-pop-num"><strong>' + num(SALDO) + '</strong> créditos ' + (ESTADO === 'congelado' ? 'congelados' : 'disponíveis') + '</p>' +
      '<div class="ai-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + FRANQUIA + '" aria-valuenow="' + Math.max(0, Math.min(SALDO, FRANQUIA)) + '" aria-label="Créditos disponíveis"><span style="width:' + Math.max(0, Math.min(100, SALDO / FRANQUIA * 100)) + '%"></span></div>' +
      '<div class="ai-pop-meta"><span>' + USADOS + ' usados este mês</span>' + (ESTADO === 'congelado' ? '' : '<span>Renova em ' + RENOVA + '</span>') + '</div>' +
      '<div class="ai-pop-actions">' + link(BASE + 'index.html', 'Ver usos') + s.acao + '</div>';
  }
  pintarCartao();

  function botao(cls) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ai-credits' + (cls ? ' ' + cls : ''); b.setAttribute('data-ai', '');
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    pintar(b);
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
    tirarAviso();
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

  /* Aviso de saldo baixo nas telas da plataforma (a página Créditos tem o próprio aviso) */
  var tip = null;
  function visivel() { return Array.prototype.filter.call(document.querySelectorAll('.ai-credits'), function (b) { return b.offsetWidth; })[0]; }
  function lugar() {
    var b = tip && visivel(); if (!b) { if (tip) tip.style.display = 'none'; return; }
    tip.style.display = ''; var r = b.getBoundingClientRect();
    tip.style.top = (r.bottom + 8) + 'px'; tip.style.left = Math.max(8, Math.min(r.right - tip.offsetWidth, window.innerWidth - tip.offsetWidth - 8)) + 'px';
  }
  function tirarAviso() { if (tip) { tip.remove(); tip = null; } }
  function avisar() {
    tip = document.createElement('div'); tip.className = 'ai-tip'; tip.setAttribute('role', 'status');
    tip.innerHTML = '<strong>Seu saldo está baixo</strong>Restam ' + cred(SALDO) + ' para as ações com IA.<br>' + link(COMPRAR, 'Comprar créditos') + '<button type="button" class="ai-x" aria-label="Fechar aviso">' + FECHA + '</button>';
    tip.querySelector('.ai-x').addEventListener('click', tirarAviso);
    document.body.appendChild(tip); lugar(); window.addEventListener('resize', lugar);
  }

  /* Aviso de bloqueio: aparece quando o saldo não cobre a ação. Nada do que foi preenchido se perde. */
  var trava = null;
  function bloquear(o) {
    if (trava) return;
    var antes = document.activeElement, bg = document.createElement('div'); bg.className = 'ai-lock';
    function sair() { bg.remove(); trava = null; document.removeEventListener('keydown', tecla, true); if (antes && antes.isConnected) antes.focus(); }
    function tecla(e) {
      if (e.key === 'Escape') { e.stopPropagation(); return sair(); }
      if (e.key !== 'Tab') return;
      var f = bg.querySelectorAll('a[href],button'), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    function desenhar() {
      var s = situacao(), livre = ESTADO !== 'congelado' && ESTADO !== 'contestada', ok = livre && SALDO >= o.custo, t, p, linhas = '', acao = s.acao;
      if (ok) { t = 'Créditos adicionados'; p = 'Seu saldo agora é de ' + cred(SALDO) + '. Você já pode continuar de onde parou.'; acao = '<button type="button" class="ai-main" data-ok>Continuar</button>'; }
      else if (ESTADO === 'congelado') { t = 'Seus créditos estão congelados'; p = 'A assinatura da plataforma está com pagamento pendente. Regularize para voltar a usar os créditos.'; }
      else if (ESTADO === 'contestada') { t = 'Uso de créditos bloqueado'; p = 'Uma compra de créditos foi contestada no cartão. O uso e as compras voltam quando a contestação for encerrada.'; }
      else { t = 'Créditos insuficientes'; p = 'Seu saldo não cobre esta ação. Compre créditos para continuar.'; }
      if (!ok) linhas = '<dl><div><dt>' + o.acao + '</dt><dd>' + cred(o.custo) + '</dd></div><div><dt>Seu saldo</dt><dd>' + cred(SALDO) + '</dd></div>' + (livre ? '<div class="is-miss"><dt>Faltam</dt><dd>' + cred(o.custo - SALDO) + '</dd></div>' : '') + '</dl>';
      bg.innerHTML = '<div class="ai-lock-box" role="dialog" aria-modal="true" aria-labelledby="aiLockT"><button type="button" class="ai-x" data-sair aria-label="Fechar">' + FECHA + '</button><span class="ai-lock-ic ' + (ok ? 'is-ok' : s.cls) + '">' + (ok ? SPARK : s.icone) + '</span><h2 id="aiLockT">' + t + '</h2><p>' + p + '</p>' + linhas +
        (ok ? '' : '<p class="ai-keep">O que você preencheu continua nesta tela.</p>') + '<div class="ai-pop-actions"><button type="button" data-sair>Agora não</button>' + acao + '</div></div>';
      bg.querySelector('.ai-main').focus();
    }
    bg.addEventListener('click', function (e) {
      if (e.target === bg || e.target.closest('[data-sair]')) return sair();
      if (e.target.closest('[data-ok]')) { sair(); if (o.aoContinuar) o.aoContinuar(); }
    });
    document.body.appendChild(bg); document.addEventListener('keydown', tecla, true); trava = desenhar; desenhar();
  }
  function atualizar(v) {
    SALDO = v; Array.prototype.forEach.call(document.querySelectorAll('.ai-credits'), pintar); pintarCartao(); tirarAviso(); if (trava) trava();
  }
  /* Compra concluída em outra aba: o saldo muda aqui também */
  window.addEventListener('storage', function (e) { if (e.key === 'pl-creditos-saldo' && ESTADO && e.newValue) atualizar(+e.newValue.split('|')[0]); });
  window.PLCreditos = {
    estado: ESTADO,
    pode: function (custo) { return ESTADO !== 'congelado' && ESTADO !== 'contestada' && SALDO >= custo; },
    bloquear: bloquear,
    comprou: function (v) { atualizar(v); try { localStorage.setItem('pl-creditos-saldo', v + '|' + Date.now()); } catch (e) {} }
  };
  /* Numa tela aberta com ?creditos=..., os links da plataforma mantêm a mesma situação */
  if (ESTADO) window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.getAttribute('href').charAt(0) === '#') return;
    if (a.href.indexOf(PASTA) < 0 || a.href.indexOf('.html') < 0 || /[?&]creditos=/.test(a.href)) return;
    var h = a.href.split('#'); a.href = h[0] + (h[0].indexOf('?') < 0 ? '?' : '&') + 'creditos=' + ESTADO + (h[1] ? '#' + h[1] : '');
  }, true);

  montar();
  var espera = 0;
  new MutationObserver(function () { if (!espera) espera = requestAnimationFrame(function () { espera = 0; montar(); }); }).observe(document.body, { childList: true, subtree: true });
  if (ESTADO === 'baixo' && location.href.indexOf('/05-creditos/') < 0) avisar();
})();
