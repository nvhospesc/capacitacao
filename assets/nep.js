/* Painel do NEP – lista nominal por setor, conferência, presencial e equipe */
(function () {
  'use strict';
  var C = window.CONFIG || {}, SB = C.supabase || {};
  var main = document.getElementById('conteudo');
  var base = String(SB.url || '').replace(/\/+$/, '');
  var CHAVE_SESSAO = 'nep-painel-sessao';
  var estado = { sit: null, equipe: null, pend: null, treinos: null };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function semAcento(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function dataBR(d) { var m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; }
  function toast(t) {
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = t;
    (document.querySelector('dialog[open]') || document.body).appendChild(el); setTimeout(function () { el.remove(); }, 2600);
  }

  /* ---------- sessão (login do Supabase) ---------- */
  function sessao() { try { return JSON.parse(sessionStorage.getItem(CHAVE_SESSAO) || 'null'); } catch (e) { return null; } }
  function guardar(s) { try { if (s) sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(s)); else sessionStorage.removeItem(CHAVE_SESSAO); } catch (e) { /* ok */ } }
  function auth(tipo, corpo) {
    return fetch(base + '/auth/v1/token?grant_type=' + tipo, {
      method: 'POST', headers: { apikey: SB.chave, 'Content-Type': 'application/json' }, body: JSON.stringify(corpo)
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j && (j.error_description || j.msg || j.message) || 'Falha no login');
        var s = { token: j.access_token, refresh: j.refresh_token, expira: Date.now() + (j.expires_in || 3600) * 1000 - 60000, email: j.user && j.user.email };
        guardar(s); return s;
      });
    });
  }
  function tokenValido() {
    var s = sessao();
    if (!s) return Promise.reject(new Error('sem sessão'));
    if (Date.now() < s.expira) return Promise.resolve(s.token);
    return auth('refresh_token', { refresh_token: s.refresh }).then(function (n) { return n.token; });
  }
  function rpc(fn, args) {
    return tokenValido().then(function (tk) {
      return fetch(base + '/rest/v1/rpc/' + fn, {
        method: 'POST',
        headers: { apikey: SB.chave, Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' },
        body: JSON.stringify(args || {})
      });
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (r.status === 401) { guardar(null); telaLogin('Sua sessão expirou. Entre de novo.'); throw new Error('sessão'); }
        if (!r.ok) throw new Error(j && (j.message || j.hint) || 'Erro ' + r.status);
        return j;
      });
    });
  }

  /* ---------- telas ---------- */
  function telaLogin(msg) {
    document.getElementById('abas').hidden = true;
    document.getElementById('sair').hidden = true;
    if (!base || !SB.chave) {
      main.innerHTML = '<div class="card vazio"><h2>Banco de dados não configurado</h2><p>Preencha <code>supabase.url</code> e <code>supabase.chave</code> no arquivo config.js.</p></div>';
      return;
    }
    main.innerHTML = '<div class="card bloco login"><h1>Entrar</h1><p class="sub">Acesso restrito à equipe do NEP.</p>' +
      '<form id="fLogin" class="av-ident"><div class="campos um"><label>E-mail<input name="email" type="email" autocomplete="username" required></label>' +
      '<label>Senha<input name="senha" type="password" autocomplete="current-password" required></label></div>' +
      '<p class="erro-form" role="alert"' + (msg ? '' : ' hidden') + '>' + esc(msg || '') + '</p>' +
      '<button class="btn btn-pri" type="submit">Entrar</button></form></div>';
    document.getElementById('fLogin').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, bt = f.querySelector('button'); bt.disabled = true;
      auth('password', { email: f.email.value.trim(), password: f.senha.value }).then(function () {
        return rpc('eh_admin');
      }).then(function (ok) {
        if (!ok) { guardar(null); throw new Error('Este e-mail não está cadastrado como NEP no banco (tabela nep_admins).'); }
        iniciar();
      }).catch(function (err) {
        bt.disabled = false; var p = f.querySelector('.erro-form'); p.hidden = false;
        p.textContent = /invalid/i.test(err.message) ? 'E-mail ou senha incorretos.' : err.message;
      });
    });
  }

  function iniciar() {
    document.getElementById('abas').hidden = false;
    document.getElementById('sair').hidden = false;
    estado = { sit: null, equipe: null, pend: null, treinos: estado.treinos };
    abrir();
  }
  var ABAS = ['situacao', 'conferir', 'capacitacoes', 'trilha', 'equipe', 'calendario'];
  function abaAtual() { var h = (location.hash || '#situacao').slice(1); if (h === 'presencial') h = 'capacitacoes'; return ABAS.indexOf(h) >= 0 ? h : 'situacao'; }
  function abrir() {
    if (!sessao()) return telaLogin();
    var a = abaAtual();
    document.querySelectorAll('[data-aba]').forEach(function (x) { x.classList.toggle('ativo', x.getAttribute('data-aba') === a); });
    main.innerHTML = '<div class="carregando">Carregando…</div>';
    ({ situacao: abaSituacao, conferir: abaConferir, capacitacoes: abaCapacitacoes, trilha: abaTrilha, equipe: abaEquipe, calendario: abaCalendario })[a]();
  }
  function falha(e) { if (e.message !== 'sessão') main.innerHTML = '<div class="card vazio"><h2>Não foi possível carregar</h2><p>' + esc(e.message) + '</p></div>'; }
  function treinos() {
    if (estado.treinos) return Promise.resolve(estado.treinos);
    return fetch('dados/conteudo.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      estado.treinos = d.treinamentos.map(function (t) { return { codigo: t.codigo, titulo: t.titulo, ativo: String(t.status).toLowerCase() === 'ativo' }; });
      estado.trilhas = d.trilhas;
      return estado.treinos;
    });
  }
  function opcoes(lista, atual, todos) {
    return '<option value="">' + esc(todos) + '</option>' + lista.map(function (v) { return '<option' + (v === atual ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('');
  }
  function unicos(arr, k) { var o = []; arr.forEach(function (x) { if (o.indexOf(x[k]) < 0) o.push(x[k]); }); return o.sort(function (a, b) { return String(a).localeCompare(String(b), 'pt-BR'); }); }
  function baixarCSV(nome, linhas) {
    var txt = '﻿' + linhas.map(function (l) { return l.map(function (c) { c = String(c == null ? '' : c); return /[";\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(';'); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' }));
    a.download = nome; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Situação: matriz por setor ---------- */
  var filtroS = { setor: '', categoria: '', situacao: '', busca: '' };
  function abaSituacao() {
    Promise.all([estado.sit ? Promise.resolve(estado.sit) : rpc('admin_situacao'),
      estado.horas ? Promise.resolve(estado.horas) : rpc('admin_horas').catch(function () { return []; })]).then(function (r) {
      estado.sit = r[0]; estado.horas = {}; (r[1] || []).forEach(function (h) { estado.horas[h.equipe_id] = h; }); desenharSituacao();
    }).catch(falha);
  }
  function horasDe(id) { var h = estado.horas && estado.horas[id]; return h ? String(h.horas).replace('.', ',').replace(/,0$/, '') : '0'; }
  function desenharSituacao() {
    var rows = estado.sit || [];
    var codigos = unicos(rows, 'codigo');
    var pessoas = {}, ordem = [];
    rows.forEach(function (r) {
      var p = pessoas[r.equipe_id];
      if (!p) { p = pessoas[r.equipe_id] = { id: r.equipe_id, nome: r.nome, coren: r.coren, matricula: r.matricula, setor: r.setor, categoria: r.categoria, st: {}, ok: 0, tot: 0 }; ordem.push(p); }
      p.st[r.codigo] = r; p.tot++; if (r.situacao === 'Em dia') p.ok++;
    });
    var f = filtroS, b = semAcento(f.busca);
    var vis = ordem.filter(function (p) {
      return (!f.setor || p.setor === f.setor) && (!f.categoria || p.categoria === f.categoria) &&
        (!b || semAcento(p.nome).indexOf(b) >= 0 || String(p.coren || '').indexOf(b) >= 0) &&
        (!f.situacao || (f.situacao === 'completos' ? p.ok === p.tot : p.ok < p.tot));
    });
    var ok = vis.reduce(function (a, p) { return a + p.ok; }, 0), tot = vis.reduce(function (a, p) { return a + p.tot; }, 0);
    var icone = { 'Em dia': ['ok', '✓'], 'Pendente': ['pend', '–'], 'Versão anterior': ['ant', '↻'], 'Vencido': ['ant', '↻'] };
    var setorAnt = null;
    main.innerHTML = '<h1>Situação da equipe</h1><p class="sub">Profissionais ativos × treinamentos obrigatórios da categoria. Em dia = aprovado na versão atual do POP há menos de 12 meses.</p>' +
      '<div class="card bloco filtros">' +
        '<label>Setor<select data-f="setor">' + opcoes(unicos(ordem, 'setor'), f.setor, 'Todos') + '</select></label>' +
        '<label>Categoria<select data-f="categoria">' + opcoes(unicos(ordem, 'categoria'), f.categoria, 'Todas') + '</select></label>' +
        '<label>Mostrar<select data-f="situacao"><option value="">Todos</option><option value="pendentes"' + (f.situacao === 'pendentes' ? ' selected' : '') + '>Com pendências</option><option value="completos"' + (f.situacao === 'completos' ? ' selected' : '') + '>Com tudo em dia</option></select></label>' +
        '<label>Buscar<input data-f="busca" type="search" placeholder="Nome ou COREN" value="' + esc(f.busca) + '"></label>' +
        '<button class="btn btn-sec" id="csv">Baixar planilha (CSV)</button>' +
      '</div>' +
      '<p class="resumo"><b>' + vis.length + '</b> profissionais · <b>' + (tot ? Math.round(ok * 100 / tot) : 0) + '%</b> das obrigações em dia (' + ok + ' de ' + tot + ') · ' +
        '<span class="st ok">✓</span> em dia <span class="st pend">–</span> pendente <span class="st ant">↻</span> versão anterior ou vencido</p>' +
      '<div class="card matriz-wrap"><table class="tabela matriz"><thead><tr><th>Profissional</th>' +
        codigos.map(function (c) { return '<th class="c">' + esc(c) + '</th>'; }).join('') + '<th class="num">Em dia</th><th class="num" title="Horas de capacitação nos últimos 12 meses">Horas</th></tr></thead><tbody>' +
        vis.map(function (p) {
          var cab = '';
          if (p.setor !== setorAnt) { setorAnt = p.setor; cab = '<tr class="grupo"><td colspan="' + (codigos.length + 3) + '">' + esc(p.setor) + '</td></tr>'; }
          return cab + '<tr><td><strong>' + esc(p.nome) + '</strong><small>' + esc(p.categoria) + (p.coren ? ' · COREN ' + esc(p.coren) : ' · sem COREN') + '</small></td>' +
            codigos.map(function (c) {
              var r = p.st[c]; if (!r) return '<td class="c na">·</td>';
              var ic = icone[r.situacao] || ['pend', '?'];
              return '<td class="c"><span class="st ' + ic[0] + '" title="' + esc(r.situacao + (r.data_aprovacao ? ' – ' + dataBR(r.data_aprovacao) : '')) + '">' + ic[1] + '</span></td>';
            }).join('') + '<td class="num">' + p.ok + '/' + p.tot + '</td><td class="num">' + horasDe(p.id) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    main.querySelectorAll('[data-f]').forEach(function (el) {
      el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', function () {
        filtroS[el.getAttribute('data-f')] = el.value;
        var pos = el.tagName === 'INPUT' ? el.selectionStart : null;
        desenharSituacao();
        if (pos != null) { var n = main.querySelector('[data-f="busca"]'); n.focus(); n.setSelectionRange(pos, pos); }
      });
    });
    document.getElementById('csv').addEventListener('click', function () {
      var l = [['Setor', 'Categoria', 'Nome', 'Matrícula', 'COREN'].concat(codigos).concat(['Em dia', 'Obrigações', 'Horas de capacitação (12 meses)', 'Capacitações (12 meses)'])];
      vis.forEach(function (p) {
        l.push([p.setor, p.categoria, p.nome, p.matricula, p.coren].concat(codigos.map(function (c) {
          var r = p.st[c]; return r ? r.situacao + (r.data_aprovacao ? ' (' + dataBR(r.data_aprovacao) + ')' : '') : 'Não se aplica';
        })).concat([p.ok, p.tot, horasDe(p.id), (estado.horas[p.id] || {}).capacitacoes || 0]));
      });
      baixarCSV('situacao-capacitacao-' + new Date().toISOString().slice(0, 10) + '.csv', l);
    });
  }

  /* ---------- A conferir ---------- */
  function carregarEquipe() { return estado.equipe ? Promise.resolve(estado.equipe) : rpc('admin_equipe').then(function (e) { estado.equipe = e; return e; }); }
  function rotuloPessoa(p) { return p.nome + ' · ' + (p.coren ? 'COREN ' + p.coren : 'sem COREN') + ' · ' + p.setor; }
  function abaConferir() {
    Promise.all([rpc('admin_registros', { p_so_pendentes: true }), carregarEquipe(), rpc('admin_divergencias').catch(function () { return []; })]).then(function (r) {
      var pend = r[0], eq = r[1].filter(function (p) { return p.ativo; }), div = r[2] || [];
      var htmlDiv = div.length ? '<h2 style="margin-top:8px">COREN diferente do cadastro</h2><p class="sub">Profissionais que entraram no site pelo nome porque o COREN digitado não bateu com a lista. Confira e atualize o cadastro se o número informado estiver certo.</p>' +
        '<div class="card matriz-wrap" style="margin-bottom:24px"><table class="tabela"><thead><tr><th>Data</th><th>Profissional</th><th>COREN no cadastro</th><th>COREN digitado</th><th></th></tr></thead><tbody>' +
        div.map(function (d) {
          return '<tr data-div="' + esc(d.id) + '"><td>' + esc(dataBR(d.criadoEm)) + '</td><td>' + esc(d.nome) + '<small>' + esc(d.categoria) + ' · ' + esc(d.setor) + '</small></td>' +
            '<td>' + esc(d.corenCadastro || '–') + '</td><td><b>' + esc(d.corenInformado) + '</b></td>' +
            '<td class="ligar"><button class="btn btn-pri" data-res="1">Usar o digitado</button><button class="btn btn-sec" data-res="0">Ignorar</button></td></tr>';
        }).join('') + '</tbody></table></div>' : '';
      if (!pend.length) {
        main.innerHTML = '<h1>A conferir</h1>' + htmlDiv + '<div class="card vazio"><h2>Nenhuma avaliação a conferir</h2><p>Todas as avaliações estão ligadas a um profissional da equipe.</p></div>';
        ligarDivergencias(); return;
      }
      main.innerHTML = '<h1>A conferir</h1>' + htmlDiv + '<h2>Avaliações sem profissional</h2><p class="sub">Avaliações em que o COREN não foi encontrado ou o nome não conferiu. Escolha o profissional certo para que contem nos indicadores. Se a pessoa não está na lista, cadastre-a na aba Equipe.</p>' +
        '<datalist id="pessoas">' + eq.map(function (p) { return '<option value="' + esc(rotuloPessoa(p)) + '">'; }).join('') + '</datalist>' +
        '<div class="card matriz-wrap"><table class="tabela"><thead><tr><th>Data</th><th>Treinamento</th><th>Informado</th><th>Situação</th><th>Ligar a</th></tr></thead><tbody>' +
        pend.map(function (g) {
          return '<tr data-reg="' + esc(g.id) + '"><td>' + esc(dataBR(g.criadoEm)) + '</td><td>' + esc(g.codigo) + '<br><small>' + esc(g.nota) + '% · ' + (g.aprovado ? 'aprovado' : 'reprovado') + '</small></td>' +
            '<td>' + esc(g.nomeInformado) + '<br><small>COREN ' + esc(g.corenInformado) + '</small></td><td>' + esc(g.conferencia) + '</td>' +
            '<td class="ligar"><input list="pessoas" placeholder="Digite o nome" aria-label="Profissional"><button class="btn btn-sec">Ligar</button></td></tr>';
        }).join('') + '</tbody></table></div>';
      main.querySelectorAll('tr[data-reg] button').forEach(function (bt) {
        bt.addEventListener('click', function () {
          var tr = bt.closest('tr'), v = tr.querySelector('input').value;
          var p = eq.filter(function (x) { return rotuloPessoa(x) === v; })[0];
          if (!p) { toast('Escolha um nome da lista.'); return; }
          bt.disabled = true;
          rpc('admin_vincular', { p_registro: Number(tr.getAttribute('data-reg')), p_equipe: p.id }).then(function () {
            estado.sit = null; tr.remove(); toast('Avaliação ligada a ' + p.nome + '.');
          }).catch(function (e) { bt.disabled = false; toast(e.message); });
        });
      });
      ligarDivergencias();
    }).catch(falha);
  }
  function ligarDivergencias() {
    main.querySelectorAll('tr[data-div] button').forEach(function (bt) {
      bt.addEventListener('click', function () {
        var tr = bt.closest('tr'), usar = bt.getAttribute('data-res') === '1';
        tr.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        rpc('admin_resolver_divergencia', { p_id: Number(tr.getAttribute('data-div')), p_atualizar: usar }).then(function () {
          estado.equipe = null; estado.sit = null; tr.remove(); toast(usar ? 'COREN atualizado no cadastro.' : 'Aviso arquivado.');
        }).catch(function (e) { tr.querySelectorAll('button').forEach(function (b) { b.disabled = false; }); toast(e.message); });
      });
    });
  }

  /* ---------- Capacitações feitas fora do site ---------- */
  function abaCapacitacoes() {
    Promise.all([carregarEquipe(), treinos(), rpc('admin_capacitacoes').catch(function () { return null; })]).then(function (r) {
      var eq = r[0].filter(function (p) { return p.ativo; }), tr = r[1], lista = r[2];
      if (lista === null) { main.innerHTML = '<div class="card vazio"><h2>Falta atualizar o banco</h2><p>Rode o arquivo supabase/03_identificacao_capacitacoes.sql no SQL Editor do Supabase.</p></div>'; return; }
      var setores = unicos(eq, 'setor');
      var hoje = new Date().toISOString().slice(0, 10);
      main.innerHTML = '<h1>Capacitações</h1><p class="sub">Registre capacitações feitas fora do site (presenciais, palestras, simulações, cursos externos). Elas contam na frequência e nas horas de capacitação. Se cobrirem um treinamento do catálogo, também contam como "em dia".</p>' +
        '<form class="card bloco presencial" id="fCap">' +
          '<div class="filtros sem-borda">' +
            '<label class="largo">Título<input name="titulo" required placeholder="Ex.: Simulação realística de PCR"></label>' +
            '<label>Data<input type="date" name="data" required value="' + hoje + '"></label>' +
            '<label>Carga horária (h)<input type="number" name="carga" min="0.5" step="0.5" value="1" required style="width:110px"></label>' +
            '<label>Modalidade<select name="modalidade"><option>Presencial</option><option>Online</option><option>Simulação</option><option>Palestra</option><option>Curso externo</option></select></label>' +
            '<label class="largo">Instrutor / local<input name="instrutor" placeholder="Ex.: NEP – auditório"></label>' +
            '<label class="largo">Cumpre um treinamento do catálogo? (opcional)<select name="codigo"><option value="">Não</option>' +
              tr.map(function (t) { return '<option value="' + esc(t.codigo) + '">' + esc(t.codigo + ' – ' + t.titulo) + '</option>'; }).join('') + '</select></label>' +
          '</div>' +
          '<h3>Setores treinados</h3><p class="sub">Marque os setores: todos os profissionais deles entram na lista abaixo. Depois desmarque quem faltou.</p>' +
          '<div class="chips">' + setores.map(function (s2) { return '<label class="chip-check"><input type="checkbox" data-setor-cap="' + esc(s2) + '"> ' + esc(s2) + '</label>'; }).join('') + '</div>' +
          '<div class="filtros sem-borda"><label>Buscar participante<input type="search" id="bCap" placeholder="Nome"></label></div>' +
          setores.map(function (s2) {
            var ps = eq.filter(function (p) { return p.setor === s2; });
            return '<fieldset class="setor-grupo" data-grupo="' + esc(s2) + '"><legend>' + esc(s2) + ' (' + ps.length + ')</legend><div class="pessoas">' +
              ps.map(function (p) { return '<label data-nome="' + esc(semAcento(p.nome)) + '"><input type="checkbox" name="p" value="' + esc(p.id) + '" data-setor="' + esc(s2) + '"> ' + esc(p.nome) + ' <small>' + esc(p.categoria) + '</small></label>'; }).join('') +
              '</div></fieldset>';
          }).join('') +
          '<p class="resumo" id="nCap">0 participantes</p><button class="btn btn-pri" type="submit">Registrar capacitação</button></form>' +
        '<h2 style="margin-top:28px">Capacitações registradas</h2>' +
        (lista.length ? '<div class="card matriz-wrap"><table class="tabela"><thead><tr><th>Data</th><th>Capacitação</th><th class="num">Horas</th><th class="num">Participantes</th><th>Setores</th><th></th></tr></thead><tbody>' +
          lista.map(function (c) {
            return '<tr data-cap="' + esc(c.id) + '"><td>' + esc(dataBR(c.data)) + '</td><td><strong>' + esc(c.titulo) + '</strong><small>' + esc(c.modalidade) + (c.instrutor ? ' · ' + esc(c.instrutor) : '') + (c.codigo ? ' · cumpre ' + esc(c.codigo) : '') + '</small></td>' +
              '<td class="num">' + esc(String(c.carga_horaria).replace('.', ',').replace(/,0$/, '')) + '</td><td class="num">' + esc(c.participantes) + '</td><td>' + esc((c.setores || []).join(', ')) + '</td>' +
              '<td><button class="btn btn-sec" data-excluir="1" style="width:auto;padding:6px 10px">Excluir</button></td></tr>';
          }).join('') + '</tbody></table></div>' : '<div class="card vazio"><p>Nenhuma capacitação registrada ainda.</p></div>');
      var f = document.getElementById('fCap');
      function contar() { document.getElementById('nCap').textContent = f.querySelectorAll('input[name=p]:checked').length + ' participantes'; }
      function mostrarGrupos() {
        var marcados = [].map.call(f.querySelectorAll('[data-setor-cap]:checked'), function (c) { return c.getAttribute('data-setor-cap'); });
        f.querySelectorAll('fieldset[data-grupo]').forEach(function (fs) {
          var tem = fs.querySelector('input[name=p]:checked');
          fs.hidden = marcados.indexOf(fs.getAttribute('data-grupo')) < 0 && !tem && !document.getElementById('bCap').value;
        });
      }
      f.addEventListener('change', function (e) {
        var s2 = e.target.getAttribute('data-setor-cap');
        if (s2 !== null) f.querySelectorAll('input[name=p]').forEach(function (c) { if (c.getAttribute('data-setor') === s2) c.checked = e.target.checked; });
        contar(); mostrarGrupos();
      });
      document.getElementById('bCap').addEventListener('input', function (e) {
        var b = semAcento(e.target.value);
        f.querySelectorAll('label[data-nome]').forEach(function (l) { l.hidden = !!b && l.getAttribute('data-nome').indexOf(b) < 0; });
        mostrarGrupos();
      });
      mostrarGrupos();
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var ids = [].map.call(f.querySelectorAll('input[name=p]:checked'), function (c) { return Number(c.value); });
        var sets = [].map.call(f.querySelectorAll('[data-setor-cap]:checked'), function (c) { return c.getAttribute('data-setor-cap'); });
        if (!ids.length) { toast('Marque pelo menos um participante.'); return; }
        var bt = f.querySelector('button[type=submit]'); bt.disabled = true;
        rpc('admin_registrar_capacitacao', {
          p_titulo: f.titulo.value, p_data: f.data.value, p_carga: Number(f.carga.value), p_modalidade: f.modalidade.value,
          p_instrutor: f.instrutor.value, p_codigo: f.codigo.value, p_setores: sets, p_equipe: ids
        }).then(function (r) {
          estado.sit = null; estado.horas = null; toast('Capacitação registrada com ' + r.participantes + ' participantes.'); abaCapacitacoes();
        }).catch(function (err) { bt.disabled = false; toast(err.message); });
      });
      main.querySelectorAll('[data-excluir]').forEach(function (bt) {
        bt.addEventListener('click', function () {
          var tr = bt.closest('tr');
          if (bt.getAttribute('data-confirmar') !== '1') { bt.setAttribute('data-confirmar', '1'); bt.textContent = 'Confirmar exclusão'; return; }
          bt.disabled = true;
          rpc('admin_excluir_capacitacao', { p_id: Number(tr.getAttribute('data-cap')) }).then(function () {
            estado.sit = null; estado.horas = null; tr.remove(); toast('Capacitação excluída.');
          }).catch(function (err) { bt.disabled = false; toast(err.message); });
        });
      });
    }).catch(falha);
  }

  /* ---------- Trilha ativa ---------- */
  function abaTrilha() {
    Promise.all([treinos(), rpc('admin_config').catch(function () { return null; })]).then(function (r) {
      var cfg = r[1];
      if (cfg === null) { main.innerHTML = '<div class="card vazio"><h2>Falta atualizar o banco</h2><p>Rode o arquivo supabase/03_identificacao_capacitacoes.sql no SQL Editor do Supabase.</p></div>'; return; }
      var ta = cfg.trilha_ativa || {};
      main.innerHTML = '<h1>Trilha ativa</h1><p class="sub">A trilha escolhida aparece em destaque na página inicial. Quem se identifica com o COREN é levado direto para ela, com o que já fez e o que falta.</p>' +
        '<form class="card bloco" id="fTrilha" style="max-width:640px"><div class="filtros sem-borda" style="flex-direction:column;align-items:stretch">' +
          '<label>Trilha<select name="trilha"><option value="">Nenhuma (sem destaque)</option>' +
            estado.trilhas.map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === ta.trilha ? ' selected' : '') + '>' + esc(t.titulo) + '</option>'; }).join('') + '</select></label>' +
          '<label>Mensagem para a equipe (opcional)<input name="mensagem" maxlength="160" value="' + esc(ta.mensagem || '') + '" placeholder="Ex.: Campanha de segurança do paciente de dezembro"></label>' +
          '<label>Válida até (opcional)<input type="date" name="ate" value="' + esc(ta.ate || '') + '"></label>' +
        '</div><button class="btn btn-pri" type="submit" style="width:auto">Salvar</button></form>';
      document.getElementById('fTrilha').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target, bt = f.querySelector('button'); bt.disabled = true;
        rpc('admin_definir_trilha', { p_trilha: f.trilha.value, p_mensagem: f.mensagem.value, p_ate: f.ate.value || null }).then(function () {
          bt.disabled = false; toast(f.trilha.value ? 'Trilha ativa salva.' : 'Destaque removido.');
        }).catch(function (err) { bt.disabled = false; toast(err.message); });
      });
    }).catch(falha);
  }

  /* ---------- Equipe ---------- */
  function lerTabelaColada(txt) {
    var linhas = txt.replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); });
    if (!linhas.length) return [];
    var sep = linhas[0].indexOf('\t') >= 0 ? '\t' : ';';
    var cab = linhas.shift().split(sep).map(function (h) { return semAcento(h).replace(/[^a-z]/g, ''); });
    var mapa = { nome: 'nome', matricula: 'matricula', coren: 'coren', categoria: 'categoria', setor: 'setor', vinculo: 'vinculo', observacao: 'observacao' };
    return linhas.map(function (l) {
      var c = l.split(sep), o = {};
      cab.forEach(function (h, i) { if (mapa[h]) o[mapa[h]] = (c[i] || '').trim(); });
      return o;
    }).filter(function (o) { return o.nome && o.categoria && o.setor; });
  }
  function abaEquipe() {
    carregarEquipe().then(function (eq) {
      var ativos = eq.filter(function (p) { return p.ativo; }).length;
      main.innerHTML = '<h1>Equipe</h1><p class="sub">' + ativos + ' profissionais ativos de ' + eq.length + ' cadastrados. Quem fica inativo sai dos indicadores, mas o histórico é mantido.</p>' +
        '<details class="card bloco"><summary><strong>Importar ou atualizar a equipe</strong></summary>' +
          '<p class="sub">Cole uma tabela (do Excel ou Google Planilhas) com o cabeçalho: Nome, Matrícula, COREN, Categoria, Setor, Vínculo. Quem já existe é atualizado pelo COREN; sem COREN, pelo nome.</p>' +
          '<textarea id="cola" rows="8" placeholder="Nome&#9;Matrícula&#9;COREN&#9;Categoria&#9;Setor"></textarea>' +
          '<label class="lembrar"><input type="checkbox" id="subst"> Inativar quem não está nesta lista (use quando colar a equipe inteira)</label>' +
          '<button class="btn btn-pri" id="importar" style="width:auto">Importar</button></details>' +
        '<div class="card matriz-wrap"><table class="tabela"><thead><tr><th>Setor</th><th>Nome</th><th>Categoria</th><th>COREN</th><th>Matrícula</th><th>Ativo</th></tr></thead><tbody>' +
        eq.map(function (p) {
          return '<tr' + (p.ativo ? '' : ' class="inativo"') + '><td>' + esc(p.setor) + '</td><td>' + esc(p.nome) + (p.observacao ? '<br><small class="alerta">' + esc(p.observacao) + '</small>' : '') + '</td><td>' + esc(p.categoria) + '</td>' +
            '<td>' + esc(p.coren || '–') + '</td><td>' + esc(p.matricula || '–') + '</td><td><input type="checkbox" data-ativo="' + esc(p.id) + '"' + (p.ativo ? ' checked' : '') + ' aria-label="Ativo"></td></tr>';
        }).join('') + '</tbody></table></div>';
      document.getElementById('importar').addEventListener('click', function () {
        var linhas = lerTabelaColada(document.getElementById('cola').value);
        if (!linhas.length) { toast('Não encontrei linhas com Nome, Categoria e Setor.'); return; }
        rpc('admin_importar_equipe', { p_linhas: linhas, p_substituir: document.getElementById('subst').checked }).then(function (r) {
          toast(r.novos + ' novos, ' + r.atualizados + ' atualizados, ' + r.inativados + ' inativados.');
          estado.equipe = null; estado.sit = null; abaEquipe();
        }).catch(function (e) { toast(e.message); });
      });
      main.querySelectorAll('[data-ativo]').forEach(function (c) {
        c.addEventListener('change', function () {
          rpc('admin_ativo', { p_equipe: Number(c.getAttribute('data-ativo')), p_ativo: c.checked }).then(function () {
            estado.sit = null; estado.equipe = null; c.closest('tr').classList.toggle('inativo', !c.checked);
          }).catch(function (e) { c.checked = !c.checked; toast(e.message); });
        });
      });
    }).catch(falha);
  }

  /* ---------- Calendário da saúde: ações, status, edição e sugestões ----------
     dados/calendario.json traz o texto original; o que o NEP edita no painel fica no banco e vale por cima. */
  var filtroC = { mes: '', mostrar: '' };
  var MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  var PUBLICOS = { 'E': 'Equipe', 'U': 'Usuários', 'E, U': 'Equipe e usuários' };
  function reais(v) { v = Number(v) || 0; return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function abaCalendario() {
    Promise.all([
      fetch('dados/calendario.json', { cache: 'no-store' }).then(function (r) { return r.json(); }),
      // sem as tabelas no banco, o calendário aparece só para consulta
      rpc('admin_calendario').catch(function (e) { if (e.message === 'sessão') throw e; return null; })
    ]).then(function (r) { if (abaAtual() === 'calendario') desenharCalendario(r[0], r[1]); }).catch(falha);
  }
  function desenharCalendario(cal, banco, reabrir, rolagem) {
    var atualizado = !!(banco && banco.itens && banco.acoes);
    var feitas = {}, status = {}, editadas = {};
    ((banco && banco.marcas) || []).forEach(function (m) { feitas[m.acao] = true; });
    ((banco && banco.itens) || []).forEach(function (i) { status[i.acao + '|' + i.item] = i.status; });
    ((banco && banco.acoes) || []).forEach(function (a) { editadas[a.acao] = a.dados; });
    var sugestoes = (banco && banco.sugestoes) || [];
    var acoes = cal.acoes.map(function (a) { return Object.assign({ etapas: cal.etapas }, a, editadas[a.id], { id: a.id }); })
      .sort(function (a, b) { return a.data < b.data ? -1 : a.data > b.data ? 1 : 0; });
    var total = acoes.reduce(function (s, a) { return s + (Number(a.custo) || 0); }, cal.kit);
    function st(a, item) { return status[a.id + '|' + item] || 'A fazer'; }
    function andamento(a) {
      var it = a.materiais.concat(a.etapas), n = it.filter(function (i) { return st(a, i) === 'Pronto'; }).length;
      return n + ' de ' + it.length + ' itens prontos';
    }
    function htmlSugestoes(lista) {
      return lista.map(function (s) {
        return '<div class="cal-sug" data-sug="' + esc(s.id) + '"><p>' + esc(s.texto) + '</p><p class="cal-quando">' + esc(dataBR(s.criado_em)) + ' · ' + esc(s.autor || '') +
          ' · <button class="link" type="button">Excluir</button></p></div>';
      }).join('');
    }
    var gerais = sugestoes.filter(function (s) { return !s.acao; });
    var aviso = !banco ? 'Não foi possível acessar status, edições e sugestões. Se for o primeiro uso, rode o arquivo supabase/04_calendario.sql no SQL Editor do Supabase.'
      : !atualizado ? 'Para usar o status dos itens e editar as ações, rode de novo o arquivo supabase/04_calendario.sql no SQL Editor do Supabase. Nada é apagado.' : '';

    main.innerHTML = '<h1>Calendário da Saúde ' + esc(cal.ano) + '</h1><p class="sub">' + acoes.length + ' ações para equipe (E) e usuários (U). Custo estimado no ano: ' + reais(total) + ', com o kit básico. Os valores precisam de cotação. Clique em uma ação para ver o status, editar e deixar sugestões.</p>' +
      (aviso ? '<div class="card bloco aviso" role="alert">' + aviso + '</div>' : '') +
      '<div class="card filtros">' +
        '<label>Mês<select data-c="mes"><option value="">Todos</option>' + MESES.map(function (m, i) { var v = ('0' + (i + 1)).slice(-2); return '<option value="' + v + '"' + (filtroC.mes === v ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select></label>' +
        '<label>Mostrar<select data-c="mostrar"><option value="">Todas</option><option value="pendentes"' + (filtroC.mostrar === 'pendentes' ? ' selected' : '') + '>A fazer</option><option value="feitas"' + (filtroC.mostrar === 'feitas' ? ' selected' : '') + '>Realizadas</option></select></label>' +
      '</div>' +
      '<p class="resumo" id="nCal" role="status"></p>' +
      '<div class="cal-lista">' + acoes.map(function (a) {
        var n = sugestoes.filter(function (s) { return s.acao === a.id; }).length;
        return '<article class="card cal-item" data-acao="' + esc(a.id) + '">' +
          '<label class="cal-check"><input type="checkbox"' + (feitas[a.id] ? ' checked' : '') + (banco ? '' : ' disabled') + '> Realizada</label>' +
          '<p class="cal-quando">' + esc(a.quando) + ' · ' + esc(a.publico) + ' · ' + reais(a.custo) + '</p>' +
          '<h2><button type="button" class="cal-abrir" aria-haspopup="dialog">' + esc(a.tema) + '</button></h2><p>' + esc(a.dinamica) + '</p>' +
          '<p class="cal-mat"><span data-andamento>' + andamento(a) + '</span>' + (n ? ' · ' + n + (n > 1 ? ' sugestões' : ' sugestão') : '') + '</p></article>';
      }).join('') + '</div>' +
      (gerais.length ? '<h2 style="margin-top:28px">Sugestões gerais</h2><div class="card bloco" id="sugGerais">' + htmlSugestoes(gerais) + '</div>' : '') +
      '<dialog id="dlgAcao" class="cal-dlg" aria-labelledby="tAcao"></dialog>';

    var dlg = document.getElementById('dlgAcao'), editando = false;
    function cartaoDe(a) { return main.querySelector('[data-acao="' + a.id + '"]'); }
    function recarregar(id) {
      var y = dlg.scrollTop;
      return rpc('admin_calendario').then(function (b) { if (abaAtual() === 'calendario') desenharCalendario(cal, b, id, y); });
    }
    function filtrar() {
      var n = 0;
      main.querySelectorAll('.cal-item').forEach(function (el, i) {
        var feito = el.querySelector('input').checked;
        el.classList.toggle('feita', feito);
        el.hidden = (!!filtroC.mes && acoes[i].data.slice(5, 7) !== filtroC.mes) ||
          (filtroC.mostrar === 'feitas' && !feito) || (filtroC.mostrar === 'pendentes' && feito);
        if (!el.hidden) n++;
      });
      document.getElementById('nCal').textContent = main.querySelectorAll('.cal-item.feita').length + ' de ' + acoes.length + ' realizadas · ' + n + ' na lista';
    }
    function marcar(a, c) {
      var cartao = cartaoDe(a).querySelector('input'), feito = c.checked;
      c.disabled = true;
      rpc('admin_calendario_marcar', { p_acao: a.id, p_feito: feito }).then(function () {
        c.disabled = false; cartao.checked = feito; filtrar();
      }).catch(function (e) { c.disabled = false; c.checked = !feito; filtrar(); toast(e.message); });
    }
    function ligarExcluirSugestao(raiz) {
      raiz.querySelectorAll('[data-sug] button').forEach(function (bt) {
        bt.addEventListener('click', function () {
          if (bt.getAttribute('data-confirmar') !== '1') { bt.setAttribute('data-confirmar', '1'); bt.textContent = 'Confirmar exclusão'; return; }
          bt.disabled = true;
          rpc('admin_sugestao_excluir', { p_id: Number(bt.closest('[data-sug]').getAttribute('data-sug')) })
            .then(function () { return recarregar(editando === false && dlg.open ? dlg.getAttribute('data-id') : null); })
            .then(function () { toast('Sugestão excluída.'); })
            .catch(function (err) { bt.disabled = false; toast(err.message); });
        });
      });
    }

    /* ação aberta: status e sugestões */
    function abrirAcao(a, y) {
      editando = false;
      var cartao = cartaoDe(a);
      function linhas(lista) {
        return '<ul class="cal-itens">' + lista.map(function (i) {
          return '<li><label><span>' + esc(i) + '</span><select data-item="' + esc(i) + '" data-st="' + esc(st(a, i)) + '"' + (atualizado ? '' : ' disabled') + '>' +
            ['A fazer', 'Em andamento', 'Pronto'].map(function (o) { return '<option' + (o === st(a, i) ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label></li>';
        }).join('') + '</ul>';
      }
      dlg.setAttribute('data-id', a.id);
      dlg.innerHTML = '<div class="cal-dlg-in"><div class="cal-topo"><p class="cal-quando">' + esc(a.quando) + ' · ' + esc(PUBLICOS[a.publico] || a.publico) + ' · ' + reais(a.custo) + '</p>' +
          '<button type="button" class="fechar" data-editar' + (atualizado ? '' : ' disabled') + '>Editar</button><button type="button" class="fechar" data-fechar>Fechar</button></div>' +
        '<h2 id="tAcao" tabindex="-1">' + esc(a.tema) + '</h2><p class="cal-desc">' + esc(a.dinamica) + '</p>' +
        '<p class="cal-prog" role="status">' + andamento(a) + '</p>' +
        (aviso ? '<p class="aviso">' + aviso + '</p>' : '') +
        (a.materiais.length ? '<h3>Materiais</h3>' + linhas(a.materiais) : '') +
        (a.etapas.length ? '<h3>Preparação</h3>' + linhas(a.etapas) : '') +
        '<label class="cal-check"><input type="checkbox"' + (cartao.querySelector('input').checked ? ' checked' : '') + (banco ? '' : ' disabled') + '> Ação realizada</label>' +
        '<h3>Sugestões</h3>' + htmlSugestoes(sugestoes.filter(function (s) { return s.acao === a.id; })) +
        '<form id="fSug" class="cal-form"><label>Nova sugestão<textarea name="texto" rows="3" maxlength="1000" required placeholder="Ex.: outra dinâmica, parceria com um setor"></textarea></label>' +
          '<button class="btn btn-pri" type="submit"' + (banco ? '' : ' disabled') + '>Enviar sugestão</button></form></div>';
      dlg.querySelector('[data-fechar]').addEventListener('click', function () { dlg.close(); });
      dlg.querySelector('[data-editar]').addEventListener('click', function () { editarAcao(a); });
      dlg.querySelector('.cal-check input').addEventListener('change', function (e) { marcar(a, e.target); });
      dlg.querySelectorAll('select').forEach(function (sel) {
        sel.addEventListener('change', function () {
          var item = sel.getAttribute('data-item'), antes = st(a, item), novo = sel.value;
          sel.disabled = true;
          rpc('admin_calendario_item', { p_acao: a.id, p_item: item, p_status: novo }).then(function () {
            status[a.id + '|' + item] = novo;
          }).catch(function (e) { sel.value = antes; toast(e.message); }).then(function () {
            sel.disabled = false; sel.setAttribute('data-st', st(a, item));
            var prog = dlg.querySelector('.cal-prog'); if (prog) prog.textContent = andamento(a);
            cartao.querySelector('[data-andamento]').textContent = andamento(a);
          });
        });
      });
      ligarExcluirSugestao(dlg);
      document.getElementById('fSug').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target, bt = f.querySelector('button');
        if (!f.texto.value.trim()) { toast('Escreva a sugestão.'); return; }
        bt.disabled = true;
        rpc('admin_sugestao_incluir', { p_acao: a.id, p_texto: f.texto.value }).then(function () { return recarregar(a.id); })
          .then(function () { toast('Sugestão enviada.'); })
          .catch(function (err) { bt.disabled = false; toast(err.message); });
      });
      if (!dlg.open) dlg.showModal();
      document.getElementById('tAcao').focus({ preventScroll: true }); dlg.scrollTop = y || 0;
    }

    /* edição de todos os campos da ação */
    function editarAcao(a) {
      editando = true;
      function linha(v) {
        return '<div class="cal-linha"><input data-de="' + esc(v) + '" value="' + esc(v) + '" maxlength="200" aria-label="Item"><button type="button" class="fechar" data-tirar>Remover</button></div>';
      }
      function grupo(nome, titulo, lista) {
        return '<fieldset class="cal-grupo" data-grupo-item="' + nome + '"><legend>' + titulo + '</legend><div>' + lista.map(linha).join('') + '</div><button type="button" class="link" data-mais>+ Adicionar item</button></fieldset>';
      }
      dlg.innerHTML = '<form id="fAcao" class="cal-dlg-in cal-form"><h2 id="tAcao">Editar ação</h2>' +
        '<label>Título<input name="tema" required maxlength="120" value="' + esc(a.tema) + '"></label>' +
        '<div class="cal-dupla"><label>Data<input type="date" name="data" required value="' + esc(a.data) + '"></label>' +
          '<label>Como a data aparece<input name="quando" required maxlength="80" value="' + esc(a.quando) + '"></label></div>' +
        '<div class="cal-dupla"><label>Público<select name="publico">' + Object.keys(PUBLICOS).map(function (k) { return '<option value="' + k + '"' + (k === a.publico ? ' selected' : '') + '>' + PUBLICOS[k] + '</option>'; }).join('') + '</select></label>' +
          '<label>Custo estimado (R$)<input type="number" name="custo" min="0" step="0.01" required value="' + esc(a.custo) + '"></label></div>' +
        '<label>Descrição da dinâmica<textarea name="dinamica" rows="4" maxlength="2000" required>' + esc(a.dinamica) + '</textarea></label>' +
        grupo('materiais', 'Materiais', a.materiais) + grupo('etapas', 'Preparação', a.etapas) +
        '<p class="erro-form" role="alert" hidden></p>' +
        '<div class="cal-botoes"><button class="btn btn-pri" type="submit">Salvar</button><button class="btn btn-sec" type="button" data-cancelar>Cancelar</button></div></form>';
      var f = document.getElementById('fAcao');
      dlg.scrollTop = 0; f.elements.tema.focus({ preventScroll: true });
      f.elements.data.addEventListener('change', function () {
        var p = f.elements.data.value.split('-'); if (p.length !== 3) return;
        var dia = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'][new Date(+p[0], p[1] - 1, +p[2]).getDay()];
        f.elements.quando.value = p[2] + '/' + p[1] + ', ' + dia;
      });
      f.addEventListener('click', function (e) {
        if (e.target.hasAttribute('data-tirar')) e.target.closest('.cal-linha').remove();
        if (e.target.hasAttribute('data-mais')) {
          var cx = e.target.previousElementSibling; cx.insertAdjacentHTML('beforeend', linha('')); cx.lastElementChild.querySelector('input').focus();
        }
        if (e.target.hasAttribute('data-cancelar')) abrirAcao(a);
      });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var itens = [], vistos = {}, repetido = '';
        function ler(nome) {
          return [].map.call(f.querySelectorAll('[data-grupo-item="' + nome + '"] input'), function (i) {
            var v = i.value.trim(); if (!v) return '';
            if (vistos['=' + v]) repetido = v; vistos['=' + v] = true;
            itens.push({ item: v, de: i.getAttribute('data-de') }); return v;
          }).filter(Boolean);
        }
        var dados = { tema: f.elements.tema.value.trim(), data: f.elements.data.value, quando: f.elements.quando.value.trim(), publico: f.elements.publico.value,
          custo: Number(f.elements.custo.value), dinamica: f.elements.dinamica.value.trim(), materiais: ler('materiais'), etapas: ler('etapas') };
        var erro = f.querySelector('.erro-form'), bt = f.querySelector('[type=submit]');
        function mostrar(t) { erro.textContent = t; erro.hidden = false; erro.scrollIntoView({ block: 'nearest' }); }
        if (!dados.tema || !dados.quando || !dados.dinamica) return mostrar('Preencha título, data e descrição.');
        if (repetido) return mostrar('O item "' + repetido + '" está repetido. Deixe só um.');
        bt.disabled = true; erro.hidden = true;
        rpc('admin_calendario_editar', { p_acao: a.id, p_dados: dados, p_itens: itens }).then(function () { dlg.scrollTop = 0; return recarregar(a.id); })
          .then(function () { toast('Ação atualizada.'); })
          .catch(function (err) { bt.disabled = false; mostrar(err.message); });
      });
    }

    dlg.addEventListener('click', function (e) { if (e.target === dlg && !editando) dlg.close(); });
    dlg.addEventListener('cancel', function (e) { if (editando) e.preventDefault(); }); // Esc não descarta a edição
    main.querySelectorAll('[data-c]').forEach(function (el) {
      el.addEventListener('change', function () { filtroC[el.getAttribute('data-c')] = el.value; filtrar(); });
    });
    main.querySelectorAll('.cal-item').forEach(function (el, i) {
      el.querySelector('.cal-abrir').addEventListener('click', function () { abrirAcao(acoes[i]); });
      el.querySelector('input').addEventListener('change', function (e) { marcar(acoes[i], e.target); });
    });
    if (gerais.length) ligarExcluirSugestao(document.getElementById('sugGerais'));
    filtrar();
    if (reabrir) { var alvo = acoes.filter(function (a) { return a.id === reabrir; })[0]; if (alvo) abrirAcao(alvo, rolagem); }
  }

  document.getElementById('sair').addEventListener('click', function () { guardar(null); telaLogin(); });
  window.addEventListener('hashchange', function () { if (sessao()) abrir(); });
  if (sessao()) iniciar(); else telaLogin();
})();
