/* Site de capacitação – NEP/NSP/CCIH HOSPESC */
(function () {
  'use strict';
  var C = window.CONFIG || {};
  var D = { trilhas: [], treinamentos: [], categorias: [] };
  var main = document.getElementById('conteudo');

  /* ---------- utilitários ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function url(u) { u = String(u || '').trim(); return /^https?:\/\//i.test(u) ? u : ''; }
  function ico(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + esc(n) + '"/></svg>'; }
  function lista(v) {
    if (Array.isArray(v)) return v.filter(Boolean);
    return String(v || '').split(/\r?\n|\|/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function pares(v) {
    if (Array.isArray(v)) return v.map(function (p) { return Array.isArray(p) ? p : String(p).split('::'); })
      .map(function (p) { return [String(p[0] || '').trim(), String(p[1] || '').trim()]; }).filter(function (p) { return p[0]; });
    return lista(v).map(function (l) { var i = l.indexOf('::'); return i < 0 ? [l, ''] : [l.slice(0, i).trim(), l.slice(i + 2).trim()]; });
  }
  function semAcento(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function dataBR(d) { var m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] : String(d || ''); }
  var mem = {};
  function ler(k, padrao) { try { var v = localStorage.getItem('nep-' + k); return v ? JSON.parse(v) : padrao; } catch (e) { return k in mem ? mem[k] : padrao; } }
  function gravar(k, v) { mem[k] = v; try { localStorage.setItem('nep-' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
  function toast(t) {
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 2400);
  }

  /* ---------- banco de dados (Supabase) ---------- */
  var SB = C.supabase || {};
  var temBanco = !!(url(SB.url) && SB.chave);
  function rpc(fn, args) {
    return fetch(String(SB.url).replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: /^sb_publishable_/.test(SB.chave) ? { apikey: SB.chave, 'Content-Type': 'application/json' }
        : { apikey: SB.chave, Authorization: 'Bearer ' + SB.chave, 'Content-Type': 'application/json' },
      body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok) throw new Error((j && (j.message || j.erro)) || ('Erro ' + r.status));
        return j;
      });
    });
  }
  var quizOnline = null; // { codigo: { questoes, notaMin, versao } }
  function carregarQuizOnline() {
    if (!temBanco) { quizOnline = {}; return Promise.resolve(); }
    return rpc('quiz_treinamentos').then(function (l) {
      var m = {}; (l || []).forEach(function (x) { m[x.codigo] = x; }); quizOnline = m;
    }).catch(function () { quizOnline = {}; });
  }

  /* ---------- dados ---------- */
  function carregar() {
    return fetch('dados/conteudo.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  function normalizar(d) {
    D.trilhas = (d.trilhas || []).filter(function (t) { return t.id; })
      .map(function (t) { return { id: String(t.id).trim(), titulo: t.titulo, descricao: t.descricao, icone: t.icone || 'book', cor: /^#[0-9a-f]{3,8}$/i.test(t.cor) ? t.cor : '#0B5FC4', ordem: Number(t.ordem) || 99 }; })
      .sort(function (a, b) { return a.ordem - b.ordem; });
    D.treinamentos = (d.treinamentos || []).filter(function (t) { return t.codigo; }).map(function (t) {
      return {
        codigo: String(t.codigo).trim(), trilha: String(t.trilha || '').trim(), titulo: t.titulo, resumo: t.resumo, pop: t.pop,
        versao: t.versao, publico: String(t.publico || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean),
        tempo: Number(t.tempo) || 0, ativo: String(t.status || '').trim().toLowerCase() === 'ativo', atualizado: t.atualizado,
        porque: t.porque, pontos: lista(t.pontos), faca: lista(t.faca), naofaca: lista(t.naofaca),
        consulta: pares(t.consulta), cards: pares(t.cards), quiz: url(t.quiz_url), popUrl: url(t.pop_url),
        objetivos: lista(t.objetivos), passos: lista(t.passos), casos: pares(t.casos)
      };
    });
    D.categorias = (d.categorias && d.categorias.length) ? d.categorias : [];
  }

  /* ---------- progresso (só neste aparelho) ---------- */
  function feitos() { return ler('feitos', {}); }
  /* situação vinda do banco para quem se identificou: { codigo: 'Em dia' | 'Pendente' | 'Versão anterior' | 'Vencido' } */
  var EU = ler('eu', null), MINHA = null, SITE = null, identOff = false;
  function situacaoBanco(cod) {
    if (!MINHA || !MINHA.obrigacoes) return null;
    var o = MINHA.obrigacoes.filter(function (x) { return x.codigo === cod; })[0];
    return o ? o.situacao : null;
  }
  function feito(cod) { return MINHA ? situacaoBanco(cod) === 'Em dia' : !!feitos()[cod]; }
  function marcar(cod, v) { var f = feitos(); if (v) f[cod] = new Date().toISOString().slice(0, 10); else delete f[cod]; gravar('feitos', f); }
  function categoria() { return ler('categoria', ''); }
  function obrigatorio(t, cat) { return !cat || t.publico.indexOf('TODAS') >= 0 || t.publico.indexOf(cat) >= 0; }
  function trilha(id) { return D.trilhas.filter(function (t) { return t.id === id; })[0]; }
  function daTrilha(id) { return D.treinamentos.filter(function (t) { return t.trilha === id; }); }
  function progresso(lst) {
    var at = lst.filter(function (t) { return t.ativo; });
    var ok = at.filter(function (t) { return feito(t.codigo); }).length;
    return { ok: ok, total: at.length, pct: at.length ? Math.round(ok * 100 / at.length) : 0 };
  }

  /* ---------- componentes ---------- */
  function cardTrilha(tr, cat) {
    var lst = daTrilha(tr.id).filter(function (t) { return obrigatorio(t, cat); });
    var pr = progresso(lst);
    var min = lst.reduce(function (s, t) { return s + (t.ativo ? t.tempo : 0); }, 0);
    return '<a class="card trilha" style="--cor:' + esc(tr.cor) + '" href="#/trilha/' + encodeURIComponent(tr.id) + '">' +
      '<div class="ico">' + ico(tr.icone) + '</div>' +
      '<h3>' + esc(tr.titulo) + '</h3><p>' + esc(tr.descricao) + '</p>' +
      '<div class="meta"><span>' + ico('file') + lst.length + ' treinamento' + (lst.length === 1 ? '' : 's') + '</span>' +
      (min ? '<span>' + ico('clock') + min + ' min</span>' : '') +
      '<span>' + (pr.total ? pr.ok + '/' + pr.total + ' concluídos' : 'Em preparação') + '</span></div>' +
      '<div class="prog" role="progressbar" aria-label="Progresso" aria-valuenow="' + pr.pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pr.pct + '%"></i></div></a>';
  }
  function itemTreino(t, cor) {
    var sb = situacaoBanco(t.codigo);
    var est = !t.ativo ? '<span class="estado breve">Em breve</span>'
      : sb === 'Em dia' || (!MINHA && feito(t.codigo)) ? '<span class="estado feito">' + ico('check') + (MINHA ? ' Em dia' : ' Concluído') + '</span>'
      : sb === 'Versão anterior' || sb === 'Vencido' ? '<span class="estado refazer">Refazer: ' + (sb === 'Vencido' ? 'vencido' : 'POP atualizado') + '</span>'
      : sb === 'Pendente' ? '<span class="estado pendente">Pendente</span>'
      : '<span class="estado novo">Disponível</span>';
    return '<a class="card item' + (t.ativo ? '' : ' inativo') + '" style="--cor:' + esc(cor || '#0B5FC4') + '" href="#/t/' + encodeURIComponent(t.codigo) + '">' +
      '<span class="cod">' + esc(t.codigo) + '</span><span class="tx"><strong>' + esc(t.titulo) + '</strong><small>' + esc(t.pop) + (t.tempo && t.ativo ? ' · ' + t.tempo + ' min' : '') + '</small></span>' + est + '</a>';
  }
  function chipsCategoria(atual, destino) {
    return '<div class="chips" role="group" aria-label="Categoria profissional">' + D.categorias.map(function (c) {
      return '<button class="chip' + (c === atual ? ' sel' : '') + '" data-cat="' + esc(c) + '" data-destino="' + esc(destino) + '" aria-pressed="' + (c === atual) + '">' + esc(c) + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- simulador de urgência (app à parte, em urgencia/) ---------- */
  function cardSimulador() {
    return '<a class="card destaque-sim" href="urgencia/">' +
      '<div class="ico" style="--cor:#D9480F">' + ico('siren') + '</div>' +
      '<div class="txt"><strong>Urgência e Emergência: estudo e simulador clínico</strong>' +
      '<small>Conteúdo AHA 2025, ATLS 11 e SSC 2026, com monitor e ventilador simulados.</small></div>' +
      '<span class="seta">' + ico('arrow') + '</span></a>';
  }

  /* ---------- páginas ---------- */
  function pInicio() {
    var cat = categoria();
    var ativos = D.treinamentos.filter(function (t) { return t.ativo; });
    var novos = ativos.slice().sort(function (a, b) { return String(b.atualizado).localeCompare(String(a.atualizado)); }).slice(0, 3);
    return '<section class="hero"><span class="eyebrow">NSP · CCIH · NEP</span>' +
      '<h1>Capacitação nos protocolos do Hospital dos Pescadores</h1>' +
      '<p>Resumos práticos dos POPs, consulta rápida e quiz de cada treinamento. Faça pelo celular, no seu tempo.</p>' +
      '<button class="hero-busca" data-acao="busca">' + ico('search') + '<span>Buscar um tema, POP ou procedimento…</span></button></section>' +
      '<section class="secao"><div class="secao-cab"><div><h2>Qual é a sua categoria?</h2><p class="sub">Mostramos primeiro os treinamentos obrigatórios para você.</p></div></div>' +
      chipsCategoria(cat, 'minha') + '</section>' +
      bannerTrilhaAtiva() +
      '<section class="secao">' + cardSimulador() + '</section>' +
      (novos.length ? '<section class="secao"><div class="secao-cab"><h2>Novidades</h2></div><div class="lista">' +
        novos.map(function (t) { var tr = trilha(t.trilha); return itemTreino(t, tr && tr.cor); }).join('') + '</div></section>' : '') +
      '<section class="secao"><div class="secao-cab"><h2>Trilhas</h2><a href="#/trilhas">Ver todas ' + ico('arrow') + '</a></div><div class="grade">' +
      D.trilhas.map(function (t) { return cardTrilha(t, ''); }).join('') + '</div></section>';
  }
  function pTrilhas() {
    return '<h1>Trilhas de capacitação</h1><p class="sub">Cada trilha reúne os treinamentos de um tema. Os treinamentos "em breve" ainda estão em preparação pelo NEP.</p>' +
      '<div class="grade" style="margin-top:20px">' + D.trilhas.map(function (t) { return cardTrilha(t, ''); }).join('') + '</div>';
  }
  function pTrilha(id) {
    var tr = trilha(id); if (!tr) return pNaoEncontrado();
    var lst = daTrilha(id), pr = progresso(lst);
    return '<a class="voltar" href="#/trilhas">' + ico('back') + ' Trilhas</a>' +
      '<div class="card pag-cab" style="--cor:' + esc(tr.cor) + '"><div class="linha"><div class="ico" style="--cor:' + esc(tr.cor) + '">' + ico(tr.icone) + '</div><div style="flex:1">' +
      '<h1>' + esc(tr.titulo) + '</h1><p class="sub">' + esc(tr.descricao) + '</p>' +
      '<div class="prog" style="--cor:' + esc(tr.cor) + '"><i style="width:' + pr.pct + '%"></i></div>' +
      '<p class="sub" style="margin-top:6px;font-size:.85rem">' + pr.ok + ' de ' + pr.total + ' treinamentos disponíveis concluídos neste aparelho</p></div></div></div>' +
      (id === 'urgencia' ? '<div style="margin-bottom:16px">' + cardSimulador() + '</div>' : '') +
      '<div class="lista">' + lst.map(function (t) { return itemTreino(t, tr.cor); }).join('') + '</div>';
  }
  function trilhaAtiva() {
    var ta = (MINHA && MINHA.trilhaAtiva) || (SITE && SITE.trilhaAtiva);
    return ta && trilha(ta.trilha) ? { tr: trilha(ta.trilha), msg: ta.mensagem, ate: ta.ate } : null;
  }
  function bannerTrilhaAtiva() {
    var ta = trilhaAtiva(); if (!ta) return '';
    return '<section class="secao"><a class="card destaque-trilha" style="--cor:' + esc(ta.tr.cor) + '" href="' + (EU ? '#/minha' : '#/trilha/' + encodeURIComponent(ta.tr.id)) + '">' +
      '<div class="ico" style="--cor:' + esc(ta.tr.cor) + '">' + ico(ta.tr.icone) + '</div><div class="txt"><small>Trilha do momento</small><strong>' + esc(ta.tr.titulo) + '</strong>' +
      (ta.msg ? '<span>' + esc(ta.msg) + '</span>' : '') + (ta.ate ? '<span>Até ' + esc(dataBR(ta.ate)) + '</span>' : '') + '</div><span class="seta">' + ico('arrow') + '</span></a></section>';
  }
  function pMinhaPessoal() {
    var cat = MINHA.categoria, ta = trilhaAtiva();
    var obr = D.treinamentos.filter(function (t) { return obrigatorio(t, cat); });
    var ativos = obr.filter(function (t) { return t.ativo; });
    var emDia = ativos.filter(function (t) { return situacaoBanco(t.codigo) === 'Em dia'; }).length;
    var html = '<div class="card pag-cab ola"><small class="sub">' + esc(cat) + ' · ' + esc(MINHA.setor) + '</small><h1>Olá, ' + esc(MINHA.primeiroNome) + '!</h1>' +
      '<p class="sub">' + emDia + ' de ' + ativos.length + ' treinamentos disponíveis em dia' + (Number(MINHA.horas12m) ? ' · ' + esc(String(MINHA.horas12m).replace('.', ',')) + ' h de capacitação nos últimos 12 meses' : '') + '</p>' +
      '<div class="prog"><i style="width:' + (ativos.length ? Math.round(emDia * 100 / ativos.length) : 0) + '%"></i></div>' +
      '<p class="mini sub" style="margin-top:10px">Não é ' + esc(MINHA.primeiroNome) + '? <button class="link" data-acao="sair">Trocar profissional</button></p></div>';
    if (ta) {
      var lt = obr.filter(function (t) { return t.trilha === ta.tr.id; });
      var feitosT = lt.filter(function (t) { return t.ativo && situacaoBanco(t.codigo) === 'Em dia'; }).length, ativT = lt.filter(function (t) { return t.ativo; }).length;
      html += '<section class="card bloco trilha-agora" style="--cor:' + esc(ta.tr.cor) + '"><small class="eyebrow-c">Trilha do momento</small>' +
        '<h2 style="display:flex;gap:10px;align-items:center"><span class="ico" style="--cor:' + esc(ta.tr.cor) + ';width:36px;height:36px;font-size:1.1rem">' + ico(ta.tr.icone) + '</span>' + esc(ta.tr.titulo) + '</h2>' +
        (ta.msg ? '<p>' + esc(ta.msg) + '</p>' : '') + (ta.ate ? '<p class="sub">Conclua até ' + esc(dataBR(ta.ate)) + '.</p>' : '') +
        '<p class="sub">' + feitosT + ' de ' + ativT + ' em dia</p>' +
        (lt.length ? '<div class="lista">' + lt.map(function (t) { return itemTreino(t, ta.tr.cor); }).join('') + '</div>' : '<p>Nenhum treinamento desta trilha é obrigatório para a sua categoria.</p>') + '</section>';
    }
    var pend = obr.filter(function (t) { return t.ativo && situacaoBanco(t.codigo) !== 'Em dia' && (!ta || t.trilha !== ta.tr.id); });
    if (pend.length) html += '<section class="secao"><div class="secao-cab"><h2>Outros treinamentos pendentes</h2></div><div class="lista">' +
      pend.map(function (t) { var tr = trilha(t.trilha); return itemTreino(t, tr && tr.cor); }).join('') + '</div></section>';
    var ok = obr.filter(function (t) { return t.ativo && situacaoBanco(t.codigo) === 'Em dia' && (!ta || t.trilha !== ta.tr.id); });
    if (ok.length) html += '<section class="secao"><div class="secao-cab"><h2>Em dia</h2></div><div class="lista">' +
      ok.map(function (t) { var tr = trilha(t.trilha); return itemTreino(t, tr && tr.cor); }).join('') + '</div></section>';
    return html;
  }
  function pMinha() {
    if (EU && MINHA) return pMinhaPessoal();
    var cat = categoria();
    var corpo = '';
    if (cat) {
      var obr = D.treinamentos.filter(function (t) { return obrigatorio(t, cat); });
      var pr = progresso(obr);
      corpo = '<div class="card bloco"><h2>' + esc(cat) + '</h2><p class="sub">' + pr.ok + ' de ' + pr.total + ' treinamentos disponíveis concluídos · ' + obr.length + ' no total para a sua categoria</p>' +
        '<div class="prog"><i style="width:' + pr.pct + '%"></i></div></div>' +
        D.trilhas.map(function (tr) {
          var l = obr.filter(function (t) { return t.trilha === tr.id; });
          if (!l.length) return '';
          return '<section class="secao"><div class="secao-cab"><h2 style="display:flex;gap:10px;align-items:center"><span class="ico" style="--cor:' + esc(tr.cor) + ';width:34px;height:34px;font-size:1.1rem">' + ico(tr.icone) + '</span>' + esc(tr.titulo) + '</h2></div><div class="lista">' +
            l.map(function (t) { return itemTreino(t, tr.cor); }).join('') + '</div></section>';
        }).join('');
    } else {
      corpo = '<div class="card vazio"><div class="ico" style="--cor:#0B5FC4">' + ico('users') + '</div><p>Escolha sua categoria acima para ver seus treinamentos obrigatórios.</p></div>';
    }
    return '<h1>Minha categoria</h1><p class="sub">Escolha sua categoria profissional. A escolha fica salva neste aparelho.</p>' +
      '<div class="secao" style="margin-top:16px">' + chipsCategoria(cat, 'minha') + '</div>' + corpo;
  }
  function pTreino(cod) {
    var t = D.treinamentos.filter(function (x) { return x.codigo === cod; })[0];
    if (!t) return pNaoEncontrado();
    var tr = trilha(t.trilha) || { cor: '#0B5FC4', titulo: 'Trilhas', id: '' };
    var cab = '<a class="voltar" href="#/trilha/' + encodeURIComponent(tr.id) + '">' + ico('back') + ' ' + esc(tr.titulo) + '</a>' +
      '<div class="card pag-cab" style="--cor:' + esc(tr.cor) + '"><span class="badge" style="background:color-mix(in srgb,' + esc(tr.cor) + ' 14%,transparent);color:' + esc(tr.cor) + '">' + esc(t.codigo) + '</span>' +
      '<h1 style="margin-top:10px">' + esc(t.titulo) + '</h1>' + (t.resumo ? '<p class="sub">' + esc(t.resumo) + '</p>' : '') +
      '<div class="badges"><span class="badge">' + ico('file') + esc(t.pop) + (t.versao ? ' · v' + esc(t.versao) : '') + '</span>' +
      (t.tempo ? '<span class="badge">' + ico('clock') + t.tempo + ' min</span>' : '') +
      '<span class="badge">' + ico('users') + esc(t.publico.indexOf('TODAS') >= 0 ? 'Todos os profissionais' : t.publico.join(', ')) + '</span>' +
      (t.atualizado ? '<span class="badge">Atualizado em ' + esc(dataBR(t.atualizado)) + '</span>' : '') + '</div></div>';
    var popBtn = '<a class="btn btn-sec" target="_blank" rel="noopener" href="' + esc(t.popUrl || '#/biblioteca') + '">' + ico('file') + ' Abrir o documento completo</a>';
    if (!t.ativo) {
      return cab + '<div class="card vazio"><div class="ico" style="--cor:' + esc(tr.cor) + '">' + ico('clock') + '</div><h2>Treinamento em preparação</h2>' +
        '<p>O NEP está preparando este conteúdo. Enquanto isso, consulte o documento na Biblioteca.</p><div style="max-width:320px;margin:auto">' + popBtn + '</div></div>';
    }
    var blocos = '';
    if (t.objetivos.length) blocos += '<section class="card bloco"><h2>Ao final você vai saber</h2><ul class="objetivos">' + t.objetivos.map(function (p) { return '<li>' + ico('check') + '<span>' + esc(p) + '</span></li>'; }).join('') + '</ul></section>';
    if (t.porque) blocos += '<section class="card bloco"><h2>Por que importa</h2><div class="callout">' + esc(t.porque) + '</div></section>';
    if (t.pontos.length) blocos += '<section class="card bloco"><h2>Pontos-chave</h2><ol class="pontos">' + t.pontos.map(function (p) { return '<li><span>' + esc(p) + '</span></li>'; }).join('') + '</ol></section>';
    if (t.passos.length) {
      var marc = ler('passos-' + t.codigo, {});
      blocos += '<section class="card bloco"><h2>Passo a passo</h2><p class="sub">Marque cada etapa para treinar a sequência.</p><ol class="passos">' +
        t.passos.map(function (p, i) { return '<li><label><input type="checkbox" data-passo="' + esc(t.codigo) + '" data-i="' + i + '"' + (marc[i] ? ' checked' : '') + '><span class="num">' + (i + 1) + '</span><span>' + esc(p) + '</span></label></li>'; }).join('') + '</ol></section>';
    }
    if (t.faca.length || t.naofaca.length) blocos += '<section class="card bloco"><h2>Na prática</h2><div class="duas">' +
      '<div class="col-faca"><h3>Faça</h3><ul>' + t.faca.map(function (p) { return '<li>' + ico('check') + '<span>' + esc(p) + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="col-nao"><h3>Não faça</h3><ul>' + t.naofaca.map(function (p) { return '<li>' + ico('x') + '<span>' + esc(p) + '</span></li>'; }).join('') + '</ul></div></div></section>';
    if (t.casos.length) blocos += '<section class="card bloco"><h2>Casos práticos</h2><p class="sub">Pense no que você faria e depois veja a conduta.</p><div class="casos">' +
      t.casos.map(function (p, i) { return '<div class="caso"><p class="situacao"><strong>Situação ' + (i + 1) + '.</strong> ' + esc(p[0]) + '</p><details><summary>Ver a conduta</summary><p>' + esc(p[1]) + '</p></details></div>'; }).join('') + '</div></section>';
    if (t.consulta.length) blocos += '<section class="card bloco"><h2>Consulta rápida</h2><div style="overflow-x:auto"><table class="tabela"><thead><tr><th>Item</th><th>Conduta</th></tr></thead><tbody>' +
      t.consulta.map(function (p) { return '<tr><td>' + esc(p[0]) + '</td><td>' + esc(p[1]) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    if (t.cards.length) blocos += '<section class="card bloco"><h2>Revisão rápida</h2><p class="sub">Toque no cartão para ver a resposta.</p><div class="flips">' +
      t.cards.map(function (p) { return '<button class="flip" aria-pressed="false"><div class="flip-in"><div class="flip-f"><small>Pergunta</small><span>' + esc(p[0]) + '</span><small>Toque para virar</small></div><div class="flip-v"><small>Resposta</small><span>' + esc(p[1]) + '</span><small></small></div></div></button>'; }).join('') + '</div></section>';
    blocos += '<section class="card bloco" id="quiz-area" hidden></section>';
    var lateral = '<aside class="lateral"><div class="card acao" id="card-quiz">' + cardQuiz(t) + '</div>' +
      '<div class="card acao">' + popBtn + '</div>' +
      '<div class="card acao" id="card-marcar"' + ((quizOnline && quizOnline[t.codigo]) || MINHA ? ' hidden' : '') + '>' + cardMarcar(t) + '</div></aside>';
    return cab + '<div class="treino"><div>' + blocos + '</div>' + lateral + '</div>';
  }
  function cardMarcar(t) {
    var ok = feito(t.codigo);
    return '<button class="btn ' + (ok ? 'btn-ok' : 'btn-sec') + '" data-acao="concluir" data-cod="' + esc(t.codigo) + '" aria-pressed="' + ok + '">' + ico('check') + (ok ? ' Concluído neste aparelho' : ' Marcar como concluído') + '</button>' +
      '<p>Serve só para acompanhar seu progresso aqui no site.</p>';
  }
  function cardQuiz(t) {
    var q = quizOnline && quizOnline[t.codigo];
    var h = '<h3>Avaliação do treinamento</h3>';
    if (q) {
      var ok = feito(t.codigo), sb = situacaoBanco(t.codigo);
      return h + (ok ? '<p class="selo-ok">' + ico('check') + (MINHA ? ' Você está em dia neste treinamento' : ' Você foi aprovado(a) neste aparelho') + '</p>' : '') +
        (sb === 'Versão anterior' || sb === 'Vencido' ? '<p class="selo-refazer">' + (sb === 'Vencido' ? 'Sua aprovação venceu.' : 'O POP foi atualizado.') + ' Refaça a avaliação.</p>' : '') +
        '<button class="btn btn-pri" data-acao="avaliar" data-cod="' + esc(t.codigo) + '">' + ico('play') + (ok ? ' Refazer a avaliação' : ' Fazer a avaliação') + '</button>' +
        '<p>' + esc(q.questoes) + ' questões · nota mínima ' + esc(q.notaMin) + '%. ' + (EU ? 'O resultado fica registrado para ' + esc(EU.nome) + '.' : 'Identifique-se com o COREN e o nome completo: o resultado é o registro oficial do NEP.') + '</p>';
    }
    if (quizOnline === null) return h + '<span class="btn btn-pri" aria-disabled="true">Carregando…</span>';
    if (t.quiz) {
      return h + '<a class="btn btn-pri" href="' + esc(t.quiz) + '" target="_blank" rel="noopener">' + ico('play') + ' Fazer o quiz</a>' +
        '<button class="btn btn-sec" style="margin-top:8px" data-acao="quiz-aqui" data-url="' + esc(t.quiz) + '">Responder nesta página</button>' +
        '<p>Nota mínima: ' + esc(C.notaMinima || 70) + '%.</p>';
    }
    return h + '<span class="btn btn-pri" aria-disabled="true">' + ico('play') + ' Avaliação em preparação</span><p>Enquanto isso, estude o conteúdo e o documento completo.</p>';
  }

  /* ---------- avaliação online ---------- */
  var AV = null;
  function areaAval() { return document.getElementById('quiz-area'); }
  function abrirAvaliacao(cod) {
    var t = D.treinamentos.filter(function (x) { return x.codigo === cod; })[0], area = areaAval();
    if (!t || !area) return;
    var id = ler('ident', null);
    AV = { cod: cod, titulo: t.titulo };
    area.hidden = false;
    if (EU && !identOff) { AV.token = EU.token; AV.nome = EU.nome; carregarQuestoes(); area.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    area.innerHTML = '<h2>Avaliação: ' + esc(t.titulo) + '</h2>' +
      '<form class="av-ident" data-form="ident" novalidate>' +
      '<p class="sub">Informe os dados do seu cadastro no hospital. Eles registram que você fez o treinamento.</p>' +
      '<div class="campos"><label>COREN (só os números)<input name="coren" inputmode="numeric" autocomplete="off" required value="' + esc(id && id.coren || '') + '"></label>' +
      '<label>Nome completo<input name="nome" autocomplete="name" required value="' + esc(id && id.nome || '') + '"></label></div>' +
      '<label class="lembrar"><input type="checkbox" name="lembrar"' + (id ? ' checked' : '') + '> Lembrar neste aparelho (não marque em computador compartilhado)</label>' +
      '<p class="erro-form" role="alert" hidden></p>' +
      '<button class="btn btn-pri" type="submit">Começar a avaliação</button></form>';
    area.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function erroForm(form, msg) { var e = form.querySelector('.erro-form'); e.textContent = msg; e.hidden = !msg; }
  function enviarIdent(form) {
    var coren = form.coren.value.replace(/\D/g, ''), nome = form.nome.value.replace(/\s+/g, ' ').trim();
    if (coren.length < 2) return erroForm(form, 'Informe o número do COREN.');
    if (nome.split(' ').filter(function (p) { return p.length > 1; }).length < 2) return erroForm(form, 'Informe o nome completo.');
    if (form.lembrar.checked) gravar('ident', { coren: coren, nome: nome });
    else { try { localStorage.removeItem('nep-ident'); } catch (e) { /* ok */ } delete mem.ident; }
    AV.coren = coren; AV.nome = nome;
    carregarQuestoes();
  }
  function carregarQuestoes() {
    var area = areaAval(), coren = AV.coren, nome = AV.nome;
    area.innerHTML = '<h2>Avaliação: ' + esc(AV.titulo) + '</h2><div class="carregando">Carregando as questões…</div>';
    rpc('quiz_questoes', { p_codigo: AV.cod }).then(function (d) {
      if (!d || !d.ok) throw new Error(d && d.erro || 'Não foi possível carregar as questões.');
      AV.questoes = d.questoes;
      area.innerHTML = '<h2>Avaliação: ' + esc(AV.titulo) + '</h2>' +
        (AV.token ? '<p class="sub">' + esc(nome) + ' · <button type="button" class="link" data-acao="sair">não sou eu</button></p>'
          : '<p class="sub">' + esc(nome.toUpperCase()) + ' · COREN ' + esc(coren) + ' · <button type="button" class="link" data-acao="avaliar" data-cod="' + esc(AV.cod) + '">trocar</button></p>') +
        '<form data-form="respostas"><ol class="av-questoes">' + d.questoes.map(function (q) {
          return '<li><fieldset><legend>' + esc(q.pergunta) + '</legend>' + q.alternativas.map(function (a, i) {
            var l = 'ABCD'[i];
            return '<label class="alt"><input type="radio" name="q' + esc(q.n) + '" value="' + l + '"><span class="letra">' + l + '</span><span>' + esc(a) + '</span></label>';
          }).join('') + '</fieldset></li>';
        }).join('') + '</ol><p class="erro-form" role="alert" hidden></p>' +
        '<button class="btn btn-pri" type="submit">Enviar respostas</button></form>';
    }).catch(function (e) {
      area.innerHTML = '<h2>Avaliação</h2><div class="aviso">' + esc(e.message) + '</div>';
    });
  }
  function enviarRespostas(form) {
    var resp = {}, falta = 0;
    AV.questoes.forEach(function (q) {
      var m = form.querySelector('input[name="q' + q.n + '"]:checked');
      if (m) resp[q.n] = m.value; else falta++;
    });
    if (falta) return erroForm(form, 'Falta responder ' + falta + (falta === 1 ? ' questão.' : ' questões.'));
    var bt = form.querySelector('button[type="submit"]'); bt.disabled = true; bt.textContent = 'Enviando…';
    var envio = AV.token ? rpc('quiz_enviar', { p_token: AV.token, p_codigo: AV.cod, p_respostas: resp })
      : rpc('quiz_registrar', { p_codigo: AV.cod, p_coren: AV.coren, p_nome: AV.nome, p_respostas: resp });
    envio.then(function (r) {
      if (r && r.sessao === false) { sair(true); throw new Error(r.erro); }
      if (!r || !r.ok) throw new Error(r && r.erro || 'Não foi possível registrar.');
      if (r.aprovado) marcar(AV.cod, true);
      if (EU) atualizarMinha();
      var porN = {}; AV.questoes.forEach(function (q) { porN[q.n] = q; });
      var area = areaAval();
      area.innerHTML = '<h2>Resultado</h2>' +
        '<div class="av-res ' + (r.aprovado ? 'ok' : 'nao') + '"><strong>' + esc(String(r.nota).replace('.', ',').replace(/,0$/, '')) + '%</strong>' +
        '<span>' + (r.aprovado ? 'Aprovado(a)! Seu treinamento foi registrado.' : 'Não atingiu a nota mínima de ' + esc(r.notaMin) + '%.') + '</span>' +
        '<small>' + esc(r.acertos) + ' de ' + esc(r.total) + ' acertos</small></div>' +
        (r.aviso ? '<div class="aviso" style="margin-top:12px">' + esc(r.aviso) + '</div>' : '') +
        '<h3 style="margin-top:20px">Correção</h3><ol class="av-correcao">' + r.correcao.map(function (c) {
          var q = porN[c.n] || { pergunta: '', alternativas: [] };
          var txt = function (l) { var i = 'ABCD'.indexOf(l); return i < 0 ? '(sem resposta)' : l + ') ' + (q.alternativas[i] || ''); };
          return '<li class="' + (c.acertou ? 'certo' : 'errado') + '"><p class="perg">' + esc(q.pergunta) + '</p>' +
            '<p>' + (c.acertou ? ico('check') : ico('x')) + ' Sua resposta: ' + esc(txt(c.resposta)) + '</p>' +
            (c.acertou ? '' : '<p class="correta">Correta: ' + esc(txt(c.correta)) + '</p>') +
            (c.comentario ? '<p class="coment">' + esc(c.comentario) + '</p>' : '') + '</li>';
        }).join('') + '</ol>' +
        (r.aprovado ? '<a class="btn btn-sec" href="#/indicadores">Ver os indicadores de capacitação</a>'
          : '<button class="btn btn-pri" data-acao="avaliar" data-cod="' + esc(AV.cod) + '">Revisar e refazer a avaliação</button>');
      var cq = document.getElementById('card-quiz'), t = D.treinamentos.filter(function (x) { return x.codigo === AV.cod; })[0];
      if (cq && t) cq.innerHTML = cardQuiz(t);
      area.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }).catch(function (e) {
      bt.disabled = false; bt.textContent = 'Enviar respostas'; erroForm(form, e.message);
    });
  }

  /* ---------- indicadores ---------- */
  function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
  function barra(p) {
    var cls = p >= 80 ? 'bom' : p >= 50 ? 'medio' : 'baixo';
    return '<div class="barra ' + cls + '" role="img" aria-label="' + p + '%"><i style="width:' + p + '%"></i></div><span class="pct">' + p + '%</span>';
  }
  function pIndicadores() {
    return '<h1>Indicadores de capacitação</h1><p class="sub">Quanto da equipe está em dia com os treinamentos obrigatórios da sua categoria. Os números se atualizam a cada avaliação feita no site.</p>' +
      '<div id="ind"><div class="carregando">Carregando…</div></div>';
  }
  var IND = null;
  function carregarIndicadores() {
    var alvo = document.getElementById('ind');
    if (!temBanco) { alvo.innerHTML = '<div class="card vazio"><h2>Indicadores ainda não configurados</h2><p>O NEP precisa ligar o banco de dados do site (arquivo config.js).</p></div>'; return; }
    rpc('indicadores_completos').catch(function () { return rpc('indicadores'); }).then(function (d) { IND = d; renderIndicadores(); })
      .catch(function () { alvo.innerHTML = '<div class="card vazio"><h2>Não foi possível carregar os indicadores</h2><p>Verifique a conexão e tente novamente.</p></div>'; });
  }
  function renderIndicadores() {
    var alvo = document.getElementById('ind'); if (!alvo || !IND) return;
    var cat = ler('ind-cat', 'Todas');
    var cats = []; IND.grupos.forEach(function (g) { if (cats.indexOf(g.categoria) < 0) cats.push(g.categoria); });
    if (cat !== 'Todas' && cats.indexOf(cat) < 0) cat = 'Todas';
    var G = IND.grupos.filter(function (g) { return cat === 'Todas' || g.categoria === cat; });
    var tot = G.reduce(function (a, g) { a.p += g.profissionais; a.o += g.obrigacoes; a.e += g.emDia; a.c += g.completos; return a; }, { p: 0, o: 0, e: 0, c: 0 });
    var setores = {};
    G.forEach(function (g) { var s = setores[g.setor] = setores[g.setor] || { p: 0, o: 0, e: 0, c: 0 }; s.p += g.profissionais; s.o += g.obrigacoes; s.e += g.emDia; s.c += g.completos; });
    var nomesS = Object.keys(setores).sort(function (a, b) { return a === 'Outros setores' ? 1 : b === 'Outros setores' ? -1 : a.localeCompare(b, 'pt-BR'); });
    var titulos = {}; IND.treinamentos.forEach(function (t) { titulos[t.codigo] = t; });
    var porT = {};
    IND.porTreino.filter(function (x) { return cat === 'Todas' || x.categoria === cat; }).forEach(function (x) {
      var t = porT[x.codigo] = porT[x.codigo] || { o: 0, e: 0, d: 0 }; t.o += x.obrigacoes; t.e += x.emDia; t.d += x.desatualizado;
    });
    var mesAtual = IND.meses[IND.meses.length - 1] || { avaliacoes: 0, aprovacoes: 0 };
    var maxM = Math.max.apply(null, IND.meses.map(function (m) { return m.avaliacoes; }).concat([1]));
    var nomeMes = function (m) { var p = m.split('-'); return ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][+p[1] - 1] + '/' + p[0].slice(2); };
    alvo.innerHTML =
      '<div class="chips" role="group" aria-label="Categoria" style="margin:16px 0">' + ['Todas'].concat(cats).map(function (c) {
        return '<button class="chip" data-indcat="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c === 'Todas' ? 'Toda a equipe' : c) + '</button>';
      }).join('') + '</div>' +
      '<div class="kpis">' +
        '<div class="card kpi"><small>Obrigações em dia</small><strong>' + pct(tot.e, tot.o) + '%</strong><span>' + tot.e + ' de ' + tot.o + '</span></div>' +
        '<div class="card kpi"><small>Profissionais com tudo em dia</small><strong>' + pct(tot.c, tot.p) + '%</strong><span>' + tot.c + ' de ' + tot.p + '</span></div>' +
        '<div class="card kpi"><small>Avaliações neste mês</small><strong>' + mesAtual.avaliacoes + '</strong><span>' + mesAtual.aprovacoes + ' aprovações</span></div>' +
      '</div>' +
      '<section class="card bloco"><h2>Por setor</h2><div style="overflow-x:auto"><table class="tabela ind"><thead><tr><th>Setor</th><th class="num">Profissionais</th><th>Obrigações em dia</th><th class="num">Com tudo em dia</th></tr></thead><tbody>' +
        nomesS.map(function (n) { var s = setores[n]; return '<tr><td class="nome">' + esc(n) + '</td><td class="num" data-rot="profissionais">' + s.p + '</td><td class="bar">' + barra(pct(s.e, s.o)) + '</td><td class="num" data-rot="com tudo em dia">' + s.c + '</td></tr>'; }).join('') +
      '</tbody></table></div></section>' +
      '<section class="card bloco"><h2>Por treinamento</h2><div style="overflow-x:auto"><table class="tabela ind"><thead><tr><th>Treinamento</th><th>Em dia</th><th class="num">Avaliações</th><th class="num">Nota média</th></tr></thead><tbody>' +
        Object.keys(porT).sort().map(function (c) {
          var x = porT[c], t = titulos[c] || {};
          return '<tr><td class="nome"><a href="#/t/' + encodeURIComponent(c) + '">' + esc(c) + '</a> ' + esc(t.titulo || '') + (x.d ? '<br><small class="sub">' + x.d + ' com versão anterior ou vencida</small>' : '') + '</td>' +
            '<td class="bar">' + barra(pct(x.e, x.o)) + '</td><td class="num" data-rot="avaliações">' + esc(t.avaliacoes || 0) + '</td><td class="num" data-rot="nota média">' + (t.notaMedia == null ? '–' : esc(t.notaMedia) + '%') + '</td></tr>';
        }).join('') +
      '</tbody></table></div></section>' +
      '<section class="card bloco"><h2>Avaliações por mês</h2><div class="meses">' + IND.meses.map(function (m) {
        return '<div class="mes"><div class="col" title="' + m.avaliacoes + ' avaliações, ' + m.aprovacoes + ' aprovações"><i class="av" style="height:' + pct(m.avaliacoes, maxM) + '%"></i><i class="ap" style="height:' + pct(m.aprovacoes, maxM) + '%"></i></div><b>' + m.avaliacoes + '</b><small>' + nomeMes(m.mes) + '</small></div>';
      }).join('') + '</div><p class="legenda"><span class="lg av"></span> avaliações <span class="lg ap"></span> aprovações</p></section>' +
      secaoFrequencia(cat) +
      '<p class="mini sub">Em dia = aprovado na versão atual do POP há menos de 12 meses. Setores com menos de ' + esc(IND.grupoMinimo) + ' profissionais aparecem juntos em "Outros setores" para não identificar ninguém. Atualizado em ' + esc(dataBR(IND.atualizadoEm)) + ' às ' + esc(String(IND.atualizadoEm).slice(11, 16)) + '.</p>';
  }

  function secaoFrequencia(cat) {
    var F = IND.frequencia; if (!F) return '';
    var G = F.grupos.filter(function (g) { return cat === 'Todas' || g.categoria === cat; });
    var tot = G.reduce(function (a, g) { a.p += g.profissionais; a.q += g.participaram; a.h += Number(g.horas); return a; }, { p: 0, q: 0, h: 0 });
    var S = {}; G.forEach(function (g) { var x = S[g.setor] = S[g.setor] || { p: 0, q: 0, h: 0 }; x.p += g.profissionais; x.q += g.participaram; x.h += Number(g.horas); });
    var nomes = Object.keys(S).sort(function (a, b) { return a === 'Outros setores' ? 1 : b === 'Outros setores' ? -1 : a.localeCompare(b, 'pt-BR'); });
    var hh = function (n) { return String(Math.round(n * 10) / 10).replace('.', ','); };
    return '<h2 style="margin-top:28px">Frequência em capacitações</h2><p class="sub">Capacitações registradas pelo NEP nos últimos 12 meses (presenciais, palestras, simulações e outras), além das avaliações do site.</p>' +
      '<div class="kpis" style="margin-top:12px">' +
        '<div class="card kpi"><small>Capacitações realizadas</small><strong>' + esc(F.capacitacoes) + '</strong><span>nos últimos 12 meses</span></div>' +
        '<div class="card kpi"><small>Profissionais que participaram</small><strong>' + pct(tot.q, tot.p) + '%</strong><span>' + tot.q + ' de ' + tot.p + '</span></div>' +
        '<div class="card kpi"><small>Horas de capacitação</small><strong>' + hh(tot.h) + ' h</strong><span>' + (tot.p ? hh(tot.h / tot.p) : '0') + ' h por profissional</span></div>' +
      '</div>' +
      '<section class="card bloco"><h2>Participação por setor</h2><div style="overflow-x:auto"><table class="tabela ind"><thead><tr><th>Setor</th><th>Participaram</th><th class="num">Horas por profissional</th></tr></thead><tbody>' +
        nomes.map(function (n) { var x = S[n]; return '<tr><td class="nome">' + esc(n) + '</td><td class="bar">' + barra(pct(x.q, x.p)) + '</td><td class="num" data-rot="h por profissional">' + (x.p ? hh(x.h / x.p) : '0') + '</td></tr>'; }).join('') +
      '</tbody></table></div></section>' +
      (F.recentes.length ? '<section class="card bloco"><h2>Capacitações recentes</h2><ul class="recentes">' + F.recentes.map(function (c) {
        return '<li><strong>' + esc(c.titulo) + '</strong><span>' + esc(dataBR(c.data)) + ' · ' + esc(String(c.cargaHoraria).replace('.', ',').replace(/,0$/, '')) + ' h · ' + esc(c.modalidade) +
          ' · ' + esc(c.participantes) + ' participantes' + (c.setores && c.setores.length ? ' · ' + esc(c.setores.join(', ')) : '') + '</span></li>';
      }).join('') + '</ul></section>' : '');
  }

  /* ---------- identificação na entrada ---------- */
  function atualizarChip() {
    var c = document.getElementById('chipEu'); if (!c) return;
    c.hidden = !temBanco || identOff;
    c.innerHTML = ico('user') + '<span>' + (EU ? esc(EU.primeiroNome || EU.nome) : 'Identificar-se') + '</span>';
    c.setAttribute('href', EU ? '#/minha' : '#/');
    c.setAttribute('data-acao', EU ? '' : 'identificar');
  }
  function atualizarMinha() {
    if (!EU) return Promise.resolve();
    return rpc('minha_situacao', { p_token: EU.token }).then(function (m) {
      if (!m || !m.ok) { sair(true); return; }
      MINHA = m; EU.nome = m.nome; EU.primeiroNome = m.primeiroNome; gravar('eu', EU);
      if (m.categoria) gravar('categoria', m.categoria);
    });
  }
  function sair(abrir) {
    EU = null; MINHA = null;
    try { localStorage.removeItem('nep-eu'); } catch (e) { /* ok */ } delete mem.eu;
    atualizarChip();
    if (abrir) abrirPortao(); else rota();
  }
  function fecharPortao() { var p = document.getElementById('portao'); if (p) p.remove(); document.body.classList.remove('com-portao'); }
  function abrirPortao(passo, extra) {
    fecharPortao();
    var d = document.createElement('div'); d.id = 'portao'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'portaoTit');
    var corpo;
    if (passo === 'nome') {
      corpo = '<h2 id="portaoTit">Não encontramos esse COREN</h2><p>O COREN <b>' + esc(extra.coren) + '</b> não está na lista do NEP. Digite seu nome completo para procurarmos você.</p>' +
        '<form data-form="portao-nome"><label>Nome completo<input name="nome" autocomplete="name" required></label>' +
        '<p class="erro-form" role="alert" hidden></p><button class="btn btn-pri" type="submit">Procurar meu nome</button></form>' +
        '<p class="mini"><button class="link" data-acao="identificar">Corrigir o COREN</button></p>';
    } else if (passo === 'confirmar') {
      corpo = '<h2 id="portaoTit">Você é ' + esc(extra.nome) + '?</h2><p>' + esc(extra.categoria) + ' · ' + esc(extra.setor) + '</p>' +
        '<button class="btn btn-pri" data-acao="portao-sim">Sim, sou eu</button><button class="btn btn-sec" style="margin-top:8px" data-acao="identificar">Não sou eu</button>';
    } else if (passo === 'nao-achou') {
      corpo = '<h2 id="portaoTit">Não encontramos você na lista</h2><p>' + esc(extra.msg) + '</p><p>Procure o NEP para ser incluído(a). Enquanto isso, você pode estudar os conteúdos, mas as avaliações não serão registradas no seu nome.</p>' +
        '<button class="btn btn-pri" data-acao="identificar">Tentar de novo</button><button class="btn btn-sec" style="margin-top:8px" data-acao="sem-identificacao">Continuar sem identificação</button>';
    } else {
      corpo = '<h2 id="portaoTit">Bem-vindo(a) à Educação Permanente</h2><p>Digite o número do seu COREN para ver os seus treinamentos e registrar as suas avaliações.</p>' +
        '<form data-form="portao-coren"><label>COREN (só os números)<input name="coren" inputmode="numeric" autocomplete="off" required></label>' +
        '<p class="erro-form" role="alert" hidden></p><button class="btn btn-pri" type="submit">Entrar</button></form>' +
        '<p class="mini"><button class="link" data-acao="sem-identificacao">Continuar sem identificação</button></p>';
    }
    d.innerHTML = '<div class="portao-card card"><img src="assets/logo-hospesc.png" alt="HOSPESC" width="150" height="38">' + corpo + '</div>';
    document.body.appendChild(d); document.body.classList.add('com-portao');
    var f = d.querySelector('input'); if (f) f.focus(); else { var b = d.querySelector('button'); if (b) b.focus(); }
    abrirPortao.ultimo = extra || {};
  }
  function respostaIdentificar(r, coren) {
    if (!r || !r.ok) throw new Error(r && r.erro || 'Não foi possível identificar.');
    if (r.status === 'identificado') { abrirPortao('confirmar', r); return; }
    if (r.status === 'pedir_nome') { abrirPortao('nome', { coren: coren }); return; }
    if (r.status === 'ambiguo') throw new Error('Há mais de uma pessoa com esse nome. Digite o nome completo, como está no seu cadastro.');
    abrirPortao('nao-achou', { msg: 'Não achamos o COREN ' + coren + ' nem esse nome na lista de profissionais.' });
  }
  function confirmarEu() {
    var r = abrirPortao.ultimo;
    EU = { token: r.token, nome: r.nome, primeiroNome: r.primeiroNome, categoria: r.categoria, setor: r.setor };
    gravar('eu', EU);
    try { sessionStorage.removeItem('nep-sem-id'); } catch (e) { /* ok */ }
    fecharPortao(); atualizarChip();
    atualizarMinha().then(function () {
      if (!location.hash || location.hash === '#/' || location.hash === '#') location.hash = '#/minha'; else rota();
      toast('Olá, ' + (EU && EU.primeiroNome || '') + '!');
    });
  }
  function iniciarIdentidade() {
    if (!temBanco) return Promise.resolve();
    var site = rpc('site_publico').then(function (s) { SITE = s; }).catch(function () { identOff = true; });
    return site.then(function () {
      atualizarChip();
      if (identOff) return;
      if (EU) return atualizarMinha().then(function () {
        if (!EU) return;
        if (!location.hash || location.hash === '#/' || location.hash === '#') location.hash = '#/minha'; else rota();
      });
      var pulou = false; try { pulou = sessionStorage.getItem('nep-sem-id') === '1'; } catch (e) { /* ok */ }
      rota();
      if (!pulou) abrirPortao();
    });
  }

  function pBiblioteca() {
    var id = encodeURIComponent(C.pastaBiblioteca || '');
    return '<h1>Biblioteca de documentos</h1><p class="sub">POPs, protocolos, rotinas e impressos em vigor no HOSPESC, sempre na versão mais recente.</p>' +
      '<div class="card bloco"><iframe class="drive" title="Documentos publicados" src="https://drive.google.com/embeddedfolderview?id=' + id + '#list" loading="lazy"></iframe>' +
      '<p style="margin-top:12px"><a class="btn btn-sec" style="width:auto" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/' + id + '">' + ico('book') + ' Abrir a pasta no Google Drive</a></p>' +
      '<div class="aviso">Se a lista não aparecer, a pasta precisa estar compartilhada como "Qualquer pessoa com o link pode ver". Use sempre a versão da biblioteca; cópias impressas antigas podem estar desatualizadas.</div></div>';
  }
  function pNaoEncontrado() { return '<div class="card vazio"><h2>Página não encontrada</h2><p><a href="#/">Voltar ao início</a></p></div>'; }

  /* ---------- roteador ---------- */
  function rota() {
    var h = decodeURIComponent((location.hash || '#/').slice(1));
    var p = h.split('/').filter(Boolean);
    var html, ativo = 'inicio';
    if (!p.length) html = pInicio();
    else if (p[0] === 'trilhas') { html = pTrilhas(); ativo = 'trilhas'; }
    else if (p[0] === 'trilha') { html = pTrilha(p[1]); ativo = 'trilhas'; }
    else if (p[0] === 't') { html = pTreino(p[1]); ativo = 'trilhas'; }
    else if (p[0] === 'minha') { if (p[1]) gravar('categoria', p[1]); html = pMinha(); ativo = 'minha'; }
    else if (p[0] === 'biblioteca') { html = pBiblioteca(); ativo = 'biblioteca'; }
    else if (p[0] === 'indicadores') { html = pIndicadores(); ativo = 'indicadores'; }
    else html = pNaoEncontrado();
    main.innerHTML = html;
    document.querySelectorAll('[data-rota]').forEach(function (a) { a.classList.toggle('ativo', a.getAttribute('data-rota') === ativo); });
    window.scrollTo(0, 0);
    if (p[0] === 'indicadores') carregarIndicadores();
    var h1 = main.querySelector('h1'); document.title = (h1 ? h1.textContent + ' – ' : '') + 'Educação Permanente HOSPESC';
  }

  /* ---------- busca ---------- */
  var dlg = document.getElementById('dlgBusca'), campo = document.getElementById('campoBusca'), res = document.getElementById('resultadosBusca');
  function abrirBusca() { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); campo.value = ''; mostrarBusca(''); campo.focus(); }
  function destacar(txt, termos) {
    var s = esc(txt);
    termos.forEach(function (t) {
      if (t.length < 2) return;
      var base = semAcento(txt), out = '', i = 0, j;
      // destaca respeitando acentos: mapeia posições no texto sem acento
      j = base.indexOf(t);
      if (j < 0) return;
      out = esc(txt.slice(0, j)) + '<mark>' + esc(txt.slice(j, j + t.length)) + '</mark>' + esc(txt.slice(j + t.length));
      s = out; i++;
    });
    return s;
  }
  function mostrarBusca(q) {
    var termos = semAcento(q).split(/\s+/).filter(function (x) { return x.length > 1; });
    if (!termos.length) { res.innerHTML = '<div class="nada">Digite um tema, código ou número de POP.</div>'; return; }
    var achados = D.treinamentos.map(function (t) {
      var tr = trilha(t.trilha);
      var alvo = semAcento([t.codigo, t.titulo, t.resumo, t.pop, tr && tr.titulo, t.pontos.join(' '), t.passos.join(' '), t.objetivos.join(' '), t.faca.join(' '), t.naofaca.join(' '), t.consulta.map(function (p) { return p.join(' '); }).join(' ')].join(' '));
      var nota = termos.every(function (x) { return alvo.indexOf(x) >= 0; }) ? (semAcento(t.titulo).indexOf(termos[0]) >= 0 ? 2 : 1) + (t.ativo ? 1 : 0) : 0;
      return { t: t, tr: tr, nota: nota };
    }).filter(function (x) { return x.nota; }).sort(function (a, b) { return b.nota - a.nota; }).slice(0, 12);
    res.innerHTML = achados.length ? achados.map(function (x) {
      return '<a href="#/t/' + encodeURIComponent(x.t.codigo) + '"><strong>' + destacar(x.t.titulo, termos) + '</strong><small>' + esc(x.t.codigo) + ' · ' + esc(x.t.pop) + (x.tr ? ' · ' + esc(x.tr.titulo) : '') + (x.t.ativo ? '' : ' · em breve') + '</small></a>';
    }).join('') : '<div class="nada">Nada encontrado. Tente outra palavra ou veja a Biblioteca.</div>';
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-acao],[data-cat],[data-indcat],.flip,#abrirBusca,#fecharBusca,.busca-res a');
    if (!el) return;
    if (el.id === 'abrirBusca' || el.getAttribute('data-acao') === 'busca') { abrirBusca(); return; }
    if (el.id === 'fecharBusca') { dlg.close(); return; }
    if (el.closest('.busca-res')) { dlg.close(); return; }
    if (el.hasAttribute('data-cat')) {
      var c = el.getAttribute('data-cat'); gravar('categoria', c);
      if (location.hash === '#/minha') rota(); else location.hash = '#/minha';
      return;
    }
    if (el.hasAttribute('data-indcat')) { gravar('ind-cat', el.getAttribute('data-indcat')); renderIndicadores(); return; }
    if (el.classList.contains('flip')) { el.classList.toggle('virado'); el.setAttribute('aria-pressed', el.classList.contains('virado')); return; }
    var a = el.getAttribute('data-acao');
    if (a === 'concluir') {
      var cod = el.getAttribute('data-cod'), v = !feito(cod); marcar(cod, v);
      toast(v ? 'Marcado como concluído neste aparelho' : 'Marcação removida'); rota();
    } else if (a === 'identificar') {
      e.preventDefault(); abrirPortao();
    } else if (a === 'portao-sim') {
      confirmarEu();
    } else if (a === 'sem-identificacao') {
      try { sessionStorage.setItem('nep-sem-id', '1'); } catch (err) { /* ok */ } fecharPortao();
    } else if (a === 'sair') {
      sair(true);
    } else if (a === 'avaliar') {
      abrirAvaliacao(el.getAttribute('data-cod'));
    } else if (a === 'quiz-aqui') {
      var area = document.getElementById('quiz-area'), u = url(el.getAttribute('data-url'));
      if (!u) return;
      var emb = u + (u.indexOf('?') >= 0 ? '&' : '?') + 'embedded=true';
      area.hidden = false;
      area.innerHTML = '<h2>Quiz</h2><iframe class="quiz-frame" title="Quiz do treinamento" src="' + esc(emb) + '"></iframe>';
      area.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el.hasAttribute || !el.hasAttribute('data-passo')) return;
    var k = 'passos-' + el.getAttribute('data-passo'), m = ler(k, {});
    if (el.checked) m[el.getAttribute('data-i')] = 1; else delete m[el.getAttribute('data-i')];
    gravar(k, m);
  });
  document.addEventListener('submit', function (e) {
    var f = e.target, tipo = f.getAttribute && f.getAttribute('data-form');
    if (!tipo) return;
    e.preventDefault();
    if (tipo === 'portao-coren' || tipo === 'portao-nome') {
      var coren = tipo === 'portao-coren' ? f.coren.value.replace(/\D/g, '') : abrirPortao.ultimo.coren;
      var nome = tipo === 'portao-nome' ? f.nome.value.replace(/\s+/g, ' ').trim() : null;
      if (!coren) return erroForm(f, 'Digite o número do seu COREN.');
      if (tipo === 'portao-nome' && nome.split(' ').filter(function (x) { return x.length > 1; }).length < 2) return erroForm(f, 'Digite o seu nome completo.');
      var bt = f.querySelector('button[type=submit]'); bt.disabled = true;
      rpc('identificar', nome ? { p_coren: coren, p_nome: nome } : { p_coren: coren }).then(function (r) { respostaIdentificar(r, coren); })
        .catch(function (err) { bt.disabled = false; erroForm(f, err.message); });
      return;
    }
    if (tipo === 'ident') enviarIdent(f);
    else if (tipo === 'respostas') enviarRespostas(f);
  });
  campo.addEventListener('input', function () { mostrarBusca(campo.value); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.getElementById('portao')) { try { sessionStorage.setItem('nep-sem-id', '1'); } catch (err) { /* ok */ } fecharPortao(); return; }
    if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); abrirBusca(); }
  });
  window.addEventListener('hashchange', rota);

  /* ---------- início ---------- */
  document.getElementById('tit').textContent = C.titulo || 'Educação Permanente';
  document.getElementById('sub').textContent = C.subtitulo || '';
  document.getElementById('contato').textContent = C.contato || '';
  main.innerHTML = '<div class="carregando">Carregando…</div>';
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () { /* sem modo offline */ });
  }
  carregar().then(function (d) {
    normalizar(d); rota();
    iniciarIdentidade();
    carregarQuizOnline().then(function () {
      var cq = document.getElementById('card-quiz'), m = (location.hash || '').match(/^#\/t\/(.+)$/);
      if (!cq || !m) return;
      var t = D.treinamentos.filter(function (x) { return x.codigo === decodeURIComponent(m[1]); })[0];
      if (!t) return;
      cq.innerHTML = cardQuiz(t);
      var cm = document.getElementById('card-marcar'); if (cm) cm.hidden = !!quizOnline[t.codigo] || !!MINHA;
    });
  })
    .catch(function () { main.innerHTML = '<div class="card vazio"><h2>Não foi possível carregar o conteúdo</h2><p>Verifique a conexão e tente novamente.</p></div>'; });
})();
